/* ==========================================================================
   CardCraft Studio - Photo Copyright-Safe Restyling & Artistic Filter Engine
   ========================================================================== */

window.CardStudio = window.CardStudio || {};

(function (CS) {
  'use strict';

  const PhotoProcessor = {};

  PhotoProcessor.STYLES = [
    { id: 'original', name: '원본 유지', desc: '기본 색감·구도 보정만 적용' },
    { id: 'illustration', name: '일러스트 벡터풍', desc: '색상 단순화 + 윤곽선 잉크 리드로잉' },
    { id: 'watercolor', name: '수채화 아트워크', desc: '부드러운 안료 번짐 + 종이 질감' },
    { id: 'duotone', name: '감성 듀오톤', desc: '브랜드 컬러 기반 2톤 아트 변환' },
    { id: 'halftone', name: '팝아트 하프톤', desc: '인쇄 도트 패턴 스타일 재구성' },
    { id: 'oilpaint', name: '유화 붓터치', desc: '회화적 붓결 질감과 색조 변화' },
    { id: 'sketch', name: '라인 스케치', desc: '연필/펜 드로잉 윤곽 아트워크' },
    { id: 'mosaic', name: '추상 글래스', desc: '기하학 타일 추상 그래픽화' },
    { id: 'film', name: '빈티지 모노필름', desc: '고대비 필름 그레인 + 비네팅' },
    { id: 'neon', name: '네온 사이버', desc: '생동감 있는 네온 엣지 + 컬러 시프트' }
  ];

  PhotoProcessor.MASKS = [
    { id: 'rect', name: '직사각' },
    { id: 'rounded', name: '둥근 사각' },
    { id: 'circle', name: '원형' },
    { id: 'arch', name: '아치형' },
    { id: 'hexagon', name: '육각형' },
    { id: 'diamond', name: '다이아몬드' },
    { id: 'slant', name: '사선 컷' }
  ];

  PhotoProcessor.DEFAULT_SETTINGS = function () {
    return {
      style: 'illustration',
      intensity: 70, // 0..100
      hueShift: 12, // -180..180
      saturation: 112, // 0..200
      brightness: 103, // 50..150
      contrast: 108, // 50..180
      blur: 0, // 0..12
      flipH: false,
      flipV: false,
      zoom: 1.08, // 1..2.5
      panX: 0, // -50..50 (%)
      panY: 0, // -50..50 (%)
      duotoneDark: '#1e1b4b',
      duotoneLight: '#38bdf8',
      mask: 'rounded',
      borderRadius: 18,
      borderWidth: 0,
      borderColor: '#ffffff',
      vignette: 18, // 0..100
      grain: 10, // 0..100
      copyrightRemixed: true
    };
  };

  // Cache loaded HTMLImageElements and processed canvases
  const imgCache = new Map();
  const processedCache = new Map();

  PhotoProcessor.loadImage = function (dataUrl) {
    if (!dataUrl) return Promise.resolve(null);
    if (imgCache.has(dataUrl)) {
      const existing = imgCache.get(dataUrl);
      if (existing.complete) return Promise.resolve(existing);
    }
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        imgCache.set(dataUrl, img);
        resolve(img);
      };
      img.onerror = (e) => reject(e);
      img.src = dataUrl;
    });
  };

  PhotoProcessor.readFileAsDataURL = function (file, maxDim = 1400) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          // Downscale huge smartphone photos gracefully for fast smooth mobile performance
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxDim || h > maxDim) {
            const ratio = Math.min(maxDim / w, maxDim / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const c = document.createElement('canvas');
          c.width = w;
          c.height = h;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const optimizedUrl = c.toDataURL('image/jpeg', 0.92);
          resolve({ dataUrl: optimizedUrl, width: w, height: h });
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  function hexToRgb(hex) {
    const clean = (hex || '#000000').replace('#', '');
    const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function clamp255(v) {
    return v < 0 ? 0 : v > 255 ? 255 : v;
  }

  function hashKey(src, settings, w, h) {
    const srcHash = src ? `${src.length}_${src.slice(20, 48)}_${src.slice(-24)}` : 'none';
    const s = settings || {};
    return [
      srcHash,
      Math.round(w),
      Math.round(h),
      s.style,
      s.intensity,
      s.hueShift,
      s.saturation,
      s.brightness,
      s.contrast,
      s.blur,
      s.flipH,
      s.flipV,
      s.zoom,
      s.panX,
      s.panY,
      s.duotoneDark,
      s.duotoneLight,
      s.vignette,
      s.grain
    ].join('|');
  }

  /**
   * Produces a restyled offscreen canvas for a given image & settings.
   * Synchronously returns cached canvas if ready, or builds it immediately when image is cached.
   */
  PhotoProcessor.getProcessedCanvas = function (img, src, settings, targetW, targetH) {
    if (!img) return null;
    // Cap internal pixel processing resolution to keep mobile & desktop ultra-responsive
    const maxProc = 680;
    const aspect = targetW / Math.max(1, targetH);
    let pw = Math.min(maxProc, Math.max(80, Math.round(targetW)));
    let ph = Math.max(80, Math.round(pw / aspect));
    if (ph > maxProc) {
      ph = maxProc;
      pw = Math.max(80, Math.round(ph * aspect));
    }

    const key = hashKey(src, settings, pw, ph);
    if (processedCache.has(key)) return processedCache.get(key);

    // Keep cache bounded
    if (processedCache.size > 32) {
      const firstKey = processedCache.keys().next().value;
      processedCache.delete(firstKey);
    }

    const s = Object.assign(PhotoProcessor.DEFAULT_SETTINGS(), settings || {});
    const canvas = document.createElement('canvas');
    canvas.width = pw;
    canvas.height = ph;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // 1) Base cover-crop + flip + zoom + pan + CSS color filters
    ctx.save();
    const filters = [];
    if (s.hueShift) filters.push(`hue-rotate(${s.hueShift}deg)`);
    if (s.saturation !== 100) filters.push(`saturate(${s.saturation}%)`);
    if (s.brightness !== 100) filters.push(`brightness(${s.brightness}%)`);
    if (s.contrast !== 100) filters.push(`contrast(${s.contrast}%)`);
    if (s.blur > 0) filters.push(`blur(${s.blur * 0.6}px)`);
    if (filters.length) ctx.filter = filters.join(' ');

    ctx.translate(pw / 2, ph / 2);
    ctx.scale(s.flipH ? -1 : 1, s.flipV ? -1 : 1);

    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    const coverScale = Math.max(pw / imgW, ph / imgH) * (s.zoom || 1);
    const drawW = imgW * coverScale;
    const drawH = imgH * coverScale;
    const offsetX = ((s.panX || 0) / 100) * (drawW - pw) * 0.5;
    const offsetY = ((s.panY || 0) / 100) * (drawH - ph) * 0.5;

    ctx.drawImage(img, -drawW / 2 + offsetX, -drawH / 2 + offsetY, drawW, drawH);
    ctx.restore();

    const t = (s.intensity ?? 70) / 100;

    // 2) Pixel-level artistic restyling (copyright-safe visual transformation)
    if (s.style !== 'original' && t > 0.01) {
      applyArtisticStyle(ctx, pw, ph, s, t);
    }

    // 3) Subtle film grain texture
    if (s.grain > 0) {
      const imgData = ctx.getImageData(0, 0, pw, ph);
      const d = imgData.data;
      const amp = s.grain * 0.65;
      // Deterministic pseudo-random grain so rendering doesn't flicker
      let seed = 1337;
      for (let i = 0; i < d.length; i += 4) {
        seed = (seed * 16807) % 2147483647;
        const n = ((seed / 2147483647) - 0.5) * amp;
        d[i] = clamp255(d[i] + n);
        d[i + 1] = clamp255(d[i + 1] + n);
        d[i + 2] = clamp255(d[i + 2] + n);
      }
      ctx.putImageData(imgData, 0, 0);
    }

    // 4) Soft vignette
    if (s.vignette > 0) {
      const grad = ctx.createRadialGradient(
        pw / 2,
        ph / 2,
        Math.min(pw, ph) * 0.25,
        pw / 2,
        ph / 2,
        Math.max(pw, ph) * 0.72
      );
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, `rgba(10,12,24,${(s.vignette / 100) * 0.62})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
    }

    processedCache.set(key, canvas);
    return canvas;
  };

  function applyArtisticStyle(ctx, w, h, s, t) {
    const srcData = ctx.getImageData(0, 0, w, h);
    const src = srcData.data;
    const outData = ctx.createImageData(w, h);
    const out = outData.data;

    if (s.style === 'illustration') {
      // Color quantization + Sobel ink edges -> vector illustration aesthetic
      const levels = Math.max(3, Math.round(10 - t * 6));
      const step = 255 / (levels - 1);
      const lum = new Float32Array(w * h);
      for (let i = 0, p = 0; i < src.length; i += 4, p++) {
        lum[p] = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
      }
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x;
          const idx = p * 4;
          let qr = Math.round(src[idx] / step) * step;
          let qg = Math.round(src[idx + 1] / step) * step;
          let qb = Math.round(src[idx + 2] / step) * step;

          // Edge detection
          let edge = 0;
          if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
            const gx =
              -lum[p - w - 1] + lum[p - w + 1] -
              2 * lum[p - 1] + 2 * lum[p + 1] -
              lum[p + w - 1] + lum[p + w + 1];
            const gy =
              -lum[p - w - 1] - 2 * lum[p - w] - lum[p - w + 1] +
              lum[p + w - 1] + 2 * lum[p + w] + lum[p + w + 1];
            edge = Math.sqrt(gx * gx + gy * gy);
          }
          const ink = edge > (130 - t * 65) ? Math.min(0.85, (edge - (130 - t * 65)) / 140) : 0;
          const rr = qr * (1 - ink) + 22 * ink;
          const gg = qg * (1 - ink) + 24 * ink;
          const bb = qb * (1 - ink) + 38 * ink;

          out[idx] = src[idx] * (1 - t) + rr * t;
          out[idx + 1] = src[idx + 1] * (1 - t) + gg * t;
          out[idx + 2] = src[idx + 2] * (1 - t) + bb * t;
          out[idx + 3] = 255;
        }
      }
      ctx.putImageData(outData, 0, 0);
      return;
    }

    if (s.style === 'watercolor') {
      // Soft pigment wash + paper warmth + quantized pastel edges
      const rRad = Math.max(1, Math.round(1 + t * 2));
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let sr = 0, sg = 0, sb = 0, cnt = 0;
          for (let dy = -rRad; dy <= rRad; dy += rRad) {
            const ny = Math.min(h - 1, Math.max(0, y + dy));
            for (let dx = -rRad; dx <= rRad; dx += rRad) {
              const nx = Math.min(w - 1, Math.max(0, x + dx));
              const ni = (ny * w + nx) * 4;
              sr += src[ni];
              sg += src[ni + 1];
              sb += src[ni + 2];
              cnt++;
            }
          }
          const idx = (y * w + x) * 4;
          const ar = sr / cnt;
          const ag = sg / cnt;
          const ab = sb / cnt;
          // Soft pastel lift + paper wave
          const wave = Math.sin(x * 0.09) * Math.cos(y * 0.09) * 10 * t;
          const wr = clamp255(Math.round((ar * 0.9 + 24) / 22) * 22 + wave);
          const wg = clamp255(Math.round((ag * 0.9 + 22) / 22) * 22 + wave);
          const wb = clamp255(Math.round((ab * 0.9 + 20) / 22) * 22 + wave);
          out[idx] = src[idx] * (1 - t) + wr * t;
          out[idx + 1] = src[idx + 1] * (1 - t) + wg * t;
          out[idx + 2] = src[idx + 2] * (1 - t) + wb * t;
          out[idx + 3] = 255;
        }
      }
      ctx.putImageData(outData, 0, 0);
      return;
    }

    if (s.style === 'duotone') {
      const dark = hexToRgb(s.duotoneDark || '#1e1b4b');
      const light = hexToRgb(s.duotoneLight || '#38bdf8');
      for (let i = 0; i < src.length; i += 4) {
        const lum = (0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2]) / 255;
        const c = Math.pow(lum, 0.92);
        const dr = dark[0] + (light[0] - dark[0]) * c;
        const dg = dark[1] + (light[1] - dark[1]) * c;
        const db = dark[2] + (light[2] - dark[2]) * c;
        out[i] = src[i] * (1 - t) + dr * t;
        out[i + 1] = src[i + 1] * (1 - t) + dg * t;
        out[i + 2] = src[i + 2] * (1 - t) + db * t;
        out[i + 3] = 255;
      }
      ctx.putImageData(outData, 0, 0);
      return;
    }

    if (s.style === 'halftone') {
      const cell = Math.max(5, Math.round(5 + t * 7));
      ctx.save();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const cx = Math.min(w - 1, x + Math.floor(cell / 2));
          const cy = Math.min(h - 1, y + Math.floor(cell / 2));
          const idx = (cy * w + cx) * 4;
          const r = src[idx], g = src[idx + 1], b = src[idx + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const radius = Math.max(0.8, (1 - lum * 0.72) * (cell * 0.58));
          ctx.fillStyle = `rgb(${Math.round(r * 0.85)},${Math.round(g * 0.85)},${Math.round(b * 0.95)})`;
          ctx.beginPath();
          ctx.arc(x + cell / 2, y + cell / 2, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      return;
    }

    if (s.style === 'oilpaint') {
      // Painterly directional brush quantization
      const rad = Math.max(2, Math.round(2 + t * 3));
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const bx = Math.floor(x / rad) * rad;
          const by = Math.floor(y / rad) * rad;
          const jitter = ((bx * 31 + by * 17) % 3) - 1;
          const sx = Math.min(w - 1, Math.max(0, bx + jitter));
          const sy = Math.min(h - 1, Math.max(0, by + jitter));
          const si = (sy * w + sx) * 4;
          const di = (y * w + x) * 4;
          const strokeHighlight = ((x + y) % (rad * 2) === 0 ? 12 : -4) * t;
          out[di] = clamp255(src[di] * (1 - t) + (src[si] + strokeHighlight) * t);
          out[di + 1] = clamp255(src[di + 1] * (1 - t) + (src[si + 1] + strokeHighlight) * t);
          out[di + 2] = clamp255(src[di + 2] * (1 - t) + (src[si + 2] + strokeHighlight) * t);
          out[di + 3] = 255;
        }
      }
      ctx.putImageData(outData, 0, 0);
      return;
    }

    if (s.style === 'sketch') {
      // Clean editorial line drawing
      const lum = new Float32Array(w * h);
      for (let i = 0, p = 0; i < src.length; i += 4, p++) {
        lum[p] = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
      }
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x;
          const idx = p * 4;
          let edge = 0;
          if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
            const gx = -lum[p - w - 1] + lum[p - w + 1] - 2 * lum[p - 1] + 2 * lum[p + 1] - lum[p + w - 1] + lum[p + w + 1];
            const gy = -lum[p - w - 1] - 2 * lum[p - w] - lum[p - w + 1] + lum[p + w - 1] + 2 * lum[p + w] + lum[p + w + 1];
            edge = Math.min(255, Math.sqrt(gx * gx + gy * gy) * 0.9);
          }
          const paper = 248 - edge * 0.92 - (255 - lum[p]) * 0.14;
          const v = clamp255(paper);
          out[idx] = src[idx] * (1 - t) + v * t;
          out[idx + 1] = src[idx + 1] * (1 - t) + clamp255(v - 2) * t;
          out[idx + 2] = src[idx + 2] * (1 - t) + clamp255(v - 6) * t;
          out[idx + 3] = 255;
        }
      }
      ctx.putImageData(outData, 0, 0);
      return;
    }

    if (s.style === 'mosaic') {
      // Geometric glass tiles
      const tile = Math.max(6, Math.round(6 + t * 14));
      for (let y = 0; y < h; y += tile) {
        for (let x = 0; x < w; x += tile) {
          const cx = Math.min(w - 1, x + Math.floor(tile / 2));
          const cy = Math.min(h - 1, y + Math.floor(tile / 2));
          const idx = (cy * w + cx) * 4;
          const r = src[idx], g = src[idx + 1], b = src[idx + 2];
          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.fillRect(x, y, tile, tile);
          ctx.strokeStyle = 'rgba(255,255,255,0.16)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, tile - 1, tile - 1);
        }
      }
      return;
    }

    if (s.style === 'film') {
      for (let i = 0; i < src.length; i += 4) {
        const lum = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
        const c = clamp255(((lum / 255 - 0.5) * (1 + t * 0.65) + 0.5) * 255);
        // Subtle warm silver-halide tint
        out[i] = src[i] * (1 - t) + clamp255(c + 6) * t;
        out[i + 1] = src[i + 1] * (1 - t) + clamp255(c + 2) * t;
        out[i + 2] = src[i + 2] * (1 - t) + clamp255(c - 6) * t;
        out[i + 3] = 255;
      }
      ctx.putImageData(outData, 0, 0);
      return;
    }

    if (s.style === 'neon') {
      const lum = new Float32Array(w * h);
      for (let i = 0, p = 0; i < src.length; i += 4, p++) {
        lum[p] = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
      }
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x;
          const idx = p * 4;
          let edge = 0;
          if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
            const gx = -lum[p - 1] + lum[p + 1];
            const gy = -lum[p - w] + lum[p + w];
            edge = Math.min(255, Math.sqrt(gx * gx + gy * gy) * 2.2);
          }
          const baseR = src[idx] * 0.35 + edge * 0.9;
          const baseG = src[idx + 1] * 0.28 + edge * 0.35;
          const baseB = src[idx + 2] * 0.55 + edge * 1.15 + 40;
          out[idx] = clamp255(src[idx] * (1 - t) + baseR * t);
          out[idx + 1] = clamp255(src[idx + 1] * (1 - t) + baseG * t);
          out[idx + 2] = clamp255(src[idx + 2] * (1 - t) + baseB * t);
          out[idx + 3] = 255;
        }
      }
      ctx.putImageData(outData, 0, 0);
    }
  }

  /**
   * Build clip path for the selected photo mask shape
   */
  PhotoProcessor.buildMaskPath = function (ctx, x, y, w, h, mask = 'rounded', radius = 16) {
    ctx.beginPath();
    if (mask === 'circle') {
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    } else if (mask === 'arch') {
      const r = Math.min(w / 2, h * 0.55);
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + w / 2, y, r);
      ctx.arcTo(x + w, y, x + w, y + r, r);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
    } else if (mask === 'hexagon') {
      const cx = x + w / 2;
      const cy = y + h / 2;
      const rx = w / 2;
      const ry = h / 2;
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const px = cx + rx * Math.cos(angle);
        const py = cy + ry * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    } else if (mask === 'diamond') {
      ctx.moveTo(x + w / 2, y);
      ctx.lineTo(x + w, y + h / 2);
      ctx.lineTo(x + w / 2, y + h);
      ctx.lineTo(x, y + h / 2);
      ctx.closePath();
    } else if (mask === 'slant') {
      const cut = Math.min(w * 0.18, 60);
      ctx.moveTo(x + cut, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w - cut, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
    } else if (mask === 'rounded') {
      const r = Math.min(radius || 0, w / 2, h / 2);
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    } else {
      ctx.rect(x, y, w, h);
    }
  };

  /**
   * One-click Copyright-Safe Remix: picks a fresh artistic transformation + subtle color & framing shifts
   */
  PhotoProcessor.autoRemix = function (currentSettings) {
    const artisticPool = ['illustration', 'watercolor', 'duotone', 'oilpaint', 'halftone', 'sketch', 'film', 'neon'];
    const currentStyle = currentSettings?.style || '';
    const candidates = artisticPool.filter((id) => id !== currentStyle);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];

    const palettes = [
      ['#1e1b4b', '#38bdf8'],
      ['#3b0764', '#f472b6'],
      ['#064e3b', '#34d399'],
      ['#451a03', '#fbbf24'],
      ['#0f172a', '#818cf8']
    ];
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    const hueChoices = [-28, -18, 16, 26, 38];

    return Object.assign({}, PhotoProcessor.DEFAULT_SETTINGS(), currentSettings || {}, {
      style: chosen,
      intensity: 72,
      hueShift: hueChoices[Math.floor(Math.random() * hueChoices.length)],
      saturation: 114,
      contrast: 110,
      flipH: !(currentSettings && currentSettings.flipH),
      zoom: 1.12,
      duotoneDark: pal[0],
      duotoneLight: pal[1],
      vignette: 20,
      grain: 12,
      copyrightRemixed: true
    });
  };

  PhotoProcessor.getCachedImage = function (dataUrl) {
    return imgCache.get(dataUrl) || null;
  };

  CS.PhotoProcessor = PhotoProcessor;
})(window.CardStudio);
