/* ==========================================================================
   CardCraft Studio - Core Utilities, Offline QR Generator, PDF Writer & Optimizer
   ========================================================================== */

window.CardStudio = window.CardStudio || {};

(function (CS) {
  'use strict';

  const Utils = {};

  Utils.uid = function (prefix = 'el') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  };

  Utils.clone = function (obj) {
    return JSON.parse(JSON.stringify(obj));
  };

  Utils.clamp = function (val, min, max) {
    return Math.min(max, Math.max(min, val));
  };

  Utils.debounce = function (fn, wait = 180) {
    let t = null;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  };

  Utils.formatBytes = function (bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  Utils.FONTS = [
    { label: '프리텐다드 (모던 고딕)', value: "'Pretendard', 'Noto Sans KR', 'Malgun Gothic', sans-serif" },
    { label: '노토 산스 KR', value: "'Noto Sans KR', 'Malgun Gothic', sans-serif" },
    { label: '노토 세리프 KR (명조)', value: "'Noto Serif KR', 'Nanum Myeongjo', serif" },
    { label: '고운 돋움 (부드러운)', value: "'Gowun Dodum', 'Noto Sans KR', sans-serif" },
    { label: '고운 바탕 (감성 명조)', value: "'Gowun Batang', 'Noto Serif KR', serif" },
    { label: '블랙 한 산스 (굵은 타이틀)', value: "'Black Han Sans', 'Noto Sans KR', sans-serif" },
    { label: 'Montserrat (영문 모던)', value: "'Montserrat', 'Pretendard', sans-serif" },
    { label: 'Playfair Display (영문 럭셔리)', value: "'Playfair Display', 'Noto Serif KR', serif" },
    { label: 'Space Grotesk (영문 테크)', value: "'Space Grotesk', 'Pretendard', sans-serif" }
  ];

  // Toast Notification
  Utils.toast = function (message, type = 'info', duration = 2600) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = message;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 260);
    }, duration);
  };

  // Download Blob helper
  Utils.downloadBlob = function (blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 300);
  };

  // Canvas -> Blob Promise
  Utils.canvasToBlob = function (canvas, mimeType = 'image/png', quality = 0.92) {
    return new Promise((resolve, reject) => {
      try {
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error('이미지 생성에 실패했습니다.'));
          },
          mimeType,
          quality
        );
      } catch (err) {
        reject(err);
      }
    });
  };

  // Resize a source canvas cleanly with multi-step downscaling for sharp output
  Utils.resizeCanvas = function (srcCanvas, targetW, targetH, bgColor = null) {
    const out = document.createElement('canvas');
    out.width = Math.max(1, Math.round(targetW));
    out.height = Math.max(1, Math.round(targetH));
    const ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (bgColor) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, out.width, out.height);
    }
    ctx.drawImage(srcCanvas, 0, 0, out.width, out.height);
    return out;
  };

  /**
   * Optimize canvas to target file size (KB) & dimensions & format.
   * Uses binary search over quality (for JPEG/WebP) and smart scale adjustment if needed.
   */
  Utils.optimizeImageExport = async function (sourceCanvas, options = {}) {
    const {
      width = sourceCanvas.width,
      height = sourceCanvas.height,
      format = 'image/png', // 'image/png' | 'image/jpeg' | 'image/webp'
      quality = 0.92,
      targetKB = 0, // 0 means no target limit
      backgroundColor = '#ffffff'
    } = options;

    const fillBg = format === 'image/jpeg' ? backgroundColor : null;
    let workingCanvas = Utils.resizeCanvas(sourceCanvas, width, height, fillBg);
    let finalMime = format;
    let usedQuality = quality;
    let usedScale = 1;

    let blob = await Utils.canvasToBlob(workingCanvas, finalMime, usedQuality);

    if (targetKB > 0 && blob.size > targetKB * 1024) {
      const targetBytes = targetKB * 1024;

      // For lossy formats (JPEG / WebP), binary search quality first
      if (finalMime === 'image/jpeg' || finalMime === 'image/webp') {
        let low = 0.08;
        let high = Math.min(0.98, quality);
        let bestBlob = null;
        let bestQ = low;

        for (let i = 0; i < 9; i++) {
          const mid = (low + high) / 2;
          const testBlob = await Utils.canvasToBlob(workingCanvas, finalMime, mid);
          if (testBlob.size <= targetBytes) {
            bestBlob = testBlob;
            bestQ = mid;
            low = mid;
          } else {
            high = mid;
          }
        }

        if (bestBlob) {
          blob = bestBlob;
          usedQuality = bestQ;
        } else {
          // Even at lowest quality, downscale slightly until under target
          usedQuality = 0.15;
          for (let scale = 0.88; scale >= 0.25; scale -= 0.08) {
            const scaled = Utils.resizeCanvas(
              sourceCanvas,
              Math.max(64, Math.round(width * scale)),
              Math.max(64, Math.round(height * scale)),
              fillBg
            );
            const testBlob = await Utils.canvasToBlob(scaled, finalMime, usedQuality);
            if (testBlob.size <= targetBytes || scale <= 0.3) {
              workingCanvas = scaled;
              blob = testBlob;
              usedScale = scale;
              break;
            }
          }
        }
      } else {
        // PNG is lossless: scale down smoothly until under targetBytes
        for (let scale = 0.9; scale >= 0.2; scale -= 0.07) {
          const scaled = Utils.resizeCanvas(
            sourceCanvas,
            Math.max(64, Math.round(width * scale)),
            Math.max(64, Math.round(height * scale)),
            null
          );
          const testBlob = await Utils.canvasToBlob(scaled, 'image/png', 1);
          workingCanvas = scaled;
          blob = testBlob;
          usedScale = scale;
          if (testBlob.size <= targetBytes) break;
        }
      }
    }

    return {
      blob,
      width: workingCanvas.width,
      height: workingCanvas.height,
      size: blob.size,
      quality: usedQuality,
      scale: usedScale,
      mimeType: finalMime
    };
  };

  /**
   * Pure-JS Print-Ready PDF Generator (1-page or 2-page Front+Back business card PDF)
   * Embeds JPEG streams directly with physical mm page sizing and optional crop marks.
   */
  Utils.generateCardPDF = async function (pages, opts = {}) {
    // pages: Array<{ canvas, widthMm, heightMm }>
    const { includeCropMarks = true, bleedMm = 3 } = opts;
    const MM_TO_PT = 72 / 25.4;

    const prepared = [];
    for (const p of pages) {
      const padMm = includeCropMarks ? bleedMm + 4 : 0;
      const totalWMm = p.widthMm + padMm * 2;
      const totalHMm = p.heightMm + padMm * 2;

      const pxPerMm = p.canvas.width / p.widthMm;
      const fullCanvas = document.createElement('canvas');
      fullCanvas.width = Math.round(totalWMm * pxPerMm);
      fullCanvas.height = Math.round(totalHMm * pxPerMm);
      const ctx = fullCanvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, fullCanvas.width, fullCanvas.height);

      const ox = Math.round(padMm * pxPerMm);
      const oy = Math.round(padMm * pxPerMm);
      ctx.drawImage(p.canvas, ox, oy, p.canvas.width, p.canvas.height);

      if (includeCropMarks) {
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = Math.max(1, Math.round(pxPerMm * 0.25));
        const len = Math.round(3.2 * pxPerMm);
        const gap = Math.round(1.2 * pxPerMm);
        const x1 = ox;
        const y1 = oy;
        const x2 = ox + p.canvas.width;
        const y2 = oy + p.canvas.height;
        const lines = [
          [x1 - gap - len, y1, x1 - gap, y1],
          [x1, y1 - gap - len, x1, y1 - gap],
          [x2 + gap, y1, x2 + gap + len, y1],
          [x2, y1 - gap - len, x2, y1 - gap],
          [x1 - gap - len, y2, x1 - gap, y2],
          [x1, y2 + gap, x1, y2 + gap + len],
          [x2 + gap, y2, x2 + gap + len, y2],
          [x2, y2 + gap, x2, y2 + gap + len]
        ];
        ctx.beginPath();
        for (const [ax, ay, bx, by] of lines) {
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
        }
        ctx.stroke();
      }

      const jpgBlob = await Utils.canvasToBlob(fullCanvas, 'image/jpeg', 0.96);
      const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
      prepared.push({
        jpgBytes,
        imgW: fullCanvas.width,
        imgH: fullCanvas.height,
        pageW: +(totalWMm * MM_TO_PT).toFixed(2),
        pageH: +(totalHMm * MM_TO_PT).toFixed(2)
      });
    }

    // Assemble PDF 1.4 binary
    const chunks = [];
    let offset = 0;
    const xref = [0]; // obj 0 free
    const enc = new TextEncoder();

    function pushStr(s) {
      const b = enc.encode(s);
      chunks.push(b);
      offset += b.length;
    }
    function pushBytes(b) {
      chunks.push(b);
      offset += b.length;
    }

    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    // Object numbering:
    // 1: Catalog
    // 2: Pages
    // For each page i (0..N-1):
    //   pageObj = 3 + i*3
    //   contentObj = 4 + i*3
    //   imageObj = 5 + i*3
    const pageObjIds = prepared.map((_, i) => 3 + i * 3);

    // 1: Catalog
    xref.push(offset);
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // 2: Pages
    xref.push(offset);
    pushStr(`2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${prepared.length} >>\nendobj\n`);

    prepared.forEach((p, i) => {
      const pageId = 3 + i * 3;
      const contentId = 4 + i * 3;
      const imgId = 5 + i * 3;

      // Page object
      xref.push(offset);
      pushStr(
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pageW} ${p.pageH}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
      );

      // Content stream
      const stream = `q\n${p.pageW} 0 0 ${p.pageH} 0 0 cm\n/Im0 Do\nQ\n`;
      xref.push(offset);
      pushStr(`${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}endstream\nendobj\n`);

      // Image XObject
      xref.push(offset);
      pushStr(
        `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.imgW} /Height ${p.imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpgBytes.length} >>\nstream\n`
      );
      pushBytes(p.jpgBytes);
      pushStr('\nendstream\nendobj\n');
    });

    const xrefStart = offset;
    pushStr(`xref\n0 ${xref.length}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < xref.length; i++) {
      pushStr(`${String(xref[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${xref.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

    return new Blob(chunks, { type: 'application/pdf' });
  };

  /**
   * Generate vCard (.vcf) string from card profile info
   */
  Utils.buildVCard = function (info) {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${info.name || ''}`,
      `N:${info.name || ''};;;;`,
      info.company ? `ORG:${info.company}` : '',
      info.title ? `TITLE:${info.title}` : '',
      info.phone ? `TEL;TYPE=CELL:${info.phone}` : '',
      info.email ? `EMAIL;TYPE=INTERNET:${info.email}` : '',
      info.website ? `URL:${info.website.startsWith('http') ? info.website : 'https://' + info.website}` : '',
      info.address ? `ADR;TYPE=WORK:;;${info.address};;;;` : '',
      info.tagline ? `NOTE:${info.tagline}` : '',
      'END:VCARD'
    ];
    return lines.filter(Boolean).join('\r\n');
  };

  /* ========================================================================
     Pure-JS Offline QR Code Generator (ISO/IEC 18004, Byte Mode, ECC Level L)
     Supports Versions 1 to 10 (up to 271 UTF-8 bytes) - genuinely scannable!
     ======================================================================== */
  const QR = (function () {
    // GF(256) with primitive polynomial 0x11d
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return EXP[LOG[a] + LOG[b]];
    }

    function rsGenPoly(degree) {
      let poly = [1];
      for (let i = 0; i < degree; i++) {
        const next = new Array(poly.length + 1).fill(0);
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], EXP[i]);
        }
        poly = next;
      }
      return poly;
    }

    function rsEncode(data, ecLen) {
      const gen = rsGenPoly(ecLen);
      const res = new Uint8Array(data.length + ecLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 1; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return res.slice(data.length);
    }

    // Version table for ECC Level L: [totalCodewords, ecPerBlock, blocksG1, dataG1, blocksG2, dataG2, alignCoords]
    const VERSIONS = [
      null,
      [26, 7, 1, 19, 0, 0, []],
      [44, 10, 1, 34, 0, 0, [6, 18]],
      [70, 15, 1, 55, 0, 0, [6, 22]],
      [100, 20, 1, 80, 0, 0, [6, 26]],
      [134, 26, 1, 108, 0, 0, [6, 30]],
      [172, 18, 2, 68, 0, 0, [6, 34]],
      [196, 20, 2, 78, 0, 0, [6, 22, 38]],
      [242, 24, 2, 97, 0, 0, [6, 24, 42]],
      [292, 30, 2, 116, 0, 0, [6, 26, 46]],
      [346, 18, 2, 68, 2, 69, [6, 28, 50]]
    ];

    function bchFormat(formatBits) {
      let d = formatBits << 10;
      for (let i = 4; i >= 0; i--) {
        if ((d >>> (i + 10)) & 1) d ^= 0x537 << i;
      }
      return ((formatBits << 10) | d) ^ 0x5412;
    }

    function bchVersion(ver) {
      let d = ver << 12;
      for (let i = 5; i >= 0; i--) {
        if ((d >>> (i + 12)) & 1) d ^= 0x1f25 << i;
      }
      return (ver << 12) | d;
    }

    function generate(text) {
      const bytes = Array.from(new TextEncoder().encode(text || 'https://cardcraft.studio'));
      let ver = 1;
      let spec = null;
      for (let v = 1; v < VERSIONS.length; v++) {
        const s = VERSIONS[v];
        const totalData = s[2] * s[3] + s[4] * s[5];
        const headerBits = 4 + (v <= 9 ? 8 : 16);
        const capBytes = Math.floor((totalData * 8 - headerBits) / 8);
        if (bytes.length <= capBytes) {
          ver = v;
          spec = s;
          break;
        }
      }
      if (!spec) {
        // Truncate safely to v10 capacity
        ver = 10;
        spec = VERSIONS[10];
        bytes.length = 270;
      }

      const totalDataCodewords = spec[2] * spec[3] + spec[4] * spec[5];
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
      };

      // Mode: Byte (0100)
      pushBits(0b0100, 4);
      pushBits(bytes.length, ver <= 9 ? 8 : 16);
      for (const b of bytes) pushBits(b, 8);

      // Terminator & padding
      const maxBits = totalDataCodewords * 8;
      for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const dataCodewords = [];
      for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
        dataCodewords.push(byte);
      }
      let padIdx = 0;
      const pads = [0xec, 0x11];
      while (dataCodewords.length < totalDataCodewords) {
        dataCodewords.push(pads[padIdx++ % 2]);
      }

      // Split into blocks and compute ECC
      const ecLen = spec[1];
      const blocks = [];
      const ecs = [];
      let pos = 0;
      for (let b = 0; b < spec[2]; b++) {
        const blk = dataCodewords.slice(pos, pos + spec[3]);
        pos += spec[3];
        blocks.push(blk);
        ecs.push(rsEncode(blk, ecLen));
      }
      for (let b = 0; b < spec[4]; b++) {
        const blk = dataCodewords.slice(pos, pos + spec[5]);
        pos += spec[5];
        blocks.push(blk);
        ecs.push(rsEncode(blk, ecLen));
      }

      // Interleave
      const codewords = [];
      const maxDataLen = Math.max(spec[3], spec[5]);
      for (let i = 0; i < maxDataLen; i++) {
        for (const blk of blocks) {
          if (i < blk.length) codewords.push(blk[i]);
        }
      }
      for (let i = 0; i < ecLen; i++) {
        for (const ec of ecs) codewords.push(ec[i]);
      }

      const size = ver * 4 + 17;
      const modules = Array.from({ length: size }, () => new Int8Array(size)); // 0 empty, 1 dark, -1 light
      const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

      const setFunc = (r, c, dark) => {
        if (r < 0 || r >= size || c < 0 || c >= size) return;
        modules[r][c] = dark ? 1 : -1;
        isFunc[r][c] = 1;
      };

      const drawFinder = (r, c) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const rr = r + dr;
            const cc = c + dc;
            if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
            const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            setFunc(rr, cc, inOuter && (onBorder || inCenter));
          }
        }
      };

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      // Alignment patterns
      const coords = spec[6];
      for (const ar of coords) {
        for (const ac of coords) {
          if ((ar === 6 && ac === 6) || (ar === 6 && ac === size - 7) || (ar === size - 7 && ac === 6)) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setFunc(ar + dr, ac + dc, dark);
            }
          }
        }
      }

      // Timing patterns
      for (let i = 8; i < size - 8; i++) {
        if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
        if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
      }

      // Dark module & reserve format areas
      setFunc(size - 8, 8, true);
      for (let i = 0; i < 9; i++) {
        if (!isFunc[8][i]) setFunc(8, i, false);
        if (!isFunc[i][8]) setFunc(i, 8, false);
      }
      for (let i = 0; i < 8; i++) {
        if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false);
        if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false);
      }

      // Version info for v >= 7
      if (ver >= 7) {
        const vBits = bchVersion(ver);
        for (let i = 0; i < 18; i++) {
          const dark = ((vBits >>> i) & 1) === 1;
          const r = Math.floor(i / 3);
          const c = size - 11 + (i % 3);
          setFunc(r, c, dark);
          setFunc(c, r, dark);
        }
      }

      // Place data bits with mask 0 ((r + c) % 2 === 0)
      const mask = 0;
      const allBits = [];
      for (const cw of codewords) {
        for (let b = 7; b >= 0; b--) allBits.push((cw >>> b) & 1);
      }
      let bitIdx = 0;
      let upward = true;
      for (let col = size - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (let step = 0; step < size; step++) {
          const row = upward ? size - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (!isFunc[row][c]) {
              let bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
              if ((row + c) % 2 === 0) bit ^= 1;
              modules[row][c] = bit ? 1 : -1;
            }
          }
        }
        upward = !upward;
      }

      // Format info (ECC Level L = 01, mask = 000 -> 01000 = 8)
      const fmt = bchFormat((0b01 << 3) | mask);
      for (let i = 0; i < 6; i++) setFunc(8, i, ((fmt >>> (14 - i)) & 1) === 1);
      setFunc(8, 7, ((fmt >>> 8) & 1) === 1);
      setFunc(8, 8, ((fmt >>> 7) & 1) === 1);
      setFunc(7, 8, ((fmt >>> 6) & 1) === 1);
      for (let i = 0; i < 6; i++) setFunc(5 - i, 8, ((fmt >>> (5 - i)) & 1) === 1);

      for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, ((fmt >>> i) & 1) === 1);
      for (let i = 0; i < 7; i++) setFunc(size - 1 - i, 8, ((fmt >>> (14 - i)) & 1) === 1);

      return { size, modules };
    }

    function drawToCanvas(ctx, text, x, y, w, h, fgColor = '#0f172a', bgColor = '#ffffff') {
      const qr = generate(text);
      const quiet = 2;
      const total = qr.size + quiet * 2;
      const cellW = w / total;
      const cellH = h / total;

      ctx.save();
      if (bgColor && bgColor !== 'transparent') {
        ctx.fillStyle = bgColor;
        ctx.fillRect(x, y, w, h);
      }
      ctx.fillStyle = fgColor;
      for (let r = 0; r < qr.size; r++) {
        for (let c = 0; c < qr.size; c++) {
          if (qr.modules[r][c] === 1) {
            ctx.fillRect(
              x + (c + quiet) * cellW,
              y + (r + quiet) * cellH,
              Math.ceil(cellW),
              Math.ceil(cellH)
            );
          }
        }
      }
      ctx.restore();
    }

    return { generate, drawToCanvas };
  })();

  Utils.QR = QR;
  CS.Utils = Utils;
})(window.CardStudio);
