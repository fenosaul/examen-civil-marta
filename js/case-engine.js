/* =====================================================================
   MODO CASO · INTERACTIVE LAWYER RPG ENGINE
   "El Expediente de Villa Miralles" · Mobile-First Safari + Desktop
   ===================================================================== */
window.CASE_ENGINE = (function () {
  'use strict';

  let activeAudioEl = null;
  let activeAudioBox = null;

  function stopAudio() {
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (e) {}
      activeAudioEl = null;
    }
    if (activeAudioBox) {
      activeAudioBox.classList.remove('playing');
      const btn = activeAudioBox.querySelector('.caso-audio-play');
      if (btn) btn.textContent = '▶';
      activeAudioBox = null;
    }
  }

  function defaultCaseState() {
    return {
      started: false,
      stepIdx: 0,
      cred: 60,        // 0..100
      trust: 60,       // 0..100
      bal: 0,          // -50..+50
      etica: 10,       // -100..+100
      alertaRival: 0,  // 0..3
      evidence: [],    // ['ev_fotocopia', ...]
      audiosUnlocked: ['clara'],
      flags: {},       // { clara_confeso: true, ap7_pillado: true, ... }
      audit: {},       // { q_masc_cautelares: { ok: true, chosen: '...', law: '...' } }
      // Interactive sub-states
      agendaDone: [],
      agendaActiveLoc: null,
      agendaSubPhase: 'intro', // 'intro' | 'legal' | 'lightbox'
      lightboxFound: {},       // { stepOrLocId: ['hs_1', ...] }
      lightboxBacklit: false,
      corkSolved: {},          // { slot1: true }
      crossIdx: 0,
      crossPressed: {},
      crossSolved: false,
      closingPicked: {},       // { p1: optIdx }
      closingDone: false,
      stepAnswered: {},        // { stepId: optIdx }
      osintAnswered: {},       // { flagId: { ok: bool } }
      checkpoints: {},         // { 1: snapshot, 2: snapshot, ... }
      bestEnding: null
    };
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function cloneClean(cs) {
    const copy = JSON.parse(JSON.stringify(cs));
    copy.checkpoints = {};
    return copy;
  }

  function saveCheckpoint(cs, actNum) {
    if (!cs.checkpoints) cs.checkpoints = {};
    if (!cs.checkpoints[actNum]) {
      cs.checkpoints[actNum] = cloneClean(cs);
    }
  }

  function grantEvidence(cs, list) {
    if (!list || !list.length) return;
    list.forEach(id => {
      if (!cs.evidence.includes(id)) cs.evidence.push(id);
    });
  }

  function unlockAudio(cs, id) {
    if (!id) return;
    if (!cs.audiosUnlocked.includes(id)) cs.audiosUnlocked.push(id);
  }

  function osintCount(cs) {
    return ['pepica_pillada', 'ap7_pillado', 'mascleta_pillada'].filter(f => cs.flags[f]).length;
  }

  function computeEnding(cs) {
    if (cs.flags.pacto_pasillo_aceptado) return 'A';
    if (cs.cred < 35 || cs.bal <= -18) return 'D';
    if (cs.bal < 8 || (cs.alertaRival >= 2 && !cs.flags.clara_confeso)) return 'C';
    if (cs.flags.pacto_turbio_ines || cs.etica < -15 || cs.trust < 35) return 'B';
    if (cs.cred >= 70 && cs.bal >= 20 && cs.flags.hipotesis_corcho && !cs.flags.pacto_turbio_ines) return 'S';
    return 'B';
  }

  function showObjectionSplash(label) {
    const el = document.createElement('div');
    el.className = 'caso-objection-banner';
    el.innerHTML = `<div class="caso-objection-stamp">${label || '¡OBJECIÓN!'}</div>`;
    document.body.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 1200);
  }

  function playGavelSfx(host) {
    if (host && host.sfxCorrect) host.sfxCorrect();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || (host && !host.isSoundOn())) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(52, ctx.currentTime + 0.18);
      g.gain.setValueAtTime(0.28, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.23);
    } catch (e) {}
  }

  function renderAudioWidget(audioId) {
    const DATA = window.CASE_DATA;
    const aud = DATA.AUDIOS[audioId];
    if (!aud) return '';
    const bars = Array.from({ length: 18 }, () => '<span></span>').join('');
    return `
      <div class="caso-audio-box" data-audio-src="${aud.src}" data-audio-id="${aud.id}">
        <div class="caso-audio-head">
          <div class="caso-audio-title">${aud.title}</div>
          <button type="button" class="caso-audio-transcript-btn" data-toggle-tr="${aud.id}">📜 Transcripción</button>
        </div>
        <div class="caso-audio-controls">
          <button type="button" class="caso-audio-play" aria-label="Reproducir audio">▶</button>
          <div class="caso-audio-wave">${bars}</div>
        </div>
        <div class="caso-audio-transcript hidden" id="tr-${aud.id}">${aud.transcript}</div>
      </div>
    `;
  }

  function wireAudioWidgets(root) {
    root.querySelectorAll('.caso-audio-box').forEach(box => {
      const playBtn = box.querySelector('.caso-audio-play');
      const trBtn = box.querySelector('.caso-audio-transcript-btn');
      const trEl = box.querySelector('.caso-audio-transcript');
      if (trBtn && trEl) {
        trBtn.addEventListener('click', () => {
          trEl.classList.toggle('hidden');
        });
      }
      if (playBtn) {
        playBtn.addEventListener('click', () => {
          const src = box.dataset.audioSrc;
          if (activeAudioBox === box && activeAudioEl && !activeAudioEl.paused) {
            stopAudio();
            return;
          }
          stopAudio();
          const a = new Audio(src);
          activeAudioEl = a;
          activeAudioBox = box;
          box.classList.add('playing');
          playBtn.textContent = '⏸';
          a.play().catch(() => {
            if (trEl) trEl.classList.remove('hidden');
            stopAudio();
          });
          a.addEventListener('ended', () => stopAudio());
        });
      }
    });
  }

  function renderOsintCard(osint, cs) {
    if (!osint) return '';
    const done = cs.osintAnswered[osint.flag];
    return `
      <div class="caso-osint-box">
        <div class="caso-osint-badge">${osint.badge}</div>
        <p style="margin:0 0 8px;font-size:13.8px;line-height:1.48;">${osint.question}</p>
        <p style="margin:0 0 10px;font-size:12px;color:#BAE6FD;">💡 <em>${osint.hint}</em></p>
        ${!done ? `
          <div class="caso-choices" style="margin-top:6px;">
            ${osint.options.map((o, i) => `
              <button type="button" class="caso-choice-btn is-osint" data-osint-opt="${i}">
                <span class="caso-choice-letter" style="background:#0284C7;color:#FFF;">${['A', 'B', 'C'][i]}</span>
                <span>${o.text}</span>
              </button>
            `).join('')}
          </div>
        ` : `
          <div class="caso-feedback ${done.ok ? 'good' : 'warn'}" style="margin-top:6px;">
            ${done.ok ? osint.okMsg : osint.failMsg}
          </div>
        `}
      </div>
    `;
  }

  function renderExpedienteSheet(cs, onClose, pickMode) {
    const DATA = window.CASE_DATA;
    const sheetRoot = document.createElement('div');
    sheetRoot.className = 'caso-sheet-backdrop';
    let tab = pickMode ? 'pruebas' : 'pruebas';

    function draw() {
      const evHtml = cs.evidence.length
        ? cs.evidence.map(id => {
            const ev = DATA.EVIDENCE[id];
            if (!ev) return '';
            return `
              <div class="caso-ev-item ${pickMode ? 'clickable' : ''}" data-pick-ev="${ev.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                  <strong style="font-size:14px;color:#22183A;">${ev.icon} ${ev.title}</strong>
                  <span style="font-size:10.5px;font-weight:800;background:#F3E8FF;color:#7E0060;padding:2px 8px;border-radius:999px;">${ev.tag}</span>
                </div>
                <p style="margin:0;font-size:12.8px;line-height:1.45;color:#4B3D5C;">${ev.summary}</p>
                ${pickMode ? '<div style="margin-top:7px;font-size:12px;font-weight:900;color:#DC2626;">👆 Tocar para gritar ¡OBJECIÓN! con esta prueba</div>' : ''}
              </div>
            `;
          }).join('')
        : '<p style="font-size:13.5px;color:#6B5D7A;">Todavía no has incorporado pruebas al expediente.</p>';

      const audHtml = cs.audiosUnlocked.map(id => renderAudioWidget(id)).join('');

      const charsHtml = Object.values(DATA.CHARACTERS).map(c => `
        <div class="caso-ev-item" style="display:flex;gap:11px;align-items:center;">
          <img src="${c.img}" alt="${c.name}" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #830065;flex-shrink:0;" />
          <div>
            <strong style="font-size:14px;color:#22183A;">${c.name}</strong>
            <div style="font-size:11.5px;font-weight:700;color:#830065;">${c.role}</div>
            <p style="margin:3px 0 0;font-size:12.5px;color:#4B3D5C;line-height:1.38;">${c.bio}</p>
          </div>
        </div>
      `).join('');

      const osintItems = [
        { flag: 'pepica_pillada', title: '🗺️ Coartada geográfica La Pepica vs. Ciutat de la Justícia', desc: 'Av. Prof. López Piñero 14 ↔ Passeig de Neptú 6 (~4,5 km, >50 min a pie).' },
        { flag: 'ap7_pillado', title: '🛣️ Peaje fantasma de la Autopista AP-7 (2024)', desc: 'La AP-7 entre Alicante y Tarragona dejó de ser de peaje el 1 de enero de 2020.' },
        { flag: 'mascleta_pillada', title: '🧨 Mascletà inexistente del 20 de marzo de 2024', desc: 'Las Fallas de València terminan el 19 de marzo (Cremà): el 20 no hay Mascletà.' }
      ];
      const osintHtml = `
        <p style="font-size:13px;color:#4B3D5C;margin:0 0 10px;">Premio opcional por investigar localizaciones y eventos reales de València y Alacant fuera del juego (Google Maps / calendario real): <strong>${osintCount(cs)} / 3 descubiertas</strong>.</p>
        ${osintItems.map(it => `
          <div class="caso-ev-item" style="border-left:4px solid ${cs.flags[it.flag] ? '#16A34A' : '#CBD5E1'};">
            <strong style="font-size:13.5px;">${cs.flags[it.flag] ? '✅' : '🔒'} ${it.title}</strong>
            <p style="margin:4px 0 0;font-size:12.5px;color:#4B3D5C;">${cs.flags[it.flag] ? it.desc : 'Pista aún sin desenmascarar. Escucha atentamente los audios y revisa fechas y direcciones reales.'}</p>
          </div>
        `).join('')}
      `;

      sheetRoot.innerHTML = `
        <div class="caso-sheet">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:16px;color:#22183A;">${pickMode ? '⚖️ Elige la prueba para ¡OBJECIÓN!' : '📁 Expediente · Villa Miralles'}</strong>
            <button type="button" class="caso-hud-btn" style="background:#22183A;color:#FFF;" id="caso-sheet-close">✕ Cerrar</button>
          </div>
          ${!pickMode ? `
            <div class="caso-sheet-tabs">
              <button type="button" class="caso-sheet-tab ${tab === 'pruebas' ? 'active' : ''}" data-stab="pruebas">📄 Pruebas (${cs.evidence.length})</button>
              <button type="button" class="caso-sheet-tab ${tab === 'audios' ? 'active' : ''}" data-stab="audios">🎙️ Audios (${cs.audiosUnlocked.length})</button>
              <button type="button" class="caso-sheet-tab ${tab === 'personas' ? 'active' : ''}" data-stab="personas">👥 Personajes</button>
              <button type="button" class="caso-sheet-tab ${tab === 'osint' ? 'active' : ''}" data-stab="osint">🔍 Campo (${osintCount(cs)}/3)</button>
            </div>
          ` : ''}
          <div>
            ${tab === 'pruebas' ? evHtml : tab === 'audios' ? audHtml : tab === 'personas' ? charsHtml : osintHtml}
          </div>
        </div>
      `;

      sheetRoot.querySelector('#caso-sheet-close').addEventListener('click', () => {
        stopAudio();
        sheetRoot.remove();
        if (onClose) onClose(null);
      });
      sheetRoot.addEventListener('click', e => {
        if (e.target === sheetRoot) {
          stopAudio();
          sheetRoot.remove();
          if (onClose) onClose(null);
        }
      });
      sheetRoot.querySelectorAll('[data-stab]').forEach(b => {
        b.addEventListener('click', () => {
          stopAudio();
          tab = b.dataset.stab;
          draw();
        });
      });
      if (pickMode) {
        sheetRoot.querySelectorAll('[data-pick-ev]').forEach(el => {
          el.addEventListener('click', () => {
            const evId = el.dataset.pickEv;
            stopAudio();
            sheetRoot.remove();
            if (onClose) onClose(evId);
          });
        });
      }
      if (tab === 'audios') wireAudioWidgets(sheetRoot);
    }

    draw();
    document.body.appendChild(sheetRoot);
  }

  function renderHUD(cs, step, showBalance) {
    const balPct = clamp(50 + cs.bal, 4, 96);
    return `
      <div class="caso-hud">
        <div class="caso-hud-top">
          <div class="caso-act-tag">${step.actTitle || 'Modo Caso'}</div>
          <div class="caso-hud-btns">
            <button type="button" class="caso-hud-btn accent" id="caso-open-exp">📁 Expediente (${cs.evidence.length})</button>
            <button type="button" class="caso-hud-btn" id="caso-home-btn" title="Portada del Caso">🏠</button>
          </div>
        </div>
        <div class="caso-meters">
          <div class="caso-meter">
            <div class="caso-meter-head"><span>⚖️ Credibilidad</span><span>${cs.cred}%</span></div>
            <div class="caso-meter-track"><div class="caso-meter-fill cred" style="width:${cs.cred}%"></div></div>
          </div>
          <div class="caso-meter">
            <div class="caso-meter-head"><span>🤝 Confianza</span><span>${cs.trust}%</span></div>
            <div class="caso-meter-track"><div class="caso-meter-fill trust" style="width:${cs.trust}%"></div></div>
          </div>
          <div class="caso-meter">
            <div class="caso-meter-head"><span>🔍 Campo</span><span>${osintCount(cs)}/3</span></div>
            <div class="caso-meter-track"><div class="caso-meter-fill osint" style="width:${Math.round((osintCount(cs) / 3) * 100)}%"></div></div>
          </div>
        </div>
        ${showBalance ? `
          <div class="caso-balance-bar">
            <div class="caso-balance-labels">
              <span style="color:#FCA5A5;">Rival (Beatriz / Inés)</span>
              <span style="color:#FFD166;">Balanza de Sala</span>
              <span style="color:#86EFAC;">Defensa (Marta)</span>
            </div>
            <div class="caso-balance-track">
              <div class="caso-balance-pin" style="left:${balPct}%"></div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderStage(sceneKey, speakerKey) {
    const DATA = window.CASE_DATA;
    const sc = DATA.SCENES[sceneKey] || DATA.SCENES.despachoDia;
    const sp = speakerKey ? DATA.CHARACTERS[speakerKey] : null;
    return `
      <div class="caso-stage">
        <img class="caso-stage-img" src="${sc.img}" alt="${sc.loc}" />
        <div class="caso-stage-loc">${sc.loc}</div>
        ${sp ? `
          <div class="caso-stage-speaker">
            <img class="caso-speaker-avatar" src="${sp.img}" alt="${sp.name}" />
            <div>
              <div class="caso-speaker-name">${sp.name}</div>
              <div class="caso-speaker-role">${sp.role}</div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderLightboxWidget(lb, lbKey, cs, onAllFoundDoneLabel) {
    const foundList = cs.lightboxFound[lbKey] || [];
    const side = lb.canFlip ? (cs.lightboxBacklit ? 'back' : 'front') : 'front';
    const visibleHotspots = lb.hotspots.filter(h => !h.side || h.side === side);
    const done = foundList.length >= lb.targetCount;

    return `
      <div class="caso-lightbox">
        <div class="caso-lightbox-bar">
          <div>
            <strong style="font-size:14.5px;color:#FFD166;">${lb.title}</strong>
            <div style="font-size:12px;color:#E2D9EC;">${lb.subtitle}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span style="font-size:12px;font-weight:800;background:#830065;padding:4px 10px;border-radius:999px;">Hallazgos: ${foundList.length}/${lb.targetCount}</span>
            ${lb.canFlip ? `
              <button type="button" class="caso-hud-btn" style="background:#F59E0B;color:#1C1917;border:none;" id="caso-flip-doc">
                ${cs.lightboxBacklit ? '📄 Ver Anverso' : '🔄 Voltear al trasluz'}
              </button>
            ` : ''}
          </div>
        </div>

        <div class="caso-doc-sheet ${cs.lightboxBacklit && lb.canFlip ? 'backlit' : ''}">
          <div class="caso-doc-header">
            <h4>${side === 'back' ? lb.backHeader : lb.frontHeader}</h4>
            <small>${side === 'back' ? lb.backSub : lb.frontSub}</small>
          </div>
          <div class="caso-doc-body">
            ${visibleHotspots.map(h => {
              const isFound = foundList.includes(h.id);
              const isWatermark = side === 'back';
              return `
                <button type="button" class="caso-hotspot ${isFound ? 'found' : ''} ${isWatermark ? 'caso-doc-watermark' : ''}" data-hs-id="${h.id}">
                  ${isFound ? `<div class="caso-hotspot-tag">✓ ${h.tag}</div>` : ''}
                  <div>${h.text}</div>
                  ${h.id === 'hs_interlineado' ? '<div class="caso-doc-sig-green" style="margin-top:4px;">Consuelo Miralles</div>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div id="caso-lb-feedback" style="margin-top:10px;"></div>

        ${done ? `
          <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-lb-continue">${onAllFoundDoneLabel}</button>
        ` : ''}
      </div>
    `;
  }

  function render(container, host) {
    const DATA = window.CASE_DATA;
    if (!DATA) {
      container.innerHTML = '<div class="caso-card">Cargando Modo Caso…</div>';
      return;
    }
    if (!host.state.caso) {
      host.state.caso = defaultCaseState();
    }
    const cs = Object.assign(defaultCaseState(), host.state.caso);
    host.state.caso = cs;

    function persistAndRedraw() {
      stopAudio();
      host.saveState();
      render(container, host);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function softRedraw() {
      host.saveState();
      render(container, host);
    }

    // ==================== COVER SCREEN ====================
    if (!cs.started) {
      const castList = ['clara', 'alvaro', 'ines', 'beatriz', 'mateu', 'hector', 'amparo', 'pau'];
      const hasProgress = cs.stepIdx > 0 || cs.evidence.length > 0;
      const bestTag = cs.bestEnding ? DATA.ENDINGS[cs.bestEnding].stamp : null;

      container.innerHTML = `
        <div class="caso-root">
          <div class="caso-cover">
            <img class="caso-cover-img" src="./assets/caso/escena-villa-miralles.jpg" alt="Villa Miralles" />
            <div class="caso-cover-grad"></div>
            <div class="caso-cover-badge">⚖️ MODO CASO · RPG DE ABOGADOS</div>
            <div class="caso-cover-body">
              <h2 class="caso-cover-title">${DATA.meta.title}</h2>
              <p class="caso-cover-sub">
                <strong>${DATA.meta.subtitle}</strong><br/>
                Ponte la toga en tu primer gran pleito civil y societario. Inspecciona documentos al trasluz, escucha llamadas filtradas con voces reales, caza coartadas geográficas en València y Alacant, grita <em>¡OBJECIÓN!</em> en la Ciutat de la Justícia y desbloquea uno de los <strong>5 finales</strong>.
              </p>
              <div class="caso-pill-row">
                <span class="caso-pill">⏱️ 45–60 min</span>
                <span class="caso-pill">🎙️ 7 Audios reales</span>
                <span class="caso-pill">🔦 Mesa de Luz & Corcho</span>
                <span class="caso-pill">🔍 3 Pistas reales (Maps/AP-7/Fallas)</span>
                <span class="caso-pill">📚 5 Bloques Temario UV</span>
              </div>
              ${bestTag ? `<div style="margin-bottom:12px;font-size:12.5px;font-weight:800;color:#FFD166;">Mejor desenlace logrado: ${bestTag}</div>` : ''}
              <div style="display:flex;flex-direction:column;gap:8px;">
                <button type="button" class="caso-primary-btn" id="caso-start-btn">
                  ${hasProgress ? '▶️ Continuar expediente donde lo dejaste' : '⚖️ Aceptar el caso y abrir el expediente'}
                </button>
                ${hasProgress ? '<button type="button" class="caso-secondary-btn" id="caso-restart-btn" style="background:rgba(255,255,255,0.1);color:#FFF;border-color:rgba(255,255,255,0.28);">🔄 Empezar una partida nueva desde cero</button>' : ''}
              </div>
            </div>
          </div>

          <div class="caso-card">
            <div style="font-weight:800;font-size:13.5px;color:#7E0060;margin-bottom:6px;">👥 ELENCO DEL CASO (Nadie dice la verdad completa)</div>
            <div class="caso-cast-strip">
              ${castList.map(id => {
                const c = DATA.CHARACTERS[id];
                return `
                  <div class="caso-cast-mini">
                    <img src="${c.img}" alt="${c.name}" />
                    <span>${c.name.split(' ')[0]}</span>
                    <small>${c.role.split('·')[0].trim()}</small>
                  </div>
                `;
              }).join('')}
            </div>
            <p style="margin:6px 0 0;font-size:12.5px;line-height:1.45;color:#5C4E6D;">
              💡 <strong>Consejo de detective:</strong> Algunas coartadas usan direcciones, autopistas y fiestas <em>reales</em> de València y Alacant. Si te pica la curiosidad, puedes comprobarlas en Google Maps o internet para cazar el logro <strong>«🔍 Sabueso de Campo (3/3)»</strong>.
            </p>
          </div>
        </div>
      `;

      container.querySelector('#caso-start-btn').addEventListener('click', () => {
        if (host.sfxTap) host.sfxTap();
        cs.started = true;
        saveCheckpoint(cs, 1);
        persistAndRedraw();
      });
      const rBtn = container.querySelector('#caso-restart-btn');
      if (rBtn) {
        rBtn.addEventListener('click', () => {
          if (confirm('¿Reiniciar el Modo Caso desde el Acto I?')) {
            const best = cs.bestEnding;
            host.state.caso = defaultCaseState();
            host.state.caso.bestEnding = best;
            host.state.caso.started = true;
            saveCheckpoint(host.state.caso, 1);
            persistAndRedraw();
          }
        });
      }
      return;
    }

    // ==================== ACTIVE GAMEPLAY ====================
    const step = DATA.STEPS[cs.stepIdx] || DATA.STEPS[DATA.STEPS.length - 1];
    saveCheckpoint(cs, step.act);
    if (step.evidenceGrant) grantEvidence(cs, step.evidenceGrant);
    if (step.audio) unlockAudio(cs, step.audio);

    const showBalance = step.act >= 4 && step.type !== 'ending';

    // Helper to wire common HUD buttons
    function wireHUD() {
      const expBtn = container.querySelector('#caso-open-exp');
      if (expBtn) {
        expBtn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          renderExpedienteSheet(cs, null, false);
        });
      }
      const homeBtn = container.querySelector('#caso-home-btn');
      if (homeBtn) {
        homeBtn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.started = false;
          persistAndRedraw();
        });
      }
      wireAudioWidgets(container);
    }

    function wireOsint(osint) {
      if (!osint) return;
      container.querySelectorAll('[data-osint-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.osintOpt);
          const opt = osint.options[idx];
          cs.osintAnswered[osint.flag] = { ok: !!opt.correct };
          if (opt.correct) {
            cs.flags[osint.flag] = true;
            grantEvidence(cs, [osint.evidence]);
            cs.cred = clamp(cs.cred + 8, 0, 100);
            cs.bal = clamp(cs.bal + 8, -50, 50);
            if (host.sfxCorrect) host.sfxCorrect();
          } else {
            if (host.sfxWrong) host.sfxWrong();
          }
          softRedraw();
        });
      });
    }

    // ---------- 1. STORY STEP ----------
    if (step.type === 'story') {
      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step, showBalance)}
          ${renderStage(step.scene, step.speaker)}
          <div class="caso-card">
            ${step.audio ? renderAudioWidget(step.audio) : ''}
            <div class="caso-dialogue-text">
              ${step.paragraphs.map(p => `<p>${p}</p>`).join('')}
            </div>
            ${renderOsintCard(step.osintChallenge, cs)}
            <button type="button" class="caso-primary-btn" style="margin-top:14px;" id="caso-next-btn">${step.nextLabel || 'Continuar →'}</button>
          </div>
        </div>
      `;
      wireHUD();
      wireOsint(step.osintChallenge);
      container.querySelector('#caso-next-btn').addEventListener('click', () => {
        if (host.sfxTap) host.sfxTap();
        cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
        persistAndRedraw();
      });
      return;
    }

    // ---------- 2. LEGAL / TACTICAL DECISION STEP ----------
    if (step.type === 'decision') {
      const chosenIdx = cs.stepAnswered[step.id];
      const answered = chosenIdx !== undefined;
      const chosenOpt = answered ? step.options[chosenIdx] : null;

      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step, showBalance)}
          ${renderStage(step.scene, step.speaker)}
          <div class="caso-card">
            ${step.audio ? renderAudioWidget(step.audio) : ''}
            <div class="caso-dialogue-text"><p>${step.intro}</p></div>
            <div class="caso-choices">
              ${step.options.map((opt, i) => {
                let cls = '';
                if (answered) {
                  if (i === chosenIdx) cls = opt.correct ? 'is-correct' : 'is-wrong';
                  else if (opt.correct) cls = 'is-correct';
                }
                return `
                  <button type="button" class="caso-choice-btn ${cls}" data-dec-opt="${i}" ${answered ? 'disabled' : ''}>
                    <span class="caso-choice-letter">${['A', 'B', 'C', 'D'][i]}</span>
                    <span>${opt.text}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${answered ? `
              <div class="caso-feedback ${chosenOpt.correct ? 'good' : 'bad'}">
                <strong>${chosenOpt.correct ? '✅ ¡Jugada jurídica impecable!' : '⚠️ Consecuencia en el expediente:'}</strong><br/>
                ${chosenOpt.fb}
                <div><span class="caso-law-chip">📚 ${step.law} · ${step.prof}</span></div>
              </div>
              <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-dec-next">Continuar expediente →</button>
            ` : ''}
          </div>
        </div>
      `;
      wireHUD();
      if (!answered) {
        container.querySelectorAll('[data-dec-opt]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.decOpt);
            const opt = step.options[idx];
            cs.stepAnswered[step.id] = idx;
            cs.cred = clamp(cs.cred + (opt.cred || 0), 0, 100);
            cs.trust = clamp(cs.trust + (opt.trust || 0), 0, 100);
            cs.bal = clamp(cs.bal + (opt.bal || 0), -50, 50);
            cs.etica = clamp(cs.etica + (opt.etica || 0), -100, 100);
            if (opt.alert) cs.alertaRival = clamp(cs.alertaRival + opt.alert, 0, 3);
            if (opt.flag) cs.flags[opt.flag] = true;
            if (step.auditId) {
              cs.audit[step.auditId] = { ok: !!opt.correct, chosen: opt.text, law: step.law, prof: step.prof };
            }
            if (opt.correct) { if (host.sfxCorrect) host.sfxCorrect(); }
            else { if (host.sfxWrong) host.sfxWrong(); }
            softRedraw();
          });
        });
      } else {
        container.querySelector('#caso-dec-next').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          if (chosenOpt.jumpTo) {
            const targetIdx = DATA.STEPS.findIndex(s => s.id === chosenOpt.jumpTo);
            cs.stepIdx = targetIdx >= 0 ? targetIdx : cs.stepIdx + 1;
          } else {
            cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
          }
          persistAndRedraw();
        });
      }
      return;
    }

    // ---------- 3. ACT II AGENDA / MAP OF 5 REAL LOCATIONS ----------
    if (step.type === 'agenda') {
      const activeId = cs.agendaActiveLoc;
      if (activeId && DATA.ACT2_LOCATIONS[activeId]) {
        const loc = DATA.ACT2_LOCATIONS[activeId];
        if (loc.evidenceGrant) grantEvidence(cs, loc.evidenceGrant);
        if (loc.audio) unlockAudio(cs, loc.audio);

        if (cs.agendaSubPhase === 'lightbox' && loc.lightbox) {
          const lbKey = 'loc_' + loc.id;
          container.innerHTML = `
            <div class="caso-root">
              ${renderHUD(cs, step, false)}
              ${renderLightboxWidget(loc.lightbox, lbKey, cs, '✓ Incorporar pruebas y volver a la Agenda →')}
            </div>
          `;
          wireHUD();
          wireLightbox(loc.lightbox, lbKey, () => {
            if (!cs.agendaDone.includes(loc.id)) cs.agendaDone.push(loc.id);
            cs.agendaActiveLoc = null;
            cs.agendaSubPhase = 'intro';
            persistAndRedraw();
          });
          return;
        }

        const q = loc.legalQuestion;
        const ansKey = 'locq_' + loc.id;
        const chosenIdx = cs.stepAnswered[ansKey];
        const answered = chosenIdx !== undefined;
        const chosenOpt = answered ? q.options[chosenIdx] : null;

        container.innerHTML = `
          <div class="caso-root">
            ${renderHUD(cs, step, false)}
            ${renderStage(loc.id === 'russafa' ? 'despachoDia' : loc.id === 'colon' ? 'colon' : loc.id === 'carme' ? 'carme' : loc.id === 'invernadero' ? 'invernadero' : 'villa', loc.speaker)}
            <div class="caso-card">
              <div style="font-size:11.5px;font-weight:800;color:#830065;margin-bottom:6px;">${loc.badge} · ${loc.title}</div>
              ${loc.audio ? renderAudioWidget(loc.audio) : ''}
              <div class="caso-dialogue-text">
                ${loc.intro.map(p => `<p>${p}</p>`).join('')}
              </div>
              ${renderOsintCard(loc.osintChallenge, cs)}
              <hr style="border:none;border-top:1px dashed #DFD4EB;margin:14px 0;" />
              <div style="font-weight:800;font-size:14.5px;color:#22183A;margin-bottom:8px;">⚖️ ${q.prompt}</div>
              <div class="caso-choices">
                ${q.options.map((opt, i) => {
                  let cls = '';
                  if (answered) {
                    if (i === chosenIdx) cls = opt.correct ? 'is-correct' : 'is-wrong';
                    else if (opt.correct) cls = 'is-correct';
                  }
                  return `
                    <button type="button" class="caso-choice-btn ${cls}" data-loc-opt="${i}" ${answered ? 'disabled' : ''}>
                      <span class="caso-choice-letter">${['A', 'B', 'C', 'D'][i]}</span>
                      <span>${opt.text}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              ${answered ? `
                <div class="caso-feedback ${chosenOpt.correct ? 'good' : 'bad'}">
                  <strong>${chosenOpt.correct ? '✅ ¡Acierto de despacho!' : '⚠️ Fallo jurídico:'}</strong><br/>
                  ${chosenOpt.fb}
                  <div><span class="caso-law-chip">📚 ${q.law} · ${q.prof}</span></div>
                </div>
                <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-loc-next">
                  ${loc.lightbox ? '🔍 Abrir Mesa de Luz #1 (Inspeccionar papeles) →' : '✓ Completar visita y volver a la Agenda →'}
                </button>
              ` : ''}
            </div>
          </div>
        `;
        wireHUD();
        wireOsint(loc.osintChallenge);
        if (!answered) {
          container.querySelectorAll('[data-loc-opt]').forEach(btn => {
            btn.addEventListener('click', () => {
              const idx = Number(btn.dataset.locOpt);
              const opt = q.options[idx];
              cs.stepAnswered[ansKey] = idx;
              cs.cred = clamp(cs.cred + (opt.cred || 0), 0, 100);
              cs.trust = clamp(cs.trust + (opt.trust || 0), 0, 100);
              cs.bal = clamp(cs.bal + (opt.bal || 0), -50, 50);
              if (opt.flag) cs.flags[opt.flag] = true;
              if (opt.evidenceGrant) grantEvidence(cs, opt.evidenceGrant);
              cs.audit[q.auditId] = { ok: !!opt.correct, chosen: opt.text, law: q.law, prof: q.prof };
              if (opt.correct) { if (host.sfxCorrect) host.sfxCorrect(); }
              else { if (host.sfxWrong) host.sfxWrong(); }
              softRedraw();
            });
          });
        } else {
          container.querySelector('#caso-loc-next').addEventListener('click', () => {
            if (host.sfxTap) host.sfxTap();
            if (loc.lightbox) {
              cs.agendaSubPhase = 'lightbox';
              persistAndRedraw();
            } else {
              if (!cs.agendaDone.includes(loc.id)) cs.agendaDone.push(loc.id);
              cs.agendaActiveLoc = null;
              cs.agendaSubPhase = 'intro';
              persistAndRedraw();
            }
          });
        }
        return;
      }

      // Agenda Overview Screen
      const doneCount = cs.agendaDone.length;
      const canAdvance = doneCount >= 3;
      const allDone = doneCount >= step.locationsOrder.length;

      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step, false)}
          <div class="caso-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <strong style="font-size:16px;color:#22183A;">🗺️ Agenda de Instrucción (València ↔ Alacant)</strong>
              <span style="font-size:11.5px;font-weight:800;background:#FEF3C7;color:#92400E;padding:4px 10px;border-radius:999px;">Visitas: ${doneCount} / 5</span>
            </div>
            <p style="margin:0 0 12px;font-size:13.5px;line-height:1.45;color:#4B3D5C;">
              Elige a dónde acudir para reunir pruebas, escuchar grabaciones y hablar con los testigos. <strong>Necesitas al menos 3 investigaciones</strong> para pasar a la noche del Acto III (¡completar las 5 te blindará para el <strong>Final S</strong>!).
            </p>
            <div class="caso-agenda-grid">
              ${step.locationsOrder.map(id => {
                const loc = DATA.ACT2_LOCATIONS[id];
                const isDone = cs.agendaDone.includes(id);
                return `
                  <button type="button" class="caso-loc-card" data-open-loc="${id}" ${isDone ? 'disabled' : ''}>
                    <img class="caso-loc-thumb" src="${loc.img}" alt="${loc.title}" />
                    <div class="caso-loc-meta">
                      <div class="caso-loc-title">${loc.title}</div>
                      <div class="caso-loc-sub">${loc.subtitle}</div>
                      <span class="caso-status-pill ${isDone ? 'done' : 'open'}">${isDone ? '✓ Investigado' : loc.badge}</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
            ${canAdvance ? `
              <button type="button" class="caso-primary-btn" style="margin-top:14px;" id="caso-agenda-advance">
                ${allDone ? '🌙 Pasar al Acto III · El Corcho en Vela (5/5 completadas) →' : `🌙 Pasar al Acto III ahora (${doneCount}/5) →`}
              </button>
            ` : ''}
          </div>
        </div>
      `;
      wireHUD();
      container.querySelectorAll('[data-open-loc]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.agendaActiveLoc = btn.dataset.openLoc;
          cs.agendaSubPhase = 'intro';
          persistAndRedraw();
        });
      });
      const adv = container.querySelector('#caso-agenda-advance');
      if (adv) {
        adv.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
          persistAndRedraw();
        });
      }
      return;
    }

    // Helper for Lightbox wiring
    function wireLightbox(lb, lbKey, onFinish) {
      const flipBtn = container.querySelector('#caso-flip-doc');
      if (flipBtn) {
        flipBtn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.lightboxBacklit = !cs.lightboxBacklit;
          softRedraw();
        });
      }
      const fbEl = container.querySelector('#caso-lb-feedback');
      container.querySelectorAll('[data-hs-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const hs = lb.hotspots.find(h => h.id === btn.dataset.hsId);
          if (!hs) return;
          if (!cs.lightboxFound[lbKey]) cs.lightboxFound[lbKey] = [];
          if (hs.isClue) {
            if (!cs.lightboxFound[lbKey].includes(hs.id)) {
              cs.lightboxFound[lbKey].push(hs.id);
              if (hs.evidence) grantEvidence(cs, [hs.evidence]);
              if (hs.flag) cs.flags[hs.flag] = true;
              if (hs.osint) {
                cs.cred = clamp(cs.cred + 8, 0, 100);
                cs.bal = clamp(cs.bal + 8, -50, 50);
              }
              if (host.sfxCorrect) host.sfxCorrect();
              softRedraw();
            } else if (fbEl) {
              fbEl.innerHTML = `<div class="caso-feedback good">${hs.foundMsg}</div>`;
            }
          } else {
            btn.classList.add('decoy-tapped');
            if (host.sfxTap) host.sfxTap();
            if (fbEl) fbEl.innerHTML = `<div class="caso-feedback warn">🔎 ${hs.decoyMsg}</div>`;
          }
        });
      });
      // Show latest found message if any
      const foundArr = cs.lightboxFound[lbKey] || [];
      if (foundArr.length && fbEl) {
        const lastHs = lb.hotspots.find(h => h.id === foundArr[foundArr.length - 1]);
        if (lastHs) fbEl.innerHTML = `<div class="caso-feedback good"><strong>✓ ${lastHs.tag}</strong><br/>${lastHs.foundMsg}</div>`;
      }
      const contBtn = container.querySelector('#caso-lb-continue');
      if (contBtn) {
        contBtn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.lightboxBacklit = false;
          onFinish();
        });
      }
    }

    // ---------- 4. STANDALONE LIGHTBOX STEP (ACT III REVERSO AL TRASLUZ) ----------
    if (step.type === 'lightbox') {
      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step, false)}
          ${renderLightboxWidget(step, step.id, cs, '📌 Llevar hallazgos al Corcho del Despacho →')}
        </div>
      `;
      wireHUD();
      wireLightbox(step, step.id, () => {
        cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
        persistAndRedraw();
      });
      return;
    }

    // ---------- 5. ACT III CORKBOARD (EL CORCHO DEL DESPACHO) ----------
    if (step.type === 'corkboard') {
      const solvedCount = step.slots.filter(s => cs.corkSolved[s.id]).length;
      const allSolved = solvedCount === step.slots.length;
      if (allSolved && !cs.flags.hipotesis_corcho) {
        cs.flags.hipotesis_corcho = true;
        cs.cred = clamp(cs.cred + 10, 0, 100);
        cs.bal = clamp(cs.bal + 10, -50, 50);
      }

      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step, false)}
          ${renderStage(step.scene, 'pau')}
          <div class="caso-cork">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:15px;color:#FFD166;">${step.title}</strong>
              <span style="font-size:11.5px;font-weight:800;background:rgba(0,0,0,0.4);padding:4px 10px;border-radius:999px;">Hilos dorados: ${solvedCount}/3</span>
            </div>
            <p style="margin:0 0 12px;font-size:12.8px;color:#F8EFE2;">${step.subtitle}</p>
            ${step.slots.map(sl => {
              const isOk = !!cs.corkSolved[sl.id];
              const cA = DATA.CHARACTERS[sl.charA];
              const cB = DATA.CHARACTERS[sl.charB];
              return `
                <div class="caso-cork-slot ${isOk ? 'solved' : ''}">
                  <div class="caso-cork-pair">
                    <img src="${cA.img}" alt="${cA.name}" />
                    <span style="font-weight:900;color:${isOk ? '#CA8A04' : '#DC2626'};">${isOk ? '━━ 🔗 CONECTADO ━━' : '┈ ❓ ┈'}</span>
                    <img src="${cB.img}" alt="${cB.name}" />
                    <strong style="font-size:12.5px;margin-left:4px;">${cA.name.split(' ')[0]} ↔ ${cB.name.split(' ')[0]}</strong>
                  </div>
                  <div style="font-size:13.2px;font-weight:700;margin-bottom:8px;">${sl.label}</div>
                  ${isOk ? `
                    <div style="font-size:12.8px;color:#854D0E;font-weight:700;">✅ ${sl.options.find(o => o.correct).text}</div>
                  ` : `
                    <div class="caso-cork-opts">
                      ${sl.options.map((o, i) => `
                        <button type="button" class="caso-cork-opt" data-cork-slot="${sl.id}" data-cork-opt="${i}">${o.text}</button>
                      `).join('')}
                    </div>
                  `}
                </div>
              `;
            }).join('')}
            <div id="caso-cork-msg"></div>
            ${allSolved ? `
              <button type="button" class="caso-primary-btn" style="margin-top:8px;" id="caso-cork-next">🌅 Amanece: Ir al Acto IV (Calle Colón) →</button>
            ` : ''}
          </div>
        </div>
      `;
      wireHUD();
      container.querySelectorAll('[data-cork-slot]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sl = step.slots.find(s => s.id === btn.dataset.corkSlot);
          const opt = sl.options[Number(btn.dataset.corkOpt)];
          if (opt.correct) {
            cs.corkSolved[sl.id] = true;
            if (host.sfxCorrect) host.sfxCorrect();
            softRedraw();
          } else {
            if (host.sfxWrong) host.sfxWrong();
            const msg = container.querySelector('#caso-cork-msg');
            if (msg) msg.innerHTML = '<div class="caso-feedback bad">❌ Ese hilo no encaja con las pruebas del expediente. Revisa tus documentos e inténtalo de nuevo.</div>';
          }
        });
      });
      const nxt = container.querySelector('#caso-cork-next');
      if (nxt) {
        nxt.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
          persistAndRedraw();
        });
      }
      return;
    }

    // ---------- 6. ACE ATTORNEY CROSS-EXAMINATION ----------
    if (step.type === 'cross') {
      const st = step.statements[cs.crossIdx] || step.statements[0];
      const pressed = !!cs.crossPressed[st.id];

      container.innerHTML = `
        <div class="caso-root" id="caso-cross-root">
          ${renderHUD(cs, step, true)}
          ${renderStage(step.scene, step.witness)}
          <div class="caso-testimony-box">
            <div class="caso-testimony-dots">
              <strong style="font-size:13.5px;color:#830065;">${step.title}</strong>
              <div class="caso-dots-row">
                ${step.statements.map((s, idx) => `<span class="caso-dot ${idx === cs.crossIdx ? 'active' : ''} ${cs.crossPressed[s.id] ? 'pressed' : ''}"></span>`).join('')}
              </div>
            </div>
            <p style="margin:0 0 10px;font-size:12.5px;color:#5C4E6D;">${step.subtitle}</p>

            ${cs.crossSolved ? `
              <div class="caso-feedback good">
                <strong style="font-size:15px;">🔥 ${step.successTitle}</strong><br/><br/>
                ${step.successText}
              </div>
              <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-cross-next">Enfrentar el contraataque de Beatriz Valls →</button>
            ` : `
              <div class="caso-statement-quote">
                <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:800;color:#830065;margin-bottom:4px;">DECLARACIÓN ${cs.crossIdx + 1} DE ${step.statements.length}</div>
                ${st.text}
              </div>
              ${pressed ? `
                <div class="caso-feedback warn" style="margin-bottom:12px;">
                  <strong>🎙️ Repregunta de Marta:</strong> ${st.press}
                  ${st.unlockHint ? `<div style="margin-top:6px;font-weight:800;color:#991B1B;">${st.unlockHint}</div>` : ''}
                </div>
              ` : ''}
              <div id="caso-cross-err"></div>
              <div class="caso-cross-nav">
                <button type="button" class="caso-btn-nav" id="caso-st-prev" aria-label="Anterior">◀</button>
                <button type="button" class="caso-btn-press" id="caso-st-press">💬 PRESIONAR</button>
                <button type="button" class="caso-btn-object" id="caso-st-obj">⚡ ¡OBJECIÓN!</button>
                <button type="button" class="caso-btn-nav" id="caso-st-next" aria-label="Siguiente">▶</button>
              </div>
            `}
          </div>
        </div>
      `;
      wireHUD();
      if (cs.crossSolved) {
        container.querySelector('#caso-cross-next').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
          persistAndRedraw();
        });
      } else {
        container.querySelector('#caso-st-prev').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.crossIdx = (cs.crossIdx - 1 + step.statements.length) % step.statements.length;
          softRedraw();
        });
        container.querySelector('#caso-st-next').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.crossIdx = (cs.crossIdx + 1) % step.statements.length;
          softRedraw();
        });
        container.querySelector('#caso-st-press').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.crossPressed[st.id] = true;
          softRedraw();
        });
        container.querySelector('#caso-st-obj').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          // Ensure key proof is present if player skipped invernadero so they aren't hard-locked (reverso always works!)
          renderExpedienteSheet(cs, evId => {
            if (!evId) return;
            const validList = st.contradictionEvidence || [];
            if (validList.includes(evId)) {
              playGavelSfx(host);
              showObjectionSplash('¡CONTRADICCIÓN!');
              const rootEl = container.querySelector('#caso-cross-root');
              if (rootEl) rootEl.classList.add('caso-shake');
              cs.crossSolved = true;
              cs.cred = clamp(cs.cred + 14, 0, 100);
              cs.bal = clamp(cs.bal + 18, -50, 50);
              setTimeout(() => softRedraw(), 420);
            } else {
              if (host.sfxWrong) host.sfxWrong();
              cs.cred = clamp(cs.cred - 8, 0, 100);
              cs.bal = clamp(cs.bal - 6, -50, 50);
              const errEl = container.querySelector('#caso-cross-err');
              if (errEl) {
                errEl.innerHTML = `<div class="caso-feedback bad" style="margin-bottom:10px;">🔨 Doña Amparo golpea con el lápiz verde: «Esa prueba no contradice esta frase concreta, letrada (-8 Credibilidad). Presione la declaración sobre el <strong>2 de octubre</strong> y mire bien la tinta o el reverso del papel.»</div>`;
              }
            }
          }, true);
        });
      }
      return;
    }

    // ---------- 7. INTERACTIVE 3-PILLAR CLOSING ARGUMENT ----------
    if (step.type === 'closing') {
      const allPicked = step.pillars.every(p => cs.closingPicked[p.id] !== undefined);
      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step, true)}
          ${renderStage(step.scene, step.speaker)}
          <div class="caso-card">
            <strong style="font-size:15.5px;color:#22183A;">${step.title}</strong>
            <p style="margin:5px 0 12px;font-size:13.3px;color:#4B3D5C;">${step.subtitle}</p>
            ${step.pillars.map(p => {
              const sel = cs.closingPicked[p.id];
              return `
                <div style="margin-bottom:13px;">
                  <div style="font-size:13px;font-weight:800;color:#830065;margin-bottom:6px;">${p.label}</div>
                  <div class="caso-choices" style="margin-top:0;">
                    ${p.options.map((o, i) => {
                      let cls = '';
                      if (cs.closingDone) {
                        if (i === sel) cls = o.correct ? 'is-correct' : 'is-wrong';
                        else if (o.correct) cls = 'is-correct';
                      } else if (i === sel) {
                        cls = 'is-osint';
                      }
                      return `
                        <button type="button" class="caso-choice-btn ${cls}" data-pil="${p.id}" data-pil-opt="${i}" ${cs.closingDone ? 'disabled' : ''}>
                          <span class="caso-choice-letter">${i + 1}</span>
                          <span>${o.text}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
            ${!cs.closingDone ? `
              <button type="button" class="caso-primary-btn" id="caso-closing-submit" ${allPicked ? '' : 'disabled style="opacity:0.5;"'}>
                ⚖️ Elevar conclusiones a definitivas y escuchar Sentencia
              </button>
            ` : `
              <button type="button" class="caso-primary-btn" id="caso-go-ending">🏛️ Escuchar la Sentencia y abrir Autopsia Jurídica →</button>
            `}
          </div>
        </div>
      `;
      wireHUD();
      if (!cs.closingDone) {
        container.querySelectorAll('[data-pil]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (host.sfxTap) host.sfxTap();
            cs.closingPicked[btn.dataset.pil] = Number(btn.dataset.pilOpt);
            softRedraw();
          });
        });
        const sub = container.querySelector('#caso-closing-submit');
        if (sub && allPicked) {
          sub.addEventListener('click', () => {
            let hits = 0;
            step.pillars.forEach(p => {
              const opt = p.options[cs.closingPicked[p.id]];
              if (opt && opt.correct) hits++;
            });
            cs.closingDone = true;
            cs.cred = clamp(cs.cred + (hits === 3 ? 12 : hits === 2 ? 4 : -10), 0, 100);
            cs.bal = clamp(cs.bal + (hits === 3 ? 12 : hits === 2 ? 4 : -10), -50, 50);
            playGavelSfx(host);
            showObjectionSplash(hits === 3 ? 'VISTO PARA SENTENCIA' : 'CONCLUSIONES CERRADAS');
            setTimeout(() => softRedraw(), 420);
          });
        }
      } else {
        container.querySelector('#caso-go-ending').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.stepIdx = DATA.STEPS.length - 1;
          persistAndRedraw();
        });
      }
      return;
    }

    // ---------- 8. ENDING + POST-CASE JURIDICAL AUTOPSY ----------
    const endCode = computeEnding(cs);
    const ending = DATA.ENDINGS[endCode];
    const rankOrder = { S: 5, A: 4, B: 3, C: 2, D: 1 };
    if (!cs.bestEnding || rankOrder[endCode] > rankOrder[cs.bestEnding]) {
      cs.bestEnding = endCode;
      host.saveState();
    }
    if (endCode === 'S' && host.launchConfetti) {
      setTimeout(() => host.launchConfetti(), 250);
    }

    const totalChecks = DATA.IDEAL_AUTOPSY_CHECKLIST.length;
    const passedChecks = DATA.IDEAL_AUTOPSY_CHECKLIST.filter(c => cs.audit[c.id] && cs.audit[c.id].ok).length;
    const syncPct = Math.round((passedChecks / totalChecks) * 100);
    const osintScore = osintCount(cs);

    container.innerHTML = `
      <div class="caso-root">
        <div class="caso-cover">
          <img class="caso-cover-img" src="${ending.img}" alt="${ending.title}" />
          <div class="caso-cover-grad"></div>
          <div class="caso-cover-body">
            <span class="caso-ending-stamp ${endCode}">${ending.stamp}</span>
            <h2 class="caso-cover-title">${ending.title}</h2>
            <p class="caso-cover-sub">${ending.summary}</p>
            <p class="caso-cover-sub" style="font-style:italic;color:#F8EFE2;">${ending.epilogue}</p>
            <div class="caso-pill-row">
              <span class="caso-pill">🎯 Sincronía Final Ideal: ${syncPct}% (${passedChecks}/${totalChecks})</span>
              <span class="caso-pill">⚖️ Credibilidad: ${cs.cred}%</span>
              <span class="caso-pill">🔍 Sabueso de Campo: ${osintScore}/3</span>
            </div>
          </div>
        </div>

        <div class="caso-card">
          <strong style="font-size:16.5px;color:#22183A;">🔬 AUTOPSIA JURÍDICA · Tu Ruta vs. Final Ideal (Final S)</strong>
          <p style="margin:5px 0 12px;font-size:13px;color:#5C4E6D;">
            Revisa cada decisión clave del caso, su fundamento legal exacto del temario UV y por qué inclinó la sentencia.
          </p>
          ${DATA.IDEAL_AUTOPSY_CHECKLIST.map(item => {
            const rec = cs.audit[item.id];
            const status = !rec ? 'partial' : rec.ok ? 'ok' : 'miss';
            const icon = !rec ? '⏭️ No jugada' : rec.ok ? '✅ Clavado' : '❌ Error decisivo';
            return `
              <div class="caso-autopsy-row ${status}">
                <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
                  <strong style="font-size:13.5px;color:#22183A;">Acto ${item.act} · ${item.title}</strong>
                  <span style="font-size:11.5px;font-weight:800;">${icon}</span>
                </div>
                <div style="font-size:12.5px;line-height:1.45;color:#3E324D;">
                  <strong>Ruta Ideal:</strong> ${item.ideal}
                </div>
                <span class="caso-law-chip">📚 ${item.law}</span>
              </div>
            `;
          }).join('')}

          <div style="margin-top:14px;padding-top:12px;border-top:1.5px dashed #DFD4EB;">
            <strong style="font-size:14px;color:#22183A;">↺ Rebobinar a un Acto para intentar el Final Ideal (S)</strong>
            <div class="caso-rewind-grid">
              ${[2, 3, 4, 5].map(actNum => `
                <button type="button" class="caso-secondary-btn" data-rewind-act="${actNum}" ${cs.checkpoints && cs.checkpoints[actNum] ? '' : 'disabled style="opacity:0.45;"'}>
                  ↺ Rebobinar al Acto ${['', 'I', 'II', 'III', 'IV', 'V'][actNum]}
                </button>
              `).join('')}
            </div>
            <button type="button" class="caso-primary-btn" style="margin-top:10px;" id="caso-new-run">⚖️ Jugar el caso de nuevo desde el Acto I</button>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-rewind-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const actNum = Number(btn.dataset.rewindAct);
        const snap = cs.checkpoints && cs.checkpoints[actNum];
        if (!snap) return;
        if (host.sfxTap) host.sfxTap();
        const keptCheckpoints = cs.checkpoints;
        const best = cs.bestEnding;
        host.state.caso = JSON.parse(JSON.stringify(snap));
        host.state.caso.checkpoints = keptCheckpoints;
        host.state.caso.bestEnding = best;
        host.state.caso.started = true;
        persistAndRedraw();
      });
    });

    container.querySelector('#caso-new-run').addEventListener('click', () => {
      if (host.sfxTap) host.sfxTap();
      const best = cs.bestEnding;
      host.state.caso = defaultCaseState();
      host.state.caso.bestEnding = best;
      host.state.caso.started = true;
      saveCheckpoint(host.state.caso, 1);
      persistAndRedraw();
    });
  }

  return {
    render,
    stopAudio,
    defaultCaseState
  };
})();
