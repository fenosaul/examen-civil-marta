/* =====================================================================
   EL TREN DEL CIVIL · VALÈNCIA ➔ ALACANT (PARA MARTA)
   Mobile-First Safari Web Game · Zero-dependency ES5/ES6 clean JS
   ===================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'tren_civil_marta_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const PARTIES_META = {
    psoe: {
      id: 'psoe',
      sigla: 'PSOE',
      nombre: 'Partido Socialista Ocasionalmente Español',
      color: '#e30613',
      logo: './assets/logo-psoe.svg'
    },
    pp: {
      id: 'pp',
      sigla: 'PP',
      nombre: 'Partido del Pasado',
      color: '#1e4b8f',
      logo: './assets/logo-pp.svg'
    },
    fox: {
      id: 'fox',
      sigla: 'FOX',
      nombre: 'FOX',
      color: '#63BE21',
      logo: './assets/logo-fox.svg'
    },
    frente: {
      id: 'frente',
      sigla: 'Frente Estrecho',
      nombre: 'Frente Estrecho',
      color: '#e61e54',
      logo: './assets/logo-frente.svg'
    },
    podiamos: {
      id: 'podiamos',
      sigla: 'Podíamos',
      nombre: 'Podíamos',
      color: '#6B1F5F',
      logo: './assets/logo-podiamos.svg'
    }
  };

  const VAGON_META = [
    {
      num: 1,
      badge: 'Vagón 1 · Inicial',
      shortTitle: 'Clase Turista',
      img: './assets/vagon-1-turista.jpg',
      character: '🎫 Revisor de Renfe (con guiño de Cardós)',
      dialogue:
        '«¡Billetes y acciones reales, por favor! El tren acaba de clavarse entre Xàtiva y Villena. Si Marta no domina la reivindicatoria, la LPH, las hipotecas y las garantías personales, de aquí no pasamos ni a empujones.»',
      themeClass: ''
    },
    {
      num: 2,
      badge: 'Vagón 2 · Cocina',
      shortTitle: 'Vagón Cafetería',
      img: './assets/vagon-2-cafeteria.jpg',
      character: '☕ Camarero de la Cafetería Renfe',
      dialogue:
        '«¡Marchando una horchata bien fría y dos contratos de alquiler! Ojo que aquí la LAU 2026 viene calentita: habitaciones, temporales, IRAV, cláusulas abusivas y solares por obra futura. ¡Que no te cuelen un local por vivienda!»',
      themeClass: ''
    },
    {
      num: 3,
      badge: 'Vagón 3 · Preferente',
      shortTitle: 'Primera Clase',
      img: './assets/vagon-3-primera.jpg',
      character: '💍 Pareja en crisis en asiento 4A–4B',
      dialogue:
        '«¡Perdone, abogada! Dígale a mi ex que la hipoteca NO es carga del matrimonio y que el art. 1438 CC solo vale en separación de bienes… ¡y de paso ayúdenos con el cuaderno particional del abuelo antes de llegar a Elda!»',
      themeClass: ''
    },
    {
      num: 4,
      badge: 'Vagón 4 · PSOE',
      shortTitle: 'Vagón PSOE',
      img: './assets/prologo-vagon-psoe.jpg',
      character: '🌹 Comité de Bienvenida del Vagón PSOE',
      dialogue:
        '«¡Chist, Marta, cierra la puerta que viene la UCO! Aquí dentro tienes a Ámalos apilando cajas de mascarillas con Koldito, a Santos Merdán escondiendo planos de carreteras navarras, a David Sanches preguntando dónde está su despacho de Artes Escénicas de Badajoz, a Leire Díaz con llave inglesa diciendo “yo estoy aquí para limpiar” y a Pedro Sanches escribiendo otra carta de 5 días de reflexión firmada como “El Uno”. ¡Desmonta todo este chiringuito a base de Ley de Sociedades de Capital!»',
      themeClass: 'psoe-theme',
      cardClass: 'vagon-psoe'
    },
    {
      num: 5,
      badge: 'Vagón 5 · Cabina',
      shortTitle: 'Cabina del Maquinista',
      img: './assets/vagon-5-maquinista.jpg',
      character: '🚆 Maquinista del Media Distancia',
      dialogue:
        '«¡Marta, menos mal que llegas! El tren está bloqueado por un MASC sin acreditar y una inadmisión de prueba en Audiencia Previa. Supera Litigación Civil, tira de la palanca verde START y te llevo directa a Alacant-Terminal.»',
      themeClass: ''
    }
  ];

  const LAWS_BOE = [
    { sigla: 'CC', nombre: 'Código Civil (1889)', desc: 'Reales, obligaciones, contratos, familia, sucesiones, art. 1438', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763' },
    { sigla: 'LEC', nombre: 'Ley 1/2000 de Enjuiciamiento Civil', desc: 'Preliminares, cautelares, demanda, AP, juicio, familia 748–778', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2000-323' },
    { sigla: 'LSC', nombre: 'RDL 1/2010 Sociedades de Capital', desc: 'SA y SRL, junta, quórums, administradores, cuentas, disolución', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2010-10544' },
    { sigla: 'LAU', nombre: 'Ley 29/1994 Arrendamientos Urbanos', desc: 'Vivienda, uso distinto, prórrogas, fianza, tanteo, reformas', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003' },
    { sigla: 'LO 1/2025', nombre: 'Ley Eficiencia Justicia (MASC)', desc: 'MASC obligatorio (30d/3m/1a), Tribunales de Instancia, verbal 438.8', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2025-76' },
    { sigla: 'LPH', nombre: 'Ley 49/1960 Propiedad Horizontal', desc: 'Mayorías art. 17 (3/5, VUT 17.12), impugnación art. 18 (3m/1a)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906' },
    { sigla: 'LCCI', nombre: 'Ley 5/2019 Crédito Inmobiliario', desc: 'Vencimiento anticipado (3%/12m · 7%/15m), gastos hipoteca', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814' },
    { sigla: 'TRLGDCU', nombre: 'RDL 1/2007 Consumidores y Usuarios', desc: 'Consumidor art. 3, cláusulas abusivas arts. 82–90, nulidad art. 83', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555' },
    { sigla: 'LCGC', nombre: 'Ley 7/1998 Condiciones Generales', desc: 'Control incorporación B2B y B2C, interpretación contra proferentem', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1998-8789' },
    { sigla: 'RDL 5/2023', nombre: 'Modificaciones Estructurales', desc: 'Transformación, fusión, escisión/segregación, cesión global', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-15135' },
    { sigla: 'LCRJA CV', nombre: 'Ley 3/2013 Contratos Agrarios CV', desc: 'Venta a ull, per arrovat, alfarrassador, tornallom (única foral vigente)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2013-9025' },
    { sigla: 'LH', nombre: 'Ley Hipotecaria (1946)', desc: 'Arts. 14 (heredero único), 34, 38, 114 (+3 pts), 129 bis', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453' }
  ];

  const PROFESSORS_CHEATSHEET = [
    {
      name: 'José María Cardós Elena',
      weight: '35% examen',
      role: 'Coordinador Civil · Prof. Ayudante Doctor UV · Ex-Cuatrecasas (15+ años) · Esp. Derecho Civil Valenciano',
      tips: 'Sus preguntas son 100% micro-casos prácticos con matrices simétricas 2×2. Trampas favoritas: declarativa vs. reivindicatoria, voto presunto ausente LPH (solo si se aprobó), vencimiento anticipado LCCI (1ª mitad 3%/12 vs 2ª 7%/15), cláusula penal por retraso (no moderable), fianza vivienda vs. local, y novedades LAU 2026 (habitaciones, temporales 32d–12m, IRAV 2%, art. 21.5, enervación Admón.).'
    },
    {
      name: 'María Jesús Romero Bella',
      weight: '15% examen',
      role: 'Abogada ICAV (Familia) · Prof. externa UV',
      tips: 'Preguntas directas de juzgado ("Cauce + Causa"). Repasa sus 20 alertas de examen: alimentos sí caben en custodia compartida, hipoteca = pasivo (no carga), compensatoria en cualquier régimen vs. art. 1438 SOLO separación de bienes, medidas provisionales NUNCA por escrito y solo una parte, 771 dura 30 días y nunca cabe en modificación, 156 CC (patria potestad) vs. 158 CC (riesgo), apelación no cabe en mutuo acuerdo con hijos, medidas ejecutables pese a apelación (774.5 LEC).'
    },
    {
      name: 'Guillermo José Duyos Lledó',
      weight: '15% examen',
      role: 'Abogado litigador ICAV · Ex-diputado Junta ICAV · Litigación y Herencias',
      tips: 'Usa nombres con humor ("Promociones Nos Forramos SL"). Claves: heredero único NO hace partición (documento privado con firma legitimada art. 14 LH), contador-partidor dativo (50%), medidas cautelares nunca de oficio (solo actor/reconvencional), MASC LO 1/2025 (30d/3m/1a y exclusiones), diligencias preliminares (3d caución / 1m demanda), incomparecencia ambos en Ordinario = visto para sentencia (art. 432), diligencias finales también en Verbal.'
    },
    {
      name: 'Alberto Miguel Primo Llácer',
      weight: '10% examen',
      role: 'Prof. Asociado Civil UV · Primo Llácer Abogados · Ex-alcalde Alcàsser',
      tips: 'Muy preciso con ámbitos normativos y jurisprudencia TS/TJUE: B2B aplica SOLO LCGC (nunca TRLGDCU), permuta solar por obra futura (sin tercería de dominio: derecho de crédito STS 1992), aval a primer requerimiento como solución barata, comunidad de propietarios y abogado fuera de despacho = consumidores, intereses moratorios abusivos → sigue remuneratorio, DA 1ª LOE cantidades a cuenta.'
    },
    {
      name: 'Rosa Sendra Morera / Pilar Colomer',
      weight: '10% examen',
      role: 'Abogadas litigadoras ICAV · Fase declarativa (Demanda, Contestación, AP)',
      tips: 'Técnica procesal pura: rebeldía NO equivale a allanamiento (art. 496), inadmisión de prueba en AP → reposición in voce resuelta en el acto + protesta (art. 285.2), preclusión art. 400, art. 264.4º MASC, reconvención conexa (cabe verbal en ordinario, no al revés), poder especial procurador en AP, sentencia sin juicio en 20d (art. 429.8), reforma Verbal art. 438.8 (5d prueba / 3d impugnar).'
    },
    {
      name: 'J. L. López Guardiola y P. Tortajada',
      weight: '10% examen',
      role: 'Depto. Derecho Mercantil "Manuel Broseta Pont" UV · Árbitro TAV',
      tips: 'Derecho societario milimétrico (LSC y RDL 5/2023): formación vs. irregular (>1 año → responsabilidad solidaria socios art. 39), instrucciones junta art. 161, tabla de quórums y mayorías SA vs. SRL, minorías 1% y 5%, pactos parasociales inoponibles (STS 103/2016) y competencia 1ª Instancia vs. Mercantil, levantamiento del velo, cierre registral 1 año, segregación vs. escisión parcial, exclusión socio ≥25% requiere sentencia firme.'
    },
    {
      name: 'Palmira Trelis Martín',
      weight: '5% examen',
      role: 'Directora Trelis Abogados · Presidenta Sección Familia y Sucesiones ICAV',
      tips: 'Liquidación de gananciales al detalle: inventario arts. 808–809 LEC desde admitida la demanda, daños personales = privativos (art. 1346.6º), valoración al momento de liquidación (no disolución), comunidad posganancial germánica, ITPAJD exenta pero SÍ se presenta autoliquidación, rescisión por lesión > 1/4.'
    }
  ];

  // =========================================================
  // SOUND ENGINE (Web Audio API — iOS Safari friendly)
  // =========================================================
  let audioCtx = null;
  function getAudio() {
    if (!state.sound) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, duration, type, volume, delay) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxCorrect() {
    playTone(523.25, 0.12, 'triangle', 0.11, 0);
    playTone(659.25, 0.14, 'triangle', 0.11, 0.08);
    playTone(783.99, 0.22, 'triangle', 0.12, 0.16);
  }

  function sfxWrong() {
    playTone(230, 0.16, 'sawtooth', 0.07, 0);
    playTone(185, 0.24, 'sawtooth', 0.07, 0.12);
  }

  function sfxTap() {
    playTone(440, 0.05, 'sine', 0.05, 0);
  }

  function sfxWhistle() {
    // Playful Renfe train departure chord!
    playTone(587.33, 0.45, 'triangle', 0.12, 0);
    playTone(739.99, 0.45, 'triangle', 0.10, 0.04);
    playTone(880.00, 0.65, 'triangle', 0.11, 0.25);
    playTone(1174.66, 0.75, 'sine', 0.10, 0.35);
  }

  // =========================================================
  // CONFETTI CELEBRATION
  // =========================================================
  function launchConfetti(durationMs) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#830065', '#EE7A25', '#12855F', '#DFA017', '#D13447', '#3B82F6'];
    const particles = [];
    for (let i = 0; i < 85; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 4,
        vy: 2.5 + Math.random() * 4.2,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        color: colors[i % colors.length]
      });
    }

    const end = performance.now() + (durationMs || 2400);
    function frame(now) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (now < end) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
    requestAnimationFrame(frame);
  }

  // =========================================================
  // STATE, CLOUD AUTH & PERSISTENCE
  // =========================================================
  const CLOUD = window.CLOUD_AUTH || null;
  let currentUser = null;        // Supabase user object or null (guest)
  let guestDismissedAuth = false;
  let syncStatus = 'local';      // 'local' | 'syncing' | 'synced' | 'error'
  let cloudSaveTimer = null;

  function defaultState() {
    return {
      seenIntro: false,
      freeMode: true,
      sound: true,
      streak: 0,
      bestStreak: 0,
      answers: {},       // { "Q001": { correct: true, selected: 1, attempts: 1 } }
      wrongPool: [],     // ["Q005", ...]
      starred: [],       // ["Q012", ...]
      extrasDone: {},    // { "v1_e0": true }
      simulacros: [],    // [{ date, score, total, pct }]
      arrivedAlicante: false
    };
  }

  function storageKeyForUser(user) {
    return user && user.id ? `${STORAGE_KEY}_u_${user.id}` : STORAGE_KEY;
  }

  function loadState(user) {
    try {
      const raw = localStorage.getItem(storageKeyForUser(user));
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function mergeStates(base, incoming) {
    const a = Object.assign(defaultState(), base || {});
    const b = Object.assign(defaultState(), incoming || {});

    // 1. Reconcile Train / Quiz progress independently of Modo Caso
    const trainScore = s =>
      Object.keys(s.answers || {}).length +
      Object.keys(s.extrasDone || {}).length +
      (s.simulacros ? s.simulacros.length * 3 : 0);
    const chosenTrain = trainScore(b) >= trainScore(a) ? b : a;
    const merged = Object.assign(defaultState(), JSON.parse(JSON.stringify(chosenTrain)));

    // 2. Reconcile Modo Caso independently via updatedAt (respects deliberate rewinds/restarts)
    const casoScore = c => {
      if (!c) return 0;
      return (c.stepIdx || 0) * 3 +
        (c.evidence ? c.evidence.length : 0) +
        Object.keys(c.audit || {}).length * 2 +
        (c.agendaDone ? c.agendaDone.length * 2 : 0) +
        (c.started ? 1 : 0);
    };
    const rankOrder = { S: 5, B: 4, A: 3, C: 2, D: 1 };
    const ca = a.caso || null;
    const cb = b.caso || null;
    const resetA = Number(a.resetAt || 0);
    const resetB = Number(b.resetAt || 0);
    const latestReset = Math.max(resetA, resetB);
    let chosenCaso = null;
    if (ca && cb) {
      const ta = Number(ca.updatedAt || 0);
      const tb = Number(cb.updatedAt || 0);
      if (ta > 0 || tb > 0) {
        chosenCaso = tb >= ta ? cb : ca;
      } else {
        chosenCaso = casoScore(cb) >= casoScore(ca) ? cb : ca;
      }
      chosenCaso = JSON.parse(JSON.stringify(chosenCaso));
      const ra = rankOrder[ca.bestEnding] || 0;
      const rb = rankOrder[cb.bestEnding] || 0;
      if (ra > 0 || rb > 0) {
        chosenCaso.bestEnding = rb >= ra ? cb.bestEnding : ca.bestEnding;
      }
    } else {
      const single = ca || cb;
      if (single && (!latestReset || Number(single.updatedAt || 0) > latestReset)) {
        chosenCaso = JSON.parse(JSON.stringify(single));
      }
    }
    if (chosenCaso) merged.caso = chosenCaso;
    if (latestReset) merged.resetAt = latestReset;

    return merged;
  }

  function updateSyncPill() {
    const pill = document.getElementById('account-pill');
    if (!pill) return;
    pill.classList.remove('synced', 'syncing');
    if (currentUser) {
      const name = CLOUD ? CLOUD.extractDisplayName(currentUser) : 'Perfil';
      if (syncStatus === 'syncing') {
        pill.classList.add('syncing');
        pill.textContent = '☁️ …';
      } else if (syncStatus === 'error') {
        pill.textContent = `⚠️ ${name}`;
      } else {
        pill.classList.add('synced');
        pill.textContent = `☁️ ${name}`;
      }
    } else {
      pill.textContent = '👤 Entrar';
    }
  }

  async function flushCloudSave() {
    if (!currentUser || !CLOUD) return;
    if (cloudSaveTimer) {
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
    }
    syncStatus = 'syncing';
    updateSyncPill();
    const ok = await CLOUD.saveCloudProgress(currentUser, state);
    syncStatus = ok ? 'synced' : 'error';
    updateSyncPill();
  }

  function saveState(immediateCloud) {
    try {
      localStorage.setItem(storageKeyForUser(currentUser), JSON.stringify(state));
    } catch (e) { /* Safari private mode fallback */ }

    if (currentUser && CLOUD) {
      if (immediateCloud) {
        flushCloudSave();
      } else {
        syncStatus = 'syncing';
        updateSyncPill();
        if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
        cloudSaveTimer = setTimeout(flushCloudSave, 650);
      }
    }
  }

  const DATA = window.GAME_DATA || { vagones: [], allQuestions: [] };
  let state = loadState(null);

  // Navigation state
  let currentTab = 'viaje';
  let currentView = 'home'; // home | vagon | quiz | extras | results | victory
  let activeVagonNum = 1;
  let cuadernoSubtab = 'fallos'; // fallos | guardadas | leyes | profesores

  // Active Quiz / Extras Session
  let session = null;
  let timerInterval = null;

  // =========================================================
  // HELPERS
  // =========================================================
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getVagonData(num) {
    return DATA.vagones.find(v => v.vagon === num);
  }

  function getVagonStats(num) {
    const v = getVagonData(num);
    if (!v) return { answered: 0, correct: 0, total: 40, extrasDone: 0, extrasTotal: 8, pct: 0, stars: 0 };
    let answered = 0, correct = 0;
    for (const q of v.preguntas) {
      const a = state.answers[q.id];
      if (a) {
        answered++;
        if (a.correct) correct++;
      }
    }
    let extrasDone = 0;
    v.extras.forEach((_, idx) => {
      if (state.extrasDone[`v${num}_e${idx}`]) extrasDone++;
    });
    const pct = v.preguntas.length ? Math.round((correct / v.preguntas.length) * 100) : 0;
    let stars = 0;
    if (answered >= 20 && pct >= 50) stars = 1;
    if (answered >= 30 && pct >= 70) stars = 2;
    if (answered >= 40 && pct >= 85) stars = 3;
    return { answered, correct, total: v.preguntas.length, extrasDone, extrasTotal: v.extras.length, pct, stars };
  }

  function isVagonUnlocked(num) {
    if (state.freeMode || num === 1) return true;
    const prev = getVagonStats(num - 1);
    return prev.answered >= 20;
  }

  function getGlobalStats() {
    const totalQ = DATA.allQuestions.length || 200;
    let answered = 0, correct = 0;
    for (const q of DATA.allQuestions) {
      const a = state.answers[q.id];
      if (a) {
        answered++;
        if (a.correct) correct++;
      }
    }
    let extrasDone = 0, extrasTotal = 0;
    for (const v of DATA.vagones) {
      extrasTotal += v.extras.length;
      v.extras.forEach((_, idx) => {
        if (state.extrasDone[`v${v.vagon}_e${idx}`]) extrasDone++;
      });
    }
    return {
      totalQ,
      answered,
      correct,
      accuracy: answered ? Math.round((correct / answered) * 100) : 0,
      progressPct: Math.round((answered / totalQ) * 100),
      extrasDone,
      extrasTotal
    };
  }

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // =========================================================
  // TOP BAR & BOTTOM NAV RENDER
  // =========================================================
  function updateChrome() {
    const streakEl = document.getElementById('streak-count');
    if (streakEl) streakEl.textContent = state.streak;

    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) soundBtn.textContent = state.sound ? '🔊' : '🔇';

    updateSyncPill();

    const topLeft = document.getElementById('top-bar-left');
    const bottomNav = document.getElementById('bottom-nav');
    const mainView = document.getElementById('main-view');

    const isFocusedMode = ['quiz', 'extras', 'results', 'victory'].includes(currentView);
    bottomNav.classList.toggle('hidden', isFocusedMode);
    mainView.classList.toggle('quiz-mode', isFocusedMode);

    if (currentView === 'vagon') {
      topLeft.innerHTML = `
        <button class="back-btn" id="btn-go-home" type="button">← Tren</button>
        <div class="brand-text">
          <span class="brand-kicker">VAGÓN ${activeVagonNum} DE 5</span>
          <h1 class="brand-title">${esc(VAGON_META[activeVagonNum - 1].shortTitle)}</h1>
        </div>
      `;
      document.getElementById('btn-go-home').addEventListener('click', () => {
        sfxTap();
        currentView = 'home';
        render();
      });
    } else if (isFocusedMode) {
      const backLabel = session && session.returnTo === 'vagon' ? '← Vagón' : '← Salir';
      topLeft.innerHTML = `
        <button class="back-btn" id="btn-exit-session" type="button">${backLabel}</button>
        <div class="brand-text">
          <span class="brand-kicker">${esc((session && session.kicker) || 'PRÁCTICA')}</span>
          <h1 class="brand-title">${esc((session && session.title) || 'El Tren del Civil')}</h1>
        </div>
      `;
      document.getElementById('btn-exit-session').addEventListener('click', () => {
        sfxTap();
        clearTimer();
        if (session && session.returnTo === 'vagon') {
          currentView = 'vagon';
        } else {
          currentView = 'home';
        }
        session = null;
        render();
      });
    } else {
      topLeft.innerHTML = `
        <img src="./assets/marta-avatar.jpg" alt="Marta" class="mini-avatar" />
        <div class="brand-text">
          <span class="brand-kicker">VALÈNCIA ➔ ALACANT</span>
          <h1 class="brand-title">El Tren del Civil</h1>
        </div>
      `;
    }

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === currentTab);
    });
  }

  // =========================================================
  // AUTH MODAL (INICIAR SESIÓN / CREAR CUENTA EN SUPABASE)
  // =========================================================
  function showAuthModal(initialMode, allowClose) {
    const root = document.getElementById('modal-root');
    root.classList.remove('hidden');
    let mode = initialMode || 'login'; // 'login' | 'signup'
    let showPass = false;
    let errMsg = '';
    let busy = false;

    function draw() {
      root.innerHTML = `
        <div class="modal-sheet">
          <img src="./assets/estacion-norte-valencia.jpg" alt="Estació del Nord València" class="modal-img" />
          <div class="modal-body">
            <div style="display:flex;align-items:center;gap:10px;">
              <img src="./assets/marta-avatar.jpg" alt="Marta" class="mini-avatar" style="width:46px;height:46px;" />
              <div>
                <span class="tag tag-tema" style="margin-bottom:3px;">☁️ Partida sincronizada</span>
                <h2 class="modal-title" style="font-size:20px;">Tu perfil en El Tren del Civil</h2>
              </div>
            </div>

            <div class="auth-tabs">
              <button class="auth-tab ${mode === 'login' ? 'active' : ''}" id="tab-auth-login" type="button">Iniciar sesión</button>
              <button class="auth-tab ${mode === 'signup' ? 'active' : ''}" id="tab-auth-signup" type="button">Crear cuenta</button>
            </div>

            ${errMsg ? `<div class="auth-error">⚠️ ${esc(errMsg)}</div>` : ''}

            <form class="auth-form" id="auth-form" autocomplete="on">
              <div class="auth-field">
                <label class="auth-label" for="auth-user">Usuario</label>
                <input id="auth-user" class="auth-input" type="text" placeholder="Ej. marta" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" minlength="2" required />
              </div>

              <div class="auth-field">
                <label class="auth-label" for="auth-pass">Contraseña (mín. 6 caracteres)</label>
                <div class="auth-input-wrap">
                  <input id="auth-pass" class="auth-input" type="${showPass ? 'text' : 'password'}" placeholder="••••••" autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}" minlength="6" required style="padding-right:46px;" />
                  <button type="button" class="auth-eye-btn" id="btn-toggle-eye" aria-label="Mostrar contraseña">${showPass ? '🙈' : '👁️'}</button>
                </div>
              </div>

              <button class="btn-primary" type="submit" ${busy ? 'disabled style="opacity:0.65;"' : ''}>
                ${busy ? 'Conectando… ☁️' : (mode === 'signup' ? 'Crear mi cuenta y entrar 🚆' : 'Entrar a mi partida 🚆')}
              </button>
            </form>

            <p class="auth-hint">
              Tu progreso, fallos, favoritas y simulacros se guardan en la nube para no perderlos nunca en Safari ni al cambiar de dispositivo.
            </p>

            <button class="link-btn" id="btn-guest-mode" type="button">
              ${allowClose ? 'Cerrar y volver al juego' : 'Continuar sin cuenta (solo en este dispositivo)'}
            </button>
          </div>
        </div>
      `;

      document.getElementById('tab-auth-login').addEventListener('click', () => {
        sfxTap(); mode = 'login'; errMsg = ''; draw();
      });
      document.getElementById('tab-auth-signup').addEventListener('click', () => {
        sfxTap(); mode = 'signup'; errMsg = ''; draw();
      });
      document.getElementById('btn-toggle-eye').addEventListener('click', () => {
        const uVal = document.getElementById('auth-user').value;
        const pVal = document.getElementById('auth-pass').value;
        showPass = !showPass;
        draw();
        document.getElementById('auth-user').value = uVal;
        document.getElementById('auth-pass').value = pVal;
      });
      document.getElementById('btn-guest-mode').addEventListener('click', () => {
        sfxTap();
        guestDismissedAuth = true;
        root.classList.add('hidden');
        root.innerHTML = '';
        if (!allowClose && !state.seenIntro) showStoryModal(1);
      });

      document.getElementById('auth-form').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (busy || !CLOUD) return;
        const rawUser = document.getElementById('auth-user').value;
        const rawPass = document.getElementById('auth-pass').value;
        busy = true;
        errMsg = '';
        draw();
        document.getElementById('auth-user').value = rawUser;
        document.getElementById('auth-pass').value = rawPass;

        try {
          const prevGuestState = !currentUser ? state : null;
          const user = mode === 'signup'
            ? await CLOUD.signUp(rawUser, rawPass)
            : await CLOUD.signIn(rawUser, rawPass);

          await activateCloudUser(user, prevGuestState);
          sfxWhistle();
          root.classList.add('hidden');
          root.innerHTML = '';
          render();
          if (!state.seenIntro) showStoryModal(1);
        } catch (err) {
          busy = false;
          errMsg = (err && err.message) || 'Error al iniciar sesión.';
          draw();
          document.getElementById('auth-user').value = rawUser;
        }
      });
    }

    draw();
  }

  async function activateCloudUser(user, guestStateToMigrate) {
    currentUser = user;
    syncStatus = 'syncing';
    updateSyncPill();

    const localCached = loadState(user);
    const cloudRow = await CLOUD.loadCloudProgress(user.id);

    if (cloudRow && cloudRow.state && Object.keys(cloudRow.state).length > 0) {
      state = mergeStates(localCached, cloudRow.state);
      if (guestStateToMigrate) state = mergeStates(state, guestStateToMigrate);
    } else if (
      guestStateToMigrate &&
      (Object.keys(guestStateToMigrate.answers || {}).length > 0 ||
        guestStateToMigrate.seenIntro ||
        (guestStateToMigrate.caso && (guestStateToMigrate.caso.started || guestStateToMigrate.caso.stepIdx > 0 || (guestStateToMigrate.caso.evidence && guestStateToMigrate.caso.evidence.length > 0))))
    ) {
      state = mergeStates(localCached, guestStateToMigrate);
    } else {
      state = localCached;
    }

    try {
      localStorage.setItem(storageKeyForUser(user), JSON.stringify(state));
    } catch (e) { /* ignore */ }

    const ok = await CLOUD.saveCloudProgress(user, state);
    syncStatus = ok ? 'synced' : 'error';
    updateSyncPill();
  }

  // =========================================================
  // STORY INTRO MODAL (3 PASOS: NORD ➔ PARADA ➔ VAGÓN PSOE)
  // =========================================================
  function showStoryModal(step) {
    const root = document.getElementById('modal-root');
    root.classList.remove('hidden');

    if (step === 1) {
      root.innerHTML = `
        <div class="modal-sheet">
          <img src="./assets/estacion-norte-valencia.jpg" alt="Estació del Nord València" class="modal-img" />
          <div class="modal-body">
            <span class="tag tag-tema" style="align-self:flex-start;">☀️ Paso 1 de 3 · Estació del Nord</span>
            <h2 class="modal-title">¡Hola, Marta! Sube al tren rumbo a Alacant</h2>
            <p class="modal-text">
              Te pones tu camiseta favorita del perro salchicha, agarras el Código Civil y subes al <strong>Renfe Media Distancia València ➔ Alacant</strong> en la preciosa Estació del Nord. Todo va genial… hasta que pasa algo inesperado.
            </p>
            <button class="btn-primary" id="story-next-2" type="button">Subir al tren 🚆</button>
          </div>
        </div>
      `;
      document.getElementById('story-next-2').addEventListener('click', () => {
        sfxTap();
        showStoryModal(2);
      });
    } else if (step === 2) {
      root.innerHTML = `
        <div class="modal-sheet">
          <img src="./assets/tren-renfe-parado.jpg" alt="Tren Renfe parado en la huerta" class="modal-img" />
          <div class="modal-body">
            <span class="tag tag-diff-examen" style="align-self:flex-start;">⚠️ Paso 2 de 3 · Entre Xàtiva y Villena</span>
            <h2 class="modal-title">¡El tren se ha parado en mitad de la huerta!</h2>
            <p class="modal-text">
              Por megafonía anuncian que el sistema ferroviario está bloqueado por <strong>200 preguntas tipo test y 40 retos jurídicos</strong> del Máster de Abogacía UV. Para llegar a la Cabina del Maquinista y arrancar rumbo a <strong>Alacant-Terminal</strong>, tendrás que superar los <strong>5 vagones</strong>… ¡y hay lío gordo en el Vagón 4!
            </p>
            <button class="btn-primary" id="story-next-3" type="button">Asomarse al Vagón PSOE 👀</button>
          </div>
        </div>
      `;
      document.getElementById('story-next-3').addEventListener('click', () => {
        sfxTap();
        showStoryModal(3);
      });
    } else {
      root.innerHTML = `
        <div class="modal-sheet">
          <img src="./assets/prologo-vagon-psoe.jpg" alt="Personajes del Vagón PSOE" class="modal-img" />
          <div class="modal-body">
            <span class="tag tag-diff-trampa" style="align-self:flex-start;">🌹 Paso 3 de 3 · ¡Atasco en el Vagón PSOE!</span>
            <h2 class="modal-title">El comité que intenta frenar tu tren</h2>
            <ul class="cast-list">
              <li><span>😷</span><div><strong>Ámalos:</strong> cargado de cajas de mascarillas, maletas y sociedades «de las cenizas».</div></li>
              <li><span>🛣️</span><div><strong>Santos Merdán:</strong> sudando con planos de carreteras navarras antes de que llegue la UCO.</div></li>
              <li><span>🎼</span><div><strong>David Sanches:</strong> batuta en mano buscando en el mapa dónde estaba su despacho de Badajoz.</div></li>
              <li><span>🔧</span><div><strong>Leire Díaz:</strong> con llave inglesa, casete de audios y fregona: <em>«yo estoy aquí para limpiar»</em>.</div></li>
              <li><span>🪶</span><div><strong>Pedro Sanches («El Uno»):</strong> mirando al horizonte mientras escribe otra carta de 5 días de reflexión.</div></li>
            </ul>
            <button class="btn-primary" id="story-start" type="button">¡A por los 5 vagones! ⚖️</button>
          </div>
        </div>
      `;
      document.getElementById('story-start').addEventListener('click', () => {
        sfxWhistle();
        state.seenIntro = true;
        saveState();
        root.classList.add('hidden');
        root.innerHTML = '';
      });
    }
  }

  // =========================================================
  // VIEW 1: VIAJE (HOME — TRAIN MAP + 5 VAGONES)
  // =========================================================
  function renderViaje(container) {
    const g = getGlobalStats();
    const stops = [
      { name: 'València', pct: 0 },
      { name: 'Xàtiva', pct: 25 },
      { name: 'Villena', pct: 50 },
      { name: 'Elda', pct: 75 },
      { name: 'Alacant', pct: 100 }
    ];
    const trainLeft = Math.max(4, Math.min(96, g.progressPct));

    const greeting = g.answered === 0
      ? '«¡Venga, que este examen de Civil y Mercantil lo sacamos con nota! Empieza por el Vagón 1 o salta al tema que prefieras.»'
      : g.progressPct >= 100
        ? '«¡Increíble, Marta! Has dominado las 200 preguntas del tren. ¡A celebrar en Alacant-Terminal!»'
        : `«Llevas ${g.answered}/200 preguntas (${g.accuracy}% de acierto) y ${g.extrasDone}/${g.extrasTotal} retos extra. ¡Sigue avanzando hacia la cabina!»`;

    const heroImg = state.arrivedAlicante ? './assets/estacion-alicante.jpg' : './assets/estacion-norte-valencia.jpg';
    const heroBadge = state.arrivedAlicante ? '🎉 ¡Llegada a Alacant!' : '🚆 Media Distancia · Parado en vía';
    const heroTitle = state.arrivedAlicante ? 'Alacant-Terminal · ¡Reto superado!' : 'València Nord ➔ Alacant';
    const heroSub = state.arrivedAlicante
      ? 'Has reactivado el tren y dominado Práctica Civil y Mercantil UV.'
      : '5 vagones · 200 preguntas tipo test sin sesgos · 40 retos dinámicos';

    let html = `
      <section class="hero-card">
        <img src="${heroImg}" alt="${esc(heroTitle)}" class="hero-img" />
        <div class="hero-badge">${heroBadge}</div>
        <button class="hero-story-btn" id="btn-replay-story" type="button">📖 Historia</button>
        <div class="hero-overlay">
          <h2 class="hero-title">${heroTitle}</h2>
          <p class="hero-sub">${heroSub}</p>
        </div>
      </section>

      <section class="marta-card">
        <img src="./assets/marta-avatar.jpg" alt="Marta con su perro salchicha" class="marta-card-avatar" />
        <div class="marta-card-body">
          <div class="marta-card-name">Marta · Futura Abogada UV 🐾</div>
          <p class="marta-card-msg">${greeting}</p>
        </div>
      </section>

      <section class="route-card">
        <div class="route-head">
          <span class="route-title">Recorrido del Tren</span>
          <span class="route-meta">${g.answered} / ${g.totalQ} preguntas (${g.progressPct}%)</span>
        </div>
        <div class="track-wrap">
          <div class="track-train-pin" style="left:${trainLeft}%;">🚆</div>
          <div class="track-rail">
            <div class="track-fill" style="width:${g.progressPct}%;"></div>
          </div>
          <div class="track-stops">
            ${stops.map(s => `
              <div class="track-stop ${g.progressPct >= s.pct ? 'reached' : ''}">
                <span class="track-dot"></span>
                <span>${s.name}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <div class="section-header">
        <h2 class="section-title">Los 5 Vagones</h2>
        <button class="pill-toggle ${state.freeMode ? 'on' : ''}" id="btn-toggle-freemode" type="button">
          ${state.freeMode ? '🔓 Estudio Libre' : '🔒 Modo Historia'}
        </button>
      </div>

      <section class="vagones-list">
        ${VAGON_META.map(meta => {
          const v = getVagonData(meta.num);
          const st = getVagonStats(meta.num);
          const unlocked = isVagonUnlocked(meta.num);
          const starsTxt = st.stars > 0 ? '★'.repeat(st.stars) + '☆'.repeat(3 - st.stars) : `${st.answered}/${st.total}`;
          const fillPct = Math.round((st.answered / st.total) * 100);
          return `
            <button class="vagon-card ${meta.cardClass || ''} ${unlocked ? '' : 'locked'}" data-vagon="${meta.num}" type="button">
              <div class="vagon-card-media">
                <img src="${meta.img}" alt="${esc(meta.shortTitle)}" loading="lazy" />
                <span class="vagon-num-badge">${esc(meta.badge)}</span>
                <span class="vagon-status-badge ${st.answered >= st.total ? 'done' : ''}">
                  ${unlocked ? (st.answered >= st.total ? `✓ ${st.pct}%` : starsTxt) : '🔒 Bloqueado'}
                </span>
              </div>
              <div class="vagon-card-body">
                <h3 class="vagon-card-title">
                  <span>${esc(v ? v.titulo : meta.shortTitle)}</span>
                  <span style="font-size:14px;color:var(--plum);">➔</span>
                </h3>
                <p class="vagon-card-sub">${esc(v ? v.subtitulo : '')}</p>
                <div class="vagon-progress-row">
                  <div class="mini-bar"><div class="mini-bar-fill" style="width:${fillPct}%;"></div></div>
                  <span class="vagon-stats-txt">${st.correct}✓ · ${st.extrasDone}/${st.extrasTotal}⚡</span>
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </section>
    `;

    container.innerHTML = html;

    document.getElementById('btn-replay-story').addEventListener('click', () => {
      sfxTap();
      showStoryModal(1);
    });

    document.getElementById('btn-toggle-freemode').addEventListener('click', () => {
      sfxTap();
      state.freeMode = !state.freeMode;
      saveState();
      render();
    });

    container.querySelectorAll('.vagon-card').forEach(card => {
      card.addEventListener('click', () => {
        const num = Number(card.dataset.vagon);
        if (!isVagonUnlocked(num)) {
          sfxWrong();
          alert(`Completa al menos 20 preguntas del Vagón ${num - 1} o activa el "Estudio Libre" arriba para entrar ya.`);
          return;
        }
        sfxTap();
        activeVagonNum = num;
        currentView = 'vagon';
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });
  }

  // =========================================================
  // VIEW 2: VAGON DETAIL (4 TRAMOS DE 10 + 8 RETOS EXTRA)
  // =========================================================
  function renderVagonDetail(container) {
    const meta = VAGON_META[activeVagonNum - 1];
    const v = getVagonData(activeVagonNum);
    const st = getVagonStats(activeVagonNum);

    const tramos = [0, 1, 2, 3].map(idx => {
      const qs = v.preguntas.slice(idx * 10, idx * 10 + 10);
      let ans = 0, ok = 0;
      for (const q of qs) {
        const a = state.answers[q.id];
        if (a) { ans++; if (a.correct) ok++; }
      }
      return { idx, label: `Tramo ${idx + 1}`, range: `${idx * 10 + 1}–${idx * 10 + 10}`, ans, ok, qs };
    });

    const pendingQs = v.preguntas.filter(q => !state.answers[q.id] || !state.answers[q.id].correct);
    const vfCount = v.extras.filter(e => e.tipo === 'vf').length;
    const plazoCount = v.extras.filter(e => e.tipo === 'plazo').length;
    const casoCount = v.extras.filter(e => e.tipo === 'caso_expres').length;

    let html = `
      <section class="hero-card">
        <img src="${meta.img}" alt="${esc(v.titulo)}" class="hero-img" />
        <div class="hero-badge">${esc(meta.badge)}</div>
        <div class="hero-overlay">
          <h2 class="hero-title">${esc(v.titulo)}</h2>
          <p class="hero-sub">Prof.: ${esc(v.profesorPrincipal)}</p>
        </div>
      </section>

      <section class="dialogue-box ${meta.themeClass}">
        <span class="dialogue-ico">${activeVagonNum === 4 ? '🌹' : '💬'}</span>
        <div>
          <strong style="display:block;margin-bottom:3px;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;">${esc(meta.character)}</strong>
          <span>${esc(meta.dialogue)}</span>
        </div>
      </section>

      ${activeVagonNum === 4 ? `
        <section class="info-card" style="padding:12px 14px;border-color:rgba(200,29,37,0.25);">
          <div style="font-size:12px;font-weight:800;color:var(--psoe-red);text-transform:uppercase;letter-spacing:0.05em;">Pasajeros del Vagón PSOE (de izq. a dcha.)</div>
          <p style="margin:0;font-size:12.5px;line-height:1.45;color:var(--ink-muted);">
            <strong>Ámalos</strong> (mascarillas y maletas) · <strong>Santos Merdán</strong> (planos de Navarra) · <strong>David Sanches</strong> (buscando su despacho) · <strong>Leire Díaz</strong> (llave inglesa y casete) · <strong>Pedro Sanches</strong> (carta de 5 días).
          </p>
        </section>
      ` : ''}

      <div class="stats-grid">
        <div class="stat-tile">
          <div class="stat-num">${st.answered}/${st.total}</div>
          <div class="stat-lbl">Respondidas</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${st.pct}%</div>
          <div class="stat-lbl">Dominio</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${st.extrasDone}/${st.extrasTotal}</div>
          <div class="stat-lbl">Retos Extra</div>
        </div>
      </div>

      <div class="section-header">
        <h3 class="section-title">Tramos Tipo Test (40 preg.)</h3>
      </div>

      <div class="tramos-grid">
        ${tramos.map(t => `
          <button class="tramo-card ${t.ans === 10 && t.ok >= 8 ? 'completed' : ''}" data-tramo="${t.idx}" type="button">
            <div class="tramo-top">
              <span class="tramo-kicker">${t.label}</span>
              <span>${t.ans === 10 ? (t.ok >= 8 ? '🌟' : '✓') : '▶'}</span>
            </div>
            <div class="tramo-name">Preguntas ${t.range}</div>
            <div class="tramo-meta">${t.ans}/10 hechas · ${t.ok} aciertos</div>
          </button>
        `).join('')}
      </div>

      <div style="display:flex;gap:8px;">
        <button class="btn-primary" id="btn-vagon-pending" type="button">
          ${pendingQs.length ? `🎯 Repasar pendientes (${pendingQs.length})` : '🔄 Repetir las 40 preguntas'}
        </button>
      </div>

      <div class="section-header">
        <h3 class="section-title">Retos Dinámicos del Vagón</h3>
      </div>

      <div class="extras-strip">
        <button class="extra-launch-btn" data-extra="vf" type="button">
          <div class="extra-ico-circle ico-vf">⚡</div>
          <div class="extra-launch-body">
            <div class="extra-launch-title">Relámpago Verdadero o Falso (${vfCount})</div>
            <div class="extra-launch-sub">Caza mitos y trampas típicas en segundos</div>
          </div>
          <span style="color:var(--plum);font-weight:800;">➔</span>
        </button>
        <button class="extra-launch-btn" data-extra="plazo" type="button">
          <div class="extra-ico-circle ico-plazo">⏱️</div>
          <div class="extra-launch-body">
            <div class="extra-launch-title">Radar de Plazos y Mayorías (${plazoCount})</div>
            <div class="extra-launch-sub">Clava las cifras exactas que caen en el examen</div>
          </div>
          <span style="color:var(--plum);font-weight:800;">➔</span>
        </button>
        <button class="extra-launch-btn" data-extra="caso_expres" type="button">
          <div class="extra-ico-circle ico-caso">⚖️</div>
          <div class="extra-launch-body">
            <div class="extra-launch-title">Caso Exprés: «¡Actúa como abogada!» (${casoCount})</div>
            <div class="extra-launch-sub">Flashcards prácticas de despacho para memorizar</div>
          </div>
          <span style="color:var(--plum);font-weight:800;">➔</span>
        </button>
      </div>
    `;

    if (activeVagonNum === 5) {
      const canRestart = st.answered >= 10 || state.arrivedAlicante;
      html += `
        <section class="lever-box">
          <div style="font-size:30px;">🟢🚆</div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:20px;">Palanca START de la Cabina</h3>
          <p style="margin:0;font-size:13px;opacity:0.9;line-height:1.45;">
            ${canRestart
              ? '¡Ya tienes el control del tren! Tira de la palanca verde para reanudar la marcha y entrar triunfante en Alacant-Terminal.'
              : 'Responde al menos 10 preguntas en la Cabina del Maquinista para desbloquear la palanca de arranque rumbo a Alicante.'}
          </p>
          <button class="btn-primary emerald" id="btn-pull-lever" type="button" ${canRestart ? '' : 'disabled style="opacity:0.5;"'}>
            🚀 ¡Tirar de la palanca y arrancar a Alacant!
          </button>
        </section>
      `;
    }

    container.innerHTML = html;

    container.querySelectorAll('.tramo-card').forEach(btn => {
      btn.addEventListener('click', () => {
        sfxTap();
        const idx = Number(btn.dataset.tramo);
        startQuizSession({
          kicker: `VAGÓN ${activeVagonNum} · TRAMO ${idx + 1}`,
          title: meta.shortTitle,
          questions: tramos[idx].qs,
          returnTo: 'vagon',
          mode: 'study'
        });
      });
    });

    document.getElementById('btn-vagon-pending').addEventListener('click', () => {
      sfxTap();
      const pool = pendingQs.length ? pendingQs : shuffle(v.preguntas);
      startQuizSession({
        kicker: `VAGÓN ${activeVagonNum} · REPASO`,
        title: meta.shortTitle,
        questions: pool.slice(0, 20),
        returnTo: 'vagon',
        mode: 'study'
      });
    });

    container.querySelectorAll('.extra-launch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sfxTap();
        const tipo = btn.dataset.extra;
        const items = v.extras
          .map((item, globalIdx) => ({ item, key: `v${activeVagonNum}_e${globalIdx}` }))
          .filter(x => x.item.tipo === tipo);
        startExtrasSession(tipo, items, meta.shortTitle);
      });
    });

    const leverBtn = document.getElementById('btn-pull-lever');
    if (leverBtn) {
      leverBtn.addEventListener('click', () => {
        if (leverBtn.disabled) return;
        sfxWhistle();
        state.arrivedAlicante = true;
        saveState();
        session = { kicker: '¡LLEGADA!', title: 'Alacant-Terminal', returnTo: 'home' };
        currentView = 'victory';
        render();
        launchConfetti(3500);
      });
    }
  }

  // =========================================================
  // QUIZ RUNNER ENGINE (STUDY & OFFICIAL EXAM SIMULATION)
  // =========================================================
  function startQuizSession(cfg) {
    clearTimer();
    session = {
      kicker: cfg.kicker,
      title: cfg.title,
      questions: cfg.questions,
      returnTo: cfg.returnTo || 'home',
      mode: cfg.mode || 'study', // 'study' | 'simulacro'
      index: 0,
      results: [], // { q, selected, correct }
      answeredCurrent: false,
      selectedCurrent: null,
      secondsLeft: cfg.seconds || 0,
      useTimer: Boolean(cfg.seconds)
    };
    currentView = 'quiz';

    if (session.useTimer) {
      timerInterval = setInterval(() => {
        if (!session) return clearTimer();
        session.secondsLeft--;
        const el = document.getElementById('quiz-timer-val');
        if (el) el.textContent = formatTime(Math.max(0, session.secondsLeft));
        if (session.secondsLeft <= 0) {
          clearTimer();
          finishQuizSession();
        }
      }, 1000);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderQuiz(container) {
    if (!session || !session.questions.length) {
      currentView = 'home';
      return render();
    }
    const q = session.questions[session.index];
    const pct = Math.round(((session.index + (session.answeredCurrent ? 1 : 0)) / session.questions.length) * 100);
    const isStarred = state.starred.includes(q.id);
    const diffLabel = q.dificultad === 'trampa' ? '🔥 Trampa' : q.dificultad === 'base' ? '📘 Base' : '⚖️ Examen';
    const party = q.partido && PARTIES_META[q.partido] ? PARTIES_META[q.partido] : null;

    let html = `
      <div class="quiz-progress-header">
        <div class="quiz-meta-bar">
          <span class="quiz-counter">Pregunta ${session.index + 1} de ${session.questions.length} · <span style="color:${party ? party.color : 'var(--plum)'};">${q.id}</span></span>
          ${session.useTimer ? `<span class="quiz-timer">⏱ <span id="quiz-timer-val">${formatTime(session.secondsLeft)}</span></span>` : `<span class="quiz-counter">${pct}%</span>`}
        </div>
        <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%;${party ? `background:${party.color};` : ''}"></div></div>
      </div>

      ${party ? `
        <div class="party-q-banner" style="background:${party.color};">
          <img src="${party.logo}" alt="${esc(party.sigla)}" class="party-q-logo" />
          <div>
            <div class="party-q-kicker">🗳️ Especial Elecciones · Papeleta ${esc(party.sigla)}</div>
            <div class="party-q-name">${esc(party.nombre)}</div>
          </div>
        </div>
      ` : ''}

      <article class="question-card" ${party ? `style="border-color:${party.color}55;border-width:2px;"` : ''}>
        <div class="q-tags-row">
          <span class="tag tag-tema">${esc(q.tema)}</span>
          <span class="tag tag-prof">👩‍🏫 ${esc(q.profesor)}</span>
          <span class="tag tag-diff-${esc(q.dificultad || 'examen')}">${diffLabel}</span>
          <button class="star-btn ${isStarred ? 'starred' : ''}" id="btn-star-q" type="button" aria-label="Guardar en cuaderno">${isStarred ? '⭐' : '☆'}</button>
        </div>
        <p class="q-text">${esc(q.pregunta)}</p>
      </article>

      <div class="options-stack">
        ${q.opciones.map((opt, idx) => {
          let cls = 'option-btn';
          if (session.answeredCurrent) {
            if (idx === q.correcta) cls += ' correct';
            else if (idx === session.selectedCurrent) cls += ' wrong';
            else cls += ' dimmed';
          }
          return `
            <button class="${cls}" data-opt="${idx}" type="button" ${session.answeredCurrent ? 'disabled' : ''}>
              <span class="opt-letter">${LETTERS[idx]}</span>
              <span class="opt-text">${esc(opt)}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    if (session.answeredCurrent) {
      const isOk = session.selectedCurrent === q.correcta;
      html += `
        <section class="feedback-card ${isOk ? 'ok' : 'ko'}">
          <div class="feedback-title">${isOk ? '✅ ¡Exacto, Marta! Punto para el aprobado' : `❌ ¡Ojo! La correcta es la ${LETTERS[q.correcta]}`}</div>
          <p class="feedback-body">${esc(q.explicacion)}</p>
          <span class="legal-pill">📜 ${esc(q.baseLegal)}</span>
          ${q.curiosidad ? `
            <div class="curiosity-box">
              <strong>💡 Curiosidad / Truco de examen</strong>
              ${esc(q.curiosidad)}
            </div>
          ` : ''}
        </section>

        <button class="btn-primary" id="btn-next-q" type="button">
          ${session.index + 1 < session.questions.length ? 'Siguiente pregunta ➔' : 'Ver resultados 🎉'}
        </button>
      `;
    }

    container.innerHTML = html;

    document.getElementById('btn-star-q').addEventListener('click', () => {
      sfxTap();
      const pos = state.starred.indexOf(q.id);
      if (pos >= 0) state.starred.splice(pos, 1);
      else state.starred.push(q.id);
      saveState();
      render();
    });

    if (!session.answeredCurrent) {
      container.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.dataset.opt);
          const isOk = chosen === q.correcta;
          session.answeredCurrent = true;
          session.selectedCurrent = chosen;
          session.results.push({ q, selected: chosen, correct: isOk });

          // Persist answer & streak
          const prev = state.answers[q.id];
          state.answers[q.id] = {
            correct: isOk,
            selected: chosen,
            attempts: (prev ? prev.attempts : 0) + 1
          };

          if (isOk) {
            state.streak++;
            if (state.streak > state.bestStreak) state.bestStreak = state.streak;
            state.wrongPool = state.wrongPool.filter(id => id !== q.id);
            sfxCorrect();
          } else {
            state.streak = 0;
            if (!state.wrongPool.includes(q.id)) state.wrongPool.push(q.id);
            sfxWrong();
          }
          saveState();
          render();
          // Smooth scroll slightly on mobile so feedback + Next button are comfortably visible
          setTimeout(() => {
            const fb = container.querySelector('.feedback-card');
            if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 60);
        });
      });
    } else {
      document.getElementById('btn-next-q').addEventListener('click', () => {
        sfxTap();
        if (session.index + 1 < session.questions.length) {
          session.index++;
          session.answeredCurrent = false;
          session.selectedCurrent = null;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          finishQuizSession();
        }
      });
    }
  }

  function finishQuizSession() {
    clearTimer();
    const ok = session.results.filter(r => r.correct).length;
    const total = session.questions.length;
    const pct = total ? Math.round((ok / total) * 100) : 0;

    if (session.mode === 'simulacro') {
      // Spanish UV exam score on 10 (without harsh negative, or showing both)
      const nota10 = Number(((ok / total) * 10).toFixed(2));
      state.simulacros.unshift({
        date: new Date().toLocaleDateString('es-ES'),
        score: ok,
        total,
        pct,
        nota10
      });
      if (state.simulacros.length > 10) state.simulacros.pop();
      saveState();
    }

    currentView = 'results';
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (pct >= 70) {
      sfxWhistle();
      launchConfetti(2200);
    }
  }

  function renderResults(container) {
    const ok = session.results.filter(r => r.correct).length;
    const total = session.questions.length;
    const pct = total ? Math.round((ok / total) * 100) : 0;
    const nota10 = ((ok / total) * 10).toFixed(1);
    const stars = pct >= 85 ? 3 : pct >= 65 ? 2 : pct >= 45 ? 1 : 0;
    const failed = session.results.filter(r => !r.correct);

    // Breakdown by professor & by party (if Especial Elecciones)
    const byProf = {};
    const byParty = {};
    for (const r of session.results) {
      const p = r.q.profesor;
      if (!byProf[p]) byProf[p] = { ok: 0, tot: 0 };
      byProf[p].tot++;
      if (r.correct) byProf[p].ok++;

      if (r.q.partido && PARTIES_META[r.q.partido]) {
        const pk = r.q.partido;
        if (!byParty[pk]) byParty[pk] = { ok: 0, tot: 0 };
        byParty[pk].tot++;
        if (r.correct) byParty[pk].ok++;
      }
    }

    const msg = pct >= 85
      ? '¡Brutal, Marta! Nivel matrícula de honor UV.'
      : pct >= 65
        ? '¡Muy bien! Vas súper encaminada hacia el aprobado.'
        : '¡Buen calentamiento! Los fallos ya están en tu Cuaderno para clavarlos a la próxima.';

    container.innerHTML = `
      <section class="score-hero">
        <div class="stars-row">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;opacity:0.85;">${esc(session.kicker)}</div>
        <div class="score-big">${ok}/${total}</div>
        <div style="font-size:15px;font-weight:700;opacity:0.95;">${pct}% de acierto · Nota: ${nota10} / 10</div>
        <p style="margin:10px 0 0;font-size:13.5px;opacity:0.9;">${msg}</p>
      </section>

      ${Object.keys(byParty).length > 0 ? `
        <section class="info-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">🗳️ Escrutinio por partido</h3>
          ${Object.entries(byParty).map(([pk, d]) => {
            const pm = PARTIES_META[pk];
            const pp = Math.round((d.ok / d.tot) * 100);
            return `
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="${pm.logo}" alt="${esc(pm.sigla)}" style="width:36px;height:36px;border-radius:9px;flex-shrink:0;" />
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:4px;">
                    <span>${esc(pm.nombre)}</span>
                    <span style="color:${pm.color};">${d.ok}/${d.tot} (${pp}%)</span>
                  </div>
                  <div class="mini-bar"><div class="mini-bar-fill" style="width:${pp}%;background:${pm.color};"></div></div>
                </div>
              </div>
            `;
          }).join('')}
        </section>
      ` : ''}

      ${Object.keys(byProf).length > 1 ? `
        <section class="info-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Desglose por profesor</h3>
          ${Object.entries(byProf).map(([prof, d]) => {
            const pp = Math.round((d.ok / d.tot) * 100);
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:4px;">
                  <span>${esc(prof)}</span>
                  <span style="color:var(--plum);">${d.ok}/${d.tot} (${pp}%)</span>
                </div>
                <div class="mini-bar"><div class="mini-bar-fill" style="width:${pp}%;"></div></div>
              </div>
            `;
          }).join('')}
        </section>
      ` : ''}

      <div style="display:flex;flex-direction:column;gap:10px;">
        ${failed.length ? `
          <button class="btn-primary" id="btn-retry-failed" type="button">
            🔁 Repasar solo los ${failed.length} fallos ahora
          </button>
        ` : ''}
        <button class="btn-secondary" id="btn-back-after-results" type="button">
          ${session.returnTo === 'vagon' ? `Volver al Vagón ${activeVagonNum} 🚆` : 'Volver al Mapa del Tren 🚆'}
        </button>
      </div>
    `;

    const retryBtn = document.getElementById('btn-retry-failed');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        sfxTap();
        startQuizSession({
          kicker: 'REPASO DE FALLOS',
          title: session.title,
          questions: failed.map(f => f.q),
          returnTo: session.returnTo,
          mode: 'study'
        });
      });
    }

    document.getElementById('btn-back-after-results').addEventListener('click', () => {
      sfxTap();
      const dest = session.returnTo;
      session = null;
      currentView = dest === 'vagon' ? 'vagon' : 'home';
      render();
    });
  }

  // =========================================================
  // EXTRAS ENGINE (RELÁMPAGO V/F, RADAR PLAZOS, CASO EXPRÉS)
  // =========================================================
  function startExtrasSession(tipo, items, vagonTitle) {
    const labels = {
      vf: '⚡ Relámpago V/F',
      plazo: '⏱️ Radar de Plazos',
      caso_expres: '⚖️ Caso Exprés'
    };
    session = {
      kicker: labels[tipo] || 'RETOS EXTRA',
      title: vagonTitle,
      tipo,
      items,
      index: 0,
      revealed: false,
      selected: null,
      score: 0,
      returnTo: 'vagon'
    };
    currentView = 'extras';
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderExtras(container) {
    if (!session || !session.items.length) {
      currentView = 'vagon';
      return render();
    }
    const entry = session.items[session.index];
    const it = entry.item;
    const total = session.items.length;
    const pct = Math.round(((session.index + (session.revealed ? 1 : 0)) / total) * 100);

    let bodyHtml = '';

    if (it.tipo === 'vf') {
      const isOk = session.revealed && session.selected === it.correcta;
      bodyHtml = `
        <article class="question-card">
          <span class="tag tag-diff-examen" style="align-self:flex-start;">⚡ ¿Verdadero o Falso?</span>
          <p class="q-text">${esc(it.afirmacion)}</p>
        </article>
        <div class="vf-buttons">
          <button class="vf-btn ${session.revealed ? (it.correcta === true ? 'correct' : session.selected === true ? 'wrong' : '') : ''}" data-vf="true" type="button" ${session.revealed ? 'disabled' : ''}>
            <span style="font-size:26px;">✅</span><span>VERDADERO</span>
          </button>
          <button class="vf-btn ${session.revealed ? (it.correcta === false ? 'correct' : session.selected === false ? 'wrong' : '') : ''}" data-vf="false" type="button" ${session.revealed ? 'disabled' : ''}>
            <span style="font-size:26px;">❌</span><span>FALSO</span>
          </button>
        </div>
        ${session.revealed ? `
          <section class="feedback-card ${isOk ? 'ok' : 'ko'}">
            <div class="feedback-title">${isOk ? '✅ ¡Clavado!' : `❌ Era ${it.correcta ? 'VERDADERO' : 'FALSO'}`}</div>
            <p class="feedback-body">${esc(it.explicacion)}</p>
            <span class="legal-pill">📜 ${esc(it.baseLegal)}</span>
          </section>
        ` : ''}
      `;
    } else if (it.tipo === 'plazo') {
      const isOk = session.revealed && session.selected === it.correcta;
      bodyHtml = `
        <article class="question-card">
          <span class="tag tag-tema" style="align-self:flex-start;">⏱️ Radar de Plazos y Mayorías</span>
          <p class="q-text">${esc(it.enunciado)}</p>
        </article>
        <div class="options-stack">
          ${it.opciones.map((opt, idx) => {
            let cls = 'option-btn';
            if (session.revealed) {
              if (idx === it.correcta) cls += ' correct';
              else if (idx === session.selected) cls += ' wrong';
              else cls += ' dimmed';
            }
            return `
              <button class="${cls}" data-plazo="${idx}" type="button" ${session.revealed ? 'disabled' : ''}>
                <span class="opt-letter">${LETTERS[idx]}</span>
                <span class="opt-text">${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${session.revealed ? `
          <section class="feedback-card ${isOk ? 'ok' : 'ko'}">
            <div class="feedback-title">${isOk ? '✅ ¡Cifra clavada!' : `❌ Respuesta correcta: ${LETTERS[it.correcta]}`}</div>
            <p class="feedback-body">${esc(it.explicacion)}</p>
            <span class="legal-pill">📜 ${esc(it.baseLegal)}</span>
          </section>
        ` : ''}
      `;
    } else {
      // caso_expres flashcard
      bodyHtml = `
        <article class="question-card">
          <span class="tag tag-diff-base" style="align-self:flex-start;">⚖️ Caso Exprés · Piensa como abogada</span>
          <p class="q-text" style="font-weight:500;">${esc(it.situacion)}</p>
          <p style="margin:0;font-weight:800;color:var(--plum);font-size:15px;">❓ ${esc(it.pregunta)}</p>
        </article>
        ${!session.revealed ? `
          <button class="btn-primary" id="btn-reveal-flash" type="button">👀 Descubrir solución de despacho</button>
        ` : `
          <section class="flashcard-answer">
            <div style="font-size:13px;font-weight:800;color:var(--plum);text-transform:uppercase;">✅ Respuesta Modelo</div>
            <p class="feedback-body">${esc(it.respuestaModelo)}</p>
            ${it.claveExamen ? `
              <div class="curiosity-box">
                <strong>🎯 Clave de Examen</strong>
                ${esc(it.claveExamen)}
              </div>
            ` : ''}
            <span class="legal-pill">📜 ${esc(it.baseLegal)}</span>
          </section>
        `}
      `;
    }

    container.innerHTML = `
      <div class="quiz-progress-header">
        <div class="quiz-meta-bar">
          <span class="quiz-counter">Reto ${session.index + 1} de ${total}</span>
          <span class="quiz-counter">${pct}%</span>
        </div>
        <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%;"></div></div>
      </div>
      ${bodyHtml}
      ${session.revealed ? `
        <button class="btn-primary" id="btn-next-extra" type="button">
          ${session.index + 1 < total ? 'Siguiente reto ➔' : '¡Completar retos del vagón! 🎉'}
        </button>
      ` : ''}
    `;

    // Listeners
    container.querySelectorAll('[data-vf]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.vf === 'true';
        session.selected = val;
        session.revealed = true;
        if (val === it.correcta) { session.score++; sfxCorrect(); } else { sfxWrong(); }
        state.extrasDone[entry.key] = true;
        saveState();
        render();
      });
    });

    container.querySelectorAll('[data-plazo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.plazo);
        session.selected = idx;
        session.revealed = true;
        if (idx === it.correcta) { session.score++; sfxCorrect(); } else { sfxWrong(); }
        state.extrasDone[entry.key] = true;
        saveState();
        render();
      });
    });

    const revBtn = document.getElementById('btn-reveal-flash');
    if (revBtn) {
      revBtn.addEventListener('click', () => {
        sfxCorrect();
        session.revealed = true;
        state.extrasDone[entry.key] = true;
        saveState();
        render();
      });
    }

    const nextBtn = document.getElementById('btn-next-extra');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        sfxTap();
        if (session.index + 1 < total) {
          session.index++;
          session.revealed = false;
          session.selected = null;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          launchConfetti(1600);
          sfxWhistle();
          session = null;
          currentView = 'vagon';
          render();
        }
      });
    }
  }

  // =========================================================
  // VICTORY SCREEN (ALACANT-TERMINAL)
  // =========================================================
  function renderVictory(container) {
    const g = getGlobalStats();
    container.innerHTML = `
      <section class="hero-card">
        <img src="./assets/estacion-alicante.jpg" alt="Alacant-Terminal" class="hero-img" />
        <div class="hero-badge" style="background:var(--green);">🎉 ¡PRÓXIMA PARADA ALCANZADA!</div>
        <div class="hero-overlay">
          <h2 class="hero-title">¡Bienvenida a Alacant-Terminal, Marta!</h2>
          <p class="hero-sub">El Renfe ha vuelto a rodar gracias a tu dominio del Civil y Mercantil.</p>
        </div>
      </section>

      <section class="marta-card" style="border-color:rgba(18,133,95,0.35);background:var(--green-soft);">
        <img src="./assets/marta-avatar.jpg" alt="Marta" class="marta-card-avatar" style="border-color:var(--green);" />
        <div class="marta-card-body">
          <div class="marta-card-name" style="color:var(--green);">Diploma del Viaje · Máster Abogacía UV</div>
          <p class="marta-card-msg">
            Has recorrido los 5 vagones con <strong>${g.correct} aciertos</strong> (${g.accuracy}% de precisión) y racha máxima de <strong>${state.bestStreak} 🔥</strong>. ¡Ese examen tipo test de la UV es tuyo!
          </p>
        </div>
      </section>

      <button class="btn-primary" id="btn-victory-home" type="button">Volver al Mapa del Tren 🚆</button>
    `;
    document.getElementById('btn-victory-home').addEventListener('click', () => {
      sfxTap();
      session = null;
      currentView = 'home';
      render();
    });
  }

  // =========================================================
  // TAB 2: SIMULACRO OFICIAL UV (40 PREGUNTAS PONDERADAS)
  // =========================================================
  function buildOfficialExam40() {
    // Ponderación realista inspirada en el examen oficial 5/12/2024:
    // Vagón 1 (Cardós Civil Patrimonial): 10 | Vagón 2 (Arrendamientos + Primo): 10
    // Vagón 3 (Familia Romero/Trelis + Herencia Duyos): 8 | Vagón 4 (Mercantil): 5 | Vagón 5 (Litigación): 7 -> Total 40
    const quotas = [
      { v: 1, n: 10 },
      { v: 2, n: 10 },
      { v: 3, n: 8 },
      { v: 4, n: 5 },
      { v: 5, n: 7 }
    ];
    let picked = [];
    for (const q of quotas) {
      const vg = getVagonData(q.v);
      if (vg) picked = picked.concat(shuffle(vg.preguntas).slice(0, q.n));
    }
    return picked;
  }

  function renderSimulacro(container) {
    const elec = DATA.elecciones;
    const elecQs = elec && elec.preguntas ? elec.preguntas : [];
    const partyOrder = ['psoe', 'pp', 'fox', 'frente', 'podiamos'];

    container.innerHTML = `
      <section class="hero-card">
        <img src="./assets/tren-renfe-parado.jpg" alt="Simulacro oficial UV" class="hero-img" />
        <div class="hero-badge">🎯 Formato Oficial UV</div>
        <div class="hero-overlay">
          <h2 class="hero-title">Simulacro Examen Final</h2>
          <p class="hero-sub">40 preguntas ponderadas según el claustro real de la UV</p>
        </div>
      </section>

      <section class="info-card">
        <h3 style="margin:0;font-family:var(--font-display);font-size:19px;">Simulacro Oficial UV</h3>
        <p style="margin:0;font-size:13.5px;color:var(--ink-muted);line-height:1.45;">
          Selecciona <strong>40 preguntas aleatorias</strong> respetando el peso real de cada profesor (Cardós, Romero Bella, Duyos, Primo, Sendra/Colomer, López Guardiola/Tortajada y Trelis), con desglose final de nota sobre 10.
        </p>
        <button class="btn-primary" id="btn-sim-timed" type="button">⏱️ Simulacro Oficial (40 preg. · 60 min)</button>
        <button class="btn-secondary" id="btn-sim-free" type="button">☕ Simulacro sin reloj (40 preg. a tu ritmo)</button>
        <button class="btn-secondary" id="btn-sim-express" type="button">⚡ Mini-Examen Exprés (20 preg. · igual que 5/12/2024)</button>
      </section>

      ${elecQs.length ? `
        <section class="hero-card" style="margin-top:4px;">
          <img src="./assets/elecciones-banner.svg" alt="Especial Elecciones" class="hero-img" />
          <div class="hero-badge" style="background:rgba(31,25,43,0.88);">🗳️ Boletín Extra · 40 Preguntas</div>
          <div class="hero-overlay">
            <h2 class="hero-title">Especial Elecciones</h2>
            <p class="hero-sub">PSOE · PP · FOX · Frente Estrecho · Podíamos — ¡Repartimos estopa a los 5 por igual!</p>
          </div>
        </section>

        <section class="info-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:19px;">🗳️ Boletín «Especial Elecciones» (40 preg.)</h3>
          <p style="margin:0;font-size:13px;color:var(--ink-muted);line-height:1.45;">
            <strong>40 preguntas inéditas</strong> de nivel examen UV (8 de cada bloque y 8 por partido, 10/10/10/10 sin sesgos) parodiando casos de corrupción y polémicas de todos los partidos. ¡Pulsa un logo para jugar solo sus 8 preguntas o dale al boletín completo!
          </p>
          <div class="party-strip">
            ${partyOrder.map(pk => {
              const pm = PARTIES_META[pk];
              return `
                <button class="party-mini-btn" data-party="${pk}" type="button" style="border-color:${pm.color}33;">
                  <img src="${pm.logo}" alt="${esc(pm.sigla)}" class="party-mini-logo" />
                  <span class="party-mini-name">${esc(pm.sigla)}</span>
                </button>
              `;
            }).join('')}
          </div>
          <button class="btn-primary" id="btn-elec-all" type="button" style="background:linear-gradient(135deg,#D71920,#0066B3 52%,#6B2D91);">
            🗳️ Jugar Especial Elecciones (40 preguntas)
          </button>
          <button class="btn-secondary" id="btn-elec-timed" type="button">
            ⏱️ Especial Elecciones con reloj (40 preg. · 60 min)
          </button>
        </section>
      ` : ''}

      ${state.simulacros.length ? `
        <section class="info-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Historial de simulacros</h3>
          ${state.simulacros.map(s => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border-radius:12px;background:var(--bg-soft);font-size:13px;">
              <span>📅 ${esc(s.date)} ${s.label ? `· ${esc(s.label)} ` : ''}· ${s.score}/${s.total}</span>
              <strong style="color:${s.pct >= 50 ? 'var(--green)' : 'var(--red)'};">Nota ${s.nota10} (${s.pct}%)</strong>
            </div>
          `).join('')}
        </section>
      ` : ''}
    `;

    document.getElementById('btn-sim-timed').addEventListener('click', () => {
      sfxTap();
      startQuizSession({
        kicker: 'SIMULACRO OFICIAL UV',
        title: '40 preguntas · 60 min',
        questions: buildOfficialExam40(),
        returnTo: 'home',
        mode: 'simulacro',
        seconds: 60 * 60
      });
    });

    document.getElementById('btn-sim-free').addEventListener('click', () => {
      sfxTap();
      startQuizSession({
        kicker: 'SIMULACRO SIN RELOJ',
        title: '40 preguntas oficiales',
        questions: buildOfficialExam40(),
        returnTo: 'home',
        mode: 'simulacro'
      });
    });

    document.getElementById('btn-sim-express').addEventListener('click', () => {
      sfxTap();
      startQuizSession({
        kicker: 'MINI-EXAMEN EXPRÉS',
        title: '20 preguntas · Formato UV',
        questions: buildOfficialExam40().slice(0, 20),
        returnTo: 'home',
        mode: 'simulacro'
      });
    });

    const elecAllBtn = document.getElementById('btn-elec-all');
    if (elecAllBtn) {
      elecAllBtn.addEventListener('click', () => {
        sfxWhistle();
        startQuizSession({
          kicker: '🗳️ ESPECIAL ELECCIONES',
          title: '40 preguntas · 5 partidos',
          questions: elecQs,
          returnTo: 'home',
          mode: 'simulacro'
        });
      });
    }

    const elecTimedBtn = document.getElementById('btn-elec-timed');
    if (elecTimedBtn) {
      elecTimedBtn.addEventListener('click', () => {
        sfxWhistle();
        startQuizSession({
          kicker: '🗳️ ESPECIAL ELECCIONES',
          title: '40 preguntas · 60 min',
          questions: shuffle(elecQs),
          returnTo: 'home',
          mode: 'simulacro',
          seconds: 60 * 60
        });
      });
    }

    container.querySelectorAll('.party-mini-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sfxTap();
        const pk = btn.dataset.party;
        const pm = PARTIES_META[pk];
        const subset = elecQs.filter(q => q.partido === pk);
        startQuizSession({
          kicker: `🗳️ PAPELETA ${pm.sigla}`,
          title: pm.nombre,
          questions: subset,
          returnTo: 'home',
          mode: 'study'
        });
      });
    });
  }

  // =========================================================
  // TAB 3: CUADERNO DE MARTA (FALLOS, GUARDADAS, BOE, PROFESORES)
  // =========================================================
  function renderCuaderno(container) {
    const combinedQs = DATA.allQuestions.concat((DATA.elecciones && DATA.elecciones.preguntas) || []);
    const failedQs = combinedQs.filter(q => state.wrongPool.includes(q.id));
    const starredQs = combinedQs.filter(q => state.starred.includes(q.id));

    let contentHtml = '';
    if (cuadernoSubtab === 'fallos') {
      contentHtml = failedQs.length
        ? `
          <section class="info-card">
            <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Bolsa de fallos (${failedQs.length})</h3>
            <p style="margin:0;font-size:13px;color:var(--ink-muted);">Cuando aciertes una pregunta de esta bolsa, desaparecerá automáticamente. ¡A dejarla a cero!</p>
            <button class="btn-primary" id="btn-drill-wrong" type="button">🔥 Practicar mis ${failedQs.length} fallos</button>
          </section>
          ${failedQs.slice(0, 25).map(q => `
            <div class="prof-bias-card">
              <div class="prof-bias-head">
                <span class="tag tag-tema">${esc(q.id)} · ${esc(q.tema)}</span>
                <span class="tag tag-prof">Vagón ${q.vagon}</span>
              </div>
              <p class="prof-tips" style="font-weight:700;margin-bottom:6px;">${esc(q.pregunta)}</p>
              <p class="prof-tips" style="color:var(--green);font-weight:700;">✓ ${esc(q.opciones[q.correcta])}</p>
              <p class="prof-role" style="margin-top:4px;">📜 ${esc(q.baseLegal)}</p>
            </div>
          `).join('')}
        `
        : `
          <section class="info-card" style="text-align:center;padding:28px 18px;">
            <div style="font-size:38px;">✨</div>
            <h3 style="margin:0;font-family:var(--font-display);">¡Cero fallos pendientes!</h3>
            <p style="margin:0;font-size:13.5px;color:var(--ink-muted);">Todas las preguntas que falles se guardarán aquí automáticamente para repasarlas hasta dominarlas.</p>
          </section>
        `;
    } else if (cuadernoSubtab === 'guardadas') {
      contentHtml = starredQs.length
        ? `
          <section class="info-card">
            <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Favoritas de Marta (${starredQs.length})</h3>
            <button class="btn-primary" id="btn-drill-starred" type="button">⭐ Practicar mis ${starredQs.length} favoritas</button>
          </section>
          ${starredQs.map(q => `
            <div class="prof-bias-card">
              <div class="prof-bias-head">
                <span class="tag tag-tema">${esc(q.id)} · ${esc(q.tema)}</span>
                <span class="tag tag-prof">${esc(q.profesor)}</span>
              </div>
              <p class="prof-tips" style="font-weight:700;margin-bottom:6px;">${esc(q.pregunta)}</p>
              <p class="prof-tips" style="color:var(--green);font-weight:700;">✓ ${esc(q.opciones[q.correcta])}</p>
              <p class="prof-role" style="margin-top:4px;">${esc(q.explicacion)}</p>
            </div>
          `).join('')}
        `
        : `
          <section class="info-card" style="text-align:center;padding:28px 18px;">
            <div style="font-size:38px;">⭐</div>
            <h3 style="margin:0;font-family:var(--font-display);">Aún no tienes favoritas</h3>
            <p style="margin:0;font-size:13.5px;color:var(--ink-muted);">Pulsa la estrella ☆ en cualquier pregunta del test para guardarla aquí y repasarla antes del examen.</p>
          </section>
        `;
    } else if (cuadernoSubtab === 'leyes') {
      contentHtml = `
        <section class="info-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Acceso rápido al BOE consolidado</h3>
          <p style="margin:0;font-size:12.5px;color:var(--ink-muted);">Pulsa cualquier norma para abrir directamente la versión vigente actualizada en <strong>boe.es</strong>.</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${LAWS_BOE.map(l => `
              <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="law-link-card">
                <div>
                  <div style="font-size:13.5px;font-weight:800;color:var(--plum);">${esc(l.sigla)} · <span style="color:var(--ink);">${esc(l.nombre)}</span></div>
                  <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">${esc(l.desc)}</div>
                </div>
                <span style="font-size:16px;flex-shrink:0;">↗</span>
              </a>
            `).join('')}
          </div>
        </section>
      `;
    } else {
      contentHtml = `
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${PROFESSORS_CHEATSHEET.map(p => `
            <article class="prof-bias-card">
              <div class="prof-bias-head">
                <span class="prof-name">${esc(p.name)}</span>
                <span class="prof-weight">${esc(p.weight)}</span>
              </div>
              <p class="prof-role">${esc(p.role)}</p>
              <p class="prof-tips">${esc(p.tips)}</p>
            </article>
          `).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Cuaderno de Marta</h2>
      </div>
      <div class="subtabs">
        <button class="subtab ${cuadernoSubtab === 'fallos' ? 'active' : ''}" data-sub="fallos" type="button">❌ Fallos (${failedQs.length})</button>
        <button class="subtab ${cuadernoSubtab === 'guardadas' ? 'active' : ''}" data-sub="guardadas" type="button">⭐ Favoritas (${starredQs.length})</button>
        <button class="subtab ${cuadernoSubtab === 'profesores' ? 'active' : ''}" data-sub="profesores" type="button">👩‍🏫 Profes y Sesgos</button>
        <button class="subtab ${cuadernoSubtab === 'leyes' ? 'active' : ''}" data-sub="leyes" type="button">📜 Leyes BOE</button>
      </div>
      ${contentHtml}
    `;

    container.querySelectorAll('.subtab').forEach(btn => {
      btn.addEventListener('click', () => {
        sfxTap();
        cuadernoSubtab = btn.dataset.sub;
        render();
      });
    });

    const drillWrong = document.getElementById('btn-drill-wrong');
    if (drillWrong) {
      drillWrong.addEventListener('click', () => {
        sfxTap();
        startQuizSession({
          kicker: 'CUADERNO · FALLOS',
          title: 'Repaso de fallos',
          questions: shuffle(failedQs),
          returnTo: 'home',
          mode: 'study'
        });
      });
    }

    const drillStar = document.getElementById('btn-drill-starred');
    if (drillStar) {
      drillStar.addEventListener('click', () => {
        sfxTap();
        startQuizSession({
          kicker: 'CUADERNO · FAVORITAS',
          title: 'Preguntas guardadas',
          questions: starredQs,
          returnTo: 'home',
          mode: 'study'
        });
      });
    }
  }

  // =========================================================
  // TAB 4: PROGRESO Y ESTADÍSTICAS
  // =========================================================
  function renderProgreso(container) {
    const g = getGlobalStats();
    container.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Progreso de Marta</h2>
      </div>

      <section class="marta-card">
        <img src="./assets/marta-avatar.jpg" alt="Marta" class="marta-card-avatar" />
        <div class="marta-card-body">
          <div class="marta-card-name">Estado del Billete Renfe</div>
          <p class="marta-card-msg">
            <strong>${g.correct}</strong> aciertos de <strong>${g.answered}</strong> respondidas · Mejor racha: <strong>${state.bestStreak} 🔥</strong>
          </p>
        </div>
      </section>

      <div class="stats-grid">
        <div class="stat-tile">
          <div class="stat-num">${g.progressPct}%</div>
          <div class="stat-lbl">Temario visto</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${g.accuracy}%</div>
          <div class="stat-lbl">Precisión</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${g.extrasDone}/${g.extrasTotal}</div>
          <div class="stat-lbl">Retos extra</div>
        </div>
      </div>

      <section class="info-card">
        <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Dominio por Vagón</h3>
        ${VAGON_META.map(m => {
          const st = getVagonStats(m.num);
          return `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:4px;">
                <span>Vagón ${m.num} · ${esc(m.shortTitle)}</span>
                <span style="color:var(--plum);">${st.correct}/${st.total} (${st.pct}%)</span>
              </div>
              <div class="mini-bar"><div class="mini-bar-fill" style="width:${st.pct}%;"></div></div>
            </div>
          `;
        }).join('')}
      </section>

      <section class="info-card">
        <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Perfil y sincronización en la nube</h3>
        ${currentUser ? `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;background:var(--green-soft);font-size:13px;">
            <span>👤 Usuario: <strong>${esc(CLOUD ? CLOUD.extractDisplayName(currentUser) : '')}</strong></span>
            <span style="font-weight:800;color:#0B6647;">${syncStatus === 'syncing' ? '☁️ Guardando…' : syncStatus === 'error' ? '⚠️ Reintentar' : '☁️ Sincronizado'}</span>
          </div>
          <button class="btn-secondary" id="btn-force-sync" type="button">🔄 Sincronizar ahora con la nube</button>
          <button class="btn-secondary" id="btn-logout" type="button">🚪 Cerrar sesión / Cambiar de usuario</button>
        ` : `
          <p style="margin:0;font-size:13px;color:var(--ink-muted);line-height:1.45;">
            Estás jugando en <strong>modo local</strong> (solo este navegador). Inicia sesión o crea tu usuario para guardar tu partida en la nube y no perderla nunca en Safari.
          </p>
          <button class="btn-primary" id="btn-open-auth" type="button">☁️ Iniciar sesión o crear cuenta</button>
        `}
      </section>

      <section class="info-card">
        <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Ajustes</h3>
        <button class="btn-secondary" id="btn-reset-progress" type="button" style="color:var(--red);border-color:rgba(209,52,71,0.3);">
          🗑️ Reiniciar todo mi progreso
        </button>
      </section>
    `;

    const syncBtn = document.getElementById('btn-force-sync');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        sfxTap();
        if (currentUser && CLOUD) {
          syncStatus = 'syncing';
          updateSyncPill();
          try {
            const cloudRow = await CLOUD.loadCloudProgress(currentUser.id);
            if (cloudRow && cloudRow.state && Object.keys(cloudRow.state).length > 0) {
              state = mergeStates(cloudRow.state, state);
              try { localStorage.setItem(storageKeyForUser(currentUser), JSON.stringify(state)); } catch (e) {}
            }
          } catch (e) {}
        }
        await flushCloudSave();
        render();
      });
    }

    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        sfxTap();
        await flushCloudSave();
        if (CLOUD) await CLOUD.signOut();
        currentUser = null;
        syncStatus = 'local';
        state = loadState(null);
        render();
        showAuthModal('login', true);
      });
    }

    const openAuthBtn = document.getElementById('btn-open-auth');
    if (openAuthBtn) {
      openAuthBtn.addEventListener('click', () => {
        sfxTap();
        showAuthModal('signup', true);
      });
    }

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (confirm('¿Seguro que quieres borrar TODO tu progreso (respuestas del tren, rachas, simulacros y también tu partida del Modo Caso)?')) {
        state = defaultState();
        state.seenIntro = true;
        state.resetAt = Date.now();
        saveState(true);
        render();
      }
    });
  }

  // =========================================================
  // MASTER RENDER DISPATCHER
  // =========================================================
  function render() {
    updateChrome();
    const container = document.getElementById('main-view');
    if (currentView === 'vagon') {
      renderVagonDetail(container);
    } else if (currentView === 'quiz') {
      renderQuiz(container);
    } else if (currentView === 'extras') {
      renderExtras(container);
    } else if (currentView === 'results') {
      renderResults(container);
    } else if (currentView === 'victory') {
      renderVictory(container);
    } else {
      if (currentTab === 'viaje') renderViaje(container);
      else if (currentTab === 'simulacro') renderSimulacro(container);
      else if (currentTab === 'caso' && window.CASE_ENGINE) {
        window.CASE_ENGINE.render(container, {
          state,
          saveState: () => saveState(),
          sfxTap,
          sfxCorrect,
          sfxWrong,
          launchConfetti,
          isSoundOn: () => !!state.sound
        });
      }
      else if (currentTab === 'cuaderno') renderCuaderno(container);
      else renderProgreso(container);
    }
  }

  // =========================================================
  // INIT
  // =========================================================
  async function init() {
    document.getElementById('sound-toggle').addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      if (state.sound) sfxTap();
      updateChrome();
    });

    const acctPill = document.getElementById('account-pill');
    if (acctPill) {
      acctPill.addEventListener('click', () => {
        sfxTap();
        if (currentUser) {
          clearTimer();
          session = null;
          currentTab = 'progreso';
          currentView = 'home';
          render();
        } else {
          showAuthModal('login', true);
        }
      });
    }

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        sfxTap();
        if (window.CASE_ENGINE) window.CASE_ENGINE.stopAudio();
        clearTimer();
        session = null;
        currentTab = btn.dataset.tab;
        currentView = 'home';
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });

    // Flush pending cloud save cleanly when iOS Safari backgrounds the tab
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && cloudSaveTimer) flushCloudSave();
    });
    window.addEventListener('pagehide', () => {
      if (cloudSaveTimer) flushCloudSave();
    });

    render();

    // Restore cloud session if already logged in; otherwise offer login/signup modal
    if (CLOUD && CLOUD.isAvailable()) {
      const existingUser = await CLOUD.getSessionUser();
      if (existingUser) {
        await activateCloudUser(existingUser, null);
        render();
        if (!state.seenIntro) showStoryModal(1);
      } else if (!guestDismissedAuth) {
        showAuthModal('login', false);
      }
    } else if (!state.seenIntro) {
      showStoryModal(1);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
