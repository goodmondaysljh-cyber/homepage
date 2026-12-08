/* ==========================================================================
   CardCraft Studio - Main Application Controller (PC & Mobile)
   ========================================================================== */

(function (CS) {
  'use strict';

  const Utils = CS.Utils;
  const PhotoProc = CS.PhotoProcessor;
  const LogoStudio = CS.LogoStudio;
  const Templates = CS.Templates;
  const ExportShare = CS.ExportShare;

  // App State
  let editor = null;
  let currentView = 'card'; // 'card' | 'logo' | 'export'
  let mobileDrawer = 'left'; // 'left' | 'right'
  let nudgeStep = 5;

  // Logo Studio state
  let logoConfig = LogoStudio.defaultConfig();
  let editingSavedLogoId = null;
  let editingCardLogoElId = null;

  // Export state
  let exportState = {
    target: 'card-front',
    width: 1800,
    height: 1000,
    keepRatio: true,
    aspectRatio: 1.8,
    format: 'image/png',
    quality: 0.92,
    targetKB: 0,
    includeCropMarks: true,
    lastResult: null,
    lastPreviewUrl: null
  };

  // ========================================================================
  // Initialization
  // ========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    registerServiceWorker();
    initCardEditor();
    initHeaderAndNav();
    initLeftPanels();
    initStageControls();
    initLogoStudioUI();
    initExportShareUI();
    initProjectsModal();
    initKeyboardShortcuts();

    // Initial UI sync
    syncProfileInputs();
    renderTemplateGrid();
    renderLayerList();
    renderInspector();
    renderLogoPreview();
    renderSavedLogos();
  });

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function initCardEditor() {
    const canvas = document.getElementById('card-canvas');
    editor = new CS.CardEditor(canvas, {
      onSelectionChange: (el, live) => {
        updateQuickFloatBar(el);
        if (live && el) {
          syncInspectorLiveCoords(el);
        } else {
          renderInspector();
          highlightLayerItem(el ? el.id : null);
        }
      },
      onStateChange: () => {
        syncOrientationButtons();
        syncSideButtons();
        renderLayerList();
        renderInspector();
        highlightActiveTemplate();
      },
      onHistoryChange: (canUndo, canRedo) => {
        document.getElementById('btn-undo').disabled = !canUndo;
        document.getElementById('btn-redo').disabled = !canRedo;
      }
    });
    syncOrientationButtons();
    syncSideButtons();
  }

  // ========================================================================
  // Top Header, Mode Switching & Mobile Bottom Nav
  // ========================================================================
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'export') {
      syncExportDefaultsForTarget(exportState.target);
      populateEmailDefaults();
      refreshExportPreview();
    } else if (viewName === 'logo') {
      syncLogoControlsFromConfig();
      renderLogoPreview();
      renderSavedLogos();
    } else if (viewName === 'card') {
      editor.render();
    }

    syncMobileNavActive();
  }

  function setMobileDrawer(drawer) {
    mobileDrawer = drawer;
    const left = document.getElementById('card-left-panel');
    const right = document.getElementById('card-right-panel');
    left.classList.toggle('mobile-open', drawer === 'left');
    right.classList.toggle('mobile-open', drawer === 'right');
    syncMobileNavActive();
  }

  function syncMobileNavActive() {
    document.querySelectorAll('.mob-nav-btn').forEach((b) => {
      const m = b.dataset.mobNav;
      let active = false;
      if (currentView === 'logo' && m === 'logo') active = true;
      else if (currentView === 'export' && m === 'export') active = true;
      else if (currentView === 'card') {
        if (mobileDrawer === 'right' && m === 'inspector') active = true;
        else if (mobileDrawer === 'left') {
          const activeLeftTab = document.querySelector('.panel-tab.active')?.dataset.leftTab;
          if (activeLeftTab === 'photo' && m === 'photo') active = true;
          else if (activeLeftTab !== 'photo' && m === 'tools') active = true;
        }
      }
      b.classList.toggle('active', active);
    });
  }

  function initHeaderAndNav() {
    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('btn-goto-export').addEventListener('click', () => {
      exportState.target = editor.activeSide === 'back' ? 'card-back' : 'card-front';
      switchView('export');
    });

    document.getElementById('btn-undo').addEventListener('click', () => {
      if (editor.undo()) Utils.toast('실행 취소되었습니다.');
    });

    document.getElementById('btn-redo').addEventListener('click', () => {
      if (editor.redo()) Utils.toast('다시 실행되었습니다.');
    });

    // Mobile Bottom Nav
    document.querySelectorAll('.mob-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nav = btn.dataset.mobNav;
        if (nav === 'logo') {
          switchView('logo');
        } else if (nav === 'export') {
          exportState.target = editor.activeSide === 'back' ? 'card-back' : 'card-front';
          switchView('export');
        } else if (nav === 'inspector') {
          switchView('card');
          setMobileDrawer('right');
        } else if (nav === 'photo') {
          switchView('card');
          setMobileDrawer('left');
          activateLeftTab('photo');
        } else {
          switchView('card');
          setMobileDrawer('left');
          activateLeftTab('templates');
        }
      });
    });
  }

  // ========================================================================
  // Left Tool Panels (Templates, Profile, Photo, Elements, Layers)
  // ========================================================================
  function activateLeftTab(tabName) {
    document.querySelectorAll('.panel-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.leftTab === tabName);
    });
    document.querySelectorAll('.left-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `left-pane-${tabName}`);
    });
    syncMobileNavActive();
  }

  function initLeftPanels() {
    document.querySelectorAll('.panel-tab').forEach((tab) => {
      tab.addEventListener('click', () => activateLeftTab(tab.dataset.leftTab));
    });

    // Orientation buttons
    document.getElementById('btn-orient-h').addEventListener('click', () => {
      editor.setOrientation('horizontal');
      Utils.toast('가로형 명함 (90×50mm)으로 전환했습니다.');
    });
    document.getElementById('btn-orient-v').addEventListener('click', () => {
      editor.setOrientation('vertical');
      Utils.toast('세로형 명함 (50×90mm)으로 전환했습니다.');
    });

    // Profile info inputs
    document.querySelectorAll('[data-profile]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const key = e.target.dataset.profile;
        editor.updateProfile({ [key]: e.target.value });
      });
    });

    // Photo upload (click + drag & drop)
    const fileInput = document.getElementById('photo-file-input');
    const dropzone = document.getElementById('photo-dropzone');

    async function handlePhotoFiles(files) {
      if (!files || !files.length) return;
      const file = files[0];
      if (!file.type.startsWith('image/')) {
        Utils.toast('이미지 파일(JPG, PNG, WebP)을 선택해 주세요.', 'error');
        return;
      }
      try {
        Utils.toast('사진을 불러오고 저작권 보호 리스타일링을 적용 중...');
        const { dataUrl } = await PhotoProc.readFileAsDataURL(file);
        const autoRestyle = document.getElementById('chk-auto-restyle').checked;
        await editor.addPhoto(dataUrl, autoRestyle);
        Utils.toast(
          autoRestyle
            ? '사진이 저작권 보호 아트워크 스타일로 자동 변환되어 추가되었습니다!'
            : '사진이 추가되었습니다. 속성 패널에서 스타일을 변경할 수 있습니다.',
          'success'
        );
        if (window.innerWidth <= 980) setMobileDrawer('right');
      } catch (err) {
        Utils.toast('사진을 불러오는 중 오류가 발생했습니다.', 'error');
      }
      fileInput.value = '';
    }

    fileInput.addEventListener('change', (e) => handlePhotoFiles(e.target.files));
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      handlePhotoFiles(e.dataTransfer.files);
    });

    // Quick Photo/Card Layout Buttons
    document.querySelectorAll('[data-quick-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        editor.applyQuickLayout(btn.dataset.quickLayout);
        Utils.toast('레이아웃 배치가 적용되었습니다.');
      });
    });

    // Element creation buttons
    document.getElementById('btn-open-logo-from-card').addEventListener('click', () => {
      editingCardLogoElId = null;
      document.getElementById('logo-editing-badge').style.display = 'none';
      document.getElementById('btn-logo-apply-card').textContent = '🪪 명함에 바로 적용';
      switchView('logo');
    });

    document.getElementById('btn-insert-current-logo').addEventListener('click', () => {
      editor.addOrUpdateLogo(logoConfig, null);
      Utils.toast('현재 개인 로고가 명함에 추가되었습니다!', 'success');
    });

    document.getElementById('btn-add-text').addEventListener('click', () => {
      editor.addText('새 텍스트를 입력하세요');
      if (window.innerWidth <= 980) setMobileDrawer('right');
    });
    document.getElementById('btn-add-qr').addEventListener('click', () => {
      editor.addQR();
      Utils.toast('연락처 자동 저장 QR코드가 추가되었습니다.');
    });
    document.getElementById('btn-add-rect').addEventListener('click', () => editor.addShape('rounded'));
    document.getElementById('btn-add-circle').addEventListener('click', () => editor.addShape('circle'));
    document.getElementById('btn-add-line').addEventListener('click', () => editor.addShape('line'));
  }

  function syncProfileInputs() {
    document.querySelectorAll('[data-profile]').forEach((input) => {
      const key = input.dataset.profile;
      input.value = editor.profile[key] || '';
    });
  }

  function renderTemplateGrid() {
    const grid = document.getElementById('template-grid');
    grid.innerHTML = '';
    Templates.LIST.forEach((tpl) => {
      const btn = document.createElement('button');
      btn.className = 'template-card';
      btn.dataset.templateId = tpl.id;
      const [c1, c2, c3] = tpl.previewColors;
      btn.innerHTML = `
        <div class="template-preview" style="background:linear-gradient(135deg, ${c1}22, ${c2}22);">
          <div class="template-mini-card ${tpl.orientation === 'vertical' ? 'vertical' : ''}" style="background:${c1};">
            <div style="position:absolute;top:0;left:0;width:${tpl.orientation === 'vertical' ? '100%' : '26%'};height:${tpl.orientation === 'vertical' ? '34%' : '100%'};background:${c2};"></div>
            <div style="position:absolute;bottom:7px;right:7px;width:36%;height:4px;border-radius:2px;background:${c3};opacity:0.75;"></div>
          </div>
        </div>
        <div class="template-info">
          <div class="template-name">${tpl.name}</div>
          <div class="template-cat">${tpl.category} · ${tpl.orientation === 'vertical' ? '세로형' : '가로형'}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        editor.applyTemplate(tpl.id, true);
        Utils.toast(`"${tpl.name}" 템플릿을 적용했습니다.`, 'success');
      });
      grid.appendChild(btn);
    });
    highlightActiveTemplate();
  }

  function highlightActiveTemplate() {
    document.querySelectorAll('.template-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.templateId === editor.card.templateId);
    });
  }

  function syncOrientationButtons() {
    const isV = editor.card.orientation === 'vertical';
    const frame = document.getElementById('canvas-frame');
    frame.classList.toggle('vertical', isV);
    frame.classList.toggle('horizontal', !isV);

    const hBtn = document.getElementById('btn-orient-h');
    const vBtn = document.getElementById('btn-orient-v');
    hBtn.className = isV ? 'btn btn-secondary btn-sm' : 'btn btn-soft btn-sm';
    vBtn.className = isV ? 'btn btn-soft btn-sm' : 'btn btn-secondary btn-sm';
  }

  function syncSideButtons() {
    document.getElementById('btn-side-front').classList.toggle('active', editor.activeSide === 'front');
    document.getElementById('btn-side-back').classList.toggle('active', editor.activeSide === 'back');
  }

  function renderLayerList() {
    const list = document.getElementById('layer-list');
    list.innerHTML = '';
    const els = [...editor.elements].reverse(); // Top layer first
    if (!els.length) {
      list.innerHTML = '<div style="font-size:12px;color:var(--text-muted);text-align:center;padding:20px;">요소가 없습니다.</div>';
      return;
    }
    const typeTag = { text: 'TXT', photo: '사진', logo: '로고', qr: 'QR', shape: '도형' };
    els.forEach((el) => {
      const row = document.createElement('div');
      row.className = `layer-item ${editor.selectedId === el.id ? 'active' : ''}`;
      row.dataset.layerId = el.id;
      const label = el.type === 'text' ? (el.text || el.name).slice(0, 18) : el.name;
      row.innerHTML = `
        <div class="layer-meta">
          <span class="layer-tag">${typeTag[el.type] || '요소'}</span>
          <span class="layer-name" style="${el.hidden ? 'opacity:0.45;text-decoration:line-through;' : ''}">${escapeHtml(label)}</span>
        </div>
        <div class="layer-actions">
          <button class="mini-icon-btn" data-act="up" title="앞으로">↑</button>
          <button class="mini-icon-btn" data-act="down" title="뒤로">↓</button>
          <button class="mini-icon-btn" data-act="hide" title="숨기기/보이기">${el.hidden ? '🙈' : '👁'}</button>
          <button class="mini-icon-btn" data-act="lock" title="잠금">${el.locked ? '🔒' : '🔓'}</button>
          <button class="mini-icon-btn" data-act="del" title="삭제">✕</button>
        </div>
      `;
      row.addEventListener('click', (e) => {
        const actBtn = e.target.closest('[data-act]');
        if (actBtn) {
          e.stopPropagation();
          const act = actBtn.dataset.act;
          if (act === 'up') editor.moveLayer(el.id, 'forward');
          else if (act === 'down') editor.moveLayer(el.id, 'backward');
          else if (act === 'hide') editor.toggleHidden(el.id);
          else if (act === 'lock') editor.toggleLock(el.id);
          else if (act === 'del') editor.deleteElement(el.id);
          return;
        }
        editor.select(el.id);
      });
      list.appendChild(row);
    });
  }

  function highlightLayerItem(id) {
    document.querySelectorAll('.layer-item').forEach((row) => {
      row.classList.toggle('active', row.dataset.layerId === id);
    });
  }

  // ========================================================================
  // Stage Controls (Front/Back, Grid, Snap, Floating Alignment Bar)
  // ========================================================================
  function initStageControls() {
    document.getElementById('btn-side-front').addEventListener('click', () => editor.setSide('front'));
    document.getElementById('btn-side-back').addEventListener('click', () => editor.setSide('back'));

    const gridBtn = document.getElementById('btn-toggle-grid');
    gridBtn.addEventListener('click', () => {
      editor.showGrid = !editor.showGrid;
      gridBtn.classList.toggle('active', editor.showGrid);
      editor.render();
    });

    const snapBtn = document.getElementById('btn-toggle-snap');
    snapBtn.addEventListener('click', () => {
      editor.snapEnabled = !editor.snapEnabled;
      snapBtn.classList.toggle('active', editor.snapEnabled);
    });

    const mobInspBtn = document.getElementById('btn-mobile-inspector');
    mobInspBtn.addEventListener('click', () => {
      setMobileDrawer(mobileDrawer === 'right' ? 'left' : 'right');
    });

    document.querySelectorAll('#quick-float-bar [data-align]').forEach((btn) => {
      btn.addEventListener('click', () => editor.alignSelected(btn.dataset.align));
    });
    document.getElementById('btn-float-dup').addEventListener('click', () => editor.duplicateSelected());
    document.getElementById('btn-float-del').addEventListener('click', () => editor.deleteElement());
  }

  function updateQuickFloatBar(el) {
    const bar = document.getElementById('quick-float-bar');
    bar.classList.toggle('hidden', !el);
  }

  // ========================================================================
  // Right Inspector Panel (Background, Intuitive Position Pad, Photo Restyler, Text, Logo, QR, Shape)
  // ========================================================================
  function syncInspectorLiveCoords(el) {
    const setVal = (id, v) => {
      const node = document.getElementById(id);
      if (node && document.activeElement !== node) node.value = Math.round(v);
    };
    setVal('insp-x', el.x);
    setVal('insp-y', el.y);
    setVal('insp-w', el.w);
    setVal('insp-h', el.h);
    setVal('insp-rot', el.rotation || 0);
    const rotLbl = document.getElementById('val-insp-rot');
    if (rotLbl) rotLbl.textContent = `${Math.round(el.rotation || 0)}°`;
  }

  function renderInspector() {
    const el = editor.getSelected();
    const titleEl = document.getElementById('inspector-title');
    const badgeEl = document.getElementById('inspector-badge');
    const body = document.getElementById('inspector-body');

    if (!el) {
      titleEl.textContent = '명함 배경 & 빠른 배치';
      badgeEl.textContent = editor.activeSide === 'front' ? '앞면' : '뒷면';
      renderBackgroundInspector(body);
      return;
    }

    const typeNames = {
      text: ['텍스트 속성', 'TEXT'],
      photo: ['사진 & 저작권 보호 리스타일', '사진'],
      logo: ['개인 로고 속성', '로고'],
      qr: ['QR 코드 속성', 'QR'],
      shape: ['도형 속성', '도형']
    };
    const [t, b] = typeNames[el.type] || ['요소 속성', '요소'];
    titleEl.textContent = t;
    badgeEl.textContent = el.locked ? `${b} · 잠금` : b;

    body.innerHTML = '';

    // 1) Type-specific primary controls first for Photo & Logo & Text!
    if (el.type === 'photo') body.appendChild(buildPhotoInspector(el));
    if (el.type === 'logo') body.appendChild(buildLogoElementInspector(el));
    if (el.type === 'text') body.appendChild(buildTextInspector(el));
    if (el.type === 'qr') body.appendChild(buildQRInspector(el));
    if (el.type === 'shape') body.appendChild(buildShapeInspector(el));

    // 2) Always include Intuitive 상하좌우 Position, Alignment, D-Pad & Layer Controls!
    body.appendChild(buildPositionAndOrderInspector(el));
  }

  function renderBackgroundInspector(body) {
    const bg = editor.sideData.background;
    const palettes = [
      ['#ffffff', '#f8fafc', 'solid'],
      ['#0f172a', '#1e293b', 'gradient'],
      ['#4f46e5', '#1e1b4b', 'gradient'],
      ['#172554', '#1e40af', 'gradient'],
      ['#f7f3eb', '#efe8da', 'solid'],
      ['#eef2ff', '#fce7f3', 'gradient'],
      ['#064e3b', '#10b981', 'gradient'],
      ['#f43f5e', '#fb923c', 'gradient']
    ];

    body.innerHTML = `
      <div class="section-card">
        <div class="section-title">배경 스타일</div>
        <div class="grid-2" style="margin-bottom:10px;">
          <button id="bg-type-solid" class="style-chip ${bg.type !== 'gradient' ? 'active' : ''}" style="text-align:center;">단색 배경</button>
          <button id="bg-type-grad" class="style-chip ${bg.type === 'gradient' ? 'active' : ''}" style="text-align:center;">그라데이션</button>
        </div>
        <div class="grid-2">
          <div class="field-group">
            <label class="field-label">배경색 1</label>
            <input id="bg-color1" class="color-input" type="color" value="${bg.color1 || '#ffffff'}" />
          </div>
          <div class="field-group" style="${bg.type === 'gradient' ? '' : 'opacity:0.45;'}">
            <label class="field-label">배경색 2</label>
            <input id="bg-color2" class="color-input" type="color" value="${bg.color2 || '#4f46e5'}" />
          </div>
        </div>
        ${bg.type === 'gradient' ? `
          <div class="field-group" style="margin-top:8px;">
            <label class="field-label">그라데이션 각도 <span id="val-bg-angle" class="field-val">${bg.angle || 135}°</span></label>
            <input id="bg-angle" class="range" type="range" min="0" max="360" value="${bg.angle || 135}" />
          </div>` : ''}
        <div class="field-group" style="margin-top:10px;">
          <label class="field-label">추천 컬러 팔레트</label>
          <div id="bg-swatches" class="swatch-row"></div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">명함 전체 빠른 배치 (상·하·좌·우)</div>
        <div class="grid-2">
          <button class="btn btn-secondary btn-sm" data-insp-layout="photo-left">◀ 사진 좌측</button>
          <button class="btn btn-secondary btn-sm" data-insp-layout="photo-right">▶ 사진 우측</button>
          <button class="btn btn-secondary btn-sm" data-insp-layout="photo-top">▲ 사진 상단</button>
          <button class="btn btn-secondary btn-sm" data-insp-layout="photo-bottom">▼ 사진 하단</button>
          <button class="btn btn-secondary btn-sm" data-insp-layout="center-profile">● 중앙 프로필</button>
          <button class="btn btn-secondary btn-sm" data-insp-layout="full-bg">▣ 전체 배경</button>
        </div>
      </div>

      <div class="info-banner">
        💡 캔버스에서 <strong>텍스트·사진·로고·QR</strong>을 클릭(터치)하면 상하좌우 미세 이동 패드, 사진 저작권 보호 리스타일링, 로고 수정 도구가 여기에 표시됩니다.
      </div>
    `;

    body.querySelector('#bg-type-solid').addEventListener('click', () => editor.updateBackground({ type: 'solid' }));
    body.querySelector('#bg-type-grad').addEventListener('click', () => editor.updateBackground({ type: 'gradient' }));
    body.querySelector('#bg-color1').addEventListener('input', (e) => {
      editor.sideData.background.color1 = e.target.value;
      editor.render();
    });
    body.querySelector('#bg-color1').addEventListener('change', () => editor.pushHistory());
    body.querySelector('#bg-color2').addEventListener('input', (e) => {
      editor.sideData.background.color2 = e.target.value;
      editor.render();
    });
    body.querySelector('#bg-color2').addEventListener('change', () => editor.pushHistory());

    const angleInp = body.querySelector('#bg-angle');
    if (angleInp) {
      angleInp.addEventListener('input', (e) => {
        editor.sideData.background.angle = Number(e.target.value);
        body.querySelector('#val-bg-angle').textContent = `${e.target.value}°`;
        editor.render();
      });
      angleInp.addEventListener('change', () => editor.pushHistory());
    }

    const sw = body.querySelector('#bg-swatches');
    palettes.forEach(([c1, c2, type]) => {
      const b = document.createElement('button');
      b.className = 'swatch';
      b.style.background = type === 'gradient' ? `linear-gradient(135deg, ${c1}, ${c2})` : c1;
      b.addEventListener('click', () => editor.updateBackground({ type, color1: c1, color2: c2 }));
      sw.appendChild(b);
    });

    body.querySelectorAll('[data-insp-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        editor.applyQuickLayout(btn.dataset.inspLayout);
        Utils.toast('명함 레이아웃이 재배치되었습니다.');
      });
    });
  }

  function buildPositionAndOrderInspector(el) {
    const wrap = document.createElement('div');
    wrap.className = 'section-card';
    wrap.innerHTML = `
      <div class="section-title">
        <span>직관적 상·하·좌·우 배치</span>
        <span style="font-size:11px;color:var(--primary);">스텝 ${nudgeStep}px</span>
      </div>

      <div class="align-grid">
        <button class="align-btn" data-al="left" title="왼쪽 여백 정렬">◧</button>
        <button class="align-btn" data-al="center-x" title="가로 중앙">◫</button>
        <button class="align-btn" data-al="right" title="오른쪽 여백 정렬">◨</button>
        <button class="align-btn" data-al="top" title="상단 여백 정렬">⬆</button>
        <button class="align-btn" data-al="center-y" title="세로 중앙">⬌</button>
        <button class="align-btn" data-al="bottom" title="하단 여백 정렬">⬇</button>
      </div>

      <div class="dpad-wrap" style="margin-bottom:10px;">
        <div class="dpad">
          <div></div>
          <button class="dpad-btn" data-nudge="0,-1" title="위로">▲</button>
          <div></div>
          <button class="dpad-btn" data-nudge="-1,0" title="왼쪽">◀</button>
          <div class="dpad-center" id="dpad-step-toggle" style="cursor:pointer;" title="이동 간격 변경">${nudgeStep}px</div>
          <button class="dpad-btn" data-nudge="1,0" title="오른쪽">▶</button>
          <div></div>
          <button class="dpad-btn" data-nudge="0,1" title="아래로">▼</button>
          <div></div>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:5px;">
          <div class="grid-2">
            <button class="btn btn-secondary btn-sm" data-al="edge-left">좌측 끝</button>
            <button class="btn btn-secondary btn-sm" data-al="edge-right">우측 끝</button>
          </div>
          <div class="grid-2">
            <button class="btn btn-secondary btn-sm" data-al="edge-top">상단 끝</button>
            <button class="btn btn-secondary btn-sm" data-al="edge-bottom">하단 끝</button>
          </div>
          <div class="grid-3">
            <button class="btn ${nudgeStep === 1 ? 'btn-soft' : 'btn-secondary'} btn-sm" data-step="1">1px</button>
            <button class="btn ${nudgeStep === 5 ? 'btn-soft' : 'btn-secondary'} btn-sm" data-step="5">5px</button>
            <button class="btn ${nudgeStep === 15 ? 'btn-soft' : 'btn-secondary'} btn-sm" data-step="15">15px</button>
          </div>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:10px;">
        <div><label class="field-label">X</label><input id="insp-x" class="input" type="number" value="${Math.round(el.x)}" style="padding:6px;" /></div>
        <div><label class="field-label">Y</label><input id="insp-y" class="input" type="number" value="${Math.round(el.y)}" style="padding:6px;" /></div>
        <div><label class="field-label">너비</label><input id="insp-w" class="input" type="number" min="16" value="${Math.round(el.w)}" style="padding:6px;" /></div>
        <div><label class="field-label">높이</label><input id="insp-h" class="input" type="number" min="4" value="${Math.round(el.h)}" style="padding:6px;" /></div>
      </div>

      <div class="grid-2" style="margin-bottom:10px;">
        <div class="field-group">
          <label class="field-label">회전 <span id="val-insp-rot" class="field-val">${Math.round(el.rotation || 0)}°</span></label>
          <input id="insp-rot" class="range" type="range" min="-180" max="180" value="${Math.round(el.rotation || 0)}" />
        </div>
        <div class="field-group">
          <label class="field-label">투명도 <span id="val-insp-op" class="field-val">${Math.round((el.opacity ?? 1) * 100)}%</span></label>
          <input id="insp-op" class="range" type="range" min="10" max="100" value="${Math.round((el.opacity ?? 1) * 100)}" />
        </div>
      </div>

      <div class="section-title" style="margin-top:4px;">레이어 순서 &amp; 관리</div>
      <div class="grid-4" style="margin-bottom:8px;">
        <button class="btn btn-secondary btn-sm" data-ord="front">맨앞</button>
        <button class="btn btn-secondary btn-sm" data-ord="forward">앞</button>
        <button class="btn btn-secondary btn-sm" data-ord="backward">뒤</button>
        <button class="btn btn-secondary btn-sm" data-ord="back">맨뒤</button>
      </div>
      <div class="grid-3">
        <button id="insp-btn-lock" class="btn btn-secondary btn-sm">${el.locked ? '🔓 잠금해제' : '🔒 잠금'}</button>
        <button id="insp-btn-dup" class="btn btn-soft btn-sm">복제</button>
        <button id="insp-btn-del" class="btn btn-danger-soft btn-sm">삭제</button>
      </div>
    `;

    wrap.querySelectorAll('[data-al]').forEach((b) => {
      b.addEventListener('click', () => editor.alignSelected(b.dataset.al));
    });
    wrap.querySelectorAll('[data-nudge]').forEach((b) => {
      b.addEventListener('click', () => {
        const [dx, dy] = b.dataset.nudge.split(',').map(Number);
        editor.nudgeSelected(dx * nudgeStep, dy * nudgeStep);
      });
    });
    wrap.querySelectorAll('[data-step]').forEach((b) => {
      b.addEventListener('click', () => {
        nudgeStep = Number(b.dataset.step);
        renderInspector();
      });
    });
    const dpadCenter = wrap.querySelector('#dpad-step-toggle');
    if (dpadCenter) {
      dpadCenter.addEventListener('click', () => {
        nudgeStep = nudgeStep === 1 ? 5 : nudgeStep === 5 ? 15 : 1;
        renderInspector();
      });
    }

    ['x', 'y', 'w', 'h'].forEach((prop) => {
      const inp = wrap.querySelector(`#insp-${prop}`);
      inp.addEventListener('change', (e) => {
        const val = Number(e.target.value);
        if (Number.isFinite(val)) editor.updateSelected({ [prop]: prop === 'w' ? Math.max(16, val) : prop === 'h' ? Math.max(4, val) : val }, true);
      });
    });

    wrap.querySelector('#insp-rot').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      wrap.querySelector('#val-insp-rot').textContent = `${v}°`;
      editor.updateSelected({ rotation: v }, false);
    });
    wrap.querySelector('#insp-rot').addEventListener('change', () => editor.pushHistory());

    wrap.querySelector('#insp-op').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      wrap.querySelector('#val-insp-op').textContent = `${v}%`;
      editor.updateSelected({ opacity: v / 100 }, false);
    });
    wrap.querySelector('#insp-op').addEventListener('change', () => editor.pushHistory());

    wrap.querySelectorAll('[data-ord]').forEach((b) => {
      b.addEventListener('click', () => editor.moveLayer(el.id, b.dataset.ord));
    });
    wrap.querySelector('#insp-btn-lock').addEventListener('click', () => editor.toggleLock(el.id));
    wrap.querySelector('#insp-btn-dup').addEventListener('click', () => editor.duplicateSelected());
    wrap.querySelector('#insp-btn-del').addEventListener('click', () => editor.deleteElement(el.id));

    return wrap;
  }

  function buildPhotoInspector(el) {
    const s = Object.assign(PhotoProc.DEFAULT_SETTINGS(), el.photoSettings || {});
    const wrap = document.createElement('div');
    wrap.className = 'section-card';
    wrap.innerHTML = `
      <div class="section-title">
        <span>✨ 사진 저작권 보호 리스타일링</span>
        <span style="font-size:10.5px;color:#059669;">${s.style !== 'original' ? '변환 적용됨' : '원본'}</span>
      </div>

      <div class="grid-2" style="margin-bottom:10px;">
        <button id="btn-photo-remix" class="btn btn-accent btn-sm">🎲 원클릭 리믹스</button>
        <label class="btn btn-secondary btn-sm" for="replace-photo-input" style="cursor:pointer;">📷 사진 교체</label>
        <input id="replace-photo-input" type="file" accept="image/*" hidden />
      </div>

      <div class="field-group">
        <label class="field-label">아트워크 스타일 변환</label>
        <div class="chip-grid" id="photo-style-chips"></div>
      </div>

      ${s.style === 'duotone' ? `
        <div class="grid-2" style="margin:8px 0;">
          <div class="field-group">
            <label class="field-label">듀오톤 어두운 색</label>
            <input id="p-duo-dark" class="color-input" type="color" value="${s.duotoneDark}" />
          </div>
          <div class="field-group">
            <label class="field-label">듀오톤 밝은 색</label>
            <input id="p-duo-light" class="color-input" type="color" value="${s.duotoneLight}" />
          </div>
        </div>` : ''}

      <div class="field-group">
        <label class="field-label">스타일 변형 강도 <span id="v-p-int" class="field-val">${s.intensity}%</span></label>
        <input id="p-intensity" class="range" type="range" min="0" max="100" value="${s.intensity}" />
      </div>

      <div class="grid-2">
        <div class="field-group">
          <label class="field-label">색조 변경 <span id="v-p-hue" class="field-val">${s.hueShift}°</span></label>
          <input id="p-hue" class="range" type="range" min="-180" max="180" value="${s.hueShift}" />
        </div>
        <div class="field-group">
          <label class="field-label">채도 <span id="v-p-sat" class="field-val">${s.saturation}%</span></label>
          <input id="p-sat" class="range" type="range" min="0" max="200" value="${s.saturation}" />
        </div>
      </div>

      <div class="grid-2">
        <div class="field-group">
          <label class="field-label">밝기 <span id="v-p-bri" class="field-val">${s.brightness}%</span></label>
          <input id="p-bri" class="range" type="range" min="50" max="150" value="${s.brightness}" />
        </div>
        <div class="field-group">
          <label class="field-label">대비 <span id="v-p-con" class="field-val">${s.contrast}%</span></label>
          <input id="p-con" class="range" type="range" min="50" max="180" value="${s.contrast}" />
        </div>
      </div>

      <div class="grid-2">
        <div class="field-group">
          <label class="field-label">확대(크롭) <span id="v-p-zoom" class="field-val">${Math.round((s.zoom || 1) * 100)}%</span></label>
          <input id="p-zoom" class="range" type="range" min="100" max="240" value="${Math.round((s.zoom || 1) * 100)}" />
        </div>
        <div class="field-group">
          <label class="field-label">질감 그레인 <span id="v-p-grain" class="field-val">${s.grain}</span></label>
          <input id="p-grain" class="range" type="range" min="0" max="60" value="${s.grain}" />
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:10px;">
        <button id="p-flip-h" class="btn ${s.flipH ? 'btn-soft' : 'btn-secondary'} btn-sm">⇄ 좌우 반전</button>
        <button id="p-flip-v" class="btn ${s.flipV ? 'btn-soft' : 'btn-secondary'} btn-sm">⇅ 상하 반전</button>
      </div>

      <div class="field-group">
        <label class="field-label">프레임 마스크 모양</label>
        <div class="grid-3" id="photo-mask-chips"></div>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <div class="field-group">
          <label class="field-label">모서리 둥글기 <span id="v-p-rad" class="field-val">${s.borderRadius}px</span></label>
          <input id="p-rad" class="range" type="range" min="0" max="120" value="${s.borderRadius}" />
        </div>
        <div class="field-group">
          <label class="field-label">테두리 두께 / 색</label>
          <div class="color-row">
            <input id="p-bw" class="range" type="range" min="0" max="14" value="${s.borderWidth}" />
            <input id="p-bc" class="color-input" type="color" value="${s.borderColor}" />
          </div>
        </div>
      </div>
    `;

    // Style chips
    const chipBox = wrap.querySelector('#photo-style-chips');
    PhotoProc.STYLES.forEach((st) => {
      const b = document.createElement('button');
      b.className = `style-chip ${s.style === st.id ? 'active' : ''}`;
      b.textContent = st.name;
      b.title = st.desc;
      b.addEventListener('click', () => {
        editor.updateSelectedPhotoSettings({ style: st.id, copyrightRemixed: st.id !== 'original' }, true);
        renderInspector();
      });
      chipBox.appendChild(b);
    });

    // Mask chips
    const maskBox = wrap.querySelector('#photo-mask-chips');
    PhotoProc.MASKS.forEach((m) => {
      const b = document.createElement('button');
      b.className = `style-chip ${s.mask === m.id ? 'active' : ''}`;
      b.style.textAlign = 'center';
      b.textContent = m.name;
      b.addEventListener('click', () => {
        editor.updateSelectedPhotoSettings({ mask: m.id }, true);
        renderInspector();
      });
      maskBox.appendChild(b);
    });

    wrap.querySelector('#btn-photo-remix').addEventListener('click', () => {
      const remixed = PhotoProc.autoRemix(s);
      editor.updateSelectedPhotoSettings(remixed, true);
      renderInspector();
      Utils.toast('새로운 저작권 보호 아트워크 스타일로 리믹스했습니다!', 'success');
    });

    wrap.querySelector('#replace-photo-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const { dataUrl } = await PhotoProc.readFileAsDataURL(file);
      await editor.replaceSelectedPhoto(dataUrl, true);
      Utils.toast('사진이 교체되었습니다.', 'success');
    });

    const bindRange = (id, key, valId, suffix = '', scale = 1) => {
      const inp = wrap.querySelector(id);
      if (!inp) return;
      inp.addEventListener('input', (e) => {
        const raw = Number(e.target.value);
        const lbl = wrap.querySelector(valId);
        if (lbl) lbl.textContent = `${raw}${suffix}`;
        editor.updateSelectedPhotoSettings({ [key]: raw / scale }, false);
      });
      inp.addEventListener('change', () => editor.pushHistory());
    };

    bindRange('#p-intensity', 'intensity', '#v-p-int', '%');
    bindRange('#p-hue', 'hueShift', '#v-p-hue', '°');
    bindRange('#p-sat', 'saturation', '#v-p-sat', '%');
    bindRange('#p-bri', 'brightness', '#v-p-bri', '%');
    bindRange('#p-con', 'contrast', '#v-p-con', '%');
    bindRange('#p-zoom', 'zoom', '#v-p-zoom', '%', 100);
    bindRange('#p-grain', 'grain', '#v-p-grain', '');
    bindRange('#p-rad', 'borderRadius', '#v-p-rad', 'px');

    wrap.querySelector('#p-bw').addEventListener('input', (e) => {
      editor.updateSelectedPhotoSettings({ borderWidth: Number(e.target.value) }, false);
    });
    wrap.querySelector('#p-bc').addEventListener('input', (e) => {
      editor.updateSelectedPhotoSettings({ borderColor: e.target.value }, false);
    });

    const duoD = wrap.querySelector('#p-duo-dark');
    const duoL = wrap.querySelector('#p-duo-light');
    if (duoD) duoD.addEventListener('input', (e) => editor.updateSelectedPhotoSettings({ duotoneDark: e.target.value }, false));
    if (duoL) duoL.addEventListener('input', (e) => editor.updateSelectedPhotoSettings({ duotoneLight: e.target.value }, false));

    wrap.querySelector('#p-flip-h').addEventListener('click', () => {
      editor.updateSelectedPhotoSettings({ flipH: !s.flipH }, true);
      renderInspector();
    });
    wrap.querySelector('#p-flip-v').addEventListener('click', () => {
      editor.updateSelectedPhotoSettings({ flipV: !s.flipV }, true);
      renderInspector();
    });

    return wrap;
  }

  function buildLogoElementInspector(el) {
    const wrap = document.createElement('div');
    wrap.className = 'section-card';
    wrap.innerHTML = `
      <div class="section-title">개인 로고 편집 &amp; 내보내기</div>
      <button id="btn-edit-this-logo" class="btn btn-accent btn-full" style="margin-bottom:8px;">
        ✨ 로고 스튜디오에서 이 로고 수정하기
      </button>
      <button id="btn-download-this-logo" class="btn btn-soft btn-full btn-sm">
        ⬇️ 이 로고만 다운로드 (크기·용량 조정)
      </button>
    `;

    wrap.querySelector('#btn-edit-this-logo').addEventListener('click', () => {
      if (el.logoConfig) logoConfig = Utils.clone(el.logoConfig);
      editingCardLogoElId = el.id;
      document.getElementById('logo-editing-badge').style.display = 'inline-block';
      document.getElementById('btn-logo-apply-card').textContent = '✅ 명함의 로고 업데이트';
      switchView('logo');
    });

    wrap.querySelector('#btn-download-this-logo').addEventListener('click', () => {
      if (el.logoConfig) logoConfig = Utils.clone(el.logoConfig);
      exportState.target = 'logo';
      switchView('export');
    });

    return wrap;
  }

  function buildTextInspector(el) {
    const wrap = document.createElement('div');
    wrap.className = 'section-card';
    const fontOpts = Utils.FONTS.map(
      (f) => `<option value="${escapeHtml(f.value)}" ${el.fontFamily === f.value ? 'selected' : ''}>${f.label}</option>`
    ).join('');

    wrap.innerHTML = `
      <div class="section-title">텍스트 내용 &amp; 서체</div>
      <div class="field-group">
        <textarea id="t-content" class="textarea" rows="2">${escapeHtml(el.text)}</textarea>
      </div>
      <div class="field-group">
        <label class="field-label">글꼴</label>
        <select id="t-font" class="select">${fontOpts}</select>
      </div>
      <div class="grid-2">
        <div class="field-group">
          <label class="field-label">크기 <span id="v-t-size" class="field-val">${el.fontSize}px</span></label>
          <input id="t-size" class="range" type="range" min="10" max="76" value="${el.fontSize}" />
        </div>
        <div class="field-group">
          <label class="field-label">굵기</label>
          <select id="t-weight" class="select">
            <option value="400" ${el.fontWeight == '400' ? 'selected' : ''}>보통 (400)</option>
            <option value="500" ${el.fontWeight == '500' ? 'selected' : ''}>중간 (500)</option>
            <option value="600" ${el.fontWeight == '600' ? 'selected' : ''}>세미볼드 (600)</option>
            <option value="700" ${el.fontWeight == '700' ? 'selected' : ''}>굵게 (700)</option>
          </select>
        </div>
      </div>
      <div class="grid-2">
        <div class="field-group">
          <label class="field-label">글자 색상</label>
          <div class="color-row">
            <input id="t-color" class="color-input" type="color" value="${el.color || '#0f172a'}" />
            <div class="swatch-row" style="margin-top:0;">
              <button class="swatch" data-tc="#0f172a" style="background:#0f172a;width:20px;height:20px;"></button>
              <button class="swatch" data-tc="#ffffff" style="background:#ffffff;width:20px;height:20px;"></button>
              <button class="swatch" data-tc="#4f46e5" style="background:#4f46e5;width:20px;height:20px;"></button>
              <button class="swatch" data-tc="#d4af37" style="background:#d4af37;width:20px;height:20px;"></button>
            </div>
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">텍스트 정렬</label>
          <div class="grid-3">
            <button class="style-chip ${el.align === 'left' ? 'active' : ''}" data-ta="left" style="text-align:center;">좌</button>
            <button class="style-chip ${el.align === 'center' ? 'active' : ''}" data-ta="center" style="text-align:center;">중</button>
            <button class="style-chip ${el.align === 'right' ? 'active' : ''}" data-ta="right" style="text-align:center;">우</button>
          </div>
        </div>
      </div>
      <div class="field-group" style="margin-top:6px;">
        <label class="field-label">자간 <span id="v-t-ls" class="field-val">${el.letterSpacing || 0}px</span></label>
        <input id="t-ls" class="range" type="range" min="-2" max="16" value="${el.letterSpacing || 0}" />
      </div>
    `;

    wrap.querySelector('#t-content').addEventListener('input', (e) => {
      editor.updateSelected({ text: e.target.value }, false);
    });
    wrap.querySelector('#t-content').addEventListener('change', () => editor.pushHistory());

    wrap.querySelector('#t-font').addEventListener('change', (e) => editor.updateSelected({ fontFamily: e.target.value }, true));
    wrap.querySelector('#t-weight').addEventListener('change', (e) => editor.updateSelected({ fontWeight: e.target.value }, true));

    wrap.querySelector('#t-size').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      wrap.querySelector('#v-t-size').textContent = `${v}px`;
      editor.updateSelected({ fontSize: v }, false);
    });
    wrap.querySelector('#t-size').addEventListener('change', () => editor.pushHistory());

    wrap.querySelector('#t-color').addEventListener('input', (e) => editor.updateSelected({ color: e.target.value }, false));
    wrap.querySelector('#t-color').addEventListener('change', () => editor.pushHistory());

    wrap.querySelectorAll('[data-tc]').forEach((b) => {
      b.addEventListener('click', () => {
        editor.updateSelected({ color: b.dataset.tc }, true);
        wrap.querySelector('#t-color').value = b.dataset.tc;
      });
    });

    wrap.querySelectorAll('[data-ta]').forEach((b) => {
      b.addEventListener('click', () => {
        editor.updateSelected({ align: b.dataset.ta }, true);
        renderInspector();
      });
    });

    wrap.querySelector('#t-ls').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      wrap.querySelector('#v-t-ls').textContent = `${v}px`;
      editor.updateSelected({ letterSpacing: v }, false);
    });
    wrap.querySelector('#t-ls').addEventListener('change', () => editor.pushHistory());

    return wrap;
  }

  function buildQRInspector(el) {
    const wrap = document.createElement('div');
    wrap.className = 'section-card';
    wrap.innerHTML = `
      <div class="section-title">QR 코드 설정 (스마트폰 스캔 지원)</div>
      <div class="field-group">
        <label class="field-label">QR 데이터 유형</label>
        <select id="qr-mode" class="select">
          <option value="vcard" ${el.qrMode === 'vcard' ? 'selected' : ''}>연락처 자동 저장 (vCard)</option>
          <option value="url" ${el.qrMode === 'url' ? 'selected' : ''}>내 웹사이트 URL</option>
          <option value="custom" ${el.qrMode === 'custom' ? 'selected' : ''}>직접 링크 / 텍스트 입력</option>
        </select>
      </div>
      ${el.qrMode === 'custom' ? `
        <div class="field-group">
          <label class="field-label">QR 링크 / 내용</label>
          <input id="qr-val" class="input" value="${escapeHtml(el.qrValue || '')}" placeholder="https://instagram.com/..." />
        </div>` : ''}
      <div class="grid-2">
        <div class="field-group">
          <label class="field-label">QR 코드 색</label>
          <input id="qr-fg" class="color-input" type="color" value="${el.fgColor || '#0f172a'}" />
        </div>
        <div class="field-group">
          <label class="field-label">QR 배경 색</label>
          <input id="qr-bg" class="color-input" type="color" value="${el.bgColor || '#ffffff'}" />
        </div>
      </div>
    `;

    wrap.querySelector('#qr-mode').addEventListener('change', (e) => {
      editor.updateSelected({ qrMode: e.target.value }, true);
      renderInspector();
    });
    const qrVal = wrap.querySelector('#qr-val');
    if (qrVal) {
      qrVal.addEventListener('input', (e) => editor.updateSelected({ qrValue: e.target.value }, false));
      qrVal.addEventListener('change', () => editor.pushHistory());
    }
    wrap.querySelector('#qr-fg').addEventListener('input', (e) => editor.updateSelected({ fgColor: e.target.value }, false));
    wrap.querySelector('#qr-bg').addEventListener('input', (e) => editor.updateSelected({ bgColor: e.target.value }, false));
    return wrap;
  }

  function buildShapeInspector(el) {
    const wrap = document.createElement('div');
    wrap.className = 'section-card';
    wrap.innerHTML = `
      <div class="section-title">도형 스타일</div>
      <div class="grid-2">
        <div class="field-group">
          <label class="field-label">채우기 색</label>
          <div class="color-row">
            <input id="s-fill" class="color-input" type="color" value="${el.fill === 'transparent' ? '#4f46e5' : (el.fill || '#4f46e5')}" />
            <label style="font-size:11.5px;"><input id="s-fill-none" type="checkbox" ${el.fill === 'transparent' ? 'checked' : ''} /> 투명</label>
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">테두리 색 / 두께</label>
          <div class="color-row">
            <input id="s-stroke" class="color-input" type="color" value="${el.stroke === 'transparent' ? '#0f172a' : (el.stroke || '#0f172a')}" />
            <input id="s-sw" class="input" type="number" min="0" max="20" value="${el.strokeWidth || 0}" style="width:54px;padding:5px;" />
          </div>
        </div>
      </div>
      <div class="field-group" style="margin-top:8px;">
        <label class="field-label">모서리 둥글기 <span id="v-s-rad" class="field-val">${el.borderRadius || 0}px</span></label>
        <input id="s-rad" class="range" type="range" min="0" max="120" value="${el.borderRadius || 0}" />
      </div>
    `;

    wrap.querySelector('#s-fill').addEventListener('input', (e) => {
      wrap.querySelector('#s-fill-none').checked = false;
      editor.updateSelected({ fill: e.target.value }, false);
    });
    wrap.querySelector('#s-fill-none').addEventListener('change', (e) => {
      editor.updateSelected({ fill: e.target.checked ? 'transparent' : wrap.querySelector('#s-fill').value }, true);
    });
    wrap.querySelector('#s-stroke').addEventListener('input', (e) => {
      editor.updateSelected({ stroke: e.target.value, strokeWidth: Math.max(1, el.strokeWidth || 2) }, false);
    });
    wrap.querySelector('#s-sw').addEventListener('change', (e) => {
      editor.updateSelected({ strokeWidth: Number(e.target.value) || 0 }, true);
    });
    wrap.querySelector('#s-rad').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      wrap.querySelector('#v-s-rad').textContent = `${v}px`;
      editor.updateSelected({ borderRadius: v, shapeKind: v > 0 && el.shapeKind === 'rect' ? 'rounded' : el.shapeKind }, false);
    });
    return wrap;
  }

  // ========================================================================
  // Personal Logo Studio Controller
  // ========================================================================
  function initLogoStudioUI() {
    // Stage background switcher
    document.querySelectorAll('[data-logo-stage-bg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-logo-stage-bg]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const box = document.getElementById('logo-preview-box');
        box.className = `logo-preview-box ${btn.dataset.logoStageBg}`;
      });
    });

    // Presets
    const presetList = document.getElementById('logo-preset-list');
    LogoStudio.PRESETS.forEach((p) => {
      const b = document.createElement('button');
      b.className = 'style-chip';
      b.textContent = p.name;
      b.addEventListener('click', () => {
        logoConfig = Utils.clone(p.config);
        syncLogoControlsFromConfig();
        renderLogoPreview();
        Utils.toast(`"${p.name}" 로고 프리셋을 불러왔습니다.`);
      });
      presetList.appendChild(b);
    });

    // Fonts & Frames dropdowns
    const fontSel = document.getElementById('logo-font-family');
    Utils.FONTS.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f.value;
      opt.textContent = f.label;
      fontSel.appendChild(opt);
    });

    const frameSel = document.getElementById('logo-frame');
    LogoStudio.FRAMES.forEach((fr) => {
      const opt = document.createElement('option');
      opt.value = fr.id;
      opt.textContent = fr.name;
      frameSel.appendChild(opt);
    });

    // Vector Icon Picker
    const iconGrid = document.getElementById('logo-icon-grid');
    LogoStudio.ICONS.forEach((ic) => {
      const btn = document.createElement('button');
      btn.className = 'icon-choice';
      btn.dataset.iconId = ic.id;
      btn.title = ic.name;
      btn.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ic.path}"/></svg>`;
      btn.addEventListener('click', () => {
        logoConfig.iconId = ic.id;
        syncLogoControlsFromConfig();
        renderLogoPreview();
      });
      iconGrid.appendChild(btn);
    });

    // Mode, Layout, BgMode chip selectors
    document.querySelectorAll('[data-logo-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        logoConfig.mode = b.dataset.logoMode;
        syncLogoControlsFromConfig();
        renderLogoPreview();
      });
    });
    document.querySelectorAll('[data-logo-layout]').forEach((b) => {
      b.addEventListener('click', () => {
        logoConfig.layout = b.dataset.logoLayout;
        syncLogoControlsFromConfig();
        renderLogoPreview();
      });
    });
    document.querySelectorAll('[data-logo-bgmode]').forEach((b) => {
      b.addEventListener('click', () => {
        logoConfig.bgMode = b.dataset.logoBgmode;
        syncLogoControlsFromConfig();
        renderLogoPreview();
      });
    });

    // Bind text/range/color inputs
    const bindInput = (id, key, isNum = false, valLabelId = null, suffix = '') => {
      const el = document.getElementById(id);
      const evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => {
        logoConfig[key] = el.type === 'checkbox' ? el.checked : isNum ? Number(el.value) : el.value;
        if (valLabelId) document.getElementById(valLabelId).textContent = `${logoConfig[key]}${suffix}`;
        renderLogoPreview();
      });
    };

    bindInput('logo-brand-text', 'brandText');
    bindInput('logo-initials', 'initials');
    bindInput('logo-sub-text', 'subText');
    bindInput('logo-font-family', 'fontFamily');
    bindInput('logo-font-size', 'fontSize', true, 'val-logo-fontsize');
    bindInput('logo-letter-spacing', 'letterSpacing', true, 'val-logo-spacing');
    bindInput('logo-icon-size', 'iconSize', true, 'val-logo-iconsize');
    bindInput('logo-icon-rotation', 'iconRotation', true, 'val-logo-iconrot', '°');
    bindInput('logo-gap', 'gap', true, 'val-logo-gap');
    bindInput('logo-frame', 'frame');
    bindInput('logo-primary-color', 'primaryColor');
    bindInput('logo-secondary-color', 'secondaryColor');
    bindInput('logo-text-color', 'textColor');
    bindInput('logo-icon-color', 'iconColor');
    bindInput('logo-use-gradient', 'useGradient');
    bindInput('logo-shadow', 'shadow');
    bindInput('logo-bg-color', 'bgColor');
    bindInput('logo-bg-color2', 'bgColor2');
    bindInput('logo-border-radius', 'borderRadius', true);

    // Logo Stage Buttons
    document.getElementById('btn-logo-apply-card').addEventListener('click', () => {
      editor.addOrUpdateLogo(logoConfig, editingCardLogoElId);
      const wasUpdate = !!editingCardLogoElId;
      editingCardLogoElId = null;
      document.getElementById('logo-editing-badge').style.display = 'none';
      document.getElementById('btn-logo-apply-card').textContent = '🪪 명함에 바로 적용';
      switchView('card');
      Utils.toast(wasUpdate ? '명함의 로고가 수정되었습니다!' : '개인 로고가 명함에 추가되었습니다!', 'success');
    });

    document.getElementById('btn-logo-save-lib').addEventListener('click', () => {
      const saved = LogoStudio.saveLogo(logoConfig.brandText || logoConfig.initials || '내 로고', logoConfig, editingSavedLogoId);
      editingSavedLogoId = saved.id;
      renderSavedLogos();
      Utils.toast('로고가 보관함에 저장되었습니다. 언제든 다시 수정할 수 있어요!', 'success');
    });

    document.getElementById('btn-logo-download-opt').addEventListener('click', () => {
      exportState.target = 'logo';
      switchView('export');
    });

    syncLogoControlsFromConfig();
  }

  function syncLogoControlsFromConfig() {
    const c = logoConfig;
    document.getElementById('logo-brand-text').value = c.brandText || '';
    document.getElementById('logo-initials').value = c.initials || '';
    document.getElementById('logo-sub-text').value = c.subText || '';
    document.getElementById('logo-font-family').value = c.fontFamily;
    document.getElementById('logo-font-size').value = c.fontSize;
    document.getElementById('val-logo-fontsize').textContent = c.fontSize;
    document.getElementById('logo-letter-spacing').value = c.letterSpacing;
    document.getElementById('val-logo-spacing').textContent = c.letterSpacing;
    document.getElementById('logo-icon-size').value = c.iconSize;
    document.getElementById('val-logo-iconsize').textContent = c.iconSize;
    document.getElementById('logo-icon-rotation').value = c.iconRotation || 0;
    document.getElementById('val-logo-iconrot').textContent = `${c.iconRotation || 0}°`;
    document.getElementById('logo-gap').value = c.gap;
    document.getElementById('val-logo-gap').textContent = c.gap;
    document.getElementById('logo-frame').value = c.frame;
    document.getElementById('logo-primary-color').value = c.primaryColor;
    document.getElementById('logo-secondary-color').value = c.secondaryColor;
    document.getElementById('logo-text-color').value = c.textColor;
    document.getElementById('logo-icon-color').value = c.iconColor;
    document.getElementById('logo-use-gradient').checked = !!c.useGradient;
    document.getElementById('logo-shadow').checked = !!c.shadow;
    document.getElementById('logo-bg-color').value = c.bgColor;
    document.getElementById('logo-bg-color2').value = c.bgColor2 || c.bgColor;
    document.getElementById('logo-border-radius').value = c.borderRadius || 0;

    document.querySelectorAll('[data-logo-mode]').forEach((b) => b.classList.toggle('active', b.dataset.logoMode === c.mode));
    document.querySelectorAll('[data-logo-layout]').forEach((b) => b.classList.toggle('active', b.dataset.logoLayout === c.layout));
    document.querySelectorAll('[data-logo-bgmode]').forEach((b) => b.classList.toggle('active', b.dataset.logoBgmode === c.bgMode));
    document.querySelectorAll('.icon-choice').forEach((b) => b.classList.toggle('active', b.dataset.iconId === c.iconId));
  }

  function renderLogoPreview() {
    const svg = LogoStudio.buildSVG(logoConfig, 520, 320);
    document.getElementById('logo-preview-box').innerHTML = svg;
  }

  function renderSavedLogos() {
    const grid = document.getElementById('saved-logo-grid');
    const list = LogoStudio.getSavedLogos();
    if (!list.length) {
      grid.innerHTML = '<div style="grid-column:span 2;font-size:12px;color:var(--text-muted);text-align:center;padding:12px;">저장된 로고가 없습니다. 위에서 "로고 보관함에 저장"을 눌러보세요.</div>';
      return;
    }
    grid.innerHTML = '';
    list.forEach((item) => {
      const svg = LogoStudio.buildSVG(item.config, 320, 200);
      const url = LogoStudio.svgToDataURL(svg);
      const card = document.createElement('div');
      card.className = 'saved-logo-card';
      card.innerHTML = `
        <div class="saved-logo-thumb"><img src="${url}" alt="${escapeHtml(item.name)}" /></div>
        <div style="font-size:12px;font-weight:700;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.name)}</div>
        <div class="grid-3">
          <button class="btn btn-soft btn-sm" data-la="edit">수정</button>
          <button class="btn btn-secondary btn-sm" data-la="use">삽입</button>
          <button class="btn btn-danger-soft btn-sm" data-la="del">삭제</button>
        </div>
      `;
      card.querySelector('[data-la="edit"]').addEventListener('click', () => {
        logoConfig = Utils.clone(item.config);
        editingSavedLogoId = item.id;
        syncLogoControlsFromConfig();
        renderLogoPreview();
        Utils.toast(`"${item.name}" 로고를 불러왔습니다.`);
      });
      card.querySelector('[data-la="use"]').addEventListener('click', () => {
        editor.addOrUpdateLogo(item.config, null);
        switchView('card');
        Utils.toast('보관함 로고를 명함에 추가했습니다!', 'success');
      });
      card.querySelector('[data-la="del"]').addEventListener('click', () => {
        LogoStudio.deleteLogo(item.id);
        renderSavedLogos();
      });
      grid.appendChild(card);
    });
  }

  // ========================================================================
  // Export Size/KB Optimizer & Email / SNS Sharing Controller
  // ========================================================================
  const debouncedRefreshExport = Utils.debounce(() => refreshExportPreview(), 160);

  function syncExportDefaultsForTarget(target) {
    exportState.target = target;
    document.querySelectorAll('[data-export-target]').forEach((b) => {
      b.classList.toggle('active', b.dataset.exportTarget === target);
    });

    const isLogo = target === 'logo';
    const isVert = editor.card.orientation === 'vertical';

    if (isLogo) {
      exportState.width = 1024;
      exportState.height = 640;
      exportState.aspectRatio = 1024 / 640;
    } else if (target === 'card-both-v') {
      exportState.width = isVert ? 800 : 1200;
      exportState.height = Math.round(exportState.width * ((editor.card.height * 2 + 144) / (editor.card.width + 96)));
      exportState.aspectRatio = exportState.width / exportState.height;
    } else if (target === 'card-both-h') {
      exportState.width = 1800;
      exportState.height = Math.round(exportState.width * ((editor.card.height + 96) / (editor.card.width * 2 + 144)));
      exportState.aspectRatio = exportState.width / exportState.height;
    } else {
      exportState.width = isVert ? 1000 : 1800;
      exportState.height = isVert ? 1800 : 1000;
      exportState.aspectRatio = exportState.width / exportState.height;
    }

    // Format availability
    const fmtSel = document.getElementById('export-format');
    const svgOpt = fmtSel.querySelector('option[value="image/svg+xml"]');
    const pdfOpt = fmtSel.querySelector('option[value="application/pdf"]');
    svgOpt.disabled = !isLogo;
    pdfOpt.disabled = isLogo;
    if (!isLogo && exportState.format === 'image/svg+xml') exportState.format = 'image/png';
    if (isLogo && exportState.format === 'application/pdf') exportState.format = 'image/png';
    fmtSel.value = exportState.format;

    document.getElementById('export-width').value = exportState.width;
    document.getElementById('export-height').value = exportState.height;
    syncExportFormatControls();
  }

  function syncExportFormatControls() {
    const fmt = exportState.format;
    document.getElementById('export-pdf-options').style.display = fmt === 'application/pdf' ? 'block' : 'none';
    const isRaster = fmt === 'image/png' || fmt === 'image/jpeg' || fmt === 'image/webp';
    document.getElementById('export-quality-wrap').style.display = (fmt === 'image/jpeg' || fmt === 'image/webp') ? 'block' : 'none';
    document.getElementById('export-targetkb-wrap').style.display = isRaster ? 'block' : 'none';
  }

  async function refreshExportPreview() {
    document.getElementById('stat-size').textContent = '계산 중...';
    try {
      const res = await ExportShare.prepareExport(editor, logoConfig, {
        target: exportState.target,
        format: exportState.format,
        width: exportState.width,
        height: exportState.height,
        quality: exportState.quality,
        targetKB: exportState.targetKB,
        includeCropMarks: exportState.includeCropMarks
      });

      if (exportState.lastPreviewUrl && exportState.lastPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(exportState.lastPreviewUrl);
      }
      exportState.lastResult = res;
      exportState.lastPreviewUrl = res.previewUrl;

      document.getElementById('export-preview-img').src = res.previewUrl;
      document.getElementById('stat-dim').textContent = `${res.width} × ${res.height} px`;
      document.getElementById('stat-size').textContent = Utils.formatBytes(res.size);
      document.getElementById('stat-fmt').textContent = res.ext.toUpperCase();
      document.getElementById('stat-qual').textContent = `${Math.round((res.quality || 1) * 100)}%`;
    } catch (err) {
      document.getElementById('stat-size').textContent = '오류';
    }
  }

  function populateEmailDefaults() {
    const p = editor.profile;
    document.getElementById('email-subject').value = `[디지털 명함] ${p.company ? p.company + ' ' : ''}${p.name || ''}입니다.`;
    document.getElementById('email-body').value = `안녕하세요.\n${ExportShare.buildShareText(p)}\n\n(첨부된 명함 이미지를 확인해 주세요.)`;
  }

  function initExportShareUI() {
    // Target selection
    document.querySelectorAll('[data-export-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncExportDefaultsForTarget(btn.dataset.exportTarget);
        refreshExportPreview();
      });
    });

    // Size presets
    document.querySelectorAll('[data-size-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.sizePreset;
        const isLogo = exportState.target === 'logo';
        const isVert = editor.card.orientation === 'vertical';
        let w = 1800, h = 1000;
        if (isLogo) {
          if (p === 'print') { w = 2048; h = 1260; }
          else if (p === 'hd') { w = 1200; h = 740; }
          else if (p === 'mobile') { w = 800; h = 500; }
          else { w = 512; h = 320; }
        } else {
          if (p === 'print') { w = isVert ? 591 : 1063; h = isVert ? 1063 : 591; }
          else if (p === 'hd') { w = isVert ? 1000 : 1800; h = isVert ? 1800 : 1000; }
          else if (p === 'mobile') { w = isVert ? 600 : 1080; h = isVert ? 1080 : 600; }
          else { w = isVert ? 400 : 720; h = isVert ? 720 : 400; }
        }
        exportState.width = w;
        exportState.height = h;
        exportState.aspectRatio = w / h;
        document.getElementById('export-width').value = w;
        document.getElementById('export-height').value = h;
        refreshExportPreview();
      });
    });

    // Custom Width / Height
    const wInp = document.getElementById('export-width');
    const hInp = document.getElementById('export-height');
    const ratioChk = document.getElementById('export-keep-ratio');

    wInp.addEventListener('input', () => {
      const w = Utils.clamp(Number(wInp.value) || 64, 64, 4096);
      exportState.width = w;
      if (ratioChk.checked) {
        exportState.height = Utils.clamp(Math.round(w / exportState.aspectRatio), 64, 4096);
        hInp.value = exportState.height;
      }
      debouncedRefreshExport();
    });
    hInp.addEventListener('input', () => {
      const h = Utils.clamp(Number(hInp.value) || 64, 64, 4096);
      exportState.height = h;
      if (ratioChk.checked) {
        exportState.width = Utils.clamp(Math.round(h * exportState.aspectRatio), 64, 4096);
        wInp.value = exportState.width;
      }
      debouncedRefreshExport();
    });

    // Format, PDF Crop Marks, Quality, Target KB
    document.getElementById('export-format').addEventListener('change', (e) => {
      exportState.format = e.target.value;
      syncExportFormatControls();
      refreshExportPreview();
    });

    document.getElementById('export-crop-marks').addEventListener('change', (e) => {
      exportState.includeCropMarks = e.target.checked;
      refreshExportPreview();
    });

    const qualInp = document.getElementById('export-quality');
    qualInp.addEventListener('input', () => {
      exportState.quality = Number(qualInp.value) / 100;
      document.getElementById('val-export-quality').textContent = `${qualInp.value}%`;
      debouncedRefreshExport();
    });

    const kbInp = document.getElementById('export-target-kb');
    document.querySelectorAll('[data-kb]').forEach((b) => {
      b.addEventListener('click', () => {
        const kb = Number(b.dataset.kb);
        exportState.targetKB = kb;
        kbInp.value = kb;
        document.querySelectorAll('[data-kb]').forEach((x) => {
          x.className = Number(x.dataset.kb) === kb ? 'btn btn-soft btn-sm' : 'btn btn-secondary btn-sm';
        });
        // If user sets a strict small KB while on PNG, suggest/keep working seamlessly
        refreshExportPreview();
      });
    });
    kbInp.addEventListener('input', () => {
      exportState.targetKB = Math.max(0, Number(kbInp.value) || 0);
      debouncedRefreshExport();
    });

    // Download button
    document.getElementById('btn-export-download').addEventListener('click', async () => {
      if (!exportState.lastResult) await refreshExportPreview();
      const res = exportState.lastResult;
      const filename = ExportShare.getFileName(editor, logoConfig, exportState.target, res.ext);
      Utils.downloadBlob(res.blob, filename);
      Utils.toast(`${filename} (${Utils.formatBytes(res.size)}) 다운로드 완료!`, 'success');
    });

    // Native Share (Mobile / PC Web Share API)
    const triggerNativeShare = async () => {
      if (!exportState.lastResult) await refreshExportPreview();
      const res = exportState.lastResult;
      const filename = ExportShare.getFileName(editor, logoConfig, exportState.target, res.ext);
      const outcome = await ExportShare.nativeShare(res.blob, filename, editor.profile);
      if (outcome.shared) {
        Utils.toast('공유가 완료되었습니다!', 'success');
      } else if (outcome.unsupported) {
        // Fallback: copy image or download
        Utils.downloadBlob(res.blob, filename);
        Utils.toast('PC 브라우저에서는 이미지가 자동 저장되었습니다. 카톡·메일에 바로 첨부해 주세요!', 'info', 3400);
      }
    };
    document.getElementById('btn-export-native-share').addEventListener('click', triggerNativeShare);

    // Copy PNG image to clipboard
    document.getElementById('btn-export-copy-img').addEventListener('click', async () => {
      try {
        const src = await ExportShare.buildSourceCanvas(editor, logoConfig, exportState.target, exportState.width, exportState.height);
        await ExportShare.copyImageToClipboard(src.canvas);
        Utils.toast('이미지가 클립보드에 복사되었습니다! 카카오톡·메일에서 Ctrl+V로 붙여넣으세요.', 'success', 3200);
      } catch (err) {
        Utils.toast(err.message || '복사에 실패했습니다. 다운로드를 이용해 주세요.', 'warning', 3500);
      }
    });

    // vCard download
    document.getElementById('btn-export-vcard').addEventListener('click', () => {
      ExportShare.downloadVCard(editor.profile);
      Utils.toast('연락처 파일(.vcf)이 저장되었습니다. 모바일에서 열면 바로 주소록에 등록됩니다!', 'success');
    });

    // Email sending
    document.getElementById('btn-send-email').addEventListener('click', async () => {
      if (!exportState.lastResult) await refreshExportPreview();
      const res = exportState.lastResult;
      const filename = ExportShare.getFileName(editor, logoConfig, exportState.target, res.ext);
      ExportShare.sendViaEmail({
        to: document.getElementById('email-to').value.trim(),
        subject: document.getElementById('email-subject').value.trim(),
        body: document.getElementById('email-body').value,
        blob: res.blob,
        filename
      });
      Utils.toast('명함 이미지가 자동 저장되며 메일 앱이 열립니다. 저장된 파일을 첨부해 발송하세요!', 'success', 3600);
    });

    // SNS buttons
    document.querySelectorAll('[data-sns]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const platform = btn.dataset.sns;
        if (platform === 'native') {
          await triggerNativeShare();
        } else if (platform === 'copytext') {
          const text = ExportShare.buildShareText(editor.profile);
          try {
            await navigator.clipboard.writeText(text);
            Utils.toast('명함 연락처 텍스트가 복사되었습니다!', 'success');
          } catch (e) {
            Utils.toast('텍스트 복사에 실패했습니다.', 'error');
          }
        } else {
          ExportShare.openSNSShare(platform, editor.profile);
        }
      });
    });
  }

  // ========================================================================
  // Projects Save / Load Modal
  // ========================================================================
  function initProjectsModal() {
    const modal = document.getElementById('projects-modal');
    const openModal = () => {
      document.getElementById('project-name-input').value = `${editor.profile.name || '내'} 명함`;
      renderProjectList();
      modal.classList.add('open');
    };
    const closeModal = () => modal.classList.remove('open');

    document.getElementById('btn-projects').addEventListener('click', openModal);
    document.getElementById('btn-close-projects').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    document.getElementById('btn-save-project').addEventListener('click', () => {
      const name = document.getElementById('project-name-input').value.trim();
      const saved = editor.saveNamedProject(name);
      if (saved) {
        renderProjectList();
        Utils.toast(`"${saved.name}" 프로젝트가 저장되었습니다!`, 'success');
      }
    });
  }

  function renderProjectList() {
    const box = document.getElementById('project-list');
    const list = editor.getSavedProjects();
    if (!list.length) {
      box.innerHTML = '<div style="grid-column:span 2;text-align:center;font-size:12.5px;color:var(--text-muted);padding:20px;">저장된 프로젝트가 아직 없습니다.</div>';
      return;
    }
    box.innerHTML = '';
    list.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'project-card';
      const dateStr = new Date(p.savedAt).toLocaleDateString('ko-KR');
      card.innerHTML = `
        <img src="${p.thumb}" alt="${escapeHtml(p.name)}" />
        <div class="project-card-foot">
          <div style="font-size:12.5px;font-weight:700;margin-bottom:2px;">${escapeHtml(p.name)}</div>
          <div style="font-size:11px;color:var(--text-muted);margin-bottom:8px;">${dateStr}</div>
          <div class="grid-2">
            <button class="btn btn-soft btn-sm" data-pa="load">불러오기</button>
            <button class="btn btn-danger-soft btn-sm" data-pa="del">삭제</button>
          </div>
        </div>
      `;
      card.querySelector('[data-pa="load"]').addEventListener('click', () => {
        editor.loadNamedProject(p.id);
        syncProfileInputs();
        document.getElementById('projects-modal').classList.remove('open');
        Utils.toast(`"${p.name}" 프로젝트를 불러왔습니다.`, 'success');
      });
      card.querySelector('[data-pa="del"]').addEventListener('click', () => {
        editor.deleteNamedProject(p.id);
        renderProjectList();
      });
      box.appendChild(card);
    });
  }

  // ========================================================================
  // Keyboard Shortcuts (PC Ergonomics)
  // ========================================================================
  function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (currentView !== 'card') return;
      const tag = (e.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (typing) return;
        e.preventDefault();
        if (e.shiftKey) editor.redo();
        else editor.undo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        if (typing) return;
        e.preventDefault();
        editor.redo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        if (typing) return;
        e.preventDefault();
        editor.duplicateSelected();
        return;
      }

      if (typing) return;

      const sel = editor.getSelected();
      if (!sel) return;

      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft') { e.preventDefault(); editor.nudgeSelected(-step, 0); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); editor.nudgeSelected(step, 0); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); editor.nudgeSelected(0, -step); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); editor.nudgeSelected(0, step); }
      else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        editor.deleteElement();
      }
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})(window.CardStudio);
