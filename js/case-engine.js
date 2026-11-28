/* =====================================================================
   MODO CASO · INTERACTIVE LAWYER RPG ENGINE
   "El Expediente de Villa Miralles" · Narrativa Guiada · Cero Bugs
   ===================================================================== */
window.CASE_ENGINE = (function () {
  'use strict';

  let activeAudioEl = null;
  let activeAudioBox = null;
  let activeAudioSrc = null;
  let activeAudioId = null;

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
    activeAudioSrc = null;
    activeAudioId = null;
  }

  function defaultCaseState() {
    return {
      started: false,
      updatedAt: 0,
      stepIdx: 0,
      cred: 50,
      trust: 55,
      bal: 0,
      etica: 10,
      alertaRival: 0,
      evidence: [],
      audiosUnlocked: [],
      metCharacters: ['marta', 'pau', 'clara'],
      flags: {},
      audit: {},
      agendaDone: [],
      agendaActiveLoc: null,
      agendaSubPhase: 'intro',
      lightboxFound: {},
      lightboxMisclicks: {},
      lightboxBacklit: false,
      corkPicked: {},
      corkDone: false,
      corkHits: 0,
      crossState: {},
      closingPicked: {},
      closingDone: false,
      closingHits: 0,
      stepAnswered: {},
      roleplayAnswered: {},
      osintAnswered: {},
      vnShown: {},
      checkpoints: {},
      checkpointActEntered: 0,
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

  function saveCheckpoint(cs, actNum, stepType) {
    if (stepType === 'ending') return;
    if (!cs.checkpoints) cs.checkpoints = {};
    if (cs.checkpointActEntered !== actNum) {
      cs.checkpoints[actNum] = cloneClean(cs);
      cs.checkpointActEntered = actNum;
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

  function meetCharacter(cs, id) {
    if (!id) return;
    if (!Array.isArray(cs.metCharacters)) cs.metCharacters = ['marta', 'pau', 'clara'];
    if (!cs.metCharacters.includes(id)) cs.metCharacters.push(id);
  }

  function computeProgressPct(cs, step) {
    const DATA = window.CASE_DATA;
    const totalMilestones = DATA.STEPS.length + 4; // 16 steps + 5 agenda visits - 1
    let done = cs.stepIdx;
    if (step && step.type === 'agenda') {
      done = cs.stepIdx + (cs.agendaDone ? cs.agendaDone.length : 0);
    } else if (cs.stepIdx > 4) {
      done = cs.stepIdx + 4;
    }
    return clamp(Math.round((done / totalMilestones) * 100), 6, 100);
  }

  function osintCount(cs) {
    return ['pepica_pillada', 'ap7_pillado', 'mascleta_pillada'].filter(f => cs.flags[f]).length;
  }

  function decisionsTakenCount(cs) {
    return Object.keys(cs.audit || {}).length;
  }

  function passedAuditCount(cs) {
    const DATA = window.CASE_DATA;
    return DATA.IDEAL_AUTOPSY_CHECKLIST.filter(c => cs.audit[c.id] && cs.audit[c.id].ok).length;
  }

  // Strict, consistent 5-ending evaluator (no S without core procedural mastery, OSINT >= 2, and zero illicit evidence attempts!)
  function computeEnding(cs) {
    if (cs.flags.pacto_pasillo_aceptado) return 'A';
    const passed = passedAuditCount(cs);
    const corkOk = (cs.corkHits || 0) >= 2;
    const closeOk = (cs.closingHits || 0) >= 2;
    const mascOk = !!(cs.audit.q_masc_cautelares && cs.audit.q_masc_cautelares.ok);
    const art285Ok = !!(cs.audit.q_art285 && cs.audit.q_art285.ok);
    const osintOk = osintCount(cs) >= 2;
    const noIllicit = !cs.flags.intento_prueba_ilicita;
    const provedCoreInCourt = !!cs.flags.probo_reverso_sala && !!cs.flags.probo_irregular_sala;

    if (passed < 4 || cs.cred < 38 || cs.bal <= -14) return 'D';
    if (passed < 6 || cs.bal < 6 || (cs.alertaRival >= 2 && !cs.flags.clara_confeso)) return 'C';

    const idealQualifies =
      passed >= 9 &&
      mascOk &&
      art285Ok &&
      osintOk &&
      noIllicit &&
      provedCoreInCourt &&
      cs.cred >= 65 &&
      cs.bal >= 16 &&
      !!cs.flags.clara_confeso &&
      !!cs.flags.mateu_aliado &&
      !cs.flags.pacto_turbio_ines &&
      cs.etica >= 0 &&
      cs.alertaRival < 2 &&
      corkOk &&
      closeOk;

    if (idealQualifies) return 'S';
    return 'B';
  }

  function missingForIdeal(cs, endCode) {
    if (endCode === 'S') return [];
    if (cs.flags.pacto_pasillo_aceptado) {
      return ['Elegiste la salida transaccional legítima de 600.000 € en el Acto IV antes de entrar a la Sala 4. Rebobina al Acto IV si quieres rechazar el cheque e intentar ganar el juicio completo.'];
    }
    const reasons = [];
    const passed = passedAuditCount(cs);
    const osintOk = osintCount(cs);
    if (passed < 9) reasons.push(`Acertaste ${passed}/11 decisiones jurídicas clave (el Final S exige al menos 9/11).`);
    if (!(cs.audit.q_masc_cautelares && cs.audit.q_masc_cautelares.ok)) reasons.push('Fallaste la jugada procesal inicial del Acto I (Cautelares previas sin MASC + MASC paralelo).');
    if (!(cs.audit.q_art285 && cs.audit.q_art285.ok)) reasons.push('Fallaste la reacción obligatoria ante la inadmisión de medios de prueba en sala (reposición in voce + protesta ex art. 285.2 LEC).');
    if (!cs.flags.probo_reverso_sala) reasons.push('No demostraste en el primer interrogatorio el fraude material del contrato del 14/09 proyectando el reverso al trasluz.');
    if (!cs.flags.probo_irregular_sala) reasons.push('No exhibiste en el segundo interrogatorio la certificación del Registro Mercantil acreditando los 14 meses sin inscribir de Brisa Levantina (art. 39 LSC).');
    if (cs.flags.intento_prueba_ilicita) reasons.push('Intentaste aportar en la Sala 4 la grabación telefónica obtenida por un tercero (prueba ilícita inadmitida ex art. 11.1 LOPJ y art. 287 LEC).');
    if (osintOk < 2) reasons.push(`Superaste solo ${osintOk}/3 verificaciones de campo reales (el Final S exige al menos 2/3 entre Maps, AP-7 y Fallas).`);
    if (cs.cred < 65) reasons.push(`Tu credibilidad en estrado cayó al ${cs.cred}% (demasiadas objeciones erróneas o intentos de aportar prueba ilícita en sala).`);
    if (cs.bal < 16) reasons.push('La balanza procesal en la Sala 4 quedó demasiado baja para lograr una estimación íntegra ejemplar.');
    if (!cs.flags.clara_confeso) reasons.push('No lograste que Clara confiara plenamente en ti para entregarte la Carta en Tinta Negra.');
    if (!cs.flags.mateu_aliado) reasons.push('No ofreciste una defensa sólida del alquiler independiente de Mateu (RDL 29/2026) para que subiera al estrado con el Cuaderno del Invernadero.');
    if (cs.flags.pacto_turbio_ines || cs.etica < 0) reasons.push('Cruzaste una línea ética o de confidencialidad que Doña Amparo censuró en sala.');
    if (cs.alertaRival >= 2) reasons.push('Enseñaste tus cartas antes de tiempo, permitiendo a Beatriz anticipar tu estrategia.');
    if ((cs.corkHits || 0) < 2) reasons.push(`Fijaste solo ${cs.corkHits || 0}/3 hilos acertados en el Corcho del Despacho.`);
    if ((cs.closingHits || 0) < 2) reasons.push(`Acertaste solo ${cs.closingHits || 0}/3 pilares en el Alegato Final.`);
    if (!reasons.length) reasons.push('Pequeños tropiezos acumulados en sala impidieron alcanzar la Sentencia Magistral.');
    return reasons;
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

  let sharedAudioCtx = null;

  function playGavelSfx(host) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || (host && !host.isSoundOn())) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AC();
      if (sharedAudioCtx.state === 'suspended' && typeof sharedAudioCtx.resume === 'function') {
        sharedAudioCtx.resume().catch(() => {});
      }
      const ctx = sharedAudioCtx;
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

  function renderContextBar(leadText, kicker) {
    if (!leadText) return '';
    return `
      <div class="caso-context-bar">
        <span class="caso-context-kicker">${kicker || '📖 Contexto de la escena'}</span>
        ${leadText}
      </div>
    `;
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
        const boxId = box.dataset.audioId;
        const boxSrc = box.dataset.audioSrc;
        // Re-sync live audio button across dialogue DOM redraws!
        if (activeAudioEl && activeAudioId === boxId && activeAudioSrc === boxSrc) {
          activeAudioBox = box;
          if (!activeAudioEl.paused) {
            box.classList.add('playing');
            playBtn.textContent = '⏸';
          }
        }
        playBtn.addEventListener('click', () => {
          const src = box.dataset.audioSrc;
          const audId = box.dataset.audioId;
          // True pause & resume matched by audioId/src even after DOM redraw!
          if (activeAudioEl && activeAudioId === audId && activeAudioSrc === src) {
            activeAudioBox = box;
            if (!activeAudioEl.paused) {
              activeAudioEl.pause();
              box.classList.remove('playing');
              playBtn.textContent = '▶';
            } else {
              box.classList.add('playing');
              playBtn.textContent = '⏸';
              activeAudioEl.play().catch(() => {
                if (trEl) trEl.classList.remove('hidden');
                stopAudio();
              });
            }
            return;
          }
          stopAudio();
          const a = new Audio(src);
          activeAudioEl = a;
          activeAudioBox = box;
          activeAudioSrc = src;
          activeAudioId = audId;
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

  function renderDialogBlock(lines, vnKey, cs) {
    if (!lines || !lines.length) return { html: '', done: true };
    const DATA = window.CASE_DATA;
    const shown = clamp(cs.vnShown[vnKey] || 1, 1, lines.length);
    const done = shown >= lines.length;
    const visible = lines.slice(0, shown);

    const html = `
      <div class="caso-vn-log">
        ${visible.map((ln, idx) => {
          const isLatest = idx === visible.length - 1;
          const latestAttr = isLatest ? 'data-vn-latest="1"' : '';
          if (ln.stageNote) {
            return `<div class="caso-vn-stage-note" ${latestAttr}>${ln.stageNote}</div>`;
          }
          if (ln.audio) {
            unlockAudio(cs, ln.audio);
            const aud = DATA.AUDIOS[ln.audio];
            if (aud && aud.speaker) meetCharacter(cs, aud.speaker);
            return `
              <div class="caso-vn-audio-wrap" ${latestAttr}>
                ${ln.caption ? `<div class="caso-vn-audio-caption">${ln.caption}</div>` : ''}
                ${renderAudioWidget(ln.audio)}
              </div>
            `;
          }
          if (ln.speaker) meetCharacter(cs, ln.speaker);
          const ch = DATA.CHARACTERS[ln.speaker];
          const isMarta = ln.speaker === 'marta';
          return `
            <div class="caso-vn-bubble ${isMarta ? 'is-marta' : ''}" ${latestAttr}>
              ${ch ? `<img class="caso-vn-avatar" src="${ch.img}" alt="${ch.name}" />` : ''}
              <div style="flex:1;">
                <div class="caso-vn-speaker">${ch ? ch.name : 'Narrador'}</div>
                <div class="caso-vn-text">${ln.text}</div>
              </div>
            </div>
          `;
        }).join('')}
        ${!done ? `
          <div class="caso-vn-controls">
            <button type="button" class="caso-primary-btn" style="flex:2;padding:11px 12px;font-size:13.8px;" data-vn-next="${vnKey}" data-vn-total="${lines.length}">
              💬 Siguiente (${shown}/${lines.length}) ▶
            </button>
            <button type="button" class="caso-secondary-btn" style="flex:1;padding:10px 8px;font-size:12.5px;" data-vn-all="${vnKey}" data-vn-total="${lines.length}">
              ⏩ Todo
            </button>
          </div>
        ` : ''}
      </div>
    `;
    return { html, done };
  }

  function wireDialogControls(root, cs, host, redraw) {
    function scrollLatest() {
      setTimeout(() => {
        const anchor = root.querySelector('[data-vn-anchor="1"]') || root.querySelector('[data-vn-latest="1"]');
        if (anchor && typeof anchor.scrollIntoView === 'function') {
          anchor.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 60);
    }
    root.querySelectorAll('[data-vn-next]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (host.sfxTap) host.sfxTap();
        const k = btn.dataset.vnNext;
        const tot = Number(btn.dataset.vnTotal);
        cs.vnShown[k] = Math.min((cs.vnShown[k] || 1) + 1, tot);
        redraw();
        scrollLatest();
      });
    });
    root.querySelectorAll('[data-vn-all]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (host.sfxTap) host.sfxTap();
        const k = btn.dataset.vnAll;
        cs.vnShown[k] = Number(btn.dataset.vnTotal);
        redraw();
        scrollLatest();
      });
    });
  }

  function renderLetterCard() {
    const L = window.CASE_DATA.BLACK_INK_LETTER;
    return `
      <div class="caso-letter-paper">
        <div class="caso-wax-seal">${L.seal}</div>
        <h4 style="margin:0 0 10px;font-size:16px;color:#22183A;">${L.title}</h4>
        <div class="caso-letter-body">
          ${L.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
        <div class="caso-letter-sig-black">${L.signature}</div>
      </div>
    `;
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
          <div class="caso-feedback" style="margin-top:6px;background:rgba(255,255,255,0.12);color:#F0F9FF;border-left-color:#38BDF8;">
            <strong>📝 Apunte guardado en tu libreta de campo:</strong><br/>
            ${osint.reaction}
          </div>
        `}
      </div>
    `;
  }

  // ==================== VISUAL EXPEDIENTE (GRAFO SVG + MAPA REAL + CARDS) ====================
  function renderCaseGraphHtml(cs, selectedNodeId) {
    const DATA = window.CASE_DATA;
    const met = new Set(Array.isArray(cs.metCharacters) && cs.metCharacters.length ? cs.metCharacters : ['marta', 'pau', 'clara']);
    const hasEv = id => cs.evidence.includes(id);

    const nodes = [
      { id: 'villa', kind: 'entity', label: 'Alquería 4.102', sub: 'Personal Consuelo (Altea)', x: 122, y: 136, r: 22, color: '#10B981', icon: '🏡', unlocked: true, bio: 'Finca 4.102 (Alquería e Invernadero en Altea): propiedad PERSONAL de Doña Consuelo, heredada directamente por Clara (poseída por ella → acción declarativa de dominio, art. 348 CC, e inscripción ex art. 14 LH).', evs: ['ev_testamento', 'ev_cuaderno_pluma'] },
      { id: 'citricos', kind: 'entity', label: 'Cítricos S.L.', sub: 'Finca 4.103 (82%)', x: 214, y: 136, r: 23, color: '#F59E0B', icon: '🏭', unlocked: true, bio: 'Cítricos y Fincas Miralles, S.L. (sede Calle Colón, València): propietaria del Acantilado (Finca 4.103, 82% del patrimonio social, tasada en 14 M€). Clara hereda el 85% de sus participaciones.', evs: ['ev_testamento', 'ev_fotocopia', 'ev_reverso', 'ev_servilleta'] },
      { id: 'brisa', kind: 'entity', label: 'Brisa Levantina', sub: hasEv('ev_irregular') ? 'Irregular >1 año (39 LSC)' : 'Compradora S.L.', x: 300, y: 214, r: 21, color: '#EF4444', icon: '🏢', unlocked: hasEv('ev_fotocopia'), bio: hasEv('ev_irregular') ? 'Sociedad devenida irregular (art. 39 LSC): escritura de agosto de 2025 sin inscribir tras 14 meses. Sus socios efectivos responden solidariamente.' : 'Mercantil compradora que figura en la fotocopia del 14/09/2026 por apenas 1,8 M€.', evs: ['ev_irregular', 'ev_fotocopia'] },
      { id: 'clara', kind: 'char', x: 66, y: 66, r: 21, color: '#10B981', unlocked: met.has('clara'), evs: ['ev_testamento', 'ev_recibo45', 'ev_carpeta_negra'] },
      { id: 'pau', kind: 'char', x: 170, y: 40, r: 19, color: '#38BDF8', unlocked: met.has('pau'), evs: ['ev_irregular', 'ev_reverso'] },
      { id: 'mateu', kind: 'char', x: 56, y: 194, r: 20, color: '#22C55E', unlocked: met.has('mateu'), evs: ['ev_cuaderno_pluma', 'ev_ticket_ap7'] },
      { id: 'alvaro', kind: 'char', x: 274, y: 62, r: 21, color: '#F97316', unlocked: met.has('alvaro') || cs.stepIdx >= 1, evs: ['ev_fotocopia', 'ev_mascleta'] },
      { id: 'ines', kind: 'char', x: 186, y: 238, r: 21, color: '#DC2626', unlocked: met.has('ines'), evs: ['ev_recibo45', 'ev_ticket_ap7', 'ev_acta_lph', 'ev_llamada_ines'] },
      { id: 'beatriz', kind: 'char', x: 312, y: 132, r: 20, color: '#A855F7', unlocked: met.has('beatriz'), evs: ['ev_pepica_map'] },
      { id: 'hector', kind: 'char', x: 76, y: 254, r: 19, color: '#EAB308', unlocked: met.has('hector'), evs: ['ev_servilleta'] }
    ];

    const byId = {};
    nodes.forEach(n => { byId[n.id] = n; });

    const edges = [
      { from: 'clara', to: 'villa', label: 'Heredera 4.102', full: 'Clara hereda directamente la Finca 4.102 (Alquería e Invernadero), propiedad personal de Doña Consuelo.', color: '#10B981', show: true },
      { from: 'clara', to: 'citricos', label: 'Socia 85%', full: 'Clara hereda el 85% de las participaciones de Cítricos y Fincas Miralles, S.L. (dueña del Acantilado, Finca 4.103).', color: '#10B981', show: true },
      { from: 'alvaro', to: 'citricos', label: 'Administrador', full: 'Álvaro administra Cítricos y Fincas Miralles, S.L. e impulsa la venta del Acantilado (Finca 4.103) por 1,8 M€.', color: '#F97316', show: byId.alvaro.unlocked },
      { from: 'beatriz', to: 'alvaro', label: 'Abogada rival', full: 'Beatriz Valls dirige la defensa de Álvaro y Cítricos y Fincas Miralles, S.L.', color: '#A855F7', show: byId.beatriz.unlocked },
      { from: 'citricos', to: 'brisa', label: 'Contrato 14/09', full: 'Supuesta venta privada del 14/09/2026 del Acantilado (82% del patrimonio de la S.L.) sin Junta (art. 160.f LSC).', color: '#EF4444', show: byId.brisa.unlocked },
      { from: 'mateu', to: 'villa', label: cs.flags.mateu_aliado ? 'Pluma rota 20/09' : 'Invernadero', full: cs.flags.mateu_aliado ? 'Mateu presenció la rotura de la pluma verde el 20/09/2026 en el Invernadero y custodia el Cuaderno.' : 'Mateu lleva 40 años cuidando la Alquería y el Invernadero (Finca 4.102).', color: '#22C55E', show: byId.mateu.unlocked },
      { from: 'ines', to: 'citricos', label: 'Finanzas S.L.', full: 'Inés dirige la contabilidad, carpetas y albaranes de Cítricos y Fincas Miralles, S.L.', color: '#DC2626', show: byId.ines.unlocked },
      { from: 'ines', to: 'brisa', label: hasEv('ev_llamada_ines') ? 'Pacto hotelero' : 'Hipótesis Corcho', full: hasEv('ev_llamada_ines') ? 'Inés negocia en secreto la dirección del futuro complejo hotelero tras la venta del Acantilado.' : 'Hipótesis trazada en el Corcho vinculando a Inés con la operación de Brisa Levantina.', color: '#EF4444', show: byId.ines.unlocked && byId.brisa.unlocked && (cs.corkDone || hasEv('ev_llamada_ines')) },
      { from: 'ines', to: 'clara', label: 'Recibo 45k€ rojo', full: 'Inés gestionó el adelanto B2B de 45.000 € de Clara con una fecha añadida en bolígrafo rojo.', color: '#F43F5E', show: byId.ines.unlocked && hasEv('ev_recibo45') },
      { from: 'ines', to: 'mateu', label: 'Ticket AP-7', full: 'Inés presionó a Mateu con un supuesto ticket de peaje de la AP-7 del 14/09/2026.', color: '#F43F5E', show: byId.ines.unlocked && hasEv('ev_ticket_ap7') && (cs.agendaDone || []).includes('invernadero') },
      { from: 'hector', to: 'beatriz', label: 'Ex-pareja', full: 'Héctor fue pareja de Beatriz hasta el escándalo contable de hace doce años.', color: '#EAB308', show: byId.hector.unlocked && byId.beatriz.unlocked },
      { from: 'hector', to: 'citricos', label: 'Servilleta Pepica', full: 'Héctor conserva el pacto parasocial firmado en La Pepica entre socios de Cítricos Miralles.', color: '#EAB308', show: byId.hector.unlocked && hasEv('ev_servilleta') },
      { from: 'pau', to: 'citricos', label: hasEv('ev_reverso') ? 'Albarán ago 26' : 'Investigación', full: hasEv('ev_reverso') ? 'Pau ayuda a destapar el albarán citrícola de agosto blanqueado en el reverso.' : 'Pau te asiste en la investigación registral y documental desde Russafa.', color: '#38BDF8', show: true }
    ].filter(e => e.show);

    const active = byId[selectedNodeId] && byId[selectedNodeId].unlocked ? byId[selectedNodeId] : byId.villa;
    const activeChar = active.kind === 'char' ? DATA.CHARACTERS[active.id] : null;
    const activeEvs = (active.evs || []).filter(id => hasEv(id)).map(id => DATA.EVIDENCE[id]).filter(Boolean);
    const activeRels = edges.filter(e => e.from === active.id || e.to === active.id);
    const metCount = Object.keys(DATA.CHARACTERS).filter(id => met.has(id)).length;

    const svgDefs = nodes.filter(n => n.kind === 'char' && n.unlocked).map(n => `
      <clipPath id="clip-${n.id}"><circle cx="${n.x}" cy="${n.y}" r="${n.r - 2}" /></clipPath>
    `).join('');

    const svgEdges = edges.map(e => {
      const a = byId[e.from];
      const b = byId[e.to];
      const isTouchingActive = e.from === active.id || e.to === active.id;
      return `
        <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${e.color}" stroke-width="${isTouchingActive ? 2.8 : 1.7}" stroke-opacity="${isTouchingActive ? 0.95 : 0.48}" stroke-dasharray="${e.color === '#F43F5E' ? '4,3' : ''}" />
      `;
    }).join('');

    const svgNodes = nodes.map(n => {
      const isSel = n.id === active.id;
      if (!n.unlocked) {
        return `
          <g opacity="0.35">
            <circle cx="${n.x}" cy="${n.y}" r="${n.r - 2}" fill="#2E2246" stroke="#6D5A8F" stroke-width="1.5" stroke-dasharray="3,3" />
            <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#B9A9D1" font-size="12">🔒</text>
          </g>
        `;
      }
      if (n.kind === 'entity') {
        return `
          <g class="caso-graph-node" data-graph-node="${n.id}" role="button" tabindex="0" aria-label="${n.label}">
            <circle cx="${n.x}" cy="${n.y}" r="${n.r + (isSel ? 3 : 0)}" fill="#261B3E" stroke="${isSel ? '#FFD166' : n.color}" stroke-width="${isSel ? 3.2 : 2.2}" />
            <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="16">${n.icon}</text>
            <text x="${n.x}" y="${n.y + n.r + 12}" text-anchor="middle" fill="#FFF8EC" font-size="9.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${n.label}</text>
          </g>
        `;
      }
      const ch = DATA.CHARACTERS[n.id];
      const firstName = ch.name.split(' ')[0];
      return `
        <g class="caso-graph-node" data-graph-node="${n.id}" role="button" tabindex="0" aria-label="${ch.name}">
          <circle cx="${n.x}" cy="${n.y}" r="${n.r + (isSel ? 2.5 : 0)}" fill="#1B1526" stroke="${isSel ? '#FFD166' : n.color}" stroke-width="${isSel ? 3.2 : 2.2}" />
          <image href="${ch.img}" x="${n.x - n.r + 2}" y="${n.y - n.r + 2}" width="${(n.r - 2) * 2}" height="${(n.r - 2) * 2}" clip-path="url(#clip-${n.id})" preserveAspectRatio="xMidYMid slice" />
          <text x="${n.x}" y="${n.y + n.r + 11}" text-anchor="middle" fill="#FFFDF8" font-size="9" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${firstName}</text>
        </g>
      `;
    }).join('');

    return `
      <div class="caso-visual-board">
        <div class="caso-visual-head">
          <strong>🕸️ Red de Relaciones y Pruebas</strong>
          <span>Conocidos: ${metCount}/${Object.keys(DATA.CHARACTERS).length} · Toca un nodo</span>
        </div>
        <svg class="caso-visual-svg" viewBox="0 0 360 286" aria-label="Grafo visual del caso Villa Miralles">
          <defs>${svgDefs}</defs>
          ${svgEdges}
          ${svgNodes}
        </svg>
        <div class="caso-legend-row">
          <span><i class="caso-legend-dot" style="background:#10B981;"></i>Defensa / Herencia</span>
          <span><i class="caso-legend-dot" style="background:#EF4444;"></i>Sospecha / Conflicto</span>
          <span><i class="caso-legend-dot" style="background:#A855F7;"></i>Rival / Litigio</span>
          <span><i class="caso-legend-dot" style="background:#EAB308;"></i>Vínculo clave</span>
        </div>
      </div>
      <div class="caso-visual-detail">
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px;">
          ${activeChar
            ? `<img src="${activeChar.img}" alt="${activeChar.name}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;border:2px solid #830065;flex-shrink:0;" />`
            : `<div style="width:46px;height:46px;border-radius:12px;background:#FEF3C7;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">${active.icon}</div>`
          }
          <div>
            <strong style="font-size:14.5px;color:#22183A;">${activeChar ? activeChar.name : active.label}</strong>
            <div style="font-size:11.5px;font-weight:700;color:#830065;">${activeChar ? activeChar.role : active.sub}</div>
          </div>
        </div>
        <p style="margin:0 0 6px;font-size:12.5px;line-height:1.45;color:#3E324D;">${activeChar ? activeChar.bio : active.bio}</p>
        ${activeRels.length ? `
          <div style="font-size:10.8px;font-weight:800;color:#6B5D7A;margin-top:4px;">VÍNCULOS DESTAPADOS (${activeRels.length}):</div>
          <div class="caso-rel-list">
            ${activeRels.map(r => `<div class="caso-rel-item" style="border-left-color:${r.color};"><strong>${r.label}:</strong> ${r.full}</div>`).join('')}
          </div>
        ` : ''}
        ${activeEvs.length ? `
          <div style="font-size:10.8px;font-weight:800;color:#6B5D7A;margin-bottom:4px;">PRUEBAS VINCULADAS EN TU EXPEDIENTE:</div>
          <div class="caso-ev-pills">
            ${activeEvs.map(e => `<span class="caso-ev-pill ${e.id === 'ev_llamada_ines' ? 'danger' : ''}">${e.icon} ${e.title}</span>`).join('')}
          </div>
        ` : '<div style="font-size:11.5px;color:#7B6C8D;">Aún no tienes pruebas específicas vinculadas a este nodo.</div>'}
      </div>
    `;
  }

  function renderCaseMapHtml(cs, selectedPinId, mapView) {
    const DATA = window.CASE_DATA;
    const done = id => (cs.agendaDone || []).includes(id);
    const hasEv = id => cs.evidence.includes(id);
    const view = mapView === 'coast' ? 'coast' : 'valencia';

    const cityPins = [
      {
        id: 'carme', x: 111.2, y: 83.8, lx: 111, ly: 66, label: 'El Carme', sub: 'Bar El Fondillón', city: 'Ciutat Vella · València',
        status: done('carme') ? 'done' : 'open', img: './assets/caso/escena-bar-carme.jpg',
        desc: done('carme')
          ? 'Bar de jazz de Héctor Miralles (antigua pareja de Beatriz Valls). Te entregó la Servilleta de La Pepica y reveló cómo actúa Beatriz cuando sus clientes le mienten.'
          : 'Barrio histórico dentro de la curva del Turia. Punto de investigación pendiente en tu Agenda del Acto II.',
        evs: ['ev_servilleta']
      },
      {
        id: 'colon', x: 135.8, y: 118.1, lx: 174, ly: 108, label: 'Calle Colón', sub: 'Sede Cítricos S.L.', city: 'Ensanche · València',
        status: done('colon') ? 'done' : 'open', img: './assets/caso/escena-calle-colon.jpg',
        desc: done('colon')
          ? 'Sede social de Cítricos y Fincas Miralles, S.L. (domicilio que fundamenta el fuero civil de València ex arts. 51 y 53 LEC). Despacho de Álvaro e Inés y sede de la negociación MASC.'
          : 'Sede social de Cítricos y Fincas Miralles, S.L. en el centro comercial de València. Pendiente de visita.',
        evs: ['ev_mascleta', 'ev_llamada_ines']
      },
      {
        id: 'russafa', x: 129.7, y: 141.1, lx: 84, ly: 158, label: 'Russafa', sub: 'Despacho de Marta', city: 'L’Eixample · València',
        status: done('russafa') ? 'done' : 'open', img: './assets/caso/escena-despacho-dia.jpg',
        desc: done('russafa')
          ? 'Tu despacho en Russafa. Aquí recibes a Clara, revisas las carpetas que trajo Pau (Brisa Levantina irregular y dosier contable) y examinas el contrato original al trasluz.'
          : 'Tu despacho en el barrio de Russafa, base de operaciones de Marta y Pau.',
        evs: ['ev_fotocopia', 'ev_irregular', 'ev_reverso']
      },
      {
        id: 'justicia', x: 179.5, y: 165.5, lx: 179, ly: 186, label: 'Ciutat Justícia', sub: 'Av. Prof. López Piñero 14', city: 'Junto al Jardín del Turia · València',
        status: cs.stepIdx >= 10 ? 'done' : 'court', img: './assets/caso/escena-ciudad-justicia.jpg?v=amparo',
        desc: cs.flags.pepica_pillada
          ? 'Sección Civil del Tribunal de Instancia (Sala 4 · Doña Amparo Seguí Pons). Situada junto a la Ciutat de les Arts, a ~4,5 km (>50 min a pie) de la Playa de la Malvarrosa.'
          : 'Av. Prof. López Piñero 14, junto al tramo final del Jardín del Turia. Sede de la Sala 4 de la Sección Civil del Tribunal de Instancia.',
        evs: ['ev_pepica_map']
      },
      {
        id: 'pepica', x: 261.8, y: 125.3, lx: 294, ly: 106, label: 'La Pepica', sub: 'Passeig de Neptú 6', city: 'Playa de la Malvarrosa · València',
        status: cs.flags.pepica_pillada ? 'done' : 'clue', img: './assets/caso/escena-epilogo-atardecer.jpg',
        desc: cs.flags.pepica_pillada
          ? 'Restaurante histórico en el paseo marítimo de la Malvarrosa (~4,5 km y >50 minutos a pie desde la Ciutat de la Justícia: imposible ir en 2 minutos cruzando la acera).'
          : 'Restaurante en primera línea de la Playa de la Malvarrosa. Coartada geográfica pendiente de contrastar en tu investigación.',
        evs: ['ev_pepica_map'],
        hidden: !hasEv('ev_pepica_map')
      }
    ].filter(p => !p.hidden);

    const coastPins = [
      {
        id: 'valencia_hub', x: 150.5, y: 49.1, lx: 214, ly: 44, label: 'València (Sede y Sala 4)', sub: 'Russafa · Colón · Carme · Sala 4', city: 'Golfo de València',
        status: (done('russafa') && done('colon') && done('carme')) ? 'done' : 'court', img: './assets/caso/escena-ciudad-justicia.jpg?v=amparo',
        desc: 'Capital del pleito: tu despacho en Russafa, la sede social de Cítricos Miralles en Calle Colón, el bar de Héctor en El Carme y la Ciutat de la Justícia.',
        evs: ['ev_fotocopia', 'ev_irregular', 'ev_reverso']
      },
      {
        id: 'altea', x: 194.8, y: 202.4, lx: 266, ly: 208, label: 'Altea · Villa Miralles', sub: '130 km al sur (~2h por AP-7)', city: 'Marina Baixa · Alacant',
        status: (done('invernadero') && done('clara_altea')) ? 'done' : 'open', img: './assets/caso/escena-villa-miralles.jpg',
        desc: (done('invernadero') || done('clara_altea'))
          ? 'Finca completa en la bahía de Altea: Alquería e Invernadero de Mateu (Finca 4.102, personal de Consuelo), Casa-Taller de Clara y el Acantilado (Finca 4.103, 82% del patrimonio de la S.L.).'
          : 'Villa Miralles, en la bahía de Altea (Alacant), al sur del Cap de la Nau. Incluye la Alquería (4.102), el Invernadero y el Acantilado (4.103).',
        evs: ['ev_testamento', 'ev_cuaderno_pluma', 'ev_carpeta_negra']
      }
    ];

    const pins = view === 'coast' ? coastPins : cityPins;
    const active = pins.find(p => p.id === selectedPinId) || pins[0];
    const activeEvs = active.evs.filter(id => hasEv(id)).map(id => DATA.EVIDENCE[id]).filter(Boolean);
    const pinColor = st => st === 'done' ? '#10B981' : st === 'court' ? '#830065' : st === 'clue' ? '#0284C7' : '#F59E0B';

    const valenciaSvg = `
      <svg class="caso-visual-svg" viewBox="0 0 360 250" style="background:#E2E8F0;" aria-label="Mapa cartográfico real de València">
        <image href="./assets/caso/mapa-valencia.jpg" x="0" y="0" width="360" height="250" preserveAspectRatio="xMidYMid slice" />
        <!-- Distance line ONLY when pepica_pillada is solved (zero spoiler before!) -->
        ${cs.flags.pepica_pillada && hasEv('ev_pepica_map') ? `
          <line x1="179.5" y1="165.5" x2="261.8" y2="125.3" stroke="#DC2626" stroke-width="2.8" stroke-dasharray="4,3" />
          <rect x="192" y="147" width="98" height="18" rx="9" fill="#DC2626" stroke="#FFF" stroke-width="1.1" />
          <text x="241" y="159.5" text-anchor="middle" fill="#FFF" font-size="8.8" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">~4 km (>45 min)</text>
        ` : ''}
        <!-- Exact GPS City Pins -->
        ${cityPins.map(p => {
          const isSel = p.id === active.id;
          const col = pinColor(p.status);
          const w = Math.max(66, p.label.length * 6.0 + 16);
          return `
            <g class="caso-map-pin" data-map-pin="${p.id}" role="button" tabindex="0" aria-label="${p.label}">
              <line x1="${p.x}" y1="${p.y}" x2="${p.lx}" y2="${p.ly}" stroke="#1E293B" stroke-width="1.1" stroke-opacity="0.6" />
              ${isSel ? `<circle cx="${p.x}" cy="${p.y}" r="14" fill="${col}" fill-opacity="0.32" />` : ''}
              <circle cx="${p.x}" cy="${p.y}" r="${isSel ? 8.5 : 7}" fill="${col}" stroke="#FFF" stroke-width="2.2" />
              <text x="${p.x}" y="${p.y + 3}" text-anchor="middle" fill="#FFF" font-size="7.8" font-weight="900">${p.status === 'done' ? '✓' : p.status === 'court' ? '⚖' : '•'}</text>
              <rect x="${p.lx - w / 2}" y="${p.ly - 9}" width="${w}" height="18" rx="9" fill="#1E293B" fill-opacity="0.94" stroke="${isSel ? '#FFD166' : '#FFF'}" stroke-width="${isSel ? 1.7 : 1}" />
              <text x="${p.lx}" y="${p.ly + 3.2}" text-anchor="middle" fill="#FFFDF8" font-size="9.2" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${p.label}</text>
            </g>
          `;
        }).join('')}
        <text x="354" y="245" text-anchor="end" fill="#334155" font-size="7.2" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">© Esri · València</text>
      </svg>
    `;

    const coastSvg = `
      <svg class="caso-visual-svg" viewBox="0 0 360 250" style="background:#BAE6FD;" aria-label="Mapa cartográfico real de la costa Comunitat Valenciana: València a Altea">
        <image href="./assets/caso/mapa-costa-cv.jpg" x="0" y="0" width="360" height="250" preserveAspectRatio="xMidYMid slice" />
        <!-- Exact GPS AP-7 Route Overlay (Valencia -> Sueca -> Gandia -> Ondara -> Altea) -->
        <path d="M 150.5,49.1 L 159.4,96.5 L 177.1,137.8 L 199.5,162.2 L 194.8,202.4" fill="none" stroke="#1E293B" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.55" />
        <path d="M 150.5,49.1 L 159.4,96.5 L 177.1,137.8 L 199.5,162.2 L 194.8,202.4" fill="none" stroke="#F59E0B" stroke-width="2.8" stroke-dasharray="6,4" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="206" y="95" width="144" height="22" rx="11" fill="#1E293B" fill-opacity="0.94" stroke="#FFD166" stroke-width="1.3" />
        <text x="278" y="109.5" text-anchor="middle" fill="#FFD166" font-size="8.6" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">
          ${cs.flags.ap7_pillado ? '🛣️ AP-7 · SIN PEAJE (2020)' : '🛣️ AP-7 · ~130 km (~2h)'}
        </text>
        <!-- Exact GPS Coast Pins -->
        ${coastPins.map(p => {
          const isSel = p.id === active.id;
          const col = pinColor(p.status);
          const w = Math.max(104, p.label.length * 5.6 + 16);
          return `
            <g class="caso-map-pin" data-map-pin="${p.id}" role="button" tabindex="0" aria-label="${p.label}">
              <line x1="${p.x}" y1="${p.y}" x2="${p.lx}" y2="${p.ly}" stroke="#1E293B" stroke-width="1.2" stroke-opacity="0.7" />
              ${isSel ? `<circle cx="${p.x}" cy="${p.y}" r="14" fill="${col}" fill-opacity="0.32" />` : ''}
              <circle cx="${p.x}" cy="${p.y}" r="${isSel ? 9 : 7.5}" fill="${col}" stroke="#FFF" stroke-width="2.2" />
              <text x="${p.x}" y="${p.y + 3}" text-anchor="middle" fill="#FFF" font-size="8" font-weight="900">${p.status === 'done' ? '✓' : p.status === 'court' ? '⚖' : '🏡'}</text>
              <rect x="${p.lx - w / 2}" y="${p.ly - 9.5}" width="${w}" height="19" rx="9.5" fill="#1E293B" fill-opacity="0.95" stroke="${isSel ? '#FFD166' : '#FFF'}" stroke-width="${isSel ? 1.7 : 1}" />
              <text x="${p.lx}" y="${p.ly + 3.2}" text-anchor="middle" fill="#FFFDF8" font-size="9" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${p.label}</text>
            </g>
          `;
        }).join('')}
        <text x="354" y="245" text-anchor="end" fill="#334155" font-size="7.2" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">© Esri · Comunitat Valenciana</text>
      </svg>
    `;

    return `
      <div class="caso-map-board">
        <div class="caso-map-toggle">
          <button type="button" class="caso-map-toggle-btn ${view === 'valencia' ? 'active' : ''}" data-map-view="valencia">🏙️ Plano de València</button>
          <button type="button" class="caso-map-toggle-btn ${view === 'coast' ? 'active' : ''}" data-map-view="coast">🌊 Costa València ↔ Altea</button>
        </div>
        ${view === 'coast' ? coastSvg : valenciaSvg}
      </div>
      <div class="caso-visual-detail" style="display:flex;gap:11px;align-items:flex-start;">
        <img src="${active.img}" alt="${active.label}" style="width:70px;height:70px;border-radius:10px;object-fit:cover;flex-shrink:0;border:1.5px solid #DFD4EB;" />
        <div style="flex:1;">
          <strong style="font-size:14px;color:#22183A;">📍 ${active.label} · ${active.sub}</strong>
          <div style="font-size:11px;font-weight:700;color:#830065;margin-bottom:4px;">${active.city}</div>
          <p style="margin:0 0 6px;font-size:12.3px;line-height:1.42;color:#3E324D;">${active.desc}</p>
          ${activeEvs.length ? `
            <div class="caso-ev-pills">
              ${activeEvs.map(e => `<span class="caso-ev-pill">${e.icon} ${e.title}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // Keyboard-accessible Visual Expediente & Evidence Picker Sheet!
  function renderExpedienteSheet(cs, onClose, pickMode, contextQuote) {
    const DATA = window.CASE_DATA;
    const prevFocus = document.activeElement;
    const sheetRoot = document.createElement('div');
    sheetRoot.className = 'caso-sheet-backdrop';
    let tab = pickMode ? 'pruebas' : 'grafo';
    let selectedGraphNode = 'villa';
    let selectedMapView = 'valencia';
    let selectedMapPin = 'russafa';
    let restoreSelector = '#caso-sheet-close';

    function closeSheet(result) {
      stopAudio();
      document.removeEventListener('keydown', onKeyDown);
      sheetRoot.remove();
      if (prevFocus && typeof prevFocus.focus === 'function') {
        try { prevFocus.focus(); } catch (e) {}
      }
      if (onClose) onClose(result);
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSheet(null);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = Array.from(
          sheetRoot.querySelectorAll('button:not([disabled]), [tabindex="0"]')
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !sheetRoot.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !sheetRoot.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }
    document.addEventListener('keydown', onKeyDown);

    function pillClassForEv(ev) {
      if (ev.id === 'ev_llamada_ines') return 'danger';
      if (/Campo|Autopista/i.test(ev.tag)) return 'field';
      if (/Forense|Invernadero/i.test(ev.tag)) return 'forensic';
      return '';
    }

    function draw() {
      const evHtml = cs.evidence.length
        ? cs.evidence.map(id => {
            const ev = DATA.EVIDENCE[id];
            if (!ev) return '';
            const isLetter = id === 'ev_carpeta_negra' && !pickMode;
            const isIllicit = id === 'ev_llamada_ines';
            if (pickMode) {
              return `
                <button type="button" class="caso-ev-btn" data-pick-ev="${ev.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                    <strong style="font-size:14px;color:#22183A;">${ev.icon} ${ev.title}</strong>
                    <span class="caso-ev-pill ${pillClassForEv(ev)}">${ev.tag}</span>
                  </div>
                  <p style="margin:0;font-size:12.6px;line-height:1.42;color:#4B3D5C;">${ev.summary}</p>
                  <div style="margin-top:7px;font-size:12px;font-weight:900;color:#DC2626;">⚡ Elegir esta prueba para ¡OBJECIÓN!</div>
                </button>
              `;
            }
            return `
              <div class="caso-ev-card ${isIllicit ? 'is-illicit' : ''}">
                <div class="caso-ev-icon-box">${ev.icon}</div>
                <div style="flex:1;">
                  <div class="caso-ev-pills">
                    <span class="caso-ev-pill ${pillClassForEv(ev)}">${ev.tag}</span>
                    ${isIllicit ? '<span class="caso-ev-pill danger">⛔ ILÍCITA EN SALA (ART. 11.1 LOPJ / 287 LEC)</span>' : ''}
                  </div>
                  <strong style="font-size:13.8px;color:#22183A;display:block;margin-bottom:3px;">${ev.title}</strong>
                  <p style="margin:0;font-size:12.4px;line-height:1.42;color:#4B3D5C;">${ev.summary}</p>
                  ${isLetter ? `<div style="margin-top:10px;">${renderLetterCard()}</div>` : ''}
                </div>
              </div>
            `;
          }).join('')
        : '<p style="font-size:13.5px;color:#6B5D7A;">Todavía no has incorporado pruebas al expediente.</p>';

      const audHtml = cs.audiosUnlocked.length
        ? cs.audiosUnlocked.map(id => renderAudioWidget(id)).join('')
        : '<p style="font-size:13.5px;color:#6B5D7A;">Los audios que escuches durante la investigación quedarán archivados aquí.</p>';

      const notesHtml = Object.keys(cs.audit || {}).length
        ? Object.entries(cs.audit).map(([aid, rec]) => `
            <div class="caso-ev-item">
              <strong style="font-size:13px;color:#7E0060;">📌 ${rec.title || aid}</strong>
              <p style="margin:4px 0 0;font-size:12.5px;color:#3E324D;line-height:1.42;">Decisión adoptada: <em>«${rec.chosen}»</em></p>
            </div>
          `).join('')
        : '<p style="font-size:13.5px;color:#6B5D7A;">Tus decisiones quedarán registradas aquí. Su valoración jurídica completa se revelará tras la Sentencia.</p>';

      let bodyHtml = evHtml;
      if (!pickMode) {
        if (tab === 'grafo') bodyHtml = renderCaseGraphHtml(cs, selectedGraphNode);
        else if (tab === 'mapa') bodyHtml = renderCaseMapHtml(cs, selectedMapPin, selectedMapView);
        else if (tab === 'audios') bodyHtml = audHtml;
        else if (tab === 'notas') bodyHtml = notesHtml;
      }

      sheetRoot.innerHTML = `
        <div class="caso-sheet" role="dialog" aria-modal="true" aria-label="Expediente del Caso">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:16px;color:#22183A;">${pickMode ? '⚖️ Elige la prueba para ¡OBJECIÓN!' : '📁 Expediente Visual · Villa Miralles'}</strong>
            <button type="button" class="caso-hud-btn" style="background:#22183A;color:#FFF;" id="caso-sheet-close">✕ Cerrar</button>
          </div>
          ${!pickMode ? `
            <div class="caso-sheet-tabs">
              <button type="button" class="caso-sheet-tab ${tab === 'grafo' ? 'active' : ''}" data-stab="grafo">🕸️ Grafo</button>
              <button type="button" class="caso-sheet-tab ${tab === 'mapa' ? 'active' : ''}" data-stab="mapa">🗺️ Mapa</button>
              <button type="button" class="caso-sheet-tab ${tab === 'pruebas' ? 'active' : ''}" data-stab="pruebas">📄 Pruebas (${cs.evidence.length})</button>
              <button type="button" class="caso-sheet-tab ${tab === 'audios' ? 'active' : ''}" data-stab="audios">🎙️ Audios (${cs.audiosUnlocked.length})</button>
              <button type="button" class="caso-sheet-tab ${tab === 'notas' ? 'active' : ''}" data-stab="notas">📝 Decisiones (${decisionsTakenCount(cs)})</button>
            </div>
          ` : `
            ${contextQuote ? `<div class="caso-pick-quote"><strong>🗣️ Afirmación a rebatir:</strong> ${contextQuote}</div>` : ''}
            <div class="caso-guide-box">Selecciona la prueba lícita concreta que desmiente esa afirmación.</div>
          `}
          <div>${bodyHtml}</div>
        </div>
      `;

      const closeBtn = sheetRoot.querySelector('#caso-sheet-close');
      closeBtn.addEventListener('click', () => closeSheet(null));
      sheetRoot.querySelectorAll('[data-stab]').forEach(b => {
        b.addEventListener('click', () => {
          stopAudio();
          tab = b.dataset.stab;
          restoreSelector = `[data-stab="${tab}"]`;
          draw();
        });
      });
      sheetRoot.querySelectorAll('[data-map-view]').forEach(b => {
        b.addEventListener('click', () => {
          selectedMapView = b.dataset.mapView;
          selectedMapPin = selectedMapView === 'coast' ? 'altea' : 'russafa';
          restoreSelector = `[data-map-view="${selectedMapView}"]`;
          draw();
        });
      });
      sheetRoot.querySelectorAll('[data-graph-node]').forEach(el => {
        const select = () => {
          selectedGraphNode = el.dataset.graphNode;
          restoreSelector = `[data-graph-node="${selectedGraphNode}"]`;
          draw();
        };
        el.addEventListener('click', select);
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
      });
      sheetRoot.querySelectorAll('[data-map-pin]').forEach(el => {
        const select = () => {
          selectedMapPin = el.dataset.mapPin;
          restoreSelector = `[data-map-pin="${selectedMapPin}"]`;
          draw();
        };
        el.addEventListener('click', select);
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
      });
      if (pickMode) {
        sheetRoot.querySelectorAll('[data-pick-ev]').forEach(el => {
          el.addEventListener('click', () => closeSheet(el.dataset.pickEv));
        });
      }
      if (tab === 'audios') wireAudioWidgets(sheetRoot);

      if (restoreSelector) {
        const focusEl = sheetRoot.querySelector(restoreSelector);
        if (focusEl && typeof focusEl.focus === 'function') {
          try { focusEl.focus(); } catch (e) {}
        }
      }
    }

    sheetRoot.addEventListener('click', e => {
      if (e.target === sheetRoot) closeSheet(null);
    });
    draw();
    document.body.appendChild(sheetRoot);
    const initialClose = sheetRoot.querySelector('#caso-sheet-close');
    if (initialClose && typeof initialClose.focus === 'function') {
      try { initialClose.focus(); } catch (e) {}
    }
  }

  function renderHUD(cs, step) {
    const progressPct = computeProgressPct(cs, step);
    return `
      <div class="caso-hud">
        <div class="caso-hud-top">
          <div class="caso-act-tag">${step.actTitle || 'Modo Caso'}</div>
          <div class="caso-hud-btns">
            <button type="button" class="caso-hud-btn accent" id="caso-open-exp">📁 Expediente (${cs.evidence.length})</button>
            <button type="button" class="caso-hud-btn" id="caso-home-btn" title="Portada del Caso">🏠</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11.5px;color:#DED5E8;">
          <span>📂 Pruebas: <strong>${cs.evidence.length}</strong> · 🎙️ Audios: <strong>${cs.audiosUnlocked.length}</strong> · ⚖️ Decisiones: <strong>${decisionsTakenCount(cs)}</strong></span>
          <span style="color:#FFD166;font-weight:800;">Acto ${step.act}/5 · ${progressPct}%</span>
        </div>
        <div class="caso-meter-track" style="height:5px;">
          <div class="caso-meter-fill osint" style="width:${progressPct}%"></div>
        </div>
      </div>
    `;
  }

  function renderStage(sceneKey, speakerKey, locOverride) {
    const DATA = window.CASE_DATA;
    const sc = DATA.SCENES[sceneKey] || DATA.SCENES.despachoDia;
    const sp = speakerKey ? DATA.CHARACTERS[speakerKey] : null;
    const locText = locOverride || sc.loc;
    return `
      <div class="caso-stage">
        <img class="caso-stage-img" src="${sc.img}" alt="${locText}" />
        <div class="caso-stage-loc">${locText}</div>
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

        <div class="caso-guide-box" style="background:rgba(255,255,255,0.1);border-color:rgba(255,209,102,0.3);color:#F3ECFA;">
          🔎 <strong>Cómo inspeccionar:</strong> Lee cada párrafo del papel y <strong>toca los pasajes que te parezcan sospechosos o ilegales</strong> para subrayarlos.${lb.canFlip ? ' Pulsa <strong>«🔄 Voltear al trasluz»</strong> para mirar detrás de la hoja.' : ''}
        </div>

        <div class="caso-doc-sheet ${cs.lightboxBacklit && lb.canFlip ? 'backlit' : ''}">
          <div class="caso-doc-header">
            <h4>${side === 'back' ? lb.backHeader : lb.frontHeader}</h4>
            <small>${side === 'back' ? lb.backSub : lb.frontSub}</small>
          </div>
          <div class="caso-doc-body">
            ${visibleHotspots.map(h => {
              const isFound = foundList.includes(h.id);
              const isWatermark = side === 'back' && h.id === 'hs_reverso_albaran';
              const crampedCls = h.cramped ? 'caso-doc-cramped' : '';
              return `
                <button type="button" class="caso-hotspot-clean ${isFound ? 'found' : ''} ${crampedCls} ${isWatermark && isFound ? 'caso-doc-watermark' : ''}" data-hs-id="${h.id}">
                  ${isFound ? `<div class="caso-hotspot-tag">✓ ${h.tag}</div>` : ''}
                  <div>${h.text}</div>
                  ${h.id === 'hs_interlineado' ? '<div class="caso-doc-sig-green" style="margin-top:2px;">Consuelo Miralles</div>' : ''}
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
      if (host.state.caso) host.state.caso.updatedAt = Date.now();
      host.saveState();
      render(container, host);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function softRedraw() {
      if (host.state.caso) host.state.caso.updatedAt = Date.now();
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
                Ponte en la piel de Marta en su primer gran pleito civil y societario (octubre–noviembre de 2026). Nadie te dirá sobre la marcha si tus decisiones son acertadas: cada paso moldea tus aliados, tus pruebas y cuál de los <strong>5 finales</strong> obtendrás al escuchar la Sentencia.
              </p>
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
            <div style="font-weight:800;font-size:13.5px;color:#7E0060;margin-bottom:8px;">🧭 CÓMO SE JUEGA (3 pasos sencillos)</div>
            <div class="caso-guide-box" style="margin-bottom:8px;">
              <strong>1. Lee, escucha y usa tu Expediente Visual:</strong> pulsa <strong>📁 Expediente</strong> arriba en cualquier momento para ver el <strong>🕸️ Grafo interactivo</strong> de personajes y relaciones, el <strong>🗺️ Mapa València–Altea</strong> y tus pruebas gráficas.
            </div>
            <div class="caso-guide-box" style="margin-bottom:8px;">
              <strong>2. Investiga y deduce:</strong> examina papeles reales en la Mesa de Luz, contrasta si quieres las coartadas de València y Alacant fuera del juego y fija tu teoría en el Corcho.
            </div>
            <div class="caso-guide-box" style="margin-bottom:0;">
              <strong>3. Defiende el caso en la Sala 4:</strong> presiona a los testigos, presenta la prueba lícita exacta con <strong>¡OBJECIÓN!</strong> y descubre tras la Sentencia la Autopsia completa de cada decisión.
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
          </div>
        </div>
      `;

      container.querySelector('#caso-start-btn').addEventListener('click', () => {
        if (host.sfxTap) host.sfxTap();
        cs.started = true;
        // Only create Act 1 checkpoint on fresh start — never overwrite current Act checkpoint on Resume!
        if (!hasProgress) saveCheckpoint(cs, 1, 'story');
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
            saveCheckpoint(host.state.caso, 1, 'story');
            persistAndRedraw();
          }
        });
      }
      return;
    }

    // ==================== ACTIVE GAMEPLAY ====================
    const step = DATA.STEPS[cs.stepIdx] || DATA.STEPS[DATA.STEPS.length - 1];
    saveCheckpoint(cs, step.act, step.type);
    if (step.evidenceGrant) grantEvidence(cs, step.evidenceGrant);
    if (step.audio) unlockAudio(cs, step.audio);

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
      wireDialogControls(container, cs, host, softRedraw);
    }

    function wireOsint(osint) {
      if (!osint) return;
      container.querySelectorAll('[data-osint-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.osintOpt);
          const opt = osint.options[idx];
          cs.osintAnswered[osint.flag] = { ok: !!opt.correct, chosenText: opt.text, ideal: osint.autopsyIdeal };
          grantEvidence(cs, [osint.evidence]);
          if (opt.correct) {
            cs.flags[osint.flag] = true;
            cs.cred = clamp(cs.cred + 6, 0, 100);
            cs.bal = clamp(cs.bal + 6, -50, 50);
          }
          if (host.sfxTap) host.sfxTap();
          softRedraw();
        });
      });
    }

    // ---------- 1. STORY STEP ----------
    if (step.type === 'story') {
      let storyDialog = step.dialog;
      if (step.id === 'act4_negociacion_intro' && storyDialog && storyDialog.length) {
        const deducedInes = cs.corkPicked && cs.corkPicked.slot1 === 1;
        storyDialog = storyDialog.slice();
        storyDialog[0] = {
          speaker: 'pau',
          text: deducedInes
            ? '«¡Marta, clavaste tu deducción anoche en el Corcho! Un antiguo compañero de la gestoría me ha pasado esta grabación telefónica de Inés Benavent que lo confirma todo. Escúchala antes de entrar.»'
            : '«¡Marta, giro total respecto a lo que marcamos anoche en el Corcho! Un antiguo compañero de la gestoría me ha pasado esta grabación telefónica de Inés Benavent: era ella quien movía los hilos. Escúchala antes de entrar.»'
        };
      }
      const dlg = renderDialogBlock(storyDialog, step.id, cs);
      const osintReady = !step.osintChallenge || !!cs.osintAnswered[step.osintChallenge.flag];

      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step)}
          ${renderStage(step.scene, null, step.locLabel)}
          ${renderContextBar(step.sceneLead)}
          <div class="caso-card">
            ${step.audio ? renderAudioWidget(step.audio) : ''}
            ${dlg.html}
            ${dlg.done ? `<div data-vn-anchor="1">${renderOsintCard(step.osintChallenge, cs)}</div>` : ''}
            ${dlg.done ? `<button type="button" class="caso-primary-btn" style="margin-top:14px;${osintReady ? '' : 'opacity:0.55;'}" id="caso-next-btn" ${osintReady ? '' : 'disabled'}>${osintReady ? (step.nextLabel || 'Continuar →') : 'Responde primero el apunte de campo arriba'}</button>` : ''}
          </div>
        </div>
      `;
      wireHUD();
      if (dlg.done) {
        wireOsint(step.osintChallenge);
        const nxt = container.querySelector('#caso-next-btn');
        if (nxt && osintReady) {
          nxt.addEventListener('click', () => {
            if (host.sfxTap) host.sfxTap();
            cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
            persistAndRedraw();
          });
        }
      }
      return;
    }

    // ---------- 2. LEGAL / TACTICAL DECISION STEP ----------
    if (step.type === 'decision') {
      const chosenIdx = cs.stepAnswered[step.id];
      const answered = chosenIdx !== undefined;
      const chosenOpt = answered ? step.options[chosenIdx] : null;

      let dynDialog = step.dialog || null;
      let dynSceneLead = step.sceneLead;
      if (step.id === 'act3_preliminares' && cs.audit.q_masc_cautelares && !cs.audit.q_masc_cautelares.ok) {
        dynSceneLead = 'Miércoles 28 de octubre de 2026, 01:20h. Llueve suavemente sobre Russafa. La jugada procesal del lunes dejó flancos abiertos y toca recomponer la estrategia: antes de formalizar la demanda en forma, Clara —como socia mayoritaria del 85%— necesita ver el contrato ORIGINAL del 14 de septiembre en poder de la sociedad.';
      }
      if (step.id === 'act5_apertura') {
        const proposedProof = cs.flags.mateu_aliado
          ? 'la testifical del jardinero Mateu Llopis y la pericial documental sobre el reverso al trasluz'
          : 'la pericial documental sobre el reverso al trasluz y la testifical del personal de la finca';
        dynDialog = [
          { audio: 'amparo', caption: '⚖️ <strong>En directo desde el estrado:</strong> la Magistrada Doña Amparo Seguí Pons abre la sesión en la Sala 4 (pulsa ▶ o abre la transcripción).' },
          { speaker: 'alvaro', text: '«(Susurrando a Beatriz desde la bancada) ¿Estás segura de que esto se cierra hoy, Bea? Inés está demasiado callada.»' },
          { speaker: 'beatriz', text: '«¡Con la venia, Señoría! Impugno como impertinente e inútil (art. 283 LEC) la admisión de ' + proposedProof + ': el contrato lleva firma auténtica de Doña Consuelo y todo lo demás es dilatorio.»' }
        ];
        if (cs.flags.hector_aliado) {
          dynDialog.push({ speaker: 'hector', text: '«(Desde la primera fila del público, cruzando la mirada con Beatriz) Qué puntual como siempre, Bea… aunque hoy vienes con media baraja trucada.»' });
        }
        if (cs.alertaRival >= 2) {
          dynDialog.push({ speaker: 'beatriz', text: '«Por cierto, Marta: gracias por enseñarme en Calle Colón tus cartas antes de tiempo. Esta mañana vengo preparada para cada paso que des.»' });
        }
        if (cs.flags.pacto_turbio_ines) {
          dynDialog.push({ speaker: 'ines', text: '«(Mirándote de reojo con una sonrisa helada) Recuerda lo que hablamos en el pasillo, Marta… y fíjate que tu pasante Pau ni siquiera ha querido sentarse hoy detrás de ti.»' });
        }
      }

      const dlg = renderDialogBlock(dynDialog, step.id, cs);
      const hasDialog = !!(dynDialog && dynDialog.length);
      if (step.speaker) meetCharacter(cs, step.speaker);

      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step)}
          ${renderStage(step.scene, hasDialog ? null : step.speaker, step.locLabel)}
          ${renderContextBar(dynSceneLead)}
          <div class="caso-card">
            ${step.audio ? renderAudioWidget(step.audio) : ''}
            ${dlg.html}
            ${dlg.done ? `
              <div class="caso-guide-box" style="margin-top:6px;" data-vn-anchor="1">
                ⚖️ <strong>Tu turno como abogada:</strong> ${step.intro}
              </div>
              <div class="caso-choices">
                ${step.options.map((opt, i) => {
                  const cls = answered && i === chosenIdx ? 'is-osint' : '';
                  const dim = answered && i !== chosenIdx ? 'style="opacity:0.55;"' : '';
                  return `
                    <button type="button" class="caso-choice-btn ${cls}" ${dim} data-dec-opt="${i}" ${answered ? 'disabled' : ''}>
                      <span class="caso-choice-letter">${['A', 'B', 'C', 'D'][i]}</span>
                      <span>${opt.text}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              ${answered ? `
                <div class="caso-feedback">
                  <strong>📌 Qué ocurre tras tu decisión:</strong><br/>
                  ${chosenOpt.reaction}
                </div>
                <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-dec-next">Continuar expediente →</button>
              ` : ''}
            ` : ''}
          </div>
        </div>
      `;
      wireHUD();
      if (dlg.done && !answered) {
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
              cs.audit[step.auditId] = {
                ok: !!opt.correct,
                isStrategicSettlement: !!opt.isStrategicSettlement,
                title: step.actTitle,
                chosen: opt.text,
                autopsyReason: opt.autopsyReason,
                law: step.law,
                prof: step.prof
              };
            }
            if (host.sfxTap) host.sfxTap();
            softRedraw();
          });
        });
      } else if (dlg.done && answered) {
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

    // ---------- 3. ACT II AGENDA / 5 REAL LOCATIONS ----------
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
              ${renderHUD(cs, step)}
              ${renderLightboxWidget(loc.lightbox, lbKey, cs, loc.postOsint ? '🔍 Contrastar comprobante de la AP-7 →' : '✓ Volver a la Agenda →')}
            </div>
          `;
          wireHUD();
          wireLightbox(loc.lightbox, lbKey, () => {
            if (loc.postOsint) {
              cs.agendaSubPhase = 'postOsint';
              persistAndRedraw();
            } else {
              if (!cs.agendaDone.includes(loc.id)) cs.agendaDone.push(loc.id);
              cs.agendaActiveLoc = null;
              cs.agendaSubPhase = 'intro';
              persistAndRedraw();
            }
          });
          return;
        }

        if (cs.agendaSubPhase === 'postOsint' && loc.postOsint) {
          const osDone = !!cs.osintAnswered[loc.postOsint.flag];
          container.innerHTML = `
            <div class="caso-root">
              ${renderHUD(cs, step)}
              ${renderStage('despachoDia', 'pau', loc.locLabel)}
              ${renderContextBar('Pau te señala el ticket de peaje de la AP-7 fechado el 14 de septiembre de 2026 que acabas de subrayar en la Mesa de Luz.', '🔎 Pausa de investigación')}
              <div class="caso-card">
                ${renderOsintCard(loc.postOsint, cs)}
                ${osDone ? '<button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-postosint-done">✓ Completar visita en Russafa y volver a la Agenda →</button>' : ''}
              </div>
            </div>
          `;
          wireHUD();
          wireOsint(loc.postOsint);
          const doneBtn = container.querySelector('#caso-postosint-done');
          if (doneBtn) {
            doneBtn.addEventListener('click', () => {
              if (host.sfxTap) host.sfxTap();
              if (!cs.agendaDone.includes(loc.id)) cs.agendaDone.push(loc.id);
              cs.agendaActiveLoc = null;
              cs.agendaSubPhase = 'intro';
              persistAndRedraw();
            });
          }
          return;
        }

        if (cs.agendaSubPhase === 'roleplay' && loc.roleplayChoice) {
          const rp = loc.roleplayChoice;
          const rpIdx = cs.roleplayAnswered[loc.id];
          const rpAnswered = rpIdx !== undefined;
          const rpOpt = rpAnswered ? rp.options[rpIdx] : null;
          container.innerHTML = `
            <div class="caso-root">
              ${renderHUD(cs, step)}
              ${renderStage('villa', 'clara', loc.locLabel)}
              ${renderContextBar('Has despachado ya la respuesta registral a Beatriz. Ahora estás a solas con Clara en su taller de Altea: la forma en que la trates decidirá si confía en ti.', '🤝 Momento clave con tu clienta')}
              <div class="caso-card">
                <div style="font-weight:800;font-size:14.8px;color:#22183A;margin-bottom:8px;">${rp.prompt}</div>
                <div class="caso-choices">
                  ${rp.options.map((o, i) => {
                    const cls = rpAnswered && i === rpIdx ? 'is-osint' : '';
                    const dim = rpAnswered && i !== rpIdx ? 'style="opacity:0.55;"' : '';
                    return `
                      <button type="button" class="caso-choice-btn ${cls}" ${dim} data-rp-opt="${i}" ${rpAnswered ? 'disabled' : ''}>
                        <span class="caso-choice-letter">${['A', 'B', 'C'][i]}</span>
                        <span>${o.text}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${rpAnswered ? `
                  <div class="caso-feedback">
                    <strong>📌 Reacción de Clara:</strong><br/>
                    ${rpOpt.reaction}
                  </div>
                  <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-rp-next">
                    ${rpOpt.showLetter ? '✉️ Abrir el lacre rojo y leer la Carta en Tinta Negra →' : '✓ Completar visita en Altea y volver a la Agenda →'}
                  </button>
                ` : ''}
              </div>
            </div>
          `;
          wireHUD();
          if (!rpAnswered) {
            container.querySelectorAll('[data-rp-opt]').forEach(btn => {
              btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.rpOpt);
                const o = rp.options[idx];
                cs.roleplayAnswered[loc.id] = idx;
                cs.trust = clamp(cs.trust + (o.trust || 0), 0, 100);
                cs.etica = clamp(cs.etica + (o.etica || 0), -100, 100);
                cs.bal = clamp(cs.bal + (o.bal || 0), -50, 50);
                if (o.flag) cs.flags[o.flag] = true;
                if (o.evidenceGrant) grantEvidence(cs, o.evidenceGrant);
                if (host.sfxTap) host.sfxTap();
                softRedraw();
              });
            });
          } else {
            container.querySelector('#caso-rp-next').addEventListener('click', () => {
              if (host.sfxTap) host.sfxTap();
              if (rpOpt.showLetter) {
                cs.agendaSubPhase = 'letter';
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

        if (cs.agendaSubPhase === 'letter') {
          container.innerHTML = `
            <div class="caso-root">
              ${renderHUD(cs, step)}
              <div class="caso-card">
                ${renderLetterCard()}
                <div class="caso-feedback" style="margin-top:12px;">
                  <strong>✉️ Guardada en tu Expediente:</strong> Ahora conoces el plan póstumo de Doña Consuelo y podrás releer esta carta en cualquier momento desde tu Expediente.
                </div>
                <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-letter-done">✓ Guardar la Carta en Tinta Negra y volver a la Agenda →</button>
              </div>
            </div>
          `;
          wireHUD();
          container.querySelector('#caso-letter-done').addEventListener('click', () => {
            if (host.sfxTap) host.sfxTap();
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
        const lines = loc.id === 'clara_altea'
          ? (cs.flags.sabe_recibo45 ? loc.dialogIfRecibo : loc.dialogNoRecibo)
          : loc.dialog;
        const dlg = renderDialogBlock(lines, 'loc_' + loc.id, cs);
        const sceneKey = loc.id === 'russafa' ? 'despachoDia' : loc.id === 'colon' ? 'colon' : loc.id === 'carme' ? 'carme' : loc.id === 'invernadero' ? 'invernadero' : 'villa';
        const locOsintReady = !loc.osintChallenge || !!cs.osintAnswered[loc.osintChallenge.flag];
        const locAlreadyDone = cs.agendaDone.includes(loc.id);

        container.innerHTML = `
          <div class="caso-root">
            ${renderHUD(cs, step)}
            ${renderStage(sceneKey, null, loc.locLabel)}
            ${renderContextBar(loc.sceneLead)}
            <div class="caso-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                <div style="font-size:11.5px;font-weight:800;color:#830065;">${loc.badge} · ${loc.title}</div>
                ${locAlreadyDone ? '<button type="button" class="caso-secondary-btn" style="padding:4px 9px;font-size:11.5px;" id="caso-loc-back-agenda">← Agenda</button>' : ''}
              </div>
              ${loc.audio ? renderAudioWidget(loc.audio) : ''}
              ${dlg.html}
              ${dlg.done ? `
                <div data-vn-anchor="1">${renderOsintCard(loc.osintChallenge, cs)}</div>
                ${locOsintReady ? `
                  <hr style="border:none;border-top:1px dashed #DFD4EB;margin:14px 0;" />
                  <div class="caso-guide-box">⚖️ <strong>Tu decisión en esta visita:</strong> ${q.prompt}</div>
                  <div class="caso-choices">
                    ${q.options.map((opt, i) => {
                      const cls = answered && i === chosenIdx ? 'is-osint' : '';
                      const dim = answered && i !== chosenIdx ? 'style="opacity:0.55;"' : '';
                      return `
                        <button type="button" class="caso-choice-btn ${cls}" ${dim} data-loc-opt="${i}" ${answered ? 'disabled' : ''}>
                          <span class="caso-choice-letter">${['A', 'B', 'C', 'D'][i]}</span>
                          <span>${opt.text}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${answered ? `
                    <div class="caso-feedback">
                      <strong>📌 Reacción en escena:</strong><br/>
                      ${chosenOpt.reaction}
                    </div>
                    ${chosenOpt.unlockAudio ? renderAudioWidget(chosenOpt.unlockAudio) : ''}
                    <button type="button" class="caso-primary-btn" style="margin-top:12px;" id="caso-loc-next">
                      ${loc.lightbox ? '🔍 Abrir Mesa de Luz #1 (Inspeccionar papeles) →' : loc.roleplayChoice ? '💬 Hablar en privado con Clara →' : '✓ Completar visita y volver a la Agenda →'}
                    </button>
                  ` : ''}
                ` : ''}
              ` : ''}
            </div>
          </div>
        `;
        wireHUD();
        const backAgendaBtn = container.querySelector('#caso-loc-back-agenda');
        if (backAgendaBtn) {
          backAgendaBtn.addEventListener('click', () => {
            if (host.sfxTap) host.sfxTap();
            cs.agendaActiveLoc = null;
            cs.agendaSubPhase = 'intro';
            persistAndRedraw();
          });
        }
        if (dlg.done) {
          wireOsint(loc.osintChallenge);
          if (locOsintReady && !answered) {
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
                if (opt.unlockAudio) unlockAudio(cs, opt.unlockAudio);
                cs.audit[q.auditId] = {
                  ok: !!opt.correct,
                  title: q.title,
                  chosen: opt.text,
                  autopsyReason: opt.autopsyReason,
                  law: q.law,
                  prof: q.prof
                };
                if (host.sfxTap) host.sfxTap();
                softRedraw();
              });
            });
          } else if (locOsintReady && answered) {
            container.querySelector('#caso-loc-next').addEventListener('click', () => {
              if (host.sfxTap) host.sfxTap();
              if (loc.lightbox) {
                cs.agendaSubPhase = 'lightbox';
                persistAndRedraw();
              } else if (loc.roleplayChoice) {
                cs.agendaSubPhase = 'roleplay';
                persistAndRedraw();
              } else {
                if (!cs.agendaDone.includes(loc.id)) cs.agendaDone.push(loc.id);
                cs.agendaActiveLoc = null;
                cs.agendaSubPhase = 'intro';
                persistAndRedraw();
              }
            });
          }
        }
        return;
      }

      const doneCount = cs.agendaDone.length;
      const allDone = doneCount >= step.locationsOrder.length;
      const canAdvance = allDone;

      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step)}
          ${renderContextBar('Martes 27 de octubre de 2026. Tienes toda la jornada para investigar entre València y Alacant, reunir las pruebas clave y ganarte testigos. Elige el orden que prefieras para visitar los 5 destinos.', '🗺️ Fase de Investigación de Campo')}
          <div class="caso-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <strong style="font-size:16px;color:#22183A;">Agenda de Instrucción (València ↔ Alacant)</strong>
              <span style="font-size:11.5px;font-weight:800;background:#FEF3C7;color:#92400E;padding:4px 10px;border-radius:999px;">Visitas: ${doneCount} / 5</span>
            </div>
            <p style="margin:0 0 12px;font-size:13.2px;line-height:1.45;color:#4B3D5C;">
              Completa las <strong>5 visitas en el orden que quieras</strong> para reunir todo el expediente antes de la noche en Russafa. <em>Puedes volver a abrir cualquier visita completada si quieres repasar un audio o pista.</em>
            </p>
            <div class="caso-agenda-grid">
              ${step.locationsOrder.map(id => {
                const loc = DATA.ACT2_LOCATIONS[id];
                const isDone = cs.agendaDone.includes(id);
                return `
                  <button type="button" class="caso-loc-card ${isDone ? 'is-done' : ''}" data-open-loc="${id}">
                    <img class="caso-loc-thumb" src="${loc.img}" alt="${loc.title}" />
                    <div class="caso-loc-meta">
                      <div class="caso-loc-title">${loc.title}</div>
                      <div class="caso-loc-sub">${loc.subtitle}</div>
                      <span class="caso-status-pill ${isDone ? 'done' : 'open'}">${isDone ? '✓ Investigado · Releer' : loc.badge}</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
            ${canAdvance ? `
              <button type="button" class="caso-primary-btn" style="margin-top:14px;" id="caso-agenda-advance">
                🌙 Pasar al Acto III · La Noche en Russafa (5/5 completadas) →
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
              if (host.sfxTap) host.sfxTap();
              softRedraw();
            } else if (fbEl) {
              fbEl.innerHTML = `<div class="caso-feedback">${hs.foundMsg}</div>`;
            }
          } else {
            btn.classList.add('decoy-tapped');
            if (!cs.lightboxMisclicks) cs.lightboxMisclicks = {};
            cs.lightboxMisclicks[lbKey] = (cs.lightboxMisclicks[lbKey] || 0) + 1;
            cs.updatedAt = Date.now();
            host.saveState();
            if (host.sfxTap) host.sfxTap();
            const warnTxt = cs.lightboxMisclicks[lbKey] >= 3
              ? ' <em>(Consejo forense: evita tocar párrafos al azar; busca fechas, porcentajes societarios o signos físicos anómalos).</em>'
              : '';
            if (fbEl) fbEl.innerHTML = `<div class="caso-feedback">🔎 ${hs.decoyMsg}${warnTxt}</div>`;
          }
        });
      });
      const foundArr = cs.lightboxFound[lbKey] || [];
      if (foundArr.length && fbEl) {
        const lastHs = lb.hotspots.find(h => h.id === foundArr[foundArr.length - 1]);
        if (lastHs) fbEl.innerHTML = `<div class="caso-feedback"><strong>📌 ${lastHs.tag}</strong><br/>${lastHs.foundMsg}</div>`;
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

    // ---------- 4. STANDALONE LIGHTBOX STEP ----------
    if (step.type === 'lightbox') {
      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step)}
          ${renderContextBar(step.sceneLead)}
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

    // ---------- 5. ACT III CORKBOARD ----------
    if (step.type === 'corkboard') {
      const pickedCount = step.slots.filter(s => cs.corkPicked[s.id] !== undefined).length;
      const allPicked = pickedCount === step.slots.length;

      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step)}
          ${renderStage(step.scene, 'pau')}
          ${renderContextBar(step.sceneLead)}
          <div class="caso-cork">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:15px;color:#FFD166;">${step.title}</strong>
              <span style="font-size:11.5px;font-weight:800;background:rgba(0,0,0,0.4);padding:4px 10px;border-radius:999px;">Hilos fijados: ${pickedCount}/3</span>
            </div>
            <p style="margin:0 0 12px;font-size:12.8px;color:#F8EFE2;">${step.subtitle}</p>
            ${step.slots.map(sl => {
              const sel = cs.corkPicked[sl.id];
              const isSet = sel !== undefined;
              const cA = DATA.CHARACTERS[sl.charA];
              const cB = DATA.CHARACTERS[sl.charB];
              return `
                <div class="caso-cork-slot ${isSet ? 'solved' : ''}">
                  <div class="caso-cork-pair">
                    <img src="${cA.img}" alt="${cA.name}" />
                    <span style="font-weight:900;color:${isSet ? '#830065' : '#64748B'};">${isSet ? '━━ 📌 FIJADO ━━' : '┈ ❓ ┈'}</span>
                    <img src="${cB.img}" alt="${cB.name}" />
                    <strong style="font-size:12.5px;margin-left:4px;">${cA.name.split(' ')[0]} ↔ ${cB.name.split(' ')[0]}</strong>
                  </div>
                  <div style="font-size:13.2px;font-weight:700;margin-bottom:8px;">${sl.label}</div>
                  <div class="caso-cork-opts">
                    ${sl.options.map((o, i) => `
                      <button type="button" class="caso-cork-opt" style="${sel === i ? 'border-color:#0284C7;background:#E0F2FE;font-weight:800;' : ''}" data-cork-slot="${sl.id}" data-cork-opt="${i}" ${cs.corkDone ? 'disabled' : ''}>
                        ${sel === i ? '📌 ' : ''}${o.text}
                      </button>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
            <button type="button" class="caso-primary-btn" style="margin-top:8px;${allPicked ? '' : 'opacity:0.5;'}" id="caso-cork-lock" ${allPicked ? '' : 'disabled'}>
              📌 Fijar Teoría del Caso y amanecer en el Acto IV →
            </button>
          </div>
        </div>
      `;
      wireHUD();
      container.querySelectorAll('[data-cork-slot]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.corkPicked[btn.dataset.corkSlot] = Number(btn.dataset.corkOpt);
          softRedraw();
        });
      });
      const lockBtn = container.querySelector('#caso-cork-lock');
      if (lockBtn && allPicked) {
        lockBtn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          let hits = 0;
          step.slots.forEach(sl => {
            const opt = sl.options[cs.corkPicked[sl.id]];
            if (opt && opt.correct) hits++;
          });
          cs.corkDone = true;
          cs.corkHits = hits;
          if (hits === step.slots.length) {
            cs.flags.hipotesis_corcho = true;
            cs.cred = clamp(cs.cred + 8, 0, 100);
            cs.bal = clamp(cs.bal + 8, -50, 50);
          } else {
            cs.bal = clamp(cs.bal - (3 - hits) * 4, -50, 50);
          }
          cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
          persistAndRedraw();
        });
      }
      return;
    }

    // ---------- 6. DOUBLE ACE ATTORNEY CROSS-EXAMINATION ----------
    if (step.type === 'cross') {
      if (step.witness) meetCharacter(cs, step.witness);
      meetCharacter(cs, 'amparo');
      if (!cs.crossState) cs.crossState = {};
      if (!cs.crossState[step.id]) {
        cs.crossState[step.id] = { idx: 0, pressed: {}, partialDone: {}, solved: false, solvedTitle: null, solvedText: null, partialMsg: null };
      }
      const cst = cs.crossState[step.id];
      if (!cst.solvedIds) cst.solvedIds = {};
      const st = step.statements[cst.idx] || step.statements[0];
      const pressed = !!cst.pressed[st.id];
      const displayQuote = pressed && st.pressedText ? st.pressedText : st.text;
      const inadmInAct5 = step.id === 'act5_cross1' && !!cs.flags.prueba_inadmitida_apertura;
      const mainSts = step.statements.filter(s => s.contradictionEvidence && s.contradictionEvidence.length);
      const solvedMainCount = mainSts.filter(s => !!cst.solvedIds[s.id]).length;
      const hasRemainingMain = mainSts.some(s =>
        !cst.solvedIds[s.id] && s.contradictionEvidence.some(evId => cs.evidence.includes(evId))
      );
      const showSolvedPanel = cst.solved && !cst.continueProbing;

      let allyCameo = '';
      if (step.id === 'act5_cross1' && showSolvedPanel && cs.flags.mateu_aliado && !inadmInAct5) {
        allyCameo = `
          <div class="caso-vn-bubble" style="margin-top:10px;background:#FEFCE8;border-color:#CA8A04;">
            <img class="caso-vn-avatar" src="${DATA.CHARACTERS.mateu.img}" alt="Mateu" />
            <div>
              <div class="caso-vn-speaker">🍋 Testigo en Estrado · Mateu Llopis</div>
              <div class="caso-vn-text">«Juro decir la verdad, Señoría. Yo estaba delante el 20 de septiembre de 2026 cuando Doña Consuelo partió esa pluma verde en dos sobre el mármol. Y traje el cuaderno entero para que Su Señoría vea que desde el 21 todo está en negro.»</div>
            </div>
          </div>
        `;
      } else if (step.id === 'act5_cross2' && showSolvedPanel && cs.flags.hector_aliado) {
        allyCameo = `
          <div class="caso-vn-bubble" style="margin-top:10px;background:#FEFCE8;border-color:#CA8A04;">
            <img class="caso-vn-avatar" src="${DATA.CHARACTERS.hector.img}" alt="Héctor" />
            <div>
              <div class="caso-vn-speaker">🍷 Testigo en Estrado · Héctor Miralles</div>
              <div class="caso-vn-text">«Lo siento, Bea… pero esta vez tu cliente tampoco te contó toda la verdad. Aquí está la servilleta de La Pepica y el historial de quién ha vaciado esta empresa mientras todos miraban hacia otro lado.»</div>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="caso-root" id="caso-cross-root">
          ${renderHUD(cs, step)}
          ${renderStage(step.scene, step.witness)}
          ${renderContextBar(step.sceneLead)}
          <div class="caso-testimony-box">
            <div class="caso-testimony-dots">
              <strong style="font-size:13.5px;color:#830065;">${step.title}</strong>
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:11px;font-weight:800;color:#7E0060;">Probados: ${solvedMainCount}/${mainSts.length}</span>
                <div class="caso-dots-row">
                  ${step.statements.map((s, idx) => `<span class="caso-dot ${idx === cst.idx ? 'active' : ''} ${cst.solvedIds[s.id] || cst.pressed[s.id] ? 'pressed' : ''}"></span>`).join('')}
                </div>
              </div>
            </div>

            ${inadmInAct5 ? `
              <div class="caso-feedback warn" style="margin-bottom:10px;">
                <strong>⚠️ Prueba pericial y testifical inadmitidas en la apertura (art. 285.2 LEC):</strong> Al no formular recurso de reposición oral + protesta, ni el <em>Reverso al trasluz</em> ni el <em>Cuaderno/testimonio de Mateu</em> pueden practicarse en este interrogatorio. Puedes intentar impactos parciales (AP-7 / Acta LPH) o concluir el interrogatorio.
              </div>
            ` : ''}

            ${!showSolvedPanel ? `
              <div class="caso-guide-box">
                ⚖️ <strong>Cómo interrogar:</strong> 1) Muévete entre las frases con <strong>◀ ▶</strong> · 2) Pulsa <strong>💬 PRESIONAR</strong> en una frase sospechosa para fijar el detalle · 3) Pulsa <strong>⚡ ¡OBJECIÓN!</strong> y elige la prueba lícita exacta. <em>Para el Final S debes demostrar en sala el reverso del 14/09 (Duelo 1) y la irregularidad registral de Brisa Levantina (Duelo 2).</em>
              </div>
            ` : ''}

            ${showSolvedPanel ? `
              <div class="caso-feedback">
                <strong style="font-size:15px;color:#830065;">🔥 ${cst.solvedTitle || step.successTitle}</strong><br/><br/>
                ${cst.solvedText || step.successText}
              </div>
              ${allyCameo}
              ${hasRemainingMain ? `
                <button type="button" class="caso-secondary-btn" style="margin-top:10px;width:100%;" id="caso-cross-probe-more">
                  ⚡ Seguir interrogando para demostrar también el otro punto clave (${solvedMainCount}/${mainSts.length})
                </button>
              ` : ''}
              <button type="button" class="caso-primary-btn" style="margin-top:10px;" id="caso-cross-next">Continuar la vista oral →</button>
            ` : `
              <div class="caso-statement-quote">
                <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:800;color:#830065;margin-bottom:4px;">DECLARACIÓN ${cst.idx + 1} DE ${step.statements.length}${cst.solvedIds[st.id] ? ' · ✅ YA DESMONTADA' : pressed && st.pressedText ? ' · ✏️ AMPLIADA TRAS REPREGUNTA' : ''}</div>
                ${displayQuote}
              </div>
              ${pressed ? `
                <div class="caso-feedback" style="margin-bottom:10px;">
                  <strong>🎙️ Repregunta de Marta:</strong> ${st.press}
                </div>
              ` : ''}
              ${cst.partialMsg ? `
                <div class="caso-feedback" style="margin-bottom:10px;border-left-color:#0284C7;background:#F0F9FF;">
                  <strong>⚡ ${cst.partialMsg.title}</strong><br/>${cst.partialMsg.text}
                </div>
              ` : ''}
              <div id="caso-cross-err"></div>
              <div class="caso-cross-nav">
                <button type="button" class="caso-btn-nav" id="caso-st-prev" aria-label="Declaración anterior">◀</button>
                <button type="button" class="caso-btn-press" id="caso-st-press">💬 PRESIONAR</button>
                <button type="button" class="caso-btn-object" id="caso-st-obj">⚡ ¡OBJECIÓN!</button>
                <button type="button" class="caso-btn-nav" id="caso-st-next" aria-label="Declaración siguiente">▶</button>
              </div>
              ${(inadmInAct5 || cst.solved) ? `
                <button type="button" class="caso-primary-btn" style="margin-top:10px;" id="caso-cross-next">
                  ${inadmInAct5 ? '⚖️ Dar por concluido el interrogatorio (pruebas inadmitidas) →' : 'Continuar la vista oral →'}
                </button>
              ` : ''}
            `}
          </div>
        </div>
      `;
      wireHUD();
      const nextCrossBtn = container.querySelector('#caso-cross-next');
      if (nextCrossBtn) {
        nextCrossBtn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cst.continueProbing = false;
          cs.stepIdx = Math.min(cs.stepIdx + 1, DATA.STEPS.length - 1);
          persistAndRedraw();
        });
      }
      const probeMoreBtn = container.querySelector('#caso-cross-probe-more');
      if (probeMoreBtn) {
        probeMoreBtn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cst.continueProbing = true;
          const nextUnproved = step.statements.findIndex(s => s.contradictionEvidence && s.contradictionEvidence.length && !cst.solvedIds[s.id]);
          if (nextUnproved >= 0) cst.idx = nextUnproved;
          cst.partialMsg = null;
          softRedraw();
        });
      }
      if (!showSolvedPanel) {
        container.querySelector('#caso-st-prev').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cst.idx = (cst.idx - 1 + step.statements.length) % step.statements.length;
          cst.partialMsg = null;
          softRedraw();
        });
        container.querySelector('#caso-st-next').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cst.idx = (cst.idx + 1) % step.statements.length;
          cst.partialMsg = null;
          softRedraw();
        });
        container.querySelector('#caso-st-press').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cst.pressed[st.id] = true;
          softRedraw();
        });
        container.querySelector('#caso-st-obj').addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          if (st.requirePress && !cst.pressed[st.id]) {
            const errEl = container.querySelector('#caso-cross-err');
            if (errEl) {
              errEl.innerHTML = `<div class="caso-feedback" style="margin-bottom:10px;">🔨 Doña Amparo levanta su lápiz verde: «Aún no ha concretado ese extremo en el interrogatorio, letrada. Pulse primero <strong>💬 PRESIONAR</strong> para fijar el detalle en acta antes de presentar prueba.»</div>`;
            }
            return;
          }
          renderExpedienteSheet(cs, evId => {
            if (!evId) return;
            const mainValid = st.contradictionEvidence || [];
            const partialValid = st.partialEvidence || [];
            const isIllicit = evId === 'ev_llamada_ines' || (st.illicitEvidence || []).includes(evId);
            const isExcludedBy285 = inadmInAct5 && (evId === 'ev_reverso' || evId === 'ev_cuaderno_pluma');

            if (isIllicit) {
              if (host.sfxTap) host.sfxTap();
              cs.cred = clamp(cs.cred - 8, 0, 100);
              cs.bal = clamp(cs.bal - 6, -50, 50);
              cs.flags.intento_prueba_ilicita = true;
              cs.updatedAt = Date.now();
              host.saveState();
              const errEl = container.querySelector('#caso-cross-err');
              if (errEl) {
                errEl.innerHTML = `<div class="caso-feedback" style="margin-bottom:10px;">🔨 ¡TRES GOLPES DEL LÁPIZ VERDE! Doña Amparo te frena: «¡Inadmitida por ilicitud (<strong>art. 11.1 LOPJ</strong> e incidente del <strong>art. 287 LEC</strong>), letrada! Una grabación de llamada ajena obtenida por un tercero vulnera el secreto de las comunicaciones. Pruebe los hechos con <strong>prueba lícita</strong> de su expediente.»</div>`;
              }
            } else if (isExcludedBy285) {
              if (host.sfxTap) host.sfxTap();
              cs.cred = clamp(cs.cred - 6, 0, 100);
              cs.bal = clamp(cs.bal - 5, -50, 50);
              cs.updatedAt = Date.now();
              host.saveState();
              const errEl = container.querySelector('#caso-cross-err');
              if (errEl) {
                errEl.innerHTML = `<div class="caso-feedback" style="margin-bottom:10px;">🔨 Doña Amparo te corta con sequedad: «Esa prueba quedó <strong>inadmitida en la apertura de la vista</strong> al no formular usted recurso de reposición oral ni protesta ex <strong>art. 285.2 LEC</strong>. No puede practicarse ahora.»</div>`;
              }
            } else if (mainValid.includes(evId)) {
              playGavelSfx(host);
              showObjectionSplash('¡CONTRADICCIÓN!');
              const rootEl = container.querySelector('#caso-cross-root');
              if (rootEl) rootEl.classList.add('caso-shake');
              const firstTimeThisSt = !cst.solvedIds[st.id];
              cst.solved = true;
              cst.continueProbing = false;
              cst.solvedIds[st.id] = evId;
              cst.solvedEvidence = evId;
              cst.solvedTitle = st.customSuccessTitle || step.successTitle;
              cst.solvedText = st.customSuccessText || step.successText;
              if (evId === 'ev_reverso') cs.flags.probo_reverso_sala = true;
              if (evId === 'ev_cuaderno_pluma') cs.flags.probo_pluma_sala = true;
              if (evId === 'ev_irregular') cs.flags.probo_irregular_sala = true;
              if (evId === 'ev_carpeta_negra') cs.flags.probo_carta_sala = true;
              if (firstTimeThisSt) {
                cs.cred = clamp(cs.cred + 8, 0, 100);
                cs.bal = clamp(cs.bal + 10, -50, 50);
              }
              cs.updatedAt = Date.now();
              host.saveState();
              setTimeout(() => softRedraw(), 420);
            } else if (partialValid.includes(evId)) {
              const reqFlag = st.partialFlagMap && st.partialFlagMap[evId];
              if (reqFlag && !cs.flags[reqFlag]) {
                if (host.sfxTap) host.sfxTap();
                cs.updatedAt = Date.now();
                host.saveState();
                const errEl = container.querySelector('#caso-cross-err');
                if (errEl) {
                  errEl.innerHTML = `<div class="caso-feedback" style="margin-bottom:10px;">🔨 Doña Amparo arquea la ceja: «Presenta ese documento, pero en su instrucción no supo demostrar qué dato real lo contradecía. Pruebe con otra prueba sólida de su expediente.»</div>`;
                }
              } else {
                playGavelSfx(host);
                showObjectionSplash('¡IMPACTO EN SALA!');
                if (!cst.partialDone[st.id]) {
                  cst.partialDone[st.id] = true;
                  cs.cred = clamp(cs.cred + 6, 0, 100);
                  cs.bal = clamp(cs.bal + 6, -50, 50);
                }
                const customTxt = (st.partialTextByEv && st.partialTextByEv[evId]) || st.partialText;
                cst.partialMsg = { title: st.partialTitle, text: customTxt };
                cs.updatedAt = Date.now();
                host.saveState();
                setTimeout(() => softRedraw(), 380);
              }
            } else {
              if (host.sfxTap) host.sfxTap();
              cs.cred = clamp(cs.cred - 6, 0, 100);
              cs.bal = clamp(cs.bal - 5, -50, 50);
              cs.updatedAt = Date.now();
              host.saveState();
              const errEl = container.querySelector('#caso-cross-err');
              if (errEl) {
                errEl.innerHTML = `<div class="caso-feedback" style="margin-bottom:10px;">🔨 Doña Amparo golpea con el lápiz verde: «Esa prueba no contradice directamente esta declaración concreta, letrada. Revise qué documento prueba exactamente esta fecha o afirmación.»</div>`;
              }
            }
          }, true, displayQuote);
        });
      }
      return;
    }

    // ---------- 7. INTERACTIVE 3-PILLAR CLOSING ARGUMENT ----------
    if (step.type === 'closing') {
      const allPicked = step.pillars.every(p => cs.closingPicked[p.id] !== undefined);
      container.innerHTML = `
        <div class="caso-root">
          ${renderHUD(cs, step)}
          ${renderStage(step.scene, step.speaker)}
          ${renderContextBar(step.sceneLead)}
          <div class="caso-card">
            <strong style="font-size:15.5px;color:#22183A;">${step.title}</strong>
            <p style="margin:5px 0 12px;font-size:13.3px;color:#4B3D5C;">${step.subtitle}</p>
            ${step.pillars.map(p => {
              const sel = cs.closingPicked[p.id];
              return `
                <div style="margin-bottom:13px;">
                  <div style="font-size:13px;font-weight:800;color:#830065;margin-bottom:6px;">${p.label}</div>
                  <div class="caso-choices" style="margin-top:0;">
                    ${p.options.map((o, i) => `
                      <button type="button" class="caso-choice-btn ${i === sel ? 'is-osint' : ''}" data-pil="${p.id}" data-pil-opt="${i}">
                        <span class="caso-choice-letter">${i + 1}</span>
                        <span>${o.text}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
            <button type="button" class="caso-primary-btn" id="caso-closing-submit" ${allPicked ? '' : 'disabled style="opacity:0.5;"'}>
              ⚖️ Elevar conclusiones a definitivas y escuchar la Sentencia
            </button>
          </div>
        </div>
      `;
      wireHUD();
      container.querySelectorAll('[data-pil]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (host.sfxTap) host.sfxTap();
          cs.closingPicked[btn.dataset.pil] = Number(btn.dataset.pilOpt);
          softRedraw();
        });
      });
      const sub = container.querySelector('#caso-closing-submit');
      if (sub && allPicked) {
        let closingSubmitted = false;
        sub.addEventListener('click', () => {
          if (closingSubmitted || cs.closingDone) return;
          closingSubmitted = true;
          sub.disabled = true;
          container.querySelectorAll('[data-pil]').forEach(b => { b.disabled = true; });
          let hits = 0;
          step.pillars.forEach(p => {
            const opt = p.options[cs.closingPicked[p.id]];
            if (opt && opt.correct) hits++;
          });
          cs.closingDone = true;
          cs.closingHits = hits;
          cs.cred = clamp(cs.cred + (hits === 3 ? 10 : hits === 2 ? 2 : -10), 0, 100);
          cs.bal = clamp(cs.bal + (hits === 3 ? 10 : hits === 2 ? 2 : -10), -50, 50);
          playGavelSfx(host);
          showObjectionSplash('VISTO PARA SENTENCIA');
          cs.stepIdx = DATA.STEPS.length - 1;
          setTimeout(() => persistAndRedraw(), 550);
        });
      }
      return;
    }

    // ---------- 8. ENDING + FULL DETAILED AUTOPSY ----------
    const endCode = computeEnding(cs);
    const ending = DATA.ENDINGS[endCode];
    const rankOrder = { S: 5, B: 4, A: 3, C: 2, D: 1 };
    if (!cs.bestEnding || rankOrder[endCode] > rankOrder[cs.bestEnding]) {
      cs.bestEnding = endCode;
      host.saveState();
    }
    if (endCode === 'S' && host.launchConfetti) {
      setTimeout(() => host.launchConfetti(), 250);
    }

    const totalChecks = DATA.IDEAL_AUTOPSY_CHECKLIST.length;
    const passedChecks = passedAuditCount(cs);
    const syncPct = Math.round((passedChecks / totalChecks) * 100);
    const osintScore = osintCount(cs);
    const gaps = missingForIdeal(cs, endCode);
    const wentToTrial = !cs.flags.pacto_pasillo_aceptado;

    const corkStep = DATA.STEPS.find(s => s.type === 'corkboard');
    const closingStep = DATA.STEPS.find(s => s.type === 'closing');

    const osintBreakdown = [
      { flag: 'pepica_pillada', title: '🗺️ Coartada geográfica La Pepica vs. Ciutat de la Justícia', ideal: 'Son ~4,5 km (>50 min a pie) entre Av. Prof. López Piñero 14 y el Passeig de Neptú 6 (Malvarrosa).' },
      { flag: 'ap7_pillado', title: '🛣️ Ticket de Peaje AP-7 (14/09/2026)', ideal: 'La autopista AP-7 entre Alicante y Tarragona dejó de ser de peaje el 1 de enero de 2020.' },
      { flag: 'mascleta_pillada', title: '🧨 Mascletà del 20 de marzo de 2026', ideal: 'Según el programa oficial de Fallas 2026, las fiestas concluyeron el 19 de marzo con la Cremà y el 20 no hubo Mascletà.' }
    ];

    let sentenceSummary = ending.summary;
    if (endCode === 'S') {
      const extras = [];
      if (cs.flags.probo_pluma_sala) extras.push('la desacreditación en estrado del anexo del 2/10 con la pluma partida');
      if (cs.flags.probo_carta_sala) extras.push('la exhibición de la Carta en Tinta Negra de Doña Consuelo');
      const extraTxt = extras.length ? ` —reforzado además por ${extras.join(' y ')}—` : '';
      sentenceSummary = `Doña Amparo estima íntegramente tu demanda con imposición de costas a la parte contraria, tras acreditarse en sala el fraude material del contrato del 14/09 (reverso al trasluz de albarán citrícola de agosto) y la irregularidad registral de Brisa Levantina (>1 año sin inscribir, art. 39 LSC)${extraTxt}. Se declara la nulidad radical del contrato sobre el Acantilado (Finca 4.103, sin Junta ex art. 160.f LSC frente a adquirente sin buena fe) y queda despejada la titularidad de Clara sobre la Alquería de Altea (Finca 4.102).`;
    }

    container.innerHTML = `
      <div class="caso-root">
        <div class="caso-cover">
          <img class="caso-cover-img" src="${ending.img}" alt="${ending.title}" />
          <div class="caso-cover-grad"></div>
          <div class="caso-cover-body">
            <span class="caso-ending-stamp ${endCode}">${ending.stamp}</span>
            <h2 class="caso-cover-title">${ending.title}</h2>
            <p class="caso-cover-sub">${sentenceSummary}</p>
            <p class="caso-cover-sub" style="font-style:italic;color:#F8EFE2;">${ending.epilogue}</p>
            <div class="caso-pill-row">
              <span class="caso-pill">🎯 Decisiones jurídicas: ${passedChecks}/${totalChecks} (${syncPct}%)</span>
              <span class="caso-pill">⚖️ Credibilidad: ${cs.cred}%</span>
              <span class="caso-pill">📌 Corcho: ${cs.corkHits || 0}/3</span>
              ${wentToTrial ? `<span class="caso-pill">🏛️ Alegato: ${cs.closingHits || 0}/3</span>` : ''}
              <span class="caso-pill">🔍 Campo: ${osintScore}/3</span>
            </div>
          </div>
        </div>

        <div class="caso-card">
          <strong style="font-size:16.5px;color:#22183A;">🔬 AUTOPSIA JURÍDICA · Por qué obtuviste el Final ${endCode}</strong>

          ${endCode === 'S' ? `
            <div class="caso-feedback good" style="margin:10px 0 12px;">
              <strong>🏆 ¡Actuación de matrícula de honor!</strong> Cumpliste todos los requisitos jurídicos, procesales, éticos y de aliados para lograr la Sentencia Magistral.
            </div>
          ` : `
            <div class="caso-feedback warn" style="margin:10px 0 12px;">
              <strong>🧭 Qué te separó del Final Ideal (Final S):</strong>
              <ul style="margin:6px 0 0;padding-left:18px;font-size:12.8px;">
                ${gaps.map(g => `<li style="margin-bottom:4px;">${g}</li>`).join('')}
              </ul>
            </div>
          `}

          <div style="margin-bottom:12px;">
            <strong style="font-size:13.8px;color:#22183A;">🤝 Aliados y Hallazgos Especiales</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
              <span class="caso-status-pill ${cs.flags.clara_confeso ? 'open' : 'done'}">${cs.flags.clara_confeso ? '✅ Carta en Tinta Negra' : '❌ Sin Carta en Tinta Negra'}</span>
              <span class="caso-status-pill ${cs.flags.mateu_aliado && !cs.flags.prueba_inadmitida_apertura ? 'open' : 'done'}">${cs.flags.mateu_aliado ? (wentToTrial ? (cs.flags.prueba_inadmitida_apertura ? '⚠️ Testifical de Mateu inadmitida (285.2)' : '✅ Mateu declaró en sala') : '🤝 Mateu aliado (sin vista)') : '❌ Mateu no colaboró'}</span>
              <span class="caso-status-pill ${cs.flags.hector_aliado ? 'open' : 'done'}">${cs.flags.hector_aliado ? (wentToTrial ? '✅ Héctor declaró en sala' : '🤝 Héctor aliado (sin vista)') : '❌ Héctor no colaboró'}</span>
              <span class="caso-status-pill ${cs.flags.lph_pillado ? 'open' : 'done'}">${cs.flags.lph_pillado ? '✅ Acta LPH 17.8 detectada' : '🔎 Acta LPH sin revisar'}</span>
            </div>
          </div>

          ${DATA.IDEAL_AUTOPSY_CHECKLIST.map(item => {
            const rec = cs.audit[item.id];
            const isStrategic = !!(rec && rec.isStrategicSettlement);
            const status = !rec || isStrategic ? 'partial' : rec.ok ? 'ok' : 'miss';
            const icon = !rec ? '⏭️ No visitado' : isStrategic ? '🤝 Decisión estratégica' : rec.ok ? '✅ Acierto' : '❌ Error decisivo';
            return `
              <div class="caso-autopsy-row ${status}">
                <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
                  <strong style="font-size:13.5px;color:#22183A;">Acto ${item.act} · ${item.title}</strong>
                  <span style="font-size:11.5px;font-weight:800;">${icon}</span>
                </div>
                ${rec ? `<div style="font-size:12.3px;color:#4B3D5C;margin-bottom:4px;"><strong>Tu decisión:</strong> <em>«${rec.chosen}»</em></div>` : ''}
                ${rec && rec.autopsyReason ? `<div style="font-size:12.5px;line-height:1.45;color:#241B30;margin-bottom:4px;"><strong>Análisis jurídico:</strong> ${rec.autopsyReason}</div>` : ''}
                ${(!rec || !rec.ok) ? `<div style="font-size:12.3px;line-height:1.45;color:#166534;"><strong>Ruta hacia el Final S:</strong> ${item.ideal}</div>` : ''}
                <span class="caso-law-chip">📚 ${item.law}</span>
              </div>
            `;
          }).join('')}

          ${corkStep && cs.corkDone ? `
            <div style="margin-top:14px;padding-top:12px;border-top:1.5px dashed #DFD4EB;">
              <strong style="font-size:14.5px;color:#22183A;">📌 Desglose del Corcho (${cs.corkHits || 0}/3)</strong>
              <div style="margin-top:8px;">
                ${corkStep.slots.map(sl => {
                  const selIdx = cs.corkPicked[sl.id];
                  const selOpt = selIdx !== undefined ? sl.options[selIdx] : null;
                  const okOpt = sl.options.find(o => o.correct);
                  const isOk = !!(selOpt && selOpt.correct);
                  return `
                    <div class="caso-autopsy-row ${isOk ? 'ok' : 'miss'}">
                      <strong style="font-size:12.8px;">${isOk ? '✅' : '❌'} ${sl.label}</strong>
                      ${selOpt ? `<div style="font-size:12px;color:#4B3D5C;margin-top:3px;"><strong>Elegiste:</strong> ${selOpt.text}</div>` : ''}
                      ${!isOk && okOpt ? `<div style="font-size:12px;color:#166534;margin-top:3px;"><strong>Correcta:</strong> ${okOpt.text}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          ${closingStep && cs.closingDone && wentToTrial ? `
            <div style="margin-top:14px;padding-top:12px;border-top:1.5px dashed #DFD4EB;">
              <strong style="font-size:14.5px;color:#22183A;">⚖️ Desglose del Alegato Final (${cs.closingHits || 0}/3)</strong>
              <div style="margin-top:8px;">
                ${closingStep.pillars.map(p => {
                  const selIdx = cs.closingPicked[p.id];
                  const selOpt = selIdx !== undefined ? p.options[selIdx] : null;
                  const okOpt = p.options.find(o => o.correct);
                  const isOk = !!(selOpt && selOpt.correct);
                  return `
                    <div class="caso-autopsy-row ${isOk ? 'ok' : 'miss'}">
                      <strong style="font-size:12.8px;">${isOk ? '✅' : '❌'} ${p.label}</strong>
                      ${selOpt ? `<div style="font-size:12px;color:#4B3D5C;margin-top:3px;"><strong>Elegiste:</strong> ${selOpt.text}</div>` : ''}
                      ${!isOk && okOpt ? `<div style="font-size:12px;color:#166534;margin-top:3px;"><strong>Correcta:</strong> ${okOpt.text}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div style="margin-top:14px;padding-top:12px;border-top:1.5px dashed #DFD4EB;">
            <strong style="font-size:14.5px;color:#22183A;">🔍 Verificaciones de Campo Reales (${osintScore}/3)</strong>
            <div style="margin-top:8px;">
              ${osintBreakdown.map(o => `
                <div class="caso-autopsy-row ${cs.flags[o.flag] ? 'ok' : 'partial'}">
                  <strong style="font-size:13px;">${cs.flags[o.flag] ? '✅ Cazaste la mentira:' : '🔎 Se te escapó:'} ${o.title}</strong>
                  <div style="font-size:12.3px;color:#3E324D;margin-top:3px;">${o.ideal}</div>
                </div>
              `).join('')}
            </div>
          </div>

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
        const keptCheckpoints = {};
        Object.keys(cs.checkpoints).forEach(k => {
          if (Number(k) <= actNum) keptCheckpoints[k] = cs.checkpoints[k];
        });
        const best = cs.bestEnding;
        host.state.caso = JSON.parse(JSON.stringify(snap));
        host.state.caso.checkpoints = keptCheckpoints;
        host.state.caso.checkpointActEntered = actNum;
        host.state.caso.bestEnding = best;
        host.state.caso.started = true;
        host.state.caso.updatedAt = Date.now();
        persistAndRedraw();
      });
    });

    container.querySelector('#caso-new-run').addEventListener('click', () => {
      if (host.sfxTap) host.sfxTap();
      const best = cs.bestEnding;
      host.state.caso = defaultCaseState();
      host.state.caso.bestEnding = best;
      host.state.caso.started = true;
      host.state.caso.updatedAt = Date.now();
      saveCheckpoint(host.state.caso, 1, 'story');
      persistAndRedraw();
    });
  }

  return {
    render,
    stopAudio,
    defaultCaseState,
    computeEnding,
    missingForIdeal
  };
})();
