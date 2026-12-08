/* ==========================================================================
   CardCraft Studio - Personal Logo Studio (Vector SVG Maker & Editor)
   ========================================================================== */

window.CardStudio = window.CardStudio || {};

(function (CS) {
  'use strict';

  const STORAGE_KEY = 'cardcraft_saved_logos_v1';

  const LogoStudio = {};

  LogoStudio.ICONS = [
    { id: 'sparkle', name: '스파클', path: 'M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z' },
    { id: 'diamond', name: '다이아', path: 'M12 2L21 9L12 22L3 9L12 2ZM12 5.2L6.6 9.4L12 17.5L17.4 9.4L12 5.2Z' },
    { id: 'hexagon', name: '헥사큐브', path: 'M12 2L20.5 7V17L12 22L3.5 17V7L12 2ZM12 4.3L5.5 8.1V15.9L12 19.7L18.5 15.9V8.1L12 4.3ZM12 7.5L16.5 10.1V15.3L12 17.9L7.5 15.3V10.1L12 7.5Z' },
    { id: 'crown', name: '크라운', path: 'M3 18L5 7L9.5 11.5L12 5L14.5 11.5L19 7L21 18H3ZM4 20H20V21.5H4V20Z' },
    { id: 'leaf', name: '리프', path: 'M20 4C12 4 6 8.5 5 17C4.8 18.8 6.2 20 8 19.8C16.5 18.8 21 12.8 20 4ZM8.5 16.5C10.5 13 13.5 10.5 17 8.5C14.2 11.5 11.8 14 9.8 17.2L8.5 16.5Z' },
    { id: 'mountain', name: '피크', path: 'M2 19L9 6L13.5 13.5L16.5 9L22 19H2ZM9 9.8L5.3 17H12.7L9 9.8Z' },
    { id: 'bolt', name: '볼트', path: 'M13.5 2L4 13.5H11.2L10.2 22L20 10.2H12.8L13.5 2Z' },
    { id: 'shield', name: '실드', path: 'M12 2L20 5.5V11.5C20 16.7 16.6 20.6 12 22C7.4 20.6 4 16.7 4 11.5V5.5L12 2ZM12 4.5L6.2 7V11.5C6.2 15.4 8.7 18.5 12 19.7C15.3 18.5 17.8 15.4 17.8 11.5V7L12 4.5Z' },
    { id: 'compass', name: '나침반', path: 'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2ZM12 4.2A7.8 7.8 0 1 1 12 19.8A7.8 7.8 0 1 1 12 4.2ZM15.8 8.2L13.5 13.5L8.2 15.8L10.5 10.5L15.8 8.2Z' },
    { id: 'pen', name: '펜촉', path: 'M12 2L19 13L14.5 21H9.5L5 13L12 2ZM12 6.5L8 13L10.8 18.5H13.2L16 13L12 6.5ZM12 10.5A1.5 1.5 0 1 0 12 13.5A1.5 1.5 0 1 0 12 10.5Z' },
    { id: 'rocket', name: '로켓', path: 'M12 2C15.5 4.8 17 8.8 17 13L20 16L17 17L15 20L12 17.5L9 20L7 17L4 16L7 13C7 8.8 8.5 4.8 12 2ZM12 7.5A2 2 0 1 0 12 11.5A2 2 0 1 0 12 7.5Z' },
    { id: 'code', name: '코드', path: 'M8.5 7L3 12L8.5 17L10 15.5L6.2 12L10 8.5L8.5 7ZM15.5 7L14 8.5L17.8 12L14 15.5L15.5 17L21 12L15.5 7ZM13.2 5L10.2 19H12.2L15.2 5H13.2Z' },
    { id: 'building', name: '아키텍처', path: 'M4 21V6L12 2L20 6V21H14V15H10V21H4ZM7 9V11H9V9H7ZM11 9V11H13V9H11ZM15 9V11H17V9H15ZM7 13V15H9V13H7ZM15 13V15H17V13H15Z' },
    { id: 'camera', name: '카메라', path: 'M4 7H7.2L9 4.5H15L16.8 7H20A2 2 0 0 1 22 9V18A2 2 0 0 1 20 20H4A2 2 0 0 1 2 18V9A2 2 0 0 1 4 7ZM12 9.5A4 4 0 1 0 12 17.5A4 4 0 1 0 12 9.5ZM12 11.5A2 2 0 1 1 12 15.5A2 2 0 1 1 12 11.5Z' },
    { id: 'wave', name: '웨이브', path: 'M2 10C4.5 6.5 7.5 6.5 10 10C12.5 13.5 15.5 13.5 18 10C19.5 8 20.8 7.5 22 8V11.2C20.5 11 19.5 12 18 13.5C15.5 16.5 12.5 16.5 10 13.5C7.5 10.5 4.5 10.5 2 13.5V10ZM2 15.5C4.5 12.5 7.5 12.5 10 15.5C12.5 18.5 15.5 18.5 18 15.5C19.5 14 20.8 13.5 22 14V17.2C20.5 17 19.5 18 18 19.5C15.5 22 12.5 22 10 19.5C7.5 17 4.5 17 2 19.5V15.5Z' },
    { id: 'infinity', name: '인피니티', path: 'M7 7C3.8 7 2 9.4 2 12C2 14.6 3.8 17 7 17C9.6 17 11.2 15 12 13.6C12.8 15 14.4 17 17 17C20.2 17 22 14.6 22 12C22 9.4 20.2 7 17 7C14.4 7 12.8 9 12 10.4C11.2 9 9.6 7 7 7ZM7 9.5C8.5 9.5 9.8 10.8 10.6 12C9.8 13.2 8.5 14.5 7 14.5C5.4 14.5 4.5 13.4 4.5 12C4.5 10.6 5.4 9.5 7 9.5ZM17 9.5C18.6 9.5 19.5 10.6 19.5 12C19.5 13.4 18.6 14.5 17 14.5C15.5 14.5 14.2 13.2 13.4 12C14.2 10.8 15.5 9.5 17 9.5Z' },
    { id: 'sun', name: '선버스트', path: 'M12 7A5 5 0 1 0 12 17A5 5 0 1 0 12 7ZM11 2H13V5H11V2ZM11 19H13V22H11V19ZM2 11H5V13H2V11ZM19 11H22V13H19V11ZM4.9 4.9L7.1 7.1L5.7 8.5L3.5 6.3L4.9 4.9ZM18.3 15.5L20.5 17.7L19.1 19.1L16.9 16.9L18.3 15.5ZM19.1 4.9L20.5 6.3L18.3 8.5L16.9 7.1L19.1 4.9ZM5.7 15.5L7.1 16.9L4.9 19.1L3.5 17.7L5.7 15.5Z' },
    { id: 'heart', name: '하트', path: 'M12 20.5L10.6 19.2C5.4 14.5 2 11.4 2 7.7C2 4.6 4.4 2.5 7.4 2.5C9.2 2.5 10.9 3.4 12 4.8C13.1 3.4 14.8 2.5 16.6 2.5C19.6 2.5 22 4.6 22 7.7C22 11.4 18.6 14.5 13.4 19.2L12 20.5Z' },
    { id: 'star', name: '스타', path: 'M12 2L15.1 8.3L22 9.3L17 14.1L18.2 21L12 17.7L5.8 21L7 14.1L2 9.3L8.9 8.3L12 2Z' },
    { id: 'bars', name: '모던 바', path: 'M4 18V11H7.5V18H4ZM10.2 18V6H13.8V18H10.2ZM16.5 18V13H20V18H16.5ZM3 20H21V21.5H3V20Z' },
    { id: 'globe', name: '글로벌', path: 'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2ZM12 4C13.5 4 14.9 6.7 15.3 11H8.7C9.1 6.7 10.5 4 12 4ZM6.7 11C7 7.8 8 5.4 9.5 4.4C6.5 5.4 4.3 8 4.1 11H6.7ZM4.1 13C4.3 16 6.5 18.6 9.5 19.6C8 18.6 7 16.2 6.7 13H4.1ZM12 20C10.5 20 9.1 17.3 8.7 13H15.3C14.9 17.3 13.5 20 12 20ZM14.5 19.6C17.5 18.6 19.7 16 19.9 13H17.3C17 16.2 16 18.6 14.5 19.6ZM17.3 11H19.9C19.7 8 17.5 5.4 14.5 4.4C16 5.4 17 7.8 17.3 11Z' },
    { id: 'wing', name: '윙/버드', path: 'M3 18C6 10 13 5 21 4C18 8 15.5 10.5 12 12C15 12 17.5 11.2 19.5 10C17 14 13.5 16.5 9 17.5C11.5 17.8 14 17.4 16 16.5C12.5 19.5 7.5 20 3 18Z' },
    { id: 'coffee', name: '스튜디오 컵', path: 'M4 8H16V14A5 5 0 0 1 11 19H9A5 5 0 0 1 4 14V8ZM16 9.5H18A2.5 2.5 0 0 1 18 14.5H16V12.7H18A0.8 0.8 0 0 0 18 11.2H16V9.5ZM3 20.5H17V22H3V20.5ZM7 4H8.6V6.5H7V4ZM11 3H12.6V6.5H11V3Z' },
    { id: 'rings', name: '더블 링', path: 'M9 6A6 6 0 1 0 9 18A6 6 0 1 0 9 6ZM9 8.2A3.8 3.8 0 1 1 9 15.8A3.8 3.8 0 1 1 9 8.2ZM15 6A6 6 0 1 0 15 18A6 6 0 1 0 15 6ZM15 8.2A3.8 3.8 0 1 1 15 15.8A3.8 3.8 0 1 1 15 8.2Z' }
  ];

  LogoStudio.FRAMES = [
    { id: 'none', name: '없음' },
    { id: 'circle-outline', name: '원형 테두리' },
    { id: 'circle-fill', name: '원형 채움' },
    { id: 'rounded-outline', name: '둥근 테두리' },
    { id: 'rounded-fill', name: '둥근 사각 채움' },
    { id: 'hex-outline', name: '육각 테두리' },
    { id: 'hex-fill', name: '육각 채움' },
    { id: 'diamond-outline', name: '다이아 테두리' },
    { id: 'double-ring', name: '이중 링' }
  ];

  LogoStudio.PRESETS = [
    {
      name: '인디고 스파클',
      config: {
        mode: 'symbol-text',
        layout: 'left',
        iconId: 'sparkle',
        brandText: 'STUDIO J',
        subText: 'CREATIVE LAB',
        initials: 'SJ',
        frame: 'rounded-fill',
        primaryColor: '#4f46e5',
        secondaryColor: '#06b6d4',
        useGradient: true,
        gradientAngle: 135,
        textColor: '#0f172a',
        subTextColor: '#64748b',
        iconColor: '#ffffff',
        bgMode: 'transparent',
        bgColor: '#ffffff',
        bgColor2: '#f1f5f9',
        iconSize: 48,
        iconRotation: 0,
        fontFamily: "'Montserrat', 'Pretendard', sans-serif",
        fontSize: 38,
        subFontSize: 13,
        letterSpacing: 3,
        gap: 20,
        frameStroke: 4,
        borderRadius: 24,
        shadow: true
      }
    },
    {
      name: '골드 럭셔리 모노그램',
      config: {
        mode: 'monogram',
        layout: 'top',
        iconId: 'crown',
        brandText: 'AURELIA',
        subText: 'ATELIER',
        initials: 'AL',
        frame: 'double-ring',
        primaryColor: '#d4af37',
        secondaryColor: '#f5e08e',
        useGradient: true,
        gradientAngle: 120,
        textColor: '#d4af37',
        subTextColor: '#a89060',
        iconColor: '#d4af37',
        bgMode: 'solid',
        bgColor: '#111827',
        bgColor2: '#1f2937',
        iconSize: 54,
        iconRotation: 0,
        fontFamily: "'Playfair Display', 'Noto Serif KR', serif",
        fontSize: 42,
        subFontSize: 12,
        letterSpacing: 6,
        gap: 14,
        frameStroke: 3,
        borderRadius: 28,
        shadow: false
      }
    },
    {
      name: '에메랄드 리프',
      config: {
        mode: 'symbol-text',
        layout: 'top',
        iconId: 'leaf',
        brandText: 'VERDANT',
        subText: 'NATURAL DESIGN',
        initials: 'VD',
        frame: 'circle-fill',
        primaryColor: '#059669',
        secondaryColor: '#34d399',
        useGradient: true,
        gradientAngle: 145,
        textColor: '#064e3b',
        subTextColor: '#047857',
        iconColor: '#ffffff',
        bgMode: 'transparent',
        bgColor: '#ecfdf5',
        bgColor2: '#d1fae5',
        iconSize: 52,
        iconRotation: 0,
        fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
        fontSize: 34,
        subFontSize: 12,
        letterSpacing: 4,
        gap: 16,
        frameStroke: 4,
        borderRadius: 24,
        shadow: true
      }
    },
    {
      name: '테크 헥사 엠블럼',
      config: {
        mode: 'symbol-only',
        layout: 'top',
        iconId: 'hexagon',
        brandText: 'NEXUS',
        subText: 'AI SYSTEMS',
        initials: 'NX',
        frame: 'hex-fill',
        primaryColor: '#0f172a',
        secondaryColor: '#3b82f6',
        useGradient: true,
        gradientAngle: 135,
        textColor: '#0f172a',
        subTextColor: '#64748b',
        iconColor: '#38bdf8',
        bgMode: 'transparent',
        bgColor: '#ffffff',
        bgColor2: '#e2e8f0',
        iconSize: 72,
        iconRotation: 0,
        fontFamily: "'Space Grotesk', 'Pretendard', sans-serif",
        fontSize: 36,
        subFontSize: 12,
        letterSpacing: 4,
        gap: 16,
        frameStroke: 4,
        borderRadius: 24,
        shadow: true
      }
    },
    {
      name: '코랄 크리에이티브',
      config: {
        mode: 'symbol-text',
        layout: 'left',
        iconId: 'pen',
        brandText: 'MINDWORKS',
        subText: 'BRANDING STUDIO',
        initials: 'MW',
        frame: 'circle-outline',
        primaryColor: '#f43f5e',
        secondaryColor: '#fb923c',
        useGradient: true,
        gradientAngle: 135,
        textColor: '#1e293b',
        subTextColor: '#64748b',
        iconColor: '#f43f5e',
        bgMode: 'transparent',
        bgColor: '#fff1f2',
        bgColor2: '#ffe4e6',
        iconSize: 46,
        iconRotation: 0,
        fontFamily: "'Montserrat', 'Pretendard', sans-serif",
        fontSize: 34,
        subFontSize: 12,
        letterSpacing: 2,
        gap: 18,
        frameStroke: 5,
        borderRadius: 24,
        shadow: false
      }
    }
  ];

  LogoStudio.defaultConfig = function () {
    return CS.Utils.clone(LogoStudio.PRESETS[0].config);
  };

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexPoints(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function angleToGradCoords(deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const x1 = 50 - Math.cos(rad) * 50;
    const y1 = 50 - Math.sin(rad) * 50;
    const x2 = 50 + Math.cos(rad) * 50;
    const y2 = 50 + Math.sin(rad) * 50;
    return {
      x1: `${x1.toFixed(1)}%`,
      y1: `${y1.toFixed(1)}%`,
      x2: `${x2.toFixed(1)}%`,
      y2: `${y2.toFixed(1)}%`
    };
  }

  /**
   * Builds a clean, standalone SVG string for any logo configuration.
   */
  LogoStudio.buildSVG = function (cfg, width = 520, height = 320) {
    const c = Object.assign(LogoStudio.defaultConfig(), cfg || {});
    const icon = LogoStudio.ICONS.find((i) => i.id === c.iconId) || LogoStudio.ICONS[0];
    const gCoords = angleToGradCoords(c.gradientAngle || 135);
    const fillPaint = c.useGradient ? 'url(#brandGrad)' : c.primaryColor;

    const defs = [
      `<linearGradient id="brandGrad" x1="${gCoords.x1}" y1="${gCoords.y1}" x2="${gCoords.x2}" y2="${gCoords.y2}">`,
      `<stop offset="0%" stop-color="${c.primaryColor}"/>`,
      `<stop offset="100%" stop-color="${c.secondaryColor}"/>`,
      `</linearGradient>`,
      `<linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">`,
      `<stop offset="0%" stop-color="${c.bgColor}"/>`,
      `<stop offset="100%" stop-color="${c.bgColor2 || c.bgColor}"/>`,
      `</linearGradient>`
    ];
    if (c.shadow) {
      defs.push(
        `<filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">`,
        `<feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.18"/>`,
        `</filter>`
      );
    }

    let bgSvg = '';
    if (c.bgMode === 'solid') {
      bgSvg = `<rect x="0" y="0" width="${width}" height="${height}" rx="${c.borderRadius || 0}" fill="${c.bgColor}"/>`;
    } else if (c.bgMode === 'gradient') {
      bgSvg = `<rect x="0" y="0" width="${width}" height="${height}" rx="${c.borderRadius || 0}" fill="url(#bgGrad)"/>`;
    }

    const filterAttr = c.shadow ? ' filter="url(#softShadow)"' : '';
    const iconBoxSize = Math.max(44, (c.iconSize || 50) * 1.9);
    const gap = c.gap ?? 18;
    const hasSub = !!(c.subText && c.subText.trim());
    const mainFontSize = c.fontSize || 36;
    const subFontSize = c.subFontSize || 13;

    // Render Emblem (Frame + Icon OR Monogram initials)
    function renderEmblem(cx, cy, boxSize) {
      const r = boxSize / 2;
      const strokeW = c.frameStroke || 4;
      let frameSvg = '';
      const isFilledFrame = c.frame.endsWith('-fill');

      if (c.frame === 'circle-outline') {
        frameSvg = `<circle cx="${cx}" cy="${cy}" r="${r - strokeW}" fill="none" stroke="${fillPaint}" stroke-width="${strokeW}"/>`;
      } else if (c.frame === 'circle-fill') {
        frameSvg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillPaint}"/>`;
      } else if (c.frame === 'rounded-outline') {
        const rad = Math.min(r * 0.42, c.borderRadius || 20);
        frameSvg = `<rect x="${cx - r + strokeW / 2}" y="${cy - r + strokeW / 2}" width="${boxSize - strokeW}" height="${boxSize - strokeW}" rx="${rad}" fill="none" stroke="${fillPaint}" stroke-width="${strokeW}"/>`;
      } else if (c.frame === 'rounded-fill') {
        const rad = Math.min(r * 0.45, c.borderRadius || 22);
        frameSvg = `<rect x="${cx - r}" y="${cy - r}" width="${boxSize}" height="${boxSize}" rx="${rad}" fill="${fillPaint}"/>`;
      } else if (c.frame === 'hex-outline') {
        frameSvg = `<polygon points="${hexPoints(cx, cy, r - strokeW)}" fill="none" stroke="${fillPaint}" stroke-width="${strokeW}" stroke-linejoin="round"/>`;
      } else if (c.frame === 'hex-fill') {
        frameSvg = `<polygon points="${hexPoints(cx, cy, r)}" fill="${fillPaint}" stroke-linejoin="round"/>`;
      } else if (c.frame === 'diamond-outline') {
        const d = r - strokeW;
        frameSvg = `<polygon points="${cx},${cy - d} ${cx + d},${cy} ${cx},${cy + d} ${cx - d},${cy}" fill="none" stroke="${fillPaint}" stroke-width="${strokeW}" stroke-linejoin="round"/>`;
      } else if (c.frame === 'double-ring') {
        frameSvg = `<circle cx="${cx}" cy="${cy}" r="${r - strokeW}" fill="none" stroke="${fillPaint}" stroke-width="${strokeW}"/>` +
          `<circle cx="${cx}" cy="${cy}" r="${r - strokeW * 2.6}" fill="none" stroke="${fillPaint}" stroke-width="${Math.max(1.5, strokeW * 0.45)}" stroke-opacity="0.7"/>`;
      }

      let innerSvg = '';
      if (c.mode === 'monogram') {
        const monoText = escapeXml((c.initials || 'CC').slice(0, 3));
        const monoSize = Math.round(boxSize * (monoText.length > 2 ? 0.34 : 0.44));
        const monoFill = isFilledFrame ? (c.iconColor || '#ffffff') : fillPaint;
        innerSvg = `<text x="${cx}" y="${cy + monoSize * 0.35}" text-anchor="middle" font-family="${escapeXml(c.fontFamily)}" font-size="${monoSize}" font-weight="700" letter-spacing="2" fill="${monoFill}">${monoText}</text>`;
      } else {
        const glyphSize = isFilledFrame ? boxSize * 0.56 : boxSize * 0.64;
        const scale = glyphSize / 24;
        const glyphFill = isFilledFrame ? (c.iconColor || '#ffffff') : (c.frame === 'none' ? fillPaint : c.iconColor || fillPaint);
        innerSvg = `<g transform="translate(${cx},${cy}) rotate(${c.iconRotation || 0}) scale(${scale.toFixed(3)}) translate(-12,-12)">` +
          `<path d="${icon.path}" fill="${glyphFill}"/>` +
          `</g>`;
      }

      return `<g${filterAttr}>${frameSvg}${innerSvg}</g>`;
    }

    function renderTextBlock(tx, ty, anchor = 'middle') {
      const brand = escapeXml(c.brandText || 'BRAND');
      const sub = escapeXml(c.subText || '');
      const textFill = c.mode === 'wordmark' && c.useGradient ? fillPaint : (c.textColor || '#0f172a');
      let out = `<text x="${tx}" y="${ty}" text-anchor="${anchor}" font-family="${escapeXml(c.fontFamily)}" font-size="${mainFontSize}" font-weight="700" letter-spacing="${c.letterSpacing || 0}" fill="${textFill}">${brand}</text>`;
      if (hasSub) {
        out += `<text x="${tx}" y="${ty + subFontSize + 10}" text-anchor="${anchor}" font-family="${escapeXml(c.fontFamily)}" font-size="${subFontSize}" font-weight="500" letter-spacing="${Math.max(1, (c.letterSpacing || 0) * 0.8)}" fill="${c.subTextColor || '#64748b'}">${sub}</text>`;
      }
      return out;
    }

    let contentSvg = '';
    const cx = width / 2;
    const cy = height / 2;

    if (c.mode === 'symbol-only') {
      contentSvg = renderEmblem(cx, cy, Math.min(width, height) * 0.62 * ((c.iconSize || 50) / 55));
    } else if (c.mode === 'wordmark') {
      const ty = hasSub ? cy + mainFontSize * 0.12 : cy + mainFontSize * 0.34;
      contentSvg = `<g${filterAttr}>${renderTextBlock(cx, ty, 'middle')}</g>`;
    } else {
      // symbol-text or monogram with brand text
      if (c.layout === 'left' || c.layout === 'right') {
        const estTextW = Math.max(80, (c.brandText || '').length * mainFontSize * 0.68);
        const totalW = iconBoxSize + gap + estTextW;
        const startX = Math.max(24, (width - totalW) / 2);
        if (c.layout === 'left') {
          const ex = startX + iconBoxSize / 2;
          const tx = startX + iconBoxSize + gap;
          const ty = hasSub ? cy + mainFontSize * 0.1 : cy + mainFontSize * 0.34;
          contentSvg = renderEmblem(ex, cy, iconBoxSize) + renderTextBlock(tx, ty, 'start');
        } else {
          const tx = startX + estTextW;
          const ex = tx + gap + iconBoxSize / 2;
          const ty = hasSub ? cy + mainFontSize * 0.1 : cy + mainFontSize * 0.34;
          contentSvg = renderTextBlock(tx, ty, 'end') + renderEmblem(ex, cy, iconBoxSize);
        }
      } else if (c.layout === 'bottom') {
        const textH = mainFontSize + (hasSub ? subFontSize + 12 : 0);
        const totalH = iconBoxSize + gap + textH;
        const topY = (height - totalH) / 2;
        const ty = topY + mainFontSize * 0.85;
        const ey = topY + textH + gap + iconBoxSize / 2;
        contentSvg = renderTextBlock(cx, ty, 'middle') + renderEmblem(cx, ey, iconBoxSize);
      } else {
        // top (default)
        const textH = mainFontSize + (hasSub ? subFontSize + 12 : 0);
        const totalH = iconBoxSize + gap + textH;
        const topY = (height - totalH) / 2;
        const ey = topY + iconBoxSize / 2;
        const ty = topY + iconBoxSize + gap + mainFontSize * 0.82;
        contentSvg = renderEmblem(cx, ey, iconBoxSize) + renderTextBlock(cx, ty, 'middle');
      }
    }

    return [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<defs>${defs.join('')}</defs>`,
      bgSvg,
      contentSvg,
      `</svg>`
    ].join('');
  };

  LogoStudio.svgToDataURL = function (svgStr) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  };

  LogoStudio.renderToCanvas = function (cfg, width = 1024, height = 640) {
    return new Promise((resolve, reject) => {
      const aspectW = 520;
      const aspectH = Math.max(160, Math.round((height / Math.max(1, width)) * 520));
      const svg = LogoStudio.buildSVG(cfg, aspectW, aspectH);
      const url = LogoStudio.svgToDataURL(svg);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);
        resolve({ canvas, svg, dataUrl: url });
      };
      img.onerror = reject;
      img.src = url;
    });
  };

  // Saved Logos Library (localStorage)
  LogoStudio.getSavedLogos = function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  };

  LogoStudio.saveLogo = function (name, config, existingId = null) {
    const list = LogoStudio.getSavedLogos();
    const now = new Date().toISOString();
    if (existingId) {
      const idx = list.findIndex((item) => item.id === existingId);
      if (idx >= 0) {
        list[idx] = {
          ...list[idx],
          name: name || list[idx].name,
          config: CS.Utils.clone(config),
          updatedAt: now
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        return list[idx];
      }
    }
    const item = {
      id: CS.Utils.uid('logo'),
      name: name || config.brandText || '내 로고',
      config: CS.Utils.clone(config),
      updatedAt: now
    };
    list.unshift(item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
    return item;
  };

  LogoStudio.deleteLogo = function (id) {
    const list = LogoStudio.getSavedLogos().filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return list;
  };

  CS.LogoStudio = LogoStudio;
})(window.CardStudio);
