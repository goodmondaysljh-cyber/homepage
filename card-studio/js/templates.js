/* ==========================================================================
   CardCraft Studio - Designer Business Card Templates (Front & Back)
   Logical canvas dimensions:
     - Horizontal (90x50mm): 900 x 500
     - Vertical   (50x90mm): 500 x 900
   ========================================================================== */

window.CardStudio = window.CardStudio || {};

(function (CS) {
  'use strict';

  const Templates = {};

  Templates.DEFAULT_PROFILE = {
    name: '김서연',
    engName: 'SEOYEON KIM',
    title: '크리에이티브 디렉터 / 대표',
    company: '스튜디오 온 (STUDIO ON)',
    phone: '010-2345-6789',
    email: 'hello@studio-on.kr',
    website: 'www.studio-on.kr',
    address: '서울특별시 강남구 테헤란로 123, 8층',
    tagline: '브랜드의 가치를 디자인으로 완성합니다'
  };

  function makeLogoEl(presetIdx, x, y, w, h, override = {}) {
    const baseCfg = CS.Utils.clone(CS.LogoStudio.PRESETS[presetIdx]?.config || CS.LogoStudio.defaultConfig());
    const cfg = Object.assign(baseCfg, override);
    const svg = CS.LogoStudio.buildSVG(cfg, 420, 260);
    return {
      id: CS.Utils.uid('logo'),
      type: 'logo',
      name: '개인 로고',
      x,
      y,
      w,
      h,
      rotation: 0,
      opacity: 1,
      locked: false,
      hidden: false,
      logoConfig: cfg,
      src: CS.LogoStudio.svgToDataURL(svg)
    };
  }

  function makeText(opts) {
    return Object.assign(
      {
        id: CS.Utils.uid('txt'),
        type: 'text',
        name: opts.label || opts.field || '텍스트',
        field: null,
        text: '텍스트',
        x: 60,
        y: 60,
        w: 360,
        h: 44,
        rotation: 0,
        opacity: 1,
        locked: false,
        hidden: false,
        fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
        fontSize: 22,
        fontWeight: '600',
        color: '#0f172a',
        align: 'left',
        letterSpacing: 0,
        lineHeight: 1.35
      },
      opts
    );
  }

  function makeShape(opts) {
    return Object.assign(
      {
        id: CS.Utils.uid('shp'),
        type: 'shape',
        name: opts.label || '도형',
        shapeKind: 'rect', // 'rect' | 'circle' | 'line' | 'rounded'
        x: 0,
        y: 0,
        w: 100,
        h: 100,
        rotation: 0,
        opacity: 1,
        locked: false,
        hidden: false,
        fill: '#4f46e5',
        stroke: 'transparent',
        strokeWidth: 0,
        borderRadius: 0
      },
      opts
    );
  }

  function makeQR(opts) {
    return Object.assign(
      {
        id: CS.Utils.uid('qr'),
        type: 'qr',
        name: 'QR 코드',
        x: 730,
        y: 330,
        w: 112,
        h: 112,
        rotation: 0,
        opacity: 1,
        locked: false,
        hidden: false,
        qrMode: 'vcard', // 'vcard' | 'url' | 'custom'
        qrValue: '',
        fgColor: '#0f172a',
        bgColor: '#ffffff',
        borderRadius: 10
      },
      opts
    );
  }

  // Create a crisp procedural abstract sample image for the Photo Split template (never taints canvas)
  Templates.createSamplePhotoDataUrl = function (palette = ['#4f46e5', '#06b6d4', '#f8fafc']) {
    const c = document.createElement('canvas');
    c.width = 480;
    c.height = 480;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 480, 480);
    g.addColorStop(0, palette[0]);
    g.addColorStop(1, palette[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 480, 480);

    // Abstract geometric silhouette artwork
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.arc(340, 130, 140, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.arc(160, 340, 165, 0, Math.PI * 2);
    ctx.fill();

    // Minimal studio mountain/wave graphic
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.beginPath();
    ctx.moveTo(0, 390);
    ctx.quadraticCurveTo(140, 260, 260, 340);
    ctx.quadraticCurveTo(380, 420, 480, 300);
    ctx.lineTo(480, 480);
    ctx.lineTo(0, 480);
    ctx.closePath();
    ctx.fill();

    return c.toDataURL('image/png');
  };

  Templates.LIST = [
    {
      id: 'modern-minimal',
      name: '모던 미니멀 화이트',
      category: '비즈니스',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#ffffff', '#4f46e5', '#0f172a'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'solid', color1: '#ffffff', color2: '#f8fafc', angle: 135 },
            elements: [
              makeShape({ label: '좌측 포인트 바', shapeKind: 'rect', x: 0, y: 0, w: 14, h: 500, fill: '#4f46e5' }),
              makeLogoEl(0, 62, 46, 210, 74, { brandText: 'STUDIO ON', subText: 'CREATIVE LAB', textColor: '#0f172a' }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 64, y: 174, w: 360, h: 54, fontSize: 40, fontWeight: '700', color: '#0f172a', letterSpacing: 3 }),
              makeText({ label: '영문명', field: 'engName', text: p.engName, x: 248, y: 192, w: 260, h: 28, fontSize: 15, fontWeight: '600', color: '#6366f1', letterSpacing: 2 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 64, y: 234, w: 420, h: 32, fontSize: 18, fontWeight: '500', color: '#475569' }),
              makeShape({ label: '구분선', shapeKind: 'rect', x: 64, y: 286, w: 460, h: 2, fill: '#e2e8f0' }),
              makeText({ label: '전화번호', field: 'phone', text: `M.  ${p.phone}`, x: 64, y: 312, w: 420, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '이메일', field: 'email', text: `E.  ${p.email}`, x: 64, y: 344, w: 420, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '웹사이트', field: 'website', text: `W.  ${p.website}`, x: 64, y: 376, w: 420, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '주소', field: 'address', text: `A.  ${p.address}`, x: 64, y: 410, w: 540, h: 28, fontSize: 14, fontWeight: '400', color: '#64748b' }),
              makeQR({ x: 726, y: 326, w: 118, h: 118, fgColor: '#1e293b', bgColor: '#f8fafc' })
            ]
          },
          back: {
            background: { type: 'gradient', color1: '#4f46e5', color2: '#1e1b4b', angle: 135 },
            elements: [
              makeShape({ label: '장식 원', shapeKind: 'circle', x: 680, y: -90, w: 300, h: 300, fill: '#ffffff', opacity: 0.08 }),
              makeLogoEl(0, 290, 150, 320, 130, {
                layout: 'top',
                brandText: 'STUDIO ON',
                subText: 'CREATIVE LAB',
                textColor: '#ffffff',
                subTextColor: '#c7d2fe',
                primaryColor: '#ffffff',
                secondaryColor: '#38bdf8',
                iconColor: '#1e1b4b',
                frame: 'rounded-fill'
              }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 320, w: 600, h: 36, fontSize: 18, fontWeight: '400', color: '#e0e7ff', align: 'center', letterSpacing: 1 }),
              makeText({ label: '웹사이트', field: 'website', text: p.website, x: 250, y: 412, w: 400, h: 28, fontSize: 14, fontWeight: '500', color: '#a5b4fc', align: 'center', letterSpacing: 2 })
            ]
          }
        };
      }
    },

    {
      id: 'luxury-dark-gold',
      name: '럭셔리 다크 골드',
      category: '프리미엄',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#0f172a', '#d4af37', '#f8fafc'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'gradient', color1: '#0b0f19', color2: '#181f2e', angle: 130 },
            elements: [
              makeShape({ label: '골드 외곽선', shapeKind: 'rect', x: 24, y: 24, w: 852, h: 452, fill: 'transparent', stroke: '#d4af37', strokeWidth: 1.5, opacity: 0.65 }),
              makeLogoEl(1, 58, 52, 136, 136, { mode: 'monogram', layout: 'top', initials: 'SO', brandText: '', subText: '', bgMode: 'transparent', frame: 'double-ring' }),
              makeText({ label: '회사명', field: 'company', text: p.company, x: 540, y: 60, w: 300, h: 30, fontSize: 15, fontWeight: '600', color: '#d4af37', align: 'right', letterSpacing: 2 }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 64, y: 230, w: 380, h: 52, fontFamily: "'Noto Serif KR', serif", fontSize: 38, fontWeight: '700', color: '#f8fafc', letterSpacing: 6 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 64, y: 288, w: 420, h: 30, fontSize: 16, fontWeight: '400', color: '#d4af37', letterSpacing: 1 }),
              makeShape({ label: '골드 라인', shapeKind: 'rect', x: 64, y: 334, w: 120, h: 2, fill: '#d4af37' }),
              makeText({ label: '전화번호', field: 'phone', text: `T. ${p.phone}`, x: 64, y: 360, w: 380, h: 26, fontSize: 15, fontWeight: '400', color: '#cbd5e1' }),
              makeText({ label: '이메일', field: 'email', text: `E. ${p.email}`, x: 64, y: 390, w: 380, h: 26, fontSize: 15, fontWeight: '400', color: '#cbd5e1' }),
              makeText({ label: '주소', field: 'address', text: p.address, x: 420, y: 416, w: 420, h: 26, fontSize: 13, fontWeight: '400', color: '#94a3b8', align: 'right' }),
              makeQR({ x: 734, y: 274, w: 106, h: 106, fgColor: '#0b0f19', bgColor: '#f5e6b3' })
            ]
          },
          back: {
            background: { type: 'gradient', color1: '#141923', color2: '#090d16', angle: 145 },
            elements: [
              makeShape({ label: '골드 테두리', shapeKind: 'rect', x: 30, y: 30, w: 840, h: 440, fill: 'transparent', stroke: '#d4af37', strokeWidth: 2, opacity: 0.7 }),
              makeLogoEl(1, 310, 128, 280, 180, { mode: 'monogram', layout: 'top', initials: 'SO', brandText: 'STUDIO ON', subText: 'EXCLUSIVE DESIGN', bgMode: 'transparent' }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 344, w: 600, h: 32, fontFamily: "'Noto Serif KR', serif", fontSize: 16, fontWeight: '400', color: '#e2c97e', align: 'center', letterSpacing: 2 })
            ]
          }
        };
      }
    },

    {
      id: 'photo-split',
      name: '포토 스플릿 포트폴리오',
      category: '사진 특화',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#0f172a', '#06b6d4', '#ffffff'],
      build(p) {
        const sampleSrc = Templates.createSamplePhotoDataUrl(['#4f46e5', '#06b6d4', '#f8fafc']);
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'solid', color1: '#ffffff', color2: '#f1f5f9', angle: 135 },
            elements: [
              {
                id: CS.Utils.uid('photo'),
                type: 'photo',
                name: '리스타일 사진',
                x: 0,
                y: 0,
                w: 340,
                h: 500,
                rotation: 0,
                opacity: 1,
                locked: false,
                hidden: false,
                src: sampleSrc,
                photoSettings: Object.assign(CS.PhotoProcessor.DEFAULT_SETTINGS(), {
                  style: 'illustration',
                  mask: 'rect',
                  borderRadius: 0
                })
              },
              makeLogoEl(0, 392, 48, 200, 68, { brandText: 'STUDIO ON', subText: '', textColor: '#0f172a' }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 394, y: 156, w: 340, h: 52, fontSize: 38, fontWeight: '700', color: '#0f172a', letterSpacing: 2 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 394, y: 214, w: 420, h: 30, fontSize: 17, fontWeight: '500', color: '#4f46e5' }),
              makeShape({ label: '구분선', shapeKind: 'rect', x: 394, y: 266, w: 80, h: 3, fill: '#06b6d4' }),
              makeText({ label: '전화번호', field: 'phone', text: p.phone, x: 394, y: 294, w: 340, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '이메일', field: 'email', text: p.email, x: 394, y: 326, w: 340, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '웹사이트', field: 'website', text: p.website, x: 394, y: 358, w: 340, h: 28, fontSize: 15, fontWeight: '500', color: '#64748b' }),
              makeText({ label: '주소', field: 'address', text: p.address, x: 394, y: 406, w: 450, h: 26, fontSize: 13, fontWeight: '400', color: '#94a3b8' }),
              makeQR({ x: 750, y: 54, w: 96, h: 96, fgColor: '#0f172a', bgColor: '#f8fafc' })
            ]
          },
          back: {
            background: { type: 'gradient', color1: '#0f172a', color2: '#1e293b', angle: 135 },
            elements: [
              makeText({ label: '회사명', field: 'company', text: p.company, x: 100, y: 196, w: 700, h: 52, fontSize: 34, fontWeight: '700', color: '#ffffff', align: 'center', letterSpacing: 4 }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 262, w: 600, h: 32, fontSize: 17, fontWeight: '400', color: '#38bdf8', align: 'center' })
            ]
          }
        };
      }
    },

    {
      id: 'royal-navy',
      name: '로얄 네이비 비즈니스',
      category: '비즈니스',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#1e3a8a', '#3b82f6', '#ffffff'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'solid', color1: '#ffffff', color2: '#f8fafc', angle: 135 },
            elements: [
              makeShape({ label: '상단 네이비 헤더', shapeKind: 'rect', x: 0, y: 0, w: 900, h: 136, fill: '#172554' }),
              makeShape({ label: '블루 악센트 라인', shapeKind: 'rect', x: 0, y: 136, w: 900, h: 6, fill: '#3b82f6' }),
              makeText({ label: '회사명', field: 'company', text: p.company, x: 58, y: 46, w: 500, h: 42, fontSize: 24, fontWeight: '700', color: '#ffffff', letterSpacing: 2 }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 58, y: 86, w: 560, h: 24, fontSize: 13, fontWeight: '400', color: '#93c5fd' }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 58, y: 184, w: 320, h: 52, fontSize: 38, fontWeight: '700', color: '#0f172a', letterSpacing: 3 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 58, y: 242, w: 400, h: 30, fontSize: 17, fontWeight: '500', color: '#1d4ed8' }),
              makeText({ label: '전화번호', field: 'phone', text: `TEL   ${p.phone}`, x: 58, y: 312, w: 420, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '이메일', field: 'email', text: `MAIL  ${p.email}`, x: 58, y: 344, w: 420, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '웹사이트', field: 'website', text: `WEB   ${p.website}`, x: 58, y: 376, w: 420, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '주소', field: 'address', text: p.address, x: 58, y: 420, w: 560, h: 26, fontSize: 14, fontWeight: '400', color: '#64748b' }),
              makeQR({ x: 726, y: 318, w: 120, h: 120, fgColor: '#172554', bgColor: '#eff6ff' })
            ]
          },
          back: {
            background: { type: 'gradient', color1: '#172554', color2: '#1e40af', angle: 135 },
            elements: [
              makeLogoEl(3, 355, 118, 190, 150, { brandText: '', iconColor: '#60a5fa', primaryColor: '#0f172a', secondaryColor: '#2563eb' }),
              makeText({ label: '회사명', field: 'company', text: p.company, x: 150, y: 286, w: 600, h: 42, fontSize: 28, fontWeight: '700', color: '#ffffff', align: 'center', letterSpacing: 3 }),
              makeText({ label: '웹사이트', field: 'website', text: p.website, x: 200, y: 342, w: 500, h: 28, fontSize: 15, fontWeight: '500', color: '#93c5fd', align: 'center', letterSpacing: 2 })
            ]
          }
        };
      }
    },

    {
      id: 'natural-beige',
      name: '내추럴 베이지 & 테라코타',
      category: '감성',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#f7f3eb', '#b45309', '#292524'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'solid', color1: '#f7f3eb', color2: '#efe8da', angle: 135 },
            elements: [
              makeShape({ label: '유기적 원형 장식', shapeKind: 'circle', x: 640, y: -60, w: 320, h: 320, fill: '#d97706', opacity: 0.14 }),
              makeShape({ label: '하단 바', shapeKind: 'rect', x: 0, y: 486, w: 900, h: 14, fill: '#b45309' }),
              makeLogoEl(2, 58, 46, 178, 72, {
                layout: 'left',
                brandText: 'STUDIO ON',
                subText: '',
                primaryColor: '#b45309',
                secondaryColor: '#d97706',
                textColor: '#292524'
              }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 64, y: 172, w: 360, h: 52, fontFamily: "'Gowun Batang', 'Noto Serif KR', serif", fontSize: 38, fontWeight: '700', color: '#292524', letterSpacing: 4 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 64, y: 230, w: 420, h: 30, fontSize: 17, fontWeight: '500', color: '#92400e' }),
              makeText({ label: '전화번호', field: 'phone', text: p.phone, x: 64, y: 316, w: 400, h: 28, fontSize: 16, fontWeight: '500', color: '#44403c' }),
              makeText({ label: '이메일', field: 'email', text: p.email, x: 64, y: 348, w: 400, h: 28, fontSize: 16, fontWeight: '500', color: '#44403c' }),
              makeText({ label: '주소', field: 'address', text: p.address, x: 64, y: 392, w: 540, h: 26, fontSize: 14, fontWeight: '400', color: '#78716c' }),
              makeQR({ x: 726, y: 316, w: 112, h: 112, fgColor: '#292524', bgColor: '#ffffff' })
            ]
          },
          back: {
            background: { type: 'solid', color1: '#292524', color2: '#1c1917', angle: 135 },
            elements: [
              makeText({ label: '회사명', field: 'company', text: p.company, x: 120, y: 190, w: 660, h: 50, fontFamily: "'Gowun Batang', 'Noto Serif KR', serif", fontSize: 32, fontWeight: '700', color: '#f7f3eb', align: 'center', letterSpacing: 5 }),
              makeShape({ label: '구분선', shapeKind: 'rect', x: 390, y: 256, w: 120, h: 2, fill: '#d97706' }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 280, w: 600, h: 34, fontSize: 16, fontWeight: '400', color: '#d6d3d1', align: 'center' })
            ]
          }
        };
      }
    },

    {
      id: 'aurora-gradient',
      name: '크리에이티브 오로라',
      category: '크리에이티브',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#4f46e5', '#ec4899', '#06b6d4'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'gradient', color1: '#312e81', color2: '#7c3aed', angle: 125 },
            elements: [
              makeShape({ label: '네온 원 1', shapeKind: 'circle', x: 580, y: -110, w: 380, h: 380, fill: '#06b6d4', opacity: 0.25 }),
              makeShape({ label: '네온 원 2', shapeKind: 'circle', x: -80, y: 310, w: 300, h: 300, fill: '#ec4899', opacity: 0.22 }),
              makeShape({ label: '글래스 카드', shapeKind: 'rounded', x: 44, y: 44, w: 812, h: 412, fill: '#ffffff', opacity: 0.12, stroke: '#ffffff', strokeWidth: 1.5, borderRadius: 24 }),
              makeText({ label: '회사명', field: 'company', text: p.company, x: 80, y: 80, w: 480, h: 34, fontSize: 18, fontWeight: '700', color: '#a5f3fc', letterSpacing: 2 }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 80, y: 158, w: 420, h: 56, fontSize: 42, fontWeight: '700', color: '#ffffff', letterSpacing: 3 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 80, y: 222, w: 460, h: 32, fontSize: 18, fontWeight: '500', color: '#e0e7ff' }),
              makeText({ label: '전화번호', field: 'phone', text: p.phone, x: 80, y: 310, w: 400, h: 28, fontSize: 16, fontWeight: '500', color: '#ffffff' }),
              makeText({ label: '이메일', field: 'email', text: p.email, x: 80, y: 342, w: 400, h: 28, fontSize: 16, fontWeight: '500', color: '#e2e8f0' }),
              makeText({ label: '웹사이트', field: 'website', text: p.website, x: 80, y: 374, w: 400, h: 28, fontSize: 15, fontWeight: '500', color: '#a5f3fc' }),
              makeQR({ x: 700, y: 294, w: 120, h: 120, fgColor: '#312e81', bgColor: '#ffffff' })
            ]
          },
          back: {
            background: { type: 'gradient', color1: '#0f172a', color2: '#312e81', angle: 135 },
            elements: [
              makeLogoEl(0, 290, 148, 320, 140, { layout: 'top', brandText: 'STUDIO ON', subText: 'CREATIVE LAB', textColor: '#ffffff', subTextColor: '#a5f3fc' }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 330, w: 600, h: 32, fontSize: 17, fontWeight: '400', color: '#c7d2fe', align: 'center' })
            ]
          }
        };
      }
    },

    {
      id: 'tech-cyber',
      name: '테크 슬레이트 & 민트',
      category: 'IT·테크',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#090d16', '#10b981', '#e2e8f0'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'solid', color1: '#0b1120', color2: '#0f172a', angle: 135 },
            elements: [
              makeShape({ label: '사이드 민트 스트립', shapeKind: 'rect', x: 882, y: 0, w: 18, h: 500, fill: '#10b981' }),
              makeShape({ label: '상단 포인트 뱃지', shapeKind: 'rounded', x: 64, y: 54, w: 168, h: 32, fill: '#10b981', opacity: 0.16, stroke: '#10b981', strokeWidth: 1, borderRadius: 16 }),
              makeText({ label: '회사명', field: 'company', text: p.company, x: 76, y: 60, w: 360, h: 24, fontFamily: "'Space Grotesk', 'Pretendard', sans-serif", fontSize: 13, fontWeight: '700', color: '#34d399', letterSpacing: 1 }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 64, y: 126, w: 420, h: 54, fontSize: 40, fontWeight: '700', color: '#f8fafc', letterSpacing: 2 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 64, y: 186, w: 460, h: 30, fontSize: 17, fontWeight: '500', color: '#34d399' }),
              makeText({ label: '전화번호', field: 'phone', text: `// TEL   ${p.phone}`, x: 64, y: 286, w: 460, h: 28, fontFamily: "'Space Grotesk', 'Pretendard', sans-serif", fontSize: 15, fontWeight: '500', color: '#cbd5e1' }),
              makeText({ label: '이메일', field: 'email', text: `// MAIL  ${p.email}`, x: 64, y: 318, w: 460, h: 28, fontFamily: "'Space Grotesk', 'Pretendard', sans-serif", fontSize: 15, fontWeight: '500', color: '#cbd5e1' }),
              makeText({ label: '웹사이트', field: 'website', text: `// WEB   ${p.website}`, x: 64, y: 350, w: 460, h: 28, fontFamily: "'Space Grotesk', 'Pretendard', sans-serif", fontSize: 15, fontWeight: '500', color: '#cbd5e1' }),
              makeText({ label: '주소', field: 'address', text: p.address, x: 64, y: 406, w: 540, h: 26, fontSize: 13, fontWeight: '400', color: '#64748b' }),
              makeQR({ x: 706, y: 306, w: 128, h: 128, fgColor: '#0b1120', bgColor: '#34d399' })
            ]
          },
          back: {
            background: { type: 'solid', color1: '#0b1120', color2: '#0f172a', angle: 135 },
            elements: [
              makeLogoEl(3, 340, 120, 220, 170, { iconId: 'code', primaryColor: '#064e3b', secondaryColor: '#10b981', iconColor: '#ecfdf5' }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 326, w: 600, h: 32, fontSize: 17, fontWeight: '500', color: '#34d399', align: 'center' })
            ]
          }
        };
      }
    },

    {
      id: 'editorial-classic',
      name: '에디토리얼 클래식',
      category: '미니멀',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#fafaf9', '#18181b', '#71717a'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'solid', color1: '#fafaf9', color2: '#f4f4f5', angle: 135 },
            elements: [
              makeShape({ label: '프레임 테두리', shapeKind: 'rect', x: 28, y: 28, w: 844, h: 444, fill: 'transparent', stroke: '#18181b', strokeWidth: 2 }),
              makeText({ label: '회사명', field: 'company', text: p.company, x: 150, y: 74, w: 600, h: 30, fontSize: 15, fontWeight: '600', color: '#71717a', align: 'center', letterSpacing: 4 }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 150, y: 150, w: 600, h: 56, fontFamily: "'Noto Serif KR', serif", fontSize: 42, fontWeight: '700', color: '#18181b', align: 'center', letterSpacing: 8 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 150, y: 218, w: 600, h: 30, fontSize: 16, fontWeight: '500', color: '#52525b', align: 'center', letterSpacing: 2 }),
              makeShape({ label: '중앙 구분선', shapeKind: 'rect', x: 390, y: 274, w: 120, h: 2, fill: '#18181b' }),
              makeText({ label: '전화번호', field: 'phone', text: `${p.phone}   |   ${p.email}`, x: 100, y: 314, w: 700, h: 28, fontSize: 15, fontWeight: '500', color: '#27272a', align: 'center' }),
              makeText({ label: '웹사이트', field: 'website', text: p.website, x: 150, y: 350, w: 600, h: 26, fontSize: 14, fontWeight: '500', color: '#71717a', align: 'center', letterSpacing: 1 }),
              makeText({ label: '주소', field: 'address', text: p.address, x: 100, y: 392, w: 700, h: 26, fontSize: 13, fontWeight: '400', color: '#71717a', align: 'center' })
            ]
          },
          back: {
            background: { type: 'solid', color1: '#18181b', color2: '#27272a', angle: 135 },
            elements: [
              makeShape({ label: '프레임 테두리', shapeKind: 'rect', x: 28, y: 28, w: 844, h: 444, fill: 'transparent', stroke: '#fafaf9', strokeWidth: 1.5, opacity: 0.4 }),
              makeText({ label: '영문명', field: 'engName', text: p.engName, x: 150, y: 196, w: 600, h: 46, fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: '700', color: '#fafaf9', align: 'center', letterSpacing: 6 }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 264, w: 600, h: 30, fontSize: 15, fontWeight: '400', color: '#a1a1aa', align: 'center', letterSpacing: 1 })
            ]
          }
        };
      }
    },

    {
      id: 'vertical-magazine',
      name: '세로형 모던 매거진',
      category: '세로형',
      orientation: 'vertical',
      widthMm: 50,
      heightMm: 90,
      previewColors: ['#ffffff', '#f43f5e', '#0f172a'],
      build(p) {
        const sampleSrc = Templates.createSamplePhotoDataUrl(['#f43f5e', '#fb923c', '#fff1f2']);
        return {
          orientation: 'vertical',
          width: 500,
          height: 900,
          widthMm: 50,
          heightMm: 90,
          front: {
            background: { type: 'solid', color1: '#ffffff', color2: '#fff1f2', angle: 180 },
            elements: [
              {
                id: CS.Utils.uid('photo'),
                type: 'photo',
                name: '상단 아트워크 사진',
                x: 40,
                y: 40,
                w: 420,
                h: 300,
                rotation: 0,
                opacity: 1,
                locked: false,
                hidden: false,
                src: sampleSrc,
                photoSettings: Object.assign(CS.PhotoProcessor.DEFAULT_SETTINGS(), {
                  style: 'watercolor',
                  mask: 'rounded',
                  borderRadius: 24
                })
              },
              makeText({ label: '회사명', field: 'company', text: p.company, x: 44, y: 374, w: 412, h: 28, fontSize: 15, fontWeight: '700', color: '#f43f5e', letterSpacing: 2 }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 44, y: 412, w: 412, h: 52, fontSize: 38, fontWeight: '700', color: '#0f172a', letterSpacing: 3 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 44, y: 470, w: 412, h: 30, fontSize: 17, fontWeight: '500', color: '#475569' }),
              makeShape({ label: '구분선', shapeKind: 'rect', x: 44, y: 522, w: 412, h: 2, fill: '#f1f5f9' }),
              makeText({ label: '전화번호', field: 'phone', text: `M. ${p.phone}`, x: 44, y: 552, w: 412, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '이메일', field: 'email', text: `E. ${p.email}`, x: 44, y: 586, w: 412, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '웹사이트', field: 'website', text: `W. ${p.website}`, x: 44, y: 620, w: 412, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '주소', field: 'address', text: p.address, x: 44, y: 666, w: 280, h: 52, fontSize: 13, fontWeight: '400', color: '#64748b' }),
              makeQR({ x: 344, y: 734, w: 112, h: 112, fgColor: '#0f172a', bgColor: '#fff1f2' }),
              makeLogoEl(4, 44, 766, 200, 68, { brandText: 'STUDIO ON', subText: '' })
            ]
          },
          back: {
            background: { type: 'gradient', color1: '#f43f5e', color2: '#fb923c', angle: 160 },
            elements: [
              makeLogoEl(4, 110, 300, 280, 170, { layout: 'top', brandText: 'STUDIO ON', subText: 'CREATIVE STUDIO', textColor: '#ffffff', subTextColor: '#ffe4e6', primaryColor: '#ffffff', secondaryColor: '#fff1f2', iconColor: '#ffffff', frame: 'circle-outline' }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 50, y: 510, w: 400, h: 40, fontSize: 16, fontWeight: '500', color: '#ffffff', align: 'center' })
            ]
          }
        };
      }
    },

    {
      id: 'pastel-studio',
      name: '소프트 파스텔 스튜디오',
      category: '감성',
      orientation: 'horizontal',
      widthMm: 90,
      heightMm: 50,
      previewColors: ['#eef2ff', '#a78bfa', '#1e1b4b'],
      build(p) {
        return {
          orientation: 'horizontal',
          width: 900,
          height: 500,
          widthMm: 90,
          heightMm: 50,
          front: {
            background: { type: 'gradient', color1: '#eef2ff', color2: '#fce7f3', angle: 125 },
            elements: [
              makeShape({ label: '화이트 카드 박스', shapeKind: 'rounded', x: 34, y: 34, w: 832, h: 432, fill: '#ffffff', opacity: 0.86, borderRadius: 28 }),
              makeLogoEl(0, 68, 62, 180, 64, { primaryColor: '#8b5cf6', secondaryColor: '#ec4899', brandText: 'STUDIO ON', subText: '' }),
              makeText({ label: '이름', field: 'name', text: p.name, x: 70, y: 170, w: 380, h: 52, fontFamily: "'Gowun Dodum', 'Pretendard', sans-serif", fontSize: 38, fontWeight: '700', color: '#1e1b4b', letterSpacing: 2 }),
              makeText({ label: '직함', field: 'title', text: p.title, x: 70, y: 228, w: 420, h: 30, fontSize: 17, fontWeight: '500', color: '#7c3aed' }),
              makeText({ label: '전화번호', field: 'phone', text: p.phone, x: 70, y: 306, w: 400, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '이메일', field: 'email', text: p.email, x: 70, y: 338, w: 400, h: 28, fontSize: 16, fontWeight: '500', color: '#334155' }),
              makeText({ label: '웹사이트', field: 'website', text: p.website, x: 70, y: 370, w: 400, h: 28, fontSize: 15, fontWeight: '500', color: '#64748b' }),
              makeQR({ x: 706, y: 302, w: 118, h: 118, fgColor: '#4c1d95', bgColor: '#f5f3ff' })
            ]
          },
          back: {
            background: { type: 'gradient', color1: '#8b5cf6', color2: '#ec4899', angle: 135 },
            elements: [
              makeText({ label: '회사명', field: 'company', text: p.company, x: 120, y: 196, w: 660, h: 50, fontSize: 32, fontWeight: '700', color: '#ffffff', align: 'center', letterSpacing: 4 }),
              makeText({ label: '슬로건', field: 'tagline', text: p.tagline, x: 150, y: 264, w: 600, h: 32, fontSize: 17, fontWeight: '400', color: '#fdf2f8', align: 'center' })
            ]
          }
        };
      }
    }
  ];

  /**
   * Quick Card Layout Presets: intuitively rearranges photo + logo + text elements
   * into Left / Right / Top / Bottom / Center / Full-Background compositions!
   */
  Templates.applyQuickLayout = function (card, side, layoutMode) {
    const W = card.width;
    const H = card.height;
    const els = card[side].elements;

    const photo = els.find((e) => e.type === 'photo');
    const logo = els.find((e) => e.type === 'logo');
    const qr = els.find((e) => e.type === 'qr');
    const texts = els.filter((e) => e.type === 'text');

    const pad = Math.round(Math.min(W, H) * 0.08);

    if (layoutMode === 'photo-left') {
      const splitW = Math.round(W * 0.38);
      if (photo) {
        photo.x = 0; photo.y = 0; photo.w = splitW; photo.h = H; photo.rotation = 0;
        photo.photoSettings = Object.assign({}, photo.photoSettings, { mask: 'rect', borderRadius: 0 });
      }
      const tx = splitW + pad;
      const tw = W - tx - pad;
      let cy = pad;
      if (logo) { logo.x = tx; logo.y = cy; logo.w = Math.min(180, tw * 0.5); logo.h = 62; cy += 78; }
      texts.forEach((t, idx) => {
        t.x = tx; t.y = cy; t.w = tw - (qr && idx >= texts.length - 2 ? 120 : 0); t.align = 'left';
        cy += Math.max(30, (t.fontSize || 18) * 1.45);
      });
      if (qr) { qr.x = W - pad - 104; qr.y = H - pad - 104; qr.w = 104; qr.h = 104; }
    } else if (layoutMode === 'photo-right') {
      const splitW = Math.round(W * 0.38);
      if (photo) {
        photo.x = W - splitW; photo.y = 0; photo.w = splitW; photo.h = H; photo.rotation = 0;
        photo.photoSettings = Object.assign({}, photo.photoSettings, { mask: 'rect', borderRadius: 0 });
      }
      const tx = pad;
      const tw = W - splitW - pad * 2;
      let cy = pad;
      if (logo) { logo.x = tx; logo.y = cy; logo.w = Math.min(180, tw * 0.55); logo.h = 62; cy += 78; }
      texts.forEach((t) => {
        t.x = tx; t.y = cy; t.w = tw; t.align = 'left';
        cy += Math.max(30, (t.fontSize || 18) * 1.45);
      });
      if (qr) { qr.x = W - splitW - pad - 96; qr.y = H - pad - 96; qr.w = 96; qr.h = 96; }
    } else if (layoutMode === 'photo-top') {
      const topH = Math.round(H * 0.36);
      if (photo) {
        photo.x = 0; photo.y = 0; photo.w = W; photo.h = topH; photo.rotation = 0;
        photo.photoSettings = Object.assign({}, photo.photoSettings, { mask: 'rect', borderRadius: 0 });
      }
      let cy = topH + 26;
      if (logo) { logo.x = W - pad - 160; logo.y = cy; logo.w = 160; logo.h = 56; }
      texts.forEach((t) => {
        t.x = pad; t.y = cy; t.w = W - pad * 2 - 140; t.align = 'left';
        cy += Math.max(26, (t.fontSize || 16) * 1.38);
      });
      if (qr) { qr.x = W - pad - 102; qr.y = H - pad - 102; qr.w = 102; qr.h = 102; }
    } else if (layoutMode === 'photo-bottom') {
      const botH = Math.round(H * 0.34);
      if (photo) {
        photo.x = 0; photo.y = H - botH; photo.w = W; photo.h = botH; photo.rotation = 0;
        photo.photoSettings = Object.assign({}, photo.photoSettings, { mask: 'rect', borderRadius: 0 });
      }
      let cy = pad;
      if (logo) { logo.x = W - pad - 160; logo.y = pad; logo.w = 160; logo.h = 56; }
      texts.forEach((t) => {
        t.x = pad; t.y = cy; t.w = W - pad * 2 - 140; t.align = 'left';
        cy += Math.max(26, (t.fontSize || 16) * 1.35);
      });
      if (qr) { qr.x = W - pad - 96; qr.y = H - botH - 110; qr.w = 96; qr.h = 96; }
    } else if (layoutMode === 'center-profile') {
      const circleSize = Math.round(Math.min(W, H) * 0.32);
      let cy = pad;
      if (photo) {
        photo.x = Math.round((W - circleSize) / 2);
        photo.y = cy;
        photo.w = circleSize;
        photo.h = circleSize;
        photo.rotation = 0;
        photo.photoSettings = Object.assign({}, photo.photoSettings, { mask: 'circle' });
        cy += circleSize + 18;
      } else if (logo) {
        logo.x = Math.round((W - 180) / 2); logo.y = cy; logo.w = 180; logo.h = 66; cy += 82;
      }
      texts.forEach((t) => {
        t.x = pad; t.y = cy; t.w = W - pad * 2; t.align = 'center';
        cy += Math.max(26, (t.fontSize || 16) * 1.38);
      });
      if (qr) { qr.x = W - pad - 92; qr.y = H - pad - 92; qr.w = 92; qr.h = 92; }
    } else if (layoutMode === 'full-bg') {
      if (photo) {
        photo.x = 0; photo.y = 0; photo.w = W; photo.h = H; photo.rotation = 0; photo.opacity = 0.28;
        photo.photoSettings = Object.assign({}, photo.photoSettings, { mask: 'rect', borderRadius: 0 });
        // Send photo to bottom layer
        const idx = els.indexOf(photo);
        if (idx > 0) {
          els.splice(idx, 1);
          els.unshift(photo);
        }
      }
    }
  };

  CS.Templates = Templates;
})(window.CardStudio);
