/* ==========================================================================
   CardCraft Studio - Export Optimizer (Size/KB/Format/PDF) & Email/SNS Share
   ========================================================================== */

window.CardStudio = window.CardStudio || {};

(function (CS) {
  'use strict';

  const ExportShare = {};

  ExportShare.buildSourceCanvas = async function (editor, logoConfig, target, width, height) {
    if (target === 'logo') {
      const res = await CS.LogoStudio.renderToCanvas(logoConfig, width, height);
      return { canvas: res.canvas, svg: res.svg };
    }
    if (target === 'card-back') {
      return { canvas: editor.renderExportCanvas('back', width, height) };
    }
    if (target === 'card-both-v') {
      return { canvas: editor.renderCombinedCanvas('vertical', width) };
    }
    if (target === 'card-both-h') {
      return { canvas: editor.renderCombinedCanvas('horizontal', width) };
    }
    // default card-front
    return { canvas: editor.renderExportCanvas('front', width, height) };
  };

  ExportShare.prepareExport = async function (editor, logoConfig, opts) {
    const {
      target = 'card-front',
      format = 'image/png',
      width = 1800,
      height = 1000,
      quality = 0.92,
      targetKB = 0,
      includeCropMarks = true,
      transparentBg = true
    } = opts;

    // SVG export for Logo
    if (format === 'image/svg+xml' && target === 'logo') {
      const svg = CS.LogoStudio.buildSVG(logoConfig, width, height);
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      return {
        blob,
        width,
        height,
        size: blob.size,
        quality: 1,
        mimeType: 'image/svg+xml',
        ext: 'svg',
        previewUrl: CS.LogoStudio.svgToDataURL(svg)
      };
    }

    // Print-ready PDF export for Business Card
    if (format === 'application/pdf') {
      const wMm = editor.card.widthMm || 90;
      const hMm = editor.card.heightMm || 50;
      const pages = [];
      if (target === 'card-back') {
        pages.push({ canvas: editor.renderExportCanvas('back', width, height), widthMm: wMm, heightMm: hMm });
      } else if (target === 'card-both-v' || target === 'card-both-h') {
        pages.push({ canvas: editor.renderExportCanvas('front', width, height), widthMm: wMm, heightMm: hMm });
        pages.push({ canvas: editor.renderExportCanvas('back', width, height), widthMm: wMm, heightMm: hMm });
      } else {
        pages.push({ canvas: editor.renderExportCanvas('front', width, height), widthMm: wMm, heightMm: hMm });
      }
      const pdfBlob = await CS.Utils.generateCardPDF(pages, { includeCropMarks });
      const previewCanvas = pages[0].canvas;
      return {
        blob: pdfBlob,
        width,
        height,
        size: pdfBlob.size,
        quality: 0.96,
        mimeType: 'application/pdf',
        ext: 'pdf',
        previewUrl: previewCanvas.toDataURL('image/jpeg', 0.8)
      };
    }

    // Raster image export (PNG / JPEG / WebP) with target KB optimization
    const src = await ExportShare.buildSourceCanvas(editor, logoConfig, target, width, height);
    const result = await CS.Utils.optimizeImageExport(src.canvas, {
      width: src.canvas.width,
      height: src.canvas.height,
      format,
      quality,
      targetKB,
      backgroundColor: transparentBg && format !== 'image/jpeg' ? null : '#ffffff'
    });

    const extMap = {
      'image/png': 'png',
      'image/jpeg': 'jpg',
      'image/webp': 'webp'
    };

    const previewUrl = URL.createObjectURL(result.blob);
    return {
      ...result,
      ext: extMap[format] || 'png',
      previewUrl
    };
  };

  ExportShare.getFileName = function (editor, logoConfig, target, ext) {
    const clean = (s) => String(s || 'cardcraft').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 32);
    if (target === 'logo') {
      return `${clean(logoConfig.brandText || 'my_logo')}_logo.${ext}`;
    }
    const base = clean(editor.profile.name || editor.profile.company || 'business_card');
    const suffix = target === 'card-back' ? 'back' : target.startsWith('card-both') ? 'front_back' : 'front';
    return `${base}_명함_${suffix}.${ext}`;
  };

  // Native Web Share API (Mobile KakaoTalk, Instagram, Mail, AirDrop, etc.)
  ExportShare.nativeShare = async function (blob, filename, profile) {
    const title = `${profile.name || ''} - ${profile.company || '디지털 명함'}`.trim();
    const text = ExportShare.buildShareText(profile);

    if (navigator.share) {
      try {
        const file = new File([blob], filename, { type: blob.type || 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title, text, files: [file] });
          return { shared: true, method: 'file' };
        }
        await navigator.share({ title, text });
        return { shared: true, method: 'text' };
      } catch (err) {
        if (err && err.name === 'AbortError') return { shared: false, cancelled: true };
      }
    }
    return { shared: false, unsupported: true };
  };

  // Copy image to clipboard (PNG) for direct Ctrl+V in KakaoTalk, Gmail, Slack
  ExportShare.copyImageToClipboard = async function (canvas) {
    if (!navigator.clipboard || !window.ClipboardItem) {
      throw new Error('현재 브라우저 환경(또는 file:// 열기)에서는 이미지 클립보드 복사가 제한됩니다. 다운로드 버튼을 이용해 주세요.');
    }
    const blob = await CS.Utils.canvasToBlob(canvas, 'image/png', 1);
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  };

  ExportShare.buildShareText = function (p) {
    const lines = [
      `[${p.company || '디지털 명함'}]`,
      `${p.name || ''}${p.title ? ` / ${p.title}` : ''}`,
      p.phone ? `전화: ${p.phone}` : '',
      p.email ? `이메일: ${p.email}` : '',
      p.website ? `웹사이트: ${p.website}` : '',
      p.address ? `주소: ${p.address}` : '',
      p.tagline ? `\n"${p.tagline}"` : ''
    ];
    return lines.filter(Boolean).join('\n');
  };

  // Open email client with formatted card details + auto-download image for easy attaching
  ExportShare.sendViaEmail = function ({ to, subject, body, blob, filename }) {
    if (blob && filename) {
      CS.Utils.downloadBlob(blob, filename);
    }
    const mailto = `mailto:${encodeURIComponent(to || '')}?subject=${encodeURIComponent(subject || '디지털 명함 전달드립니다')}&body=${encodeURIComponent(body || '')}`;
    window.location.href = mailto;
  };

  // SNS quick share URLs
  ExportShare.openSNSShare = function (platform, profile) {
    const text = ExportShare.buildShareText(profile);
    const rawUrl = profile.website
      ? (profile.website.startsWith('http') ? profile.website : `https://${profile.website}`)
      : 'https://cardcraft.studio';
    const encText = encodeURIComponent(text);
    const encUrl = encodeURIComponent(rawUrl);

    let targetUrl = '';
    if (platform === 'twitter') {
      targetUrl = `https://twitter.com/intent/tweet?text=${encText}`;
    } else if (platform === 'facebook') {
      targetUrl = `https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${encText}`;
    } else if (platform === 'linkedin') {
      targetUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`;
    } else if (platform === 'line') {
      targetUrl = `https://social-plugins.line.me/lineit/share?url=${encUrl}&text=${encText}`;
    } else if (platform === 'whatsapp') {
      targetUrl = `https://wa.me/?text=${encText}`;
    } else if (platform === 'naver') {
      targetUrl = `https://share.naver.com/web/shareView?url=${encUrl}&title=${encodeURIComponent(`${profile.name || ''} 디지털 명함`)}`;
    }
    if (targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  ExportShare.downloadVCard = function (profile) {
    const vcf = CS.Utils.buildVCard(profile);
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const name = (profile.name || 'contact').replace(/\s+/g, '_');
    CS.Utils.downloadBlob(blob, `${name}.vcf`);
  };

  CS.ExportShare = ExportShare;
})(window.CardStudio);
