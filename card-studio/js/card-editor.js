/* ==========================================================================
   CardCraft Studio - Interactive Business Card Canvas Engine (PC & Mobile)
   ========================================================================== */

window.CardStudio = window.CardStudio || {};

(function (CS) {
  'use strict';

  const AUTOSAVE_KEY = 'cardcraft_current_project_v1';
  const PROJECTS_KEY = 'cardcraft_saved_projects_v1';

  class CardEditor {
    constructor(canvasEl, callbacks = {}) {
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.callbacks = callbacks;

      this.profile = CS.Utils.clone(CS.Templates.DEFAULT_PROFILE);
      this.activeSide = 'front'; // 'front' | 'back'
      this.selectedId = null;
      this.showGrid = false;
      this.snapEnabled = true;

      this.history = [];
      this.historyIndex = -1;

      // Active drag state
      this.drag = null;
      this.snapLines = []; // { orientation: 'v'|'h', pos: number }

      // SVG/Logo image cache
      this.imageCache = new Map();

      // Load initial project or default template
      const restored = this.loadAutosave();
      if (!restored) {
        this.applyTemplate('modern-minimal', false);
      }

      this._bindPointerEvents();
      this.render();
    }

    get sideData() {
      return this.card[this.activeSide];
    }

    get elements() {
      return this.sideData.elements;
    }

    getSelected() {
      if (!this.selectedId) return null;
      return this.elements.find((el) => el.id === this.selectedId) || null;
    }

    select(id) {
      this.selectedId = id || null;
      this.render();
      this._notifySelection();
    }

    setSide(side) {
      if (side !== 'front' && side !== 'back') return;
      this.activeSide = side;
      this.selectedId = null;
      this.render();
      this._notifyState();
    }

    applyTemplate(templateId, pushHistory = true) {
      const tpl = CS.Templates.LIST.find((t) => t.id === templateId) || CS.Templates.LIST[0];
      const built = tpl.build(this.profile);
      this.card = built;
      this.card.templateId = tpl.id;
      this.selectedId = null;
      this._preloadAllImages();
      if (pushHistory) this.pushHistory();
      else {
        this.history = [this._snapshot()];
        this.historyIndex = 0;
      }
      this.saveAutosave();
      this.render();
      this._notifyState();
    }

    setOrientation(orientation) {
      if (orientation === this.card.orientation) return;
      const oldW = this.card.width;
      const oldH = this.card.height;
      this.card.orientation = orientation;
      this.card.width = orientation === 'vertical' ? 500 : 900;
      this.card.height = orientation === 'vertical' ? 900 : 500;
      this.card.widthMm = orientation === 'vertical' ? 50 : 90;
      this.card.heightMm = orientation === 'vertical' ? 90 : 50;

      // Proportionally reposition elements inside new bounds
      ['front', 'back'].forEach((side) => {
        this.card[side].elements.forEach((el) => {
          const rx = el.x / oldW;
          const ry = el.y / oldH;
          el.x = Math.round(CS.Utils.clamp(rx * this.card.width, 16, Math.max(20, this.card.width - Math.min(el.w, this.card.width - 32))));
          el.y = Math.round(CS.Utils.clamp(ry * this.card.height, 16, Math.max(20, this.card.height - Math.min(el.h, this.card.height - 32))));
          if (el.w > this.card.width - 32) el.w = this.card.width - 32;
          if (el.h > this.card.height - 32) el.h = this.card.height - 32;
        });
      });

      this.pushHistory();
      this.render();
      this._notifyState();
    }

    updateProfile(patch) {
      const prev = CS.Utils.clone(this.profile);
      Object.assign(this.profile, patch);
      ['front', 'back'].forEach((side) => {
        this.card[side].elements.forEach((el) => {
          if (el.type === 'text' && el.field && patch[el.field] !== undefined) {
            const oldVal = prev[el.field] || '';
            const newVal = this.profile[el.field] || '';
            // Preserve prefix like "M.  " or "// TEL   " if present
            if (oldVal && el.text.includes(oldVal)) {
              el.text = el.text.replace(oldVal, newVal);
            } else {
              el.text = newVal;
            }
          }
        });
      });
      this.saveAutosave();
      this.render();
      this._notifySelection();
    }

    // Background update
    updateBackground(patch) {
      Object.assign(this.sideData.background, patch);
      this.pushHistory();
      this.render();
      this._notifyState();
    }

    // Add elements
    addText(initialText = '새 텍스트') {
      const el = {
        id: CS.Utils.uid('txt'),
        type: 'text',
        name: '텍스트',
        field: null,
        text: initialText,
        x: Math.round(this.card.width * 0.25),
        y: Math.round(this.card.height * 0.42),
        w: Math.round(this.card.width * 0.5),
        h: 44,
        rotation: 0,
        opacity: 1,
        locked: false,
        hidden: false,
        fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
        fontSize: 26,
        fontWeight: '600',
        color: this._contrastColor(),
        align: 'center',
        letterSpacing: 0,
        lineHeight: 1.35
      };
      this.elements.push(el);
      this.selectedId = el.id;
      this.pushHistory();
      this.render();
      this._notifyState();
      return el;
    }

    addShape(shapeKind = 'rounded') {
      const el = {
        id: CS.Utils.uid('shp'),
        type: 'shape',
        name: shapeKind === 'circle' ? '원형 도형' : shapeKind === 'line' ? '구분선' : '사각 도형',
        shapeKind,
        x: Math.round(this.card.width * 0.35),
        y: Math.round(this.card.height * 0.35),
        w: shapeKind === 'line' ? 240 : 160,
        h: shapeKind === 'line' ? 4 : 160,
        rotation: 0,
        opacity: 0.9,
        locked: false,
        hidden: false,
        fill: '#4f46e5',
        stroke: 'transparent',
        strokeWidth: 0,
        borderRadius: shapeKind === 'rounded' ? 20 : 0
      };
      this.elements.push(el);
      this.selectedId = el.id;
      this.pushHistory();
      this.render();
      this._notifyState();
      return el;
    }

    addQR() {
      const el = {
        id: CS.Utils.uid('qr'),
        type: 'qr',
        name: 'QR 코드',
        x: Math.round(this.card.width - 160),
        y: Math.round(this.card.height - 160),
        w: 116,
        h: 116,
        rotation: 0,
        opacity: 1,
        locked: false,
        hidden: false,
        qrMode: 'vcard',
        qrValue: '',
        fgColor: '#0f172a',
        bgColor: '#ffffff',
        borderRadius: 10
      };
      this.elements.push(el);
      this.selectedId = el.id;
      this.pushHistory();
      this.render();
      this._notifyState();
      return el;
    }

    async addPhoto(dataUrl, autoRestyle = true) {
      await CS.PhotoProcessor.loadImage(dataUrl);
      const settings = autoRestyle
        ? CS.PhotoProcessor.DEFAULT_SETTINGS()
        : Object.assign(CS.PhotoProcessor.DEFAULT_SETTINGS(), { style: 'original', hueShift: 0, zoom: 1, vignette: 0, grain: 0, copyrightRemixed: false });

      const size = Math.round(Math.min(this.card.width, this.card.height) * 0.56);
      const el = {
        id: CS.Utils.uid('photo'),
        type: 'photo',
        name: '첨부 사진',
        x: Math.round(this.card.width - size - 48),
        y: Math.round((this.card.height - size) / 2),
        w: size,
        h: size,
        rotation: 0,
        opacity: 1,
        locked: false,
        hidden: false,
        src: dataUrl,
        photoSettings: settings
      };
      this.elements.push(el);
      this.selectedId = el.id;
      this.pushHistory();
      this.render();
      this._notifyState();
      return el;
    }

    replaceSelectedPhoto(dataUrl, autoRestyle = true) {
      const sel = this.getSelected();
      if (!sel || sel.type !== 'photo') return this.addPhoto(dataUrl, autoRestyle);
      return CS.PhotoProcessor.loadImage(dataUrl).then(() => {
        sel.src = dataUrl;
        if (autoRestyle) {
          sel.photoSettings = Object.assign(CS.PhotoProcessor.DEFAULT_SETTINGS(), sel.photoSettings || {}, {
            copyrightRemixed: true
          });
        }
        this.pushHistory();
        this.render();
        this._notifyState();
        return sel;
      });
    }

    addOrUpdateLogo(logoConfig, targetElementId = null) {
      const svg = CS.LogoStudio.buildSVG(logoConfig, 420, 260);
      const dataUrl = CS.LogoStudio.svgToDataURL(svg);

      const loadAndRender = (url) => {
        const img = new Image();
        img.onload = () => {
          this.imageCache.set(url, img);
          this.render();
        };
        img.src = url;
      };

      if (targetElementId) {
        const existing = this.elements.find((e) => e.id === targetElementId && e.type === 'logo');
        if (existing) {
          existing.logoConfig = CS.Utils.clone(logoConfig);
          existing.src = dataUrl;
          existing.name = logoConfig.brandText ? `로고 (${logoConfig.brandText})` : '개인 로고';
          loadAndRender(dataUrl);
          this.selectedId = existing.id;
          this.pushHistory();
          this._notifyState();
          return existing;
        }
      }

      const el = {
        id: CS.Utils.uid('logo'),
        type: 'logo',
        name: logoConfig.brandText ? `로고 (${logoConfig.brandText})` : '개인 로고',
        x: 54,
        y: 44,
        w: 220,
        h: 136,
        rotation: 0,
        opacity: 1,
        locked: false,
        hidden: false,
        logoConfig: CS.Utils.clone(logoConfig),
        src: dataUrl
      };
      this.elements.push(el);
      this.selectedId = el.id;
      loadAndRender(dataUrl);
      this.pushHistory();
      this._notifyState();
      return el;
    }

    updateSelected(patch, recordHistory = false) {
      const el = this.getSelected();
      if (!el) return;
      Object.assign(el, patch);
      if (recordHistory) this.pushHistory();
      else this.saveAutosave();
      this.render();
      this._notifySelection();
    }

    updateSelectedPhotoSettings(patch, recordHistory = false) {
      const el = this.getSelected();
      if (!el || el.type !== 'photo') return;
      el.photoSettings = Object.assign(CS.PhotoProcessor.DEFAULT_SETTINGS(), el.photoSettings || {}, patch);
      if (recordHistory) this.pushHistory();
      else this.saveAutosave();
      this.render();
      this._notifySelection();
    }

    // Intuitive Alignment (상하좌우 빠른 배치)
    alignSelected(dir) {
      const el = this.getSelected();
      if (!el || el.locked) return;
      const pad = 36;
      const W = this.card.width;
      const H = this.card.height;
      if (dir === 'left') el.x = pad;
      else if (dir === 'center-x') el.x = Math.round((W - el.w) / 2);
      else if (dir === 'right') el.x = Math.round(W - el.w - pad);
      else if (dir === 'top') el.y = pad;
      else if (dir === 'center-y') el.y = Math.round((H - el.h) / 2);
      else if (dir === 'bottom') el.y = Math.round(H - el.h - pad);
      else if (dir === 'edge-left') el.x = 0;
      else if (dir === 'edge-right') el.x = W - el.w;
      else if (dir === 'edge-top') el.y = 0;
      else if (dir === 'edge-bottom') el.y = H - el.h;

      this.pushHistory();
      this.render();
      this._notifySelection();
    }

    nudgeSelected(dx, dy) {
      const el = this.getSelected();
      if (!el || el.locked) return;
      el.x = Math.round(el.x + dx);
      el.y = Math.round(el.y + dy);
      this.pushHistory();
      this.render();
      this._notifySelection();
    }

    applyQuickLayout(layoutMode) {
      CS.Templates.applyQuickLayout(this.card, this.activeSide, layoutMode);
      this.pushHistory();
      this.render();
      this._notifyState();
    }

    // Layer order controls
    moveLayer(id, action) {
      const idx = this.elements.findIndex((e) => e.id === id);
      if (idx < 0) return;
      const [item] = this.elements.splice(idx, 1);
      if (action === 'front') this.elements.push(item);
      else if (action === 'back') this.elements.unshift(item);
      else if (action === 'forward') this.elements.splice(Math.min(this.elements.length, idx + 1), 0, item);
      else if (action === 'backward') this.elements.splice(Math.max(0, idx - 1), 0, item);
      this.pushHistory();
      this.render();
      this._notifyState();
    }

    duplicateSelected() {
      const el = this.getSelected();
      if (!el) return;
      const copy = CS.Utils.clone(el);
      copy.id = CS.Utils.uid(el.type);
      copy.x += 24;
      copy.y += 24;
      copy.locked = false;
      this.elements.push(copy);
      this.selectedId = copy.id;
      this.pushHistory();
      this.render();
      this._notifyState();
    }

    deleteElement(id) {
      const targetId = id || this.selectedId;
      if (!targetId) return;
      const idx = this.elements.findIndex((e) => e.id === targetId);
      if (idx < 0) return;
      this.elements.splice(idx, 1);
      if (this.selectedId === targetId) this.selectedId = null;
      this.pushHistory();
      this.render();
      this._notifyState();
    }

    toggleLock(id) {
      const el = this.elements.find((e) => e.id === (id || this.selectedId));
      if (!el) return;
      el.locked = !el.locked;
      this.pushHistory();
      this.render();
      this._notifyState();
    }

    toggleHidden(id) {
      const el = this.elements.find((e) => e.id === (id || this.selectedId));
      if (!el) return;
      el.hidden = !el.hidden;
      this.pushHistory();
      this.render();
      this._notifyState();
    }

    // Undo / Redo
    _snapshot() {
      return JSON.stringify({ card: this.card, profile: this.profile });
    }

    pushHistory() {
      const snap = this._snapshot();
      if (this.history[this.historyIndex] === snap) return;
      this.history = this.history.slice(0, this.historyIndex + 1);
      this.history.push(snap);
      if (this.history.length > 40) this.history.shift();
      this.historyIndex = this.history.length - 1;
      this.saveAutosave();
      this._notifyHistory();
    }

    undo() {
      if (this.historyIndex <= 0) return false;
      this.historyIndex--;
      const data = JSON.parse(this.history[this.historyIndex]);
      this.card = data.card;
      this.profile = data.profile;
      this._preloadAllImages();
      this.saveAutosave();
      this.render();
      this._notifyState();
      return true;
    }

    redo() {
      if (this.historyIndex >= this.history.length - 1) return false;
      this.historyIndex++;
      const data = JSON.parse(this.history[this.historyIndex]);
      this.card = data.card;
      this.profile = data.profile;
      this._preloadAllImages();
      this.saveAutosave();
      this.render();
      this._notifyState();
      return true;
    }

    canUndo() { return this.historyIndex > 0; }
    canRedo() { return this.historyIndex < this.history.length - 1; }

    // Persistence
    saveAutosave() {
      try {
        localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({
          card: this.card,
          profile: this.profile,
          activeSide: this.activeSide
        }));
      } catch (e) {
        // Ignore quota errors gracefully
      }
    }

    loadAutosave() {
      try {
        const raw = localStorage.getItem(AUTOSAVE_KEY);
        if (!raw) return false;
        const data = JSON.parse(raw);
        if (!data || !data.card || !data.card.front) return false;
        this.card = data.card;
        this.profile = Object.assign(CS.Utils.clone(CS.Templates.DEFAULT_PROFILE), data.profile || {});
        this.activeSide = data.activeSide === 'back' ? 'back' : 'front';
        this._preloadAllImages();
        this.history = [this._snapshot()];
        this.historyIndex = 0;
        return true;
      } catch (e) {
        return false;
      }
    }

    getSavedProjects() {
      try {
        const raw = localStorage.getItem(PROJECTS_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    saveNamedProject(name) {
      const list = this.getSavedProjects();
      const thumb = this.renderExportCanvas('front', 360, Math.round(360 * (this.card.height / this.card.width))).toDataURL('image/jpeg', 0.72);
      const project = {
        id: CS.Utils.uid('proj'),
        name: name || `${this.profile.name || '내'} 명함`,
        savedAt: new Date().toISOString(),
        thumb,
        card: CS.Utils.clone(this.card),
        profile: CS.Utils.clone(this.profile)
      };
      list.unshift(project);
      try {
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(list.slice(0, 15)));
        return project;
      } catch (e) {
        CS.Utils.toast('브라우저 저장 용량이 부족합니다. 기존 항목을 정리해 주세요.', 'error');
        return null;
      }
    }

    loadNamedProject(id) {
      const proj = this.getSavedProjects().find((p) => p.id === id);
      if (!proj) return false;
      this.card = CS.Utils.clone(proj.card);
      this.profile = CS.Utils.clone(proj.profile);
      this.selectedId = null;
      this._preloadAllImages();
      this.pushHistory();
      this.render();
      this._notifyState();
      return true;
    }

    deleteNamedProject(id) {
      const list = this.getSavedProjects().filter((p) => p.id !== id);
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(list));
      return list;
    }

    _preloadAllImages() {
      ['front', 'back'].forEach((side) => {
        (this.card[side]?.elements || []).forEach((el) => {
          if (el.type === 'photo' && el.src) {
            CS.PhotoProcessor.loadImage(el.src).then(() => this.render()).catch(() => {});
          } else if (el.type === 'logo' && el.src) {
            if (!this.imageCache.has(el.src)) {
              const img = new Image();
              img.onload = () => {
                this.imageCache.set(el.src, img);
                this.render();
              };
              img.src = el.src;
            }
          }
        });
      });
    }

    _contrastColor() {
      const hex = (this.sideData.background.color1 || '#ffffff').replace('#', '');
      const n = parseInt(hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex, 16);
      const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      return lum > 140 ? '#0f172a' : '#ffffff';
    }

    /* ======================================================================
       Canvas Rendering (Editor view + High-Res Export view)
       ====================================================================== */
    render() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = this.card.width;
      const H = this.card.height;

      if (this.canvas.width !== W * dpr || this.canvas.height !== H * dpr) {
        this.canvas.width = W * dpr;
        this.canvas.height = H * dpr;
      }

      const ctx = this.ctx;
      ctx.save();
      ctx.scale(dpr, dpr);
      this._drawSide(ctx, this.activeSide, W, H);

      if (this.showGrid) this._drawGrid(ctx, W, H);
      if (this.snapLines.length) this._drawSnapLines(ctx, W, H);

      const sel = this.getSelected();
      if (sel && !sel.hidden) this._drawSelectionOverlay(ctx, sel);

      ctx.restore();
    }

    renderExportCanvas(side = 'front', outW = null, outH = null) {
      const W = this.card.width;
      const H = this.card.height;
      const targetW = outW || W * 2;
      const targetH = outH || H * 2;
      const off = document.createElement('canvas');
      off.width = targetW;
      off.height = targetH;
      const ctx = off.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.scale(targetW / W, targetH / H);
      this._drawSide(ctx, side, W, H);
      return off;
    }

    renderCombinedCanvas(layout = 'vertical', outW = 1400) {
      const W = this.card.width;
      const H = this.card.height;
      const gap = 48;
      const pad = 48;
      let totalW, totalH;
      if (layout === 'horizontal') {
        totalW = W * 2 + gap + pad * 2;
        totalH = H + pad * 2;
      } else {
        totalW = W + pad * 2;
        totalH = H * 2 + gap + pad * 2;
      }
      const scale = outW / totalW;
      const outH = Math.round(totalH * scale);
      const c = document.createElement('canvas');
      c.width = outW;
      c.height = outH;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, outW, outH);
      ctx.scale(scale, scale);

      const drawCardShadow = (x, y, side) => {
        ctx.save();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x, y, W, H);
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, W, H);
        ctx.clip();
        ctx.translate(x, y);
        this._drawSide(ctx, side, W, H);
        ctx.restore();
      };

      drawCardShadow(pad, pad, 'front');
      if (layout === 'horizontal') {
        drawCardShadow(pad + W + gap, pad, 'back');
      } else {
        drawCardShadow(pad, pad + H + gap, 'back');
      }
      return c;
    }

    _drawSide(ctx, side, W, H) {
      const data = this.card[side];
      const bg = data.background;

      // Background
      if (bg.type === 'gradient') {
        const rad = ((bg.angle || 135) - 90) * (Math.PI / 180);
        const cx = W / 2, cy = H / 2;
        const len = Math.max(W, H) * 0.72;
        const g = ctx.createLinearGradient(
          cx - Math.cos(rad) * len,
          cy - Math.sin(rad) * len,
          cx + Math.cos(rad) * len,
          cy + Math.sin(rad) * len
        );
        g.addColorStop(0, bg.color1 || '#4f46e5');
        g.addColorStop(1, bg.color2 || '#1e1b4b');
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = bg.color1 || '#ffffff';
      }
      ctx.fillRect(0, 0, W, H);

      // Elements
      for (const el of data.elements) {
        if (el.hidden) continue;
        ctx.save();
        ctx.globalAlpha = el.opacity ?? 1;
        const cx = el.x + el.w / 2;
        const cy = el.y + el.h / 2;
        if (el.rotation) {
          ctx.translate(cx, cy);
          ctx.rotate((el.rotation * Math.PI) / 180);
          ctx.translate(-cx, -cy);
        }

        if (el.type === 'shape') this._drawShape(ctx, el);
        else if (el.type === 'photo') this._drawPhoto(ctx, el);
        else if (el.type === 'logo') this._drawLogo(ctx, el);
        else if (el.type === 'qr') this._drawQR(ctx, el);
        else if (el.type === 'text') this._drawText(ctx, el);

        ctx.restore();
      }
    }

    _drawShape(ctx, el) {
      ctx.beginPath();
      if (el.shapeKind === 'circle') {
        ctx.ellipse(el.x + el.w / 2, el.y + el.h / 2, el.w / 2, el.h / 2, 0, 0, Math.PI * 2);
      } else if (el.shapeKind === 'rounded' || el.borderRadius > 0) {
        const r = Math.min(el.borderRadius || 16, el.w / 2, el.h / 2);
        ctx.moveTo(el.x + r, el.y);
        ctx.arcTo(el.x + el.w, el.y, el.x + el.w, el.y + el.h, r);
        ctx.arcTo(el.x + el.w, el.y + el.h, el.x, el.y + el.h, r);
        ctx.arcTo(el.x, el.y + el.h, el.x, el.y, r);
        ctx.arcTo(el.x, el.y, el.x + el.w, el.y, r);
        ctx.closePath();
      } else {
        ctx.rect(el.x, el.y, el.w, el.h);
      }

      if (el.fill && el.fill !== 'transparent') {
        ctx.fillStyle = el.fill;
        ctx.fill();
      }
      if (el.stroke && el.stroke !== 'transparent' && el.strokeWidth > 0) {
        ctx.strokeStyle = el.stroke;
        ctx.lineWidth = el.strokeWidth;
        ctx.stroke();
      }
    }

    _drawPhoto(ctx, el) {
      const s = Object.assign(CS.PhotoProcessor.DEFAULT_SETTINGS(), el.photoSettings || {});
      const img = CS.PhotoProcessor.getCachedImage(el.src);

      ctx.save();
      CS.PhotoProcessor.buildMaskPath(ctx, el.x, el.y, el.w, el.h, s.mask, s.borderRadius);
      ctx.clip();

      if (img) {
        const processed = CS.PhotoProcessor.getProcessedCanvas(img, el.src, s, el.w, el.h);
        if (processed) {
          ctx.drawImage(processed, el.x, el.y, el.w, el.h);
        }
      } else {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(el.x, el.y, el.w, el.h);
        if (el.src) {
          CS.PhotoProcessor.loadImage(el.src).then(() => this.render()).catch(() => {});
        }
      }
      ctx.restore();

      if (s.borderWidth > 0) {
        ctx.save();
        CS.PhotoProcessor.buildMaskPath(ctx, el.x, el.y, el.w, el.h, s.mask, s.borderRadius);
        ctx.strokeStyle = s.borderColor || '#ffffff';
        ctx.lineWidth = s.borderWidth;
        ctx.stroke();
        ctx.restore();
      }
    }

    _drawLogo(ctx, el) {
      const img = this.imageCache.get(el.src);
      if (img && img.complete) {
        ctx.drawImage(img, el.x, el.y, el.w, el.h);
      } else if (el.src) {
        const i = new Image();
        i.onload = () => {
          this.imageCache.set(el.src, i);
          this.render();
        };
        i.src = el.src;
      }
    }

    _drawQR(ctx, el) {
      let value = '';
      if (el.qrMode === 'custom' && el.qrValue) {
        value = el.qrValue;
      } else if (el.qrMode === 'url') {
        const w = this.profile.website || 'https://cardcraft.studio';
        value = w.startsWith('http') ? w : `https://${w}`;
      } else {
        value = CS.Utils.buildVCard(this.profile);
      }

      ctx.save();
      const r = Math.min(el.borderRadius || 8, el.w / 4, el.h / 4);
      ctx.beginPath();
      ctx.moveTo(el.x + r, el.y);
      ctx.arcTo(el.x + el.w, el.y, el.x + el.w, el.y + el.h, r);
      ctx.arcTo(el.x + el.w, el.y + el.h, el.x, el.y + el.h, r);
      ctx.arcTo(el.x, el.y + el.h, el.x, el.y, r);
      ctx.arcTo(el.x, el.y, el.x + el.w, el.y, r);
      ctx.closePath();
      ctx.clip();

      CS.Utils.QR.drawToCanvas(ctx, value, el.x, el.y, el.w, el.h, el.fgColor || '#0f172a', el.bgColor || '#ffffff');
      ctx.restore();
    }

    _drawText(ctx, el) {
      const size = el.fontSize || 20;
      const weight = el.fontWeight || '500';
      const family = el.fontFamily || "'Pretendard', 'Noto Sans KR', sans-serif";
      const lineHeight = size * (el.lineHeight || 1.35);
      const letterSpacing = el.letterSpacing || 0;

      ctx.font = `${weight} ${size}px ${family}`;
      ctx.fillStyle = el.color || '#0f172a';
      ctx.textBaseline = 'top';

      const paragraphs = String(el.text || '').split('\n');
      const lines = [];
      for (const para of paragraphs) {
        if (!para) {
          lines.push('');
          continue;
        }
        // Soft wrap if text exceeds box width
        let current = '';
        for (const ch of para) {
          const test = current + ch;
          const m = this._measureTextWithSpacing(ctx, test, letterSpacing);
          if (m > el.w && current.length > 0) {
            lines.push(current);
            current = ch;
          } else {
            current = test;
          }
        }
        if (current) lines.push(current);
      }

      lines.forEach((line, idx) => {
        const y = el.y + idx * lineHeight;
        const lineW = this._measureTextWithSpacing(ctx, line, letterSpacing);
        let x = el.x;
        if (el.align === 'center') x = el.x + (el.w - lineW) / 2;
        else if (el.align === 'right') x = el.x + el.w - lineW;

        if (!letterSpacing) {
          ctx.fillText(line, x, y);
        } else {
          let cursor = x;
          for (const ch of line) {
            ctx.fillText(ch, cursor, y);
            cursor += ctx.measureText(ch).width + letterSpacing;
          }
        }
      });
    }

    _measureTextWithSpacing(ctx, str, spacing) {
      if (!spacing || str.length <= 1) return ctx.measureText(str).width;
      let total = 0;
      for (let i = 0; i < str.length; i++) {
        total += ctx.measureText(str[i]).width + (i < str.length - 1 ? spacing : 0);
      }
      return total;
    }

    _drawGrid(ctx, W, H) {
      ctx.save();
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.16)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = step; x < W; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = step; y < H; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      // Safe print margin guide (36px = ~3.6mm)
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.35)';
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.restore();
    }

    _drawSnapLines(ctx, W, H) {
      ctx.save();
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      for (const line of this.snapLines) {
        ctx.beginPath();
        if (line.orientation === 'v') {
          ctx.moveTo(line.pos, 0);
          ctx.lineTo(line.pos, H);
        } else {
          ctx.moveTo(0, line.pos);
          ctx.lineTo(W, line.pos);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawSelectionOverlay(ctx, el) {
      ctx.save();
      const cx = el.x + el.w / 2;
      const cy = el.y + el.h / 2;
      if (el.rotation) {
        ctx.translate(cx, cy);
        ctx.rotate((el.rotation * Math.PI) / 180);
        ctx.translate(-cx, -cy);
      }

      ctx.strokeStyle = el.locked ? '#f59e0b' : '#4f46e5';
      ctx.lineWidth = 2;
      ctx.setLineDash(el.locked ? [6, 4] : []);
      ctx.strokeRect(el.x, el.y, el.w, el.h);

      if (!el.locked) {
        ctx.setLineDash([]);
        const handles = this._getHandles(el);
        // Rotate stem
        ctx.beginPath();
        ctx.moveTo(el.x + el.w / 2, el.y);
        ctx.lineTo(handles.rot.x, handles.rot.y);
        ctx.stroke();

        // Draw corner & rotate handles
        for (const [key, pt] of Object.entries(handles)) {
          ctx.beginPath();
          const r = key === 'rot' ? 9 : 8;
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fillStyle = key === 'rot' ? '#ec4899' : '#ffffff';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = key === 'rot' ? '#ffffff' : '#4f46e5';
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    _getHandles(el) {
      return {
        nw: { x: el.x, y: el.y },
        ne: { x: el.x + el.w, y: el.y },
        sw: { x: el.x, y: el.y + el.h },
        se: { x: el.x + el.w, y: el.y + el.h },
        rot: { x: el.x + el.w / 2, y: el.y - 30 }
      };
    }

    /* ======================================================================
       Pointer Interaction (Mouse + Mobile Touch Drag / Resize / Rotate)
       ====================================================================== */
    _canvasPoint(e) {
      const rect = this.canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * this.card.width;
      const y = ((e.clientY - rect.top) / rect.height) * this.card.height;
      return { x, y };
    }

    _toLocal(pt, el) {
      const cx = el.x + el.w / 2;
      const cy = el.y + el.h / 2;
      const rad = -((el.rotation || 0) * Math.PI) / 180;
      const dx = pt.x - cx;
      const dy = pt.y - cy;
      return {
        x: cx + dx * Math.cos(rad) - dy * Math.sin(rad),
        y: cy + dx * Math.sin(rad) + dy * Math.cos(rad)
      };
    }

    _hitHandle(pt, el) {
      if (!el || el.locked || el.hidden) return null;
      const local = this._toLocal(pt, el);
      const handles = this._getHandles(el);
      const hitRadius = 22; // Generous for touch fingers!
      for (const [name, h] of Object.entries(handles)) {
        if (Math.hypot(local.x - h.x, local.y - h.y) <= hitRadius) return name;
      }
      return null;
    }

    _hitElement(pt) {
      for (let i = this.elements.length - 1; i >= 0; i--) {
        const el = this.elements[i];
        if (el.hidden) continue;
        const local = this._toLocal(pt, el);
        const pad = 6;
        if (
          local.x >= el.x - pad &&
          local.x <= el.x + el.w + pad &&
          local.y >= el.y - pad &&
          local.y <= el.y + el.h + pad
        ) {
          return el;
        }
      }
      return null;
    }

    _bindPointerEvents() {
      this.canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.canvas.setPointerCapture(e.pointerId);
        const pt = this._canvasPoint(e);
        const current = this.getSelected();

        if (current) {
          const handle = this._hitHandle(pt, current);
          if (handle) {
            this.drag = {
              mode: handle === 'rot' ? 'rotate' : 'resize',
              handle,
              el: current,
              startPt: pt,
              orig: { x: current.x, y: current.y, w: current.w, h: current.h, rotation: current.rotation || 0 },
              changed: false
            };
            return;
          }
        }

        const hit = this._hitElement(pt);
        if (hit) {
          this.selectedId = hit.id;
          this._notifySelection();
          if (!hit.locked) {
            this.drag = {
              mode: 'move',
              el: hit,
              startPt: pt,
              orig: { x: hit.x, y: hit.y, w: hit.w, h: hit.h },
              changed: false
            };
          }
          this.render();
        } else {
          this.selectedId = null;
          this.drag = null;
          this.render();
          this._notifySelection();
        }
      });

      this.canvas.addEventListener('pointermove', (e) => {
        const pt = this._canvasPoint(e);
        if (!this.drag) {
          // Hover cursor feedback on desktop
          const sel = this.getSelected();
          const h = sel ? this._hitHandle(pt, sel) : null;
          if (h === 'rot') this.canvas.style.cursor = 'grab';
          else if (h === 'nw' || h === 'se') this.canvas.style.cursor = 'nwse-resize';
          else if (h === 'ne' || h === 'sw') this.canvas.style.cursor = 'nesw-resize';
          else this.canvas.style.cursor = this._hitElement(pt) ? 'move' : 'default';
          return;
        }

        const { mode, handle, el, startPt, orig } = this.drag;
        const dx = pt.x - startPt.x;
        const dy = pt.y - startPt.y;
        this.snapLines = [];

        if (mode === 'move') {
          let nx = orig.x + dx;
          let ny = orig.y + dy;

          if (this.snapEnabled) {
            const snapped = this._computeSnap(el, nx, ny);
            nx = snapped.x;
            ny = snapped.y;
            this.snapLines = snapped.lines;
          }
          el.x = Math.round(nx);
          el.y = Math.round(ny);
          this.drag.changed = true;
        } else if (mode === 'resize') {
          const minSize = 24;
          let nx = orig.x, ny = orig.y, nw = orig.w, nh = orig.h;
          const keepRatio = (el.type === 'qr' || el.type === 'logo' || e.shiftKey);
          const ratio = orig.w / Math.max(1, orig.h);

          if (handle.includes('e')) nw = Math.max(minSize, orig.w + dx);
          if (handle.includes('s')) nh = Math.max(minSize, orig.h + dy);
          if (handle.includes('w')) {
            nw = Math.max(minSize, orig.w - dx);
            nx = orig.x + (orig.w - nw);
          }
          if (handle.includes('n')) {
            nh = Math.max(minSize, orig.h - dy);
            ny = orig.y + (orig.h - nh);
          }

          if (keepRatio) {
            nh = Math.max(minSize, Math.round(nw / ratio));
            if (handle.includes('n')) ny = orig.y + (orig.h - nh);
          }

          el.x = Math.round(nx);
          el.y = Math.round(ny);
          el.w = Math.round(nw);
          el.h = Math.round(nh);
          this.drag.changed = true;
        } else if (mode === 'rotate') {
          const cx = orig.x + orig.w / 2;
          const cy = orig.y + orig.h / 2;
          const angle = Math.atan2(pt.y - cy, pt.x - cx) * (180 / Math.PI) + 90;
          let deg = Math.round(angle);
          // Snap to 0, 90, 180, -90, 45 multiples
          for (const target of [0, 45, 90, 135, 180, -45, -90, -135, -180]) {
            if (Math.abs(deg - target) <= 4) { deg = target; break; }
          }
          el.rotation = deg;
          this.drag.changed = true;
        }

        this.render();
        this._notifySelection(true);
      });

      const endDrag = () => {
        if (this.drag && this.drag.changed) {
          this.pushHistory();
          this._notifySelection();
        }
        this.drag = null;
        this.snapLines = [];
        this.render();
      };

      this.canvas.addEventListener('pointerup', endDrag);
      this.canvas.addEventListener('pointercancel', endDrag);
    }

    _computeSnap(el, x, y) {
      const thresh = 7;
      const W = this.card.width;
      const H = this.card.height;
      const lines = [];

      const vTargets = [36, W / 2, W - 36];
      const hTargets = [36, H / 2, H - 36];

      for (const other of this.elements) {
        if (other.id === el.id || other.hidden) continue;
        vTargets.push(other.x, other.x + other.w / 2, other.x + other.w);
        hTargets.push(other.y, other.y + other.h / 2, other.y + other.h);
      }

      // Snap X (left, center, right)
      const xAnchors = [
        { offset: 0, val: x },
        { offset: el.w / 2, val: x + el.w / 2 },
        { offset: el.w, val: x + el.w }
      ];
      let snappedX = x;
      let bestDx = thresh + 1;
      let matchedV = null;
      for (const a of xAnchors) {
        for (const t of vTargets) {
          const d = Math.abs(a.val - t);
          if (d < bestDx) {
            bestDx = d;
            snappedX = t - a.offset;
            matchedV = t;
          }
        }
      }
      if (matchedV !== null) lines.push({ orientation: 'v', pos: matchedV });

      // Snap Y (top, middle, bottom)
      const yAnchors = [
        { offset: 0, val: y },
        { offset: el.h / 2, val: y + el.h / 2 },
        { offset: el.h, val: y + el.h }
      ];
      let snappedY = y;
      let bestDy = thresh + 1;
      let matchedH = null;
      for (const a of yAnchors) {
        for (const t of hTargets) {
          const d = Math.abs(a.val - t);
          if (d < bestDy) {
            bestDy = d;
            snappedY = t - a.offset;
            matchedH = t;
          }
        }
      }
      if (matchedH !== null) lines.push({ orientation: 'h', pos: matchedH });

      return { x: snappedX, y: snappedY, lines };
    }

    _notifySelection(live = false) {
      if (this.callbacks.onSelectionChange) this.callbacks.onSelectionChange(this.getSelected(), live);
    }

    _notifyState() {
      if (this.callbacks.onStateChange) this.callbacks.onStateChange();
      this._notifyHistory();
      this._notifySelection();
    }

    _notifyHistory() {
      if (this.callbacks.onHistoryChange) this.callbacks.onHistoryChange(this.canUndo(), this.canRedo());
    }
  }

  CS.CardEditor = CardEditor;
})(window.CardStudio);
