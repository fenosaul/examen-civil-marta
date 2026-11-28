/* =====================================================================
   MODO CASO · DATA: "EL EXPEDIENTE DE VILLA MIRALLES"
   Thriller Jurídico Interactivo (45-60 min) · Práctica Civil y Mercantil UV
   ===================================================================== */
window.CASE_DATA = (function () {
  'use strict';

  const CHARACTERS = {
    marta: {
      id: 'marta',
      name: 'Marta',
      role: 'Abogada defensora · ICAV (Russafa, València)',
      img: './assets/marta-avatar.jpg',
      bio: 'Recién colegiada en València con raíces en Alacant. Su primer gran litigio civil-societario.'
    },
    clara: {
      id: 'clara',
      name: 'Clara Miralles Bellver',
      role: 'Tu clienta · Nieta de Doña Consuelo (Restauradora en Altea)',
      img: './assets/caso/ret-clara.jpg',
      bio: 'Heredera testamentaria de Villa Miralles. Sensible e inteligente, pero guarda secretos que pueden hundir su propia defensa.'
    },
    alvaro: {
      id: 'alvaro',
      name: 'Álvaro Miralles Gascó',
      role: 'Hijo mayor · CEO de Cítricos y Fincas Miralles, S.L.',
      img: './assets/caso/ret-alvaro.jpg',
      bio: 'Ejecutivo carismático de la calle Colón. Asegura que vende la finca costera para salvar 200 nóminas.'
    },
    ines: {
      id: 'ines',
      name: 'Inés Benavent',
      role: 'Directora financiera · Cítricos y Fincas Miralles, S.L.',
      img: './assets/caso/ret-ines.jpg',
      bio: 'Discreta, calculadora y metódica. Lleva quince años en la sombra moviendo los números y actas de la familia.'
    },
    beatriz: {
      id: 'beatriz',
      name: 'Beatriz «Bea» Valls Roca',
      role: 'Abogada rival · Despacho de élite en Calle Colón',
      img: './assets/caso/ret-beatriz.jpg',
      bio: 'Letrada implacable, exalumna de Doña Amparo y expareja de Héctor hace quince años. No tolera que sus clientes le mientan.'
    },
    mateu: {
      id: 'mateu',
      name: 'Mateu Llopis',
      role: 'Chófer y jardinero mayor · Villa Miralles (El Campello)',
      img: './assets/caso/ret-mateu.jpg',
      bio: 'Cuarenta años cuidando los naranjos y el invernadero. Fue el compañero discreto y leal de Doña Consuelo.'
    },
    hector: {
      id: 'hector',
      name: 'Héctor Miralles Gascó',
      role: 'Hermano menor desterrado · Bar El Fondillón (El Carme)',
      img: './assets/caso/ret-hector.jpg',
      bio: 'Expulsado de la empresa familiar hace doce años tras un escándalo contable. Expareja de Beatriz Valls.'
    },
    amparo: {
      id: 'amparo',
      name: 'Doña Amparo Seguí Pons',
      role: 'Magistrada · Sala 4, Ciutat de la Justícia de València',
      img: './assets/caso/ret-amparo.jpg',
      bio: 'Veterana temida y admirada. Tres toques de su lápiz hexagonal verde significan «al grano y con la ley en la mano».'
    },
    pau: {
      id: 'pau',
      name: 'Pau Navarro',
      role: 'Pasante de Marta · Hijo de impresor (Russafa)',
      img: './assets/caso/ret-pau.jpg',
      bio: 'Rápido, entusiasta y rey de los archivos físicos. Su olfato técnico y su brújula ética son vitales para Marta.'
    }
  };

  const SCENES = {
    despachoDia: { img: './assets/caso/escena-despacho-dia.jpg', loc: '📍 Despacho de Marta · Barrio de Russafa, València' },
    villa: { img: './assets/caso/escena-villa-miralles.jpg', loc: '📍 Villa Miralles · Cabo de las Huertas / Altea (Alacant)' },
    colon: { img: './assets/caso/escena-calle-colon.jpg', loc: '📍 Sede Cítricos Miralles · Calle Colón, València' },
    carme: { img: './assets/caso/escena-bar-carme.jpg', loc: '📍 Bar El Fondillón · Barrio del Carme, València' },
    invernadero: { img: './assets/caso/escena-invernadero.jpg', loc: '📍 Invernadero de Villa Miralles · El Campello / Altea' },
    despachoNoche: { img: './assets/caso/escena-despacho-noche.jpg', loc: '📍 Despacho de Marta (01:20h) · Russafa, València' },
    justicia: { img: './assets/caso/escena-ciudad-justicia.jpg', loc: '📍 Sala 4 · Ciutat de la Justícia (Av. Prof. López Piñero 14, València)' },
    epilogo: { img: './assets/caso/escena-epilogo-atardecer.jpg', loc: '📍 Acantilado de Villa Miralles · Alacant al atardecer' }
  };

  const AUDIOS = {
    clara: {
      id: 'clara',
      title: '🎙️ Nota de voz de Clara (Altea · 08:14)',
      speaker: 'clara',
      src: './assets/caso/audio/audio-01-clara.mp3?v=es2',
      transcript: '«Hola Marta, perdona que te mande un audio tan rápido, estoy en Villa Miralles en Altea y necesito tu ayuda. Hace tres semanas que falleció mi abuela Consuelo y hoy mi tío Álvaro ha aparecido con un contrato para vender todo el acantilado en setenta y dos horas a una sociedad que nadie conoce, Brisa Levantina. Dice que si no firmo, me arruinan. Por favor, nos vemos en tu despacho de Russafa esta mañana.»'
    },
    pau: {
      id: 'pau',
      title: '🎙️ Nota de voz de Pau (Imprenta Russafa · 11:05)',
      speaker: 'pau',
      src: './assets/caso/audio/audio-02-pau.mp3?v=es2',
      transcript: '«¡Marta, escucha esto! He pasado por la imprenta de mi padre en Russafa y me acaban de soltar dos bombas. Primera: el Registro Mercantil de Alicante confirma que Brisa Levantina otorgó escritura hace catorce meses y todavía no se ha inscrito. Segunda: un testigo de Álvaro jura que al salir de la Ciudad de la Justicia en Valencia cruzó la acera y en dos minutos estaba comiendo frente al mar en La Pepica. ¡Mira un mapa, Marta, ahí hay gato encerrado!»'
    },
    alvaro: {
      id: 'alvaro',
      title: '🎙️ Buzón de voz de Álvaro Miralles (Calle Colón · 13:42)',
      speaker: 'alvaro',
      src: './assets/caso/audio/audio-03-alvaro.mp3?v=es2',
      transcript: '«Marta, te dejo este mensaje de cortesía antes de que cometas un error de principiante. Yo no quiero destruir el legado de mi madre, quiero salvar doscientas nóminas. Y sobre la salud mental de Consuelo, te recuerdo que el veinte de marzo de dos mil veinticuatro estuvimos juntos viendo la Mascletà de las dos de la tarde en la Plaza del Ayuntamiento de Valencia y ella estaba lúcida y de acuerdo con reestructurar la finca. Piénsalo bien antes de ir al juzgado.»'
    },
    hector: {
      id: 'hector',
      title: '🎙️ Mensaje de voz de Héctor (Bar El Fondillón · 17:18)',
      speaker: 'hector',
      src: './assets/caso/audio/audio-04-hector.mp3?v=es2',
      transcript: '«Así que eres la abogada nueva de mi sobrina Clara. Pásate por mi bar del Carme cuando quieras, Marta. En esta familia, si dices la verdad a la hora del arroz, te cambian la cerradura. Pero yo todavía guardo la servilleta firmada en La Pepica hace doce años... y sé perfectamente cómo juega Beatriz Valls cuando cree que tiene la partida ganada.»'
    },
    ines: {
      id: 'ines',
      title: '📞 Grabación filtrada · Llamada de Inés Benavent (20:51)',
      speaker: 'ines',
      src: './assets/caso/audio/audio-05-ines.mp3?v=es2',
      transcript: '«Escúchame bien, que solo tengo treinta segundos antes de volver a la junta. Álvaro no tiene ni idea de que el fondo inversor me ha prometido la dirección del complejo hotelero cuando firmemos el traspaso del acantilado. La chica de Altea ya está atada con el recibo en blanco, el jardinero del invernadero no abrirá la boca tras enseñarle el recibo de la autopista, y la abogada de la calle Colón solo ve los papeles que yo le pongo en la carpeta. El viernes cerramos.»'
    },
    mateu: {
      id: 'mateu',
      title: '🎙️ Confesión de Mateu Llopis (El Campello · 19:10)',
      speaker: 'mateu',
      src: './assets/caso/audio/audio-06-mateu.mp3?v=es2',
      transcript: '«Señorita Marta, si me pregunta con respeto por Doña Consuelo, le diré la verdad aunque me cueste la casita de El Campello. El veinte de septiembre la señora descubrió que alguien usaba sus albaranes firmados en blanco. Se enfadó tanto que estampó su famosa pluma de tinta verde contra la mesa de mármol del invernadero y la partió en dos. Desde aquel día, ni una sola firma suya volvió a ser en tinta verde; todo lo escribió en negro.»'
    },
    amparo: {
      id: 'amparo',
      title: '⚖️ Apertura de Vista · Magistrada Doña Amparo (Sala 4)',
      speaker: 'amparo',
      src: './assets/caso/audio/audio-07-amparo.mp3?v=es2',
      transcript: '«Silencio en la sala cuarta de la Ciudad de la Justicia de Valencia. Letrada, este tribunal no juzga melodramas familiares sino hechos probados y derecho vigente. Si sostiene que existe fraude documental y simulación societaria, demuéstrelo con el expediente en la mano y con absoluta técnica procesal. Tiene usted la palabra.»'
    }
  };

  const EVIDENCE = {
    ev_fotocopia: {
      id: 'ev_fotocopia',
      icon: '📄',
      title: 'Fotocopia del contrato del 14/09',
      tag: 'Acto I · Civil',
      summary: 'Supuesta venta privada del acantilado de Villa Miralles a Brisa Levantina por 1,8 M€ (valor real: 14 M€). Últimas líneas muy apretadas sobre firma en tinta verde.'
    },
    ev_testamento: {
      id: 'ev_testamento',
      icon: '📜',
      title: 'Testamento abierto de Doña Consuelo',
      tag: 'Acto I · Sucesiones',
      summary: 'Instituye a Clara heredera universal de Villa Miralles y de las participaciones patrimoniales (art. 14 LH: heredero único no requiere partición notarial).'
    },
    ev_irregular: {
      id: 'ev_irregular',
      icon: '🏢',
      title: 'Nota del Registro Mercantil de Alacant',
      tag: 'Acto II · art. 39 LSC',
      summary: 'Brisa Levantina, S.L. otorgó escritura hace 14 meses y nunca se inscribió → sociedad devenida irregular (>1 año): responsabilidad personal, solidaria e ilimitada de sus socios.'
    },
    ev_recibo45: {
      id: 'ev_recibo45',
      icon: '🧾',
      title: 'Recibo en blanco de 45.000 € (Taller de Clara)',
      tag: 'Acto II · B2B LCGC',
      summary: 'Préstamo profesional (B2B → LCGC, no TRLGDCU) firmado por Clara con fecha en blanco. Inés añadió fecha posterior para acusarla de deslealtad.'
    },
    ev_ticket_ap7: {
      id: 'ev_ticket_ap7',
      icon: '🛣️',
      title: 'Ticket de «Peaje AP-7» (14/09/2024)',
      tag: '🔍 OSINT Real · AP-7',
      summary: 'Ticket aportado por Inés de «14,85 € Peaje AP-7 Altea-València (14/09/2024)». ¡IMPOSIBLE! La AP-7 es gratuita desde el 1 de enero de 2020.'
    },
    ev_pepica_map: {
      id: 'ev_pepica_map',
      icon: '🗺️',
      title: 'Coartada geográfica de La Pepica',
      tag: '🔍 OSINT Real · Maps',
      summary: 'Un testigo afirma caminar 2 min de la Ciutat de la Justícia (Av. López Piñero 14) a La Pepica (Malvarrosa). En realidad son ~4,5 km (>50 min andando).'
    },
    ev_mascleta: {
      id: 'ev_mascleta',
      icon: '🧨',
      title: 'Coartada de la Mascletà del 20 de marzo',
      tag: '🔍 OSINT Real · Fallas',
      summary: 'En su audio, Álvaro sitúa a Consuelo en «la Mascletà del 20 de marzo de 2024». ¡Las Fallas acaban el 19 de marzo con la Cremà: el 20 no hay Mascletà!'
    },
    ev_servilleta: {
      id: 'ev_servilleta',
      icon: '🍷',
      title: 'Servilleta firmada en La Pepica (Pacto Parasocial)',
      tag: 'Acto II · art. 29 LSC',
      summary: 'Pacto de socios firmado por Consuelo hace 12 años. Inoponible frente a la sociedad (STS 103/2016), pero demuestra el fraude antiguo de Álvaro y el conflicto de interés.'
    },
    ev_cuaderno_pluma: {
      id: 'ev_cuaderno_pluma',
      icon: '🖋️',
      title: 'Cuaderno del Invernadero + Pluma verde rota (20/09)',
      tag: 'Acto II · PRUEBA ESTRELLA',
      summary: 'El 20 de septiembre Consuelo rompió su pluma de tinta verde contra el mármol ante Mateu. Toda escritura suya desde el 21/09 es exclusivamente en TINTA NEGRA.'
    },
    ev_reverso: {
      id: 'ev_reverso',
      icon: '🔦',
      title: 'Reverso al trasluz del contrato original (14/09)',
      tag: 'Acto III · LCRJA + 160.f LSC',
      summary: 'En el reverso del original sobrevive el sello blanqueado de un albarán citrícola per arrovat de agosto (Ley 3/2013): el texto fue impreso sobre una firma en blanco.'
    },
    ev_llamada_ines: {
      id: 'ev_llamada_ines',
      icon: '📞',
      title: 'Llamada filtrada de Inés Benavent',
      tag: 'Acto IV · art. 287 LEC',
      summary: 'Inés confiesa negociar el resort a espaldas de Álvaro y Beatriz. Al no ser prueba lícita directa en sala sin consentimiento, sirve como fuente para forzar confesión y prueba lícita.'
    },
    ev_carpeta_negra: {
      id: 'ev_carpeta_negra',
      icon: '✉️',
      title: 'Carta lacrada en TINTA NEGRA (última noche)',
      tag: 'Acto V · art. 270 LEC',
      summary: 'Escrita por Consuelo en tinta negra horas antes de morir: pide perdón a Héctor y explica que dejó Villa Miralles a Clara como cebo para desenmascarar al ladrón interno.'
    }
  };

  // =====================================================================
  // LINEAR + BRANCHING STEPS ACROSS 5 ACTS (~45-60 MIN FULL EXPERIENCE)
  // Step types:
  //  - 'story'     : Rich illustrated scene, optional audio, optional OSINT real-world check, dialogue choices or continue
  //  - 'decision'  : Deep legal / tactical decision (4 choices, immediate professor-grade feedback + audit log)
  //  - 'lightbox'  : "La Mesa de Luz" — Interactive forensic document with clickable hotspots (+ optional backlit flip!)
  //  - 'agenda'    : Act II interactive map of 5 real locations (València-Alacant) with 4 time slots
  //  - 'corkboard' : Act III interactive "El Corcho del Despacho" connecting 3 truth slots [ ? ]
  //  - 'cross'     : Ace Attorney style testimony (Press / ¡OBJECIÓN! with evidence picker)
  //  - 'closing'   : Act V Interactive 3-Pillar Closing Argument builder
  //  - 'ending'    : Computes 1 of 5 endings (S/A/B/C/D) + full Autopsia Jurídica & Act Rewind
  // =====================================================================

  const ACT2_LOCATIONS = {
    russafa: {
      id: 'russafa',
      title: 'Imprenta del padre de Pau (Russafa)',
      subtitle: 'Nota del Registro Mercantil de Alacant + análisis forense del recibo de Clara y un extraño ticket de autopista.',
      img: './assets/caso/escena-despacho-dia.jpg',
      badge: '🏛️ Mercantil + Mesa de Luz #1',
      audio: 'pau',
      speaker: 'pau',
      intro: [
        'Pau te espera entre bobinas de papel en la vieja imprenta de Russafa, agitando dos folios manchados de café y una lupa de cuentahílos.',
        '«Marta, esto es dinamita pura. Primero escucha la nota de voz que te dejé hace diez minutos, y luego mira el <span class="caso-hl-law">Registro Mercantil de Alacant</span>: <span class="caso-hl-clue">Brisa Levantina, S.L.</span> otorgó escritura de constitución hace <strong>14 meses</strong>… ¡y jamás llegó a inscribirse!»'
      ],
      evidenceGrant: ['ev_irregular'],
      legalQuestion: {
        auditId: 'q_irregular',
        act: 2,
        title: 'Régimen de Brisa Levantina (14 meses sin inscribir)',
        prof: 'J. L. López Guardiola / P. Tortajada (Q19 examen real UV)',
        law: 'Art. 39 LSC · Art. 127 CCom',
        prompt: 'Brisa Levantina, S.L. lleva 14 meses operando tras su escritura sin haberse inscrito en el Registro Mercantil. ¿Cuál es su calificación jurídica y quién responde de sus actos?',
        options: [
          {
            text: 'Sigue siendo una sociedad en formación y solo responde el patrimonio social hasta que un juez declare su nulidad.',
            correct: false,
            cred: -10,
            bal: -8,
            fb: '¡Error típico de examen! La fase de «sociedad en formación» dura como máximo 1 año (o hasta verificarse la voluntad de no inscribir). Al superar 1 año sin inscribirse, el régimen cambia radicalmente.'
          },
          {
            text: 'Es una sociedad devenida irregular (más de 1 año sin inscribir): se le aplican normas de sociedad colectiva y sus socios responden personal, solidaria e ilimitadamente.',
            correct: true,
            cred: +12,
            bal: +10,
            fb: '¡Clavado! Ex art. 39 LSC, transcurrido 1 año desde el otorgamiento de la escritura sin solicitar la inscripción, la sociedad deviene irregular: si su objeto es mercantil aplica el régimen de la sociedad colectiva, respondiendo sus socios ocultos personal, solidaria e ilimitadamente.'
          },
          {
            text: 'El contrato de compraventa es automáticamente válido porque el Registro Mercantil tiene efectos meramente declarativos para una S.L.',
            correct: false,
            cred: -10,
            bal: -8,
            fb: 'Falso: la inscripción de la S.L. en el Registro Mercantil es constitutiva para adquirir la personalidad jurídica propia de la sociedad de capital (art. 33 LSC).'
          },
          {
            text: 'Queda disuelta de pleno derecho y todos sus contratos previos se consideran inexistentes sin responsabilidad alguna para los fundadores.',
            correct: false,
            cred: -6,
            bal: -5,
            fb: 'No desaparece la responsabilidad: cualquier socio puede instar la disolución (art. 40 LSC), pero mientras opere como irregular los socios responden solidariamente.'
          }
        ]
      },
      // Followed by Lightbox #1!
      lightbox: {
        title: '🔍 MESA DE LUZ #1 · Dosier interceptado de Inés',
        subtitle: 'Toca las 3 anomalías ocultas entre el recibo de 45.000 € de Clara, el ticket de autopista y el acta comunitaria.',
        targetCount: 3,
        canFlip: false,
        frontHeader: 'EXPEDIENTE INTERNO · CONTABILIDAD Y GESTIÓN FINCAS MIRALLES',
        frontSub: 'Anexos reservados por Dª Inés Benavent (Control Financiero)',
        hotspots: [
          {
            id: 'hs_recibo',
            isClue: true,
            tag: 'ANOMALÍA 1 · B2B (LCGC) + FECHA MANIPULADA',
            text: 'RECIBO DE ADELANTO PROFESIONAL — Taller Cerámica Clara Miralles (Altea): «Recibí 45.000 € para hornos del taller profesional. Cláusula penal: 150 €/día por retraso. Fecha: [añadida a bolígrafo rojo: 05/09/2024]».',
            foundMsg: '¡Bingo! Al ser un préstamo para su taller profesional (B2B), NO aplica TRLGDCU sino la LCGC (control de incorporación arts. 5–7, trampa clásica de Alberto Primo) y la cláusula penal por retraso no es moderable (art. 1154 CC)… PERO la fecha en tinta roja añadida a posteriori prueba dolo de Inés. Además revela el secreto de tu clienta.',
            evidence: 'ev_recibo45',
            flag: 'sabe_recibo45'
          },
          {
            id: 'hs_decoy1',
            isClue: false,
            text: 'Fianza de alquiler del local comercial anexo en València: 2 mensualidades en metálico más aval bancario adicional de 6 meses (art. 36.1 y 36.5 LAU).',
            decoyMsg: 'Eso es totalmente legal: en arrendamiento para uso distinto de vivienda la fianza legal es de 2 meses y las garantías adicionales NO tienen el tope de 2 meses de vivienda.'
          },
          {
            id: 'hs_ap7',
            isClue: true,
            tag: 'ANOMALÍA 2 · 🔍 OSINT REAL: PEAJE FANTASMA AP-7',
            text: 'COMPROBANTE DE GASTO ADJUNTO CONTRA MATEU LLOPIS: «Autopista AP-7 · Peaje Salida Altea – València · Fecha: 14/09/2024 · Importe abonado: 14,85 € · Vehículo Mercedes matrícula 4821-GKM».',
            foundMsg: '¡CATCH HISTÓRICO! Si lo compruebas en el mundo real, la autopista AP-7 entre Alicante y Tarragona DEJÓ DE SER DE PEAJE EL 1 DE ENERO DE 2020. En septiembre de 2024 era imposible pagar un peaje en la AP-7 entre Altea y València: ¡Inés manipuló un ticket antiguo de 2019 para chantajear a Mateu!',
            evidence: 'ev_ticket_ap7',
            flag: 'ap7_pillado',
            osint: true
          },
          {
            id: 'hs_lph',
            isClue: true,
            tag: 'ANOMALÍA 3 · VOTO PRESUNTO LPH (ART. 17.8)',
            text: 'ACTA JUNTA PROPIETARIOS EDIFICIO EIXAMPLE: «La propuesta de ceder la azotea fue RECHAZADA en Junta por mayoría de asistentes, pero al no oponerse los ausentes en 30 días, computamos su voto presunto como SÍ y declaramos aprobado el acuerdo».',
            foundMsg: '¡Trampa pura de Cardós Elena! El voto presunto del ausente (art. 17.8 LPH) SOLO computa a favor del acuerdo ya adoptado en Junta, NUNCA para convertir una propuesta rechazada en aprobada. Impugnable ex art. 18 LPH (caducidad 1 año por contrario a la ley).',
            flag: 'lph_pillado'
          }
        ]
      }
    },

    colon: {
      id: 'colon',
      title: 'Sede Calle Colón · Despacho de Álvaro',
      subtitle: 'Reunión tensa con Álvaro Miralles. Descubre por qué necesita liquidez urgente y escucha su coartada grabada.',
      img: './assets/caso/escena-calle-colon.jpg',
      badge: '💼 Patrimonial + Familia + Audio OSINT',
      audio: 'alvaro',
      speaker: 'alvaro',
      intro: [
        'Álvaro te recibe en una sala acristalada de la Calle Colón limpiando despacio sus gafas de sol. «Los románticos pintáis acuarelas de la finca, Marta; yo pago 200 nóminas cuando el granizo revienta la cosecha».',
        'Sin embargo, sobre el aparador ves su expediente personal abierto: una promoción inmobiliaria fallida en Alacant mediante <span class="caso-hl-law">permuta de solar por obra futura</span>, un <span class="caso-hl-law">aval a primer requerimiento</span> a punto de ejecutarse, un préstamo hipotecario en su año 3 de 10 y la sentencia de su reciente divorcio en régimen de gananciales.'
      ],
      osintChallenge: {
        flag: 'mascleta_pillada',
        evidence: 'ev_mascleta',
        badge: '🔍 VERIFICACIÓN EN EL MUNDO REAL · CALENDARIO VALENCIANO',
        question: 'Escucha el audio de Álvaro (arriba). Presume de haber estado con su madre el «20 de marzo de 2024 viendo la Mascletà de las 14:00 en la Plaza del Ayuntamiento de València». Si investigas fuera del juego, ¿qué delata esa coartada?',
        hint: 'Piensa (o busca en Google) qué día exacto terminan las Fallas de València con la Nit de la Cremà…',
        options: [
          { text: 'La Mascletà se dispara a las 12:00 del mediodía, no a las 14:00.', correct: false },
          { text: 'Las Fallas terminan el 19 de marzo (San José) con la Cremà: ¡el 20 de marzo NO existe Mascletà en València!', correct: true },
          { text: 'En 2024 la Plaza del Ayuntamiento estuvo cerrada por obras y se trasladó al puerto.', correct: false }
        ],
        okMsg: '¡BRUTAL! (+1 Sabueso de Campo). El 19 de marzo de 2024 (martes) fue el último día de Fallas y la Cremà. El 20 de marzo no hubo Mascletà: Álvaro fabricó su coartada de memoria y acaba de quedar retratado.',
        failMsg: 'Casi… En realidad la Mascletà es siempre a las 14:00, pero SOLO del 1 al 19 de marzo. El 19 por la noche es la Cremà, así que el 20 de marzo jamás existe Mascletà. ¡Buen detalle para recordar en sala!'
      },
      legalQuestion: {
        auditId: 'q_alvaro_patrimonio',
        act: 2,
        title: 'El agujero oculto de Álvaro (Permuta, LCCI y Divorcio)',
        prof: 'A. Primo Llácer + J. M. Cardós + M. J. Romero Bella',
        law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC',
        prompt: 'Para presionar a Álvaro en la negociación analizas sus 3 frentes financieros. ¿Cuál de estas afirmaciones jurídicas es COMPLETAMENTE EXACTA?',
        options: [
          {
            text: 'En su permuta de solar por obra futura, si quiebra el promotor Álvaro tiene tercería de dominio; y en su divorcio en gananciales su exmujer puede exigirle la indemnización del art. 1438 CC.',
            correct: false,
            cred: -8,
            bal: -6,
            fb: 'Doble fallo clásico de examen: en la permuta de solar por obra futura el cedente NO tiene tercería de dominio (solo derecho de crédito, STS 15/06/1992), y el art. 1438 CC SOLO cabe en separación de bienes, nunca en gananciales.'
          },
          {
            text: 'En su permuta de solar por obra futura solo tiene derecho de crédito (sin tercería de dominio), su hipoteca en 1ª mitad vence con 3% o 12 cuotas (art. 24 LCCI), y en gananciales NO cabe art. 1438 CC ni la hipoteca es «carga del matrimonio».',
            correct: true,
            cred: +12,
            bal: +10,
            fb: '¡Triplete magistral de Cardós, Primo y Romero Bella! Por eso Álvaro está aterrado: sin tercería en el solar, expuesto a un aval a primer requerimiento (inoponibilidad de excepciones), cerca del umbral 3%/12 cuotas (art. 24 LCCI) y obligado a pagar el 50% de la hipoteca como pasivo (STS 28/03/2011).'
          },
          {
            text: 'Su aval a primer requerimiento le permite oponer al banco cualquier defecto de construcción del promotor, y el vencimiento anticipado en la 1ª mitad exige el 7% o 15 cuotas.',
            correct: false,
            cred: -8,
            bal: -6,
            fb: 'Al revés en ambos puntos: el aval a primer requerimiento es abstracto (no admite oponer excepciones del contrato subyacente salvo fraude manifiesto), y el 7% / 15 cuotas es para la SEGUNDA mitad del préstamo (1ª mitad = 3% / 12 cuotas, art. 24 LCCI).'
          },
          {
            text: 'La indemnización por accidente de tráfico que cobró Álvaro durante el matrimonio es bien ganancial y puede usarse para saldar la hipoteca como carga familiar.',
            correct: false,
            cred: -6,
            bal: -5,
            fb: 'Error de Palmira Trelis: la indemnización por daños personales es PRIVATIVA (art. 1346.6º CC) y la hipoteca es pasivo patrimonial, nunca carga del matrimonio.'
          }
        ]
      }
    },

    carme: {
      id: 'carme',
      title: 'Bar El Fondillón (Barrio del Carme)',
      subtitle: 'Reúnete con Héctor Miralles, el hermano desterrado. Guarda la servilleta firmada en La Pepica.',
      img: './assets/caso/escena-bar-carme.jpg',
      badge: '🍷 Pacto Parasocial + Aliado Clave',
      audio: 'hector',
      speaker: 'hector',
      intro: [
        'En la penumbra cálida del Carme suena un saxofón suave. Héctor despliega sobre el mármol una vieja <span class="caso-hl-clue">servilleta de tela del Restaurante La Pepica</span> firmada hace doce años por Doña Consuelo y sus hijos: todos se comprometieron por escrito a <em>no vender jamás el acantilado de Villa Miralles sin unanimidad familiar</em>.',
        '«Toma, abogada», te dice con media sonrisa ácida. «Llévate esto a la junta y anula la venta de un plumazo. ¿O acaso tu rival Beatriz Valls —que me conoce demasiado bien— te va a dar un disgusto si lo usas mal?»'
      ],
      evidenceGrant: ['ev_servilleta'],
      legalQuestion: {
        auditId: 'q_parasocial',
        act: 2,
        title: 'Eficacia de la Servilleta de La Pepica (Pacto Parasocial)',
        prof: 'J. L. López Guardiola / P. Tortajada (Mercantil UV)',
        law: 'Art. 29 y 204 LSC · STS 103/2016 · STS 28/05/1984',
        prompt: 'Beatriz Valls sabe que Héctor tiene ese pacto de socios. ¿Cómo debes plantear jurídicamente la servilleta de La Pepica para no hacer el ridículo ante la magistrada?',
        options: [
          {
            text: 'Pedir directamente la nulidad del acuerdo social de la Junta únicamente por vulnerar el pacto parasocial de La Pepica, pues prevalece siempre sobre los estatutos.',
            correct: false,
            cred: -10,
            bal: -8,
            fb: '¡Caíste en la trampa de López Guardiola! Los pactos reservados entre socios NO son oponibles a la sociedad (art. 29 LSC) y según la STS 103/2016 su mero incumplimiento NO basta por sí solo para anular un acuerdo social.'
          },
          {
            text: 'Saber que el pacto parasocial es inoponible a la sociedad (art. 29 LSC, STS 103/2016) y se reclama en 1ª Instancia; en el Mercantil impugnamos el acuerdo por lesión del interés social, falta de junta para activo esencial (art. 160.f LSC) y levantamiento del velo.',
            correct: true,
            cred: +12,
            bal: +10,
            flag: 'hector_aliado',
            fb: '¡Respuesta de matrícula! Héctor levanta la copa impresionado: «Por fin alguien que entiende el tablero mejor que Bea». Al combinar la acción mercantil (art. 160.f y 204 LSC, legitimación del 1% + levantamiento del velo STS 28/05/1984) con la prueba del fraude, Héctor decide apoyarte en el juicio.'
          },
          {
            text: 'Descartar la servilleta porque un pacto parasocial solo es válido si se eleva a escritura pública y se inscribe en el Registro Mercantil.',
            correct: false,
            cred: -8,
            bal: -6,
            fb: 'Falso: los pactos parasociales son válidos inter partes (art. 1255 CC) aunque no consten en escritura ni se inscriban; simplemente no son oponibles a la sociedad.'
          },
          {
            text: 'Presentar la demanda de incumplimiento del pacto parasocial obligatoriamente ante el Juzgado de lo Mercantil junto con una querella penal.',
            correct: false,
            cred: -6,
            bal: -4,
            fb: 'Error competencial: la acción por incumplimiento contractual de un pacto parasocial corresponde al Juzgado de Primera Instancia (civil), mientras que la impugnación de acuerdos sociales va al Juzgado de lo Mercantil.'
          }
        ]
      }
    },

    invernadero: {
      id: 'invernadero',
      title: 'Invernadero de Villa Miralles (Alacant)',
      subtitle: 'Habla con Mateu Llopis, custodio de la finca durante 40 años. Inés le amenaza con desahuciarlo.',
      img: './assets/caso/escena-invernadero.jpg',
      badge: '🍋 LAU 2026 + Foral CV + Prueba Estrella',
      audio: 'mateu',
      speaker: 'mateu',
      intro: [
        'El invernadero huele a azahar y tierra húmeda. Mateu gira su sombrero panamá entre las manos con tristeza contenida: «La señora Inés me dice que mi contrato de la casita de servicio es un <em>alquiler de temporada de 11 meses</em> y que en diez días me echa a la calle si declaro».',
        'Sobre la mesa de mármol descansa el viejo <span class="caso-hl-clue">cuaderno de cuentas de los bancales de naranjas</span> —donde apuntaban las ventas <em>per arrovat</em> pesadas por el <em>alfarrassador</em>— y, junto a él, una <span class="caso-hl-alert">pluma estilográfica verde partida en dos</span>.'
      ],
      evidenceGrant: ['ev_cuaderno_pluma'],
      legalQuestion: {
        auditId: 'q_lau_mateu',
        act: 2,
        title: 'Desmontar el chantaje a Mateu (LAU 2026 + LCRJA Valenciana)',
        prof: 'José María Cardós Elena (LAU RDL 29/2026 + Ley 3/2013 CV)',
        law: 'LAU (RDL 29/2026) · Ley 3/2013 LCRJA CV',
        prompt: 'Mateu vive de forma permanente en esa casita desde hace años y le han hecho firmar dos «contratos temporales de 11 meses» seguidos sin causa temporal alguna. ¿Cómo desmontas el chantaje de Inés para ganarte la confianza total de Mateu?',
        options: [
          {
            text: 'Le explicas que, como puso «temporada» y dura menos de 12 meses, el contrato es válido como temporal y le toca a Mateu probar que es su vivienda habitual.',
            correct: false,
            cred: -10,
            bal: -8,
            fb: '¡Justo al revés! Tras la reforma LAU 2026 enseñada por Cardós, la calificación no depende del rótulo, exige causa temporal real justificada y la carga de la prueba recae en el ARRENDADOR.'
          },
          {
            text: 'Le demuestras que sin causa temporal justificada (cuya carga de prueba es del arrendador) y tras dos contratos consecutivos, la reforma LAU 2026 lo recalifica en vivienda habitual (prórroga hasta 5/7 + 3 años). Además anotas la Ley 3/2013 LCRJA de sus albaranes per arrovat.',
            correct: true,
            cred: +12,
            bal: +12,
            flag: 'mateu_aliado',
            fb: '¡Mateu respira aliviado y se quita el sombrero! «Nadie me había defendido así desde que murió Doña Consuelo». Entonces te graba su confesión (escucha el audio arriba) y te entrega el cuaderno del invernadero: el 20 DE SEPTIEMBRE la señora rompió su pluma verde contra el mármol y jamás volvió a firmar en verde.'
          },
          {
            text: 'Le dices que el único remedio es renunciar al derecho de tanteo en el contrato para conseguir dos años más de prórroga.',
            correct: false,
            cred: -8,
            bal: -6,
            fb: 'En la reforma LAU 2026 está expresamente prohibida la renuncia anticipada al derecho de tanteo y retracto en vivienda habitual.'
          },
          {
            text: 'Le adviertes que los contratos agrarios de naranjas están anulados por el Tribunal Constitucional desde 2016.',
            correct: false,
            cred: -6,
            bal: -4,
            fb: '¡Trampa clásica de Cardós! La Ley 3/2013 de Contratos Agrarios Valencianos (LCRJA: a ull, per arrovat, alfarrassador, tornallom) es precisamente la ÚNICA ley civil foral valenciana que NO anuló el TC en 2016.'
          }
        ]
      }
    },

    clara_altea: {
      id: 'clara_altea',
      title: 'Taller de Clara en Altea (Confrontación)',
      subtitle: 'Giro 1: Clara te ocultó el recibo de 45.000 € y una carpeta lacrada. Además, Beatriz bloquea el Registro.',
      img: './assets/caso/escena-villa-miralles.jpg',
      badge: '🎭 Giro 1 + Sucesiones (art. 14 LH)',
      speaker: 'clara',
      intro: [
        'Encuentras a Clara limpiándose pigmento azul de los dedos. Su rostro palidece cuando pones sobre la mesa las cartas boca arriba: sabes del <span class="caso-hl-alert">recibo de 45.000 € con fecha en blanco</span> que le dio Inés y sabes que en su bolso asomó una <span class="caso-hl-clue">carpeta lacrada</span> la primera mañana.',
        'Además, acaba de llegar un burofax de Beatriz Valls intentando frenar la inscripción de Villa Miralles porque <em>«Clara no ha otorgado escritura pública de cuaderno particional notarial»</em>.'
      ],
      legalQuestion: {
        auditId: 'q_sucesiones_clara',
        act: 2,
        title: 'Inscripción de Heredero Único y Confrontación con Clara',
        prof: 'Guillermo José Duyos Lledó (Q16 examen real UV)',
        law: 'Art. 14 LH · Arts. 818 y 1045 CC',
        prompt: 'Primero resuelves el bloqueo registral de Beatriz y luego decides cómo manejar el secreto de Clara:',
        options: [
          {
            text: 'Aceptas que hace falta escritura pública de partición ante notario y decides ocultar el recibo de 45.000 € en juicio para proteger a Clara.',
            correct: false,
            cred: -12,
            trust: -10,
            bal: -10,
            fb: 'Doble error grave: (1) el heredero único NO necesita partición notarial (basta instancia privada con firma legitimada ex art. 14 LH); (2) esconder el recibo de Clara permitirá a Beatriz detonarlo por sorpresa en la vista oral.'
          },
          {
            text: 'Desmontas a Beatriz —como heredera única basta instancia privada con firma legitimada (art. 14 LH) y las donaciones previas a Álvaro se colacionan a valor de partición (art. 1045 CC)— y confrontas a Clara con firmeza empática para que te entregue la verdad antes del juicio.',
            correct: true,
            cred: +12,
            trust: +20,
            bal: +10,
            flag: 'clara_confeso',
            evidenceGrant: ['ev_carpeta_negra'],
            fb: '¡Decisión de abogada top! Clara se quita las gafas, respira hondo y por fin te entrega la CARPETA LACRADA: contiene una carta escrita en TINTA NEGRA la última noche de Doña Consuelo pidiendo perdón a Héctor y revelando su trampa. Ahora jamás podrán pillarte desprevenida en sala.'
          },
          {
            text: 'Exiges a Clara que nombre un contador-partidor dativo (requiere 75% del haber) y la reprendes con dureza amenazando con renunciar hoy mismo.',
            correct: false,
            cred: -6,
            trust: -25,
            bal: -6,
            fb: 'El contador-partidor dativo exige el 50% (no el 75%, art. 1057.2 CC) y tampoco procede con heredero único. Además, humillar a Clara hunde su confianza: se cierra en banda y se guarda la carpeta lacrada.'
          },
          {
            text: 'Alegas que las donaciones en vida a Álvaro se valoran al día en que se hicieron hace 12 años y le pides a Clara que no diga nada del recibo si no le preguntan.',
            correct: false,
            cred: -10,
            trust: -5,
            bal: -8,
            fb: 'En colación (art. 1045 CC) los bienes se valoran al momento de la partición, no al de la donación; y callar el recibo te deja indefensa ante la emboscada de Beatriz.'
          }
        ]
      }
    }
  };

  const STEPS = [
    // ================= ACTO I =================
    {
      id: 'act1_intro',
      act: 1,
      actTitle: 'Acto I · La Hoja de Encargo',
      type: 'story',
      scene: 'despachoDia',
      speaker: 'clara',
      audio: 'clara',
      evidenceGrant: ['ev_fotocopia', 'ev_testamento'],
      paragraphs: [
        'Son las nueve de la mañana en tu pequeño despacho soleado de <strong>Russafa (València)</strong>. El café aún humea cuando <strong>Clara Miralles</strong> entra temblando con un sobre ajado. Acabas de escuchar su nota de voz desde Altea.',
        'Tres semanas atrás falleció su abuela <strong>Doña Consuelo</strong>, dejándole en testamento abierto la joya de la familia: <span class="caso-hl-clue">Villa Miralles</span>, una alquería modernista con bancales de naranjos y un acantilado virgen junto al Cabo de las Huertas (Alacant), valorado en <strong>14 millones de euros</strong>.',
        'Pero su tío <strong>Álvaro</strong> y la temida abogada <strong>Beatriz Valls</strong> acaban de exhibir una <em>fotocopia</em> de un contrato privado del <strong>14 de septiembre</strong> vendiendo el acantilado por apenas 1,8 millones a <span class="caso-hl-alert">Brisa Levantina, S.L.</span>… y amenazan con escriturarlo en <strong>72 horas</strong>. Al sacar los papeles, ves asomar brevemente una misteriosa <em>carpeta con lacre rojo</em> en el bolso de Clara, que ella esconde deprisa.'
      ],
      nextLabel: 'Analizar la urgencia procesal (72 horas) →'
    },

    {
      id: 'act1_dec_masc',
      act: 1,
      actTitle: 'Acto I · La Hoja de Encargo',
      type: 'decision',
      scene: 'despachoDia',
      speaker: 'pau',
      auditId: 'q_masc_cautelares',
      prof: 'Guillermo José Duyos Lledó · LO 1/2025 (en vigor 3/4/2025)',
      law: 'Arts. 5 y 7 LO 1/2025 · Arts. 264.4º y 721–730 LEC',
      intro: 'Pau te mira nervioso con el calendario en la mano: «Marta, si firman ante notario el viernes perdemos el acantilado frente a terceros hipotecarios (art. 34 LH). Pero acaba de entrar en vigor la <strong>LO 1/2025 del MASC obligatorio</strong>. ¿Qué presentamos HOY mismo?»',
      options: [
        {
          text: 'Presentar hoy mismo la demanda ordinaria principal directamente sin MASC, alegando urgencia patrimonial.',
          correct: false,
          cred: -14,
          bal: -10,
          alert: 1,
          fb: '¡Inadmisión de plano (art. 403.2 y 264.4º LEC)! En un juicio declarativo ordinario el intento previo de MASC es requisito de procedibilidad obligatorio; la mera urgencia económica no exime de acreditarlo en la demanda principal.'
        },
        {
          text: 'Solicitar HOY medidas cautelares previas (anotación preventiva de demanda — excluidas del MASC ex art. 5 LO 1/2025, con fumus, periculum y caución) y lanzar en paralelo el MASC obligatorio (oferta vinculante con abogado >2.000 €) para presentar la demanda en el plazo coordinado de 20 días.',
          correct: true,
          cred: +14,
          trust: +10,
          bal: +12,
          fb: '¡Movida de libro procesal! Las medidas cautelares previas (arts. 721–730 LEC, nunca de oficio) están EXENTAS de MASC previo y congelan el Registro en 48h; mientras tanto cumples el MASC obligatorio (art. 7 LO 1/2025 suspende/coordina el plazo de 20 días para la demanda).'
        },
        {
          text: 'Pedir al Juzgado que adopte medidas cautelares de oficio enviando un escrito simple sin ofrecer caución.',
          correct: false,
          cred: -12,
          bal: -8,
          alert: 1,
          fb: 'Doble fallo mortal de Duyos: en el proceso civil las medidas cautelares NUNCA pueden adoptarse de oficio (art. 721.2 LEC, solo actor principal o reconvencional) y exigir caución previa es regla imperativa (art. 728.3 LEC).'
        },
        {
          text: 'Esperar 30 días completos a que contesten un burofax MASC antes de pedir cualquier medida cautelar al juzgado.',
          correct: false,
          cred: -8,
          trust: -12,
          bal: -10,
          fb: 'Demasiado tarde: en 72 horas elevarían a público la venta y un tercer adquirente de buena fe inscrito (art. 34 LH) blindaría el acantilado. Por eso existen las cautelares previas sin MASC.'
        }
      ]
    },

    {
      id: 'act1_dec_accion',
      act: 1,
      actTitle: 'Acto I · La Hoja de Encargo',
      type: 'decision',
      scene: 'villa',
      speaker: 'marta',
      auditId: 'q_declarativa',
      prof: 'José María Cardós Elena (Civil Patrimonial · Sesión 1)',
      law: 'Art. 348 CC · Acción Declarativa vs. Reivindicatoria',
      intro: 'Viajas a <strong>Villa Miralles (Alacant)</strong> para inspeccionar la finca. Clara vive dentro y conserva las llaves y la posesión pacífica del acantilado, pero <em>Brisa Levantina</em> exhibe su contrato privado perturbando su título de propiedad. Al redactar el suplico de tu futura demanda, ¿qué acción real ejercitas?',
      options: [
        {
          text: 'Acción reivindicatoria del art. 348 CC para recuperar el dominio y el uso de la finca.',
          correct: false,
          cred: -10,
          bal: -8,
          fb: '¡Trampa clásica de Cardós! La acción reivindicatoria es para el propietario NO poseedor frente al poseedor no propietario. Como Clara YA posee físicamente Villa Miralles, la reivindicatoria sería desestimada.'
        },
        {
          text: 'Acción declarativa de dominio (art. 348 CC) acumulada a nulidad/inexistencia del contrato de 14/09, porque Clara ya posee la finca y solo necesita que se declare su titularidad frente a quien la niega.',
          correct: true,
          cred: +12,
          bal: +10,
          fb: '¡Exacto! Propietario POSEEDOR frente a quien perturba o discute su título = Acción Declarativa de Dominio (sin petición de restitución posesoria) + nulidad radical del contrato.'
        },
        {
          text: 'Acción negatoria de servidumbre de paso para expulsar a Álvaro de los naranjos.',
          correct: false,
          cred: -8,
          bal: -6,
          fb: 'La acción negatoria defiende la propiedad frente a gravámenes o derechos reales limitados (servidumbres, inmisiones), no frente a quien discute la titularidad completa del dominio.'
        },
        {
          text: 'Expediente de deslinde ante el Letrado de la Administración de Justicia (art. 104 LJV).',
          correct: false,
          cred: -8,
          bal: -5,
          fb: 'El deslinde (LJV fincas no inscritas / art. 200 LH notarial inscritas) fija linderos confusos entre vecinos, no resuelve una disputa sobre la titularidad por contrato fraudulento.'
        }
      ]
    },

    {
      id: 'act1_osint_pepica',
      act: 1,
      actTitle: 'Acto I · Sembrando Sospechas',
      type: 'story',
      scene: 'villa',
      speaker: 'beatriz',
      paragraphs: [
        'Al salir por la verja de los naranjos, te topas con la impecable <strong>Beatriz Valls</strong> haciendo girar su estilográfica negra y dorada, y con el viejo jardinero <strong>Mateu</strong> podando un limonero.',
        'Mientras Beatriz te entrega un acta notarial de manifestaciones, Mateu murmura casi para sí, limpiándose el sudor: <span class="caso-hl-clue">«Qué genio tenía Doña Consuelo… el 20 de septiembre se enfadó tanto con unos papeles que estampó su vieja pluma verde contra el mármol y la partió»</span>. Beatriz ni le presta atención y sonríe fría: <em>«Por cierto, Marta, uno de nuestros empleados declara que el 14 de septiembre salió a las 13:55 de la <strong>Ciutat de la Justícia de València</strong> (Av. Professor López Piñero 14), cruzó la acera y en dos minutos estaba entregando el contrato a Doña Consuelo en la terraza frente al mar del <strong>Restaurante La Pepica</strong>»</em>.'
      ],
      osintChallenge: {
        flag: 'pepica_pillada',
        evidence: 'ev_pepica_map',
        badge: '🔍 VERIFICACIÓN EN EL MUNDO REAL · GOOGLE MAPS VALÈNCIA',
        question: '¿Detectas una mentira geográfica comprobable en Google Maps en esa coartada entre la Ciutat de la Justícia (Av. Prof. López Piñero 14) y el Restaurante La Pepica (Passeig de Neptú 6)?',
        hint: 'Puedes abrir Google Maps y buscar ambos lugares reales de València: uno está junto a la Ciutat de les Arts y el otro en la Playa de la Malvarrosa…',
        options: [
          { text: 'Es cierto: La Pepica está justo enfrente de la puerta principal de la Ciutat de la Justícia.', correct: false },
          { text: '¡FALSO! La Ciutat de la Justícia está junto a la Ciutat de les Arts y La Pepica en la Playa de la Malvarrosa: ¡hay casi 4,5 km (más de 50 min andando)!', correct: true },
          { text: 'Es imposible porque La Pepica está situada en el centro de Alacant, no en València.', correct: false }
        ],
        okMsg: '¡OJO DE HALCÓN! (+1 Sabueso de Campo). Has pillado la primera coartada geográfica real: nadie «cruza la acera en 2 minutos» entre Av. López Piñero 14 y el Passeig de Neptú 6 en la Malvarrosa (~4,5 km). Beatriz arquea una ceja sorprendida al ver que anotas la distancia.',
        failMsg: '¡Pista de campo! Si buscas ambos puntos reales en Google Maps verás que la Ciutat de la Justícia (Av. Prof. López Piñero 14) está a casi 4,5 km de La Pepica (Playa de la Malvarrosa). ¡No pasa nada, te quedas con el apunte!'
      },
      nextLabel: 'Comenzar Acto II · Agenda de Instrucción →'
    },

    // ================= ACTO II (INTERACTIVE MAP / AGENDA) =================
    {
      id: 'act2_agenda',
      act: 2,
      actTitle: 'Acto II · Días de Instrucción (València ↔ Alacant)',
      type: 'agenda',
      scene: 'despachoDia',
      maxTurns: 4,
      locationsOrder: ['russafa', 'invernadero', 'clara_altea', 'colon', 'carme']
    },

    // ================= ACTO III (PRELIMINARES + MESA DE LUZ #2 + CORCHO) =================
    {
      id: 'act3_preliminares',
      act: 3,
      actTitle: 'Acto III · El Corcho en Vela',
      type: 'decision',
      scene: 'despachoNoche',
      speaker: 'marta',
      auditId: 'q_preliminares',
      prof: 'Guillermo José Duyos Lledó (Litigación · Actos Preparatorios)',
      law: 'Arts. 256–263 LEC · Diligencias Preliminares',
      intro: 'Es pasada la medianoche en Russafa y llueve sobre los tejados. Solo tienes una <em>fotocopia</em> del contrato del 14 de septiembre, pero sospechas que el <strong>documento original</strong> esconde una trampa física en el papel. ¿Qué acto preparatorio judicial pides para obligar a la parte contraria a exhibir el original antes de interponer la demanda?',
      options: [
        {
          text: 'Diligencias preliminares de exhibición de documento (art. 256 LEC), ofreciendo caución (3 días para prestarla) y sabiendo que deberás presentar la demanda en 1 mes; sin confundirlas con prueba anticipada.',
          correct: true,
          cred: +12,
          bal: +10,
          fb: '¡Técnica forense impecable! Las diligencias preliminares (arts. 256–263 LEC) sirven para preparar el juicio (exhibición de títulos/documentos, no para anticipar prueba), exigen caución en 3 días y demanda en 1 mes (y el auto que las concede es irrecurrible). Consigues el original para tu Mesa de Luz.'
        },
        {
          text: 'Prueba anticipada del art. 293 LEC sin caución, que te da 6 meses para presentar la demanda.',
          correct: false,
          cred: -10,
          bal: -6,
          fb: 'Error: la prueba anticipada exige fundado temor de que no pueda practicarse en juicio (p. ej. testigo moribundo) y el plazo de demanda es de 2 meses (art. 295.3 LEC), no 6.'
        },
        {
          text: 'Un requerimiento verbal en la Audiencia Previa, ya que antes de la demanda el juez no puede exigir la exhibición de contratos privados.',
          correct: false,
          cred: -8,
          bal: -6,
          fb: 'Incorrecto: el art. 256 LEC permite precisamente la exhibición de documentos necesarios para preparar el litigio antes de la demanda.'
        },
        {
          text: 'Aseguramiento de prueba del art. 297 LEC, que obliga a demandar en el plazo de 1 año.',
          correct: false,
          cred: -8,
          bal: -5,
          fb: 'El aseguramiento de prueba preserva una fuente en peligro y exige presentar la demanda en 20 días (art. 298.4 LEC), no en 1 año.'
        }
      ]
    },

    {
      id: 'act3_lightbox_reverso',
      act: 3,
      actTitle: 'Acto III · Giro 2: El Reverso al Trasluz',
      type: 'lightbox',
      scene: 'despachoNoche',
      title: '🔦 MESA DE LUZ #2 · Contrato Original del 14/09 (¡USA EL TRASLUZ!)',
      subtitle: 'Inspecciona el anverso y pulsa «🔄 Voltear al trasluz» para descubrir las 3 pruebas del fraude documental y societario.',
      targetCount: 3,
      canFlip: true,
      frontHeader: 'CONTRATO PRIVADO DE COMPRAVENTA DE FINCA RÚSTICA Y ACANTILADO',
      frontSub: 'Original exhibido en Diligencias Preliminares · Fechado en València a 14 de septiembre de 2024',
      backHeader: 'REVERSO DEL PAPEL AL TRASLUZ (LÁMPARA DE MESA DE LUZ)',
      backSub: 'Fibra de papel envejecido vista a contraluz — Imprenta Russafa / Archivo Interno',
      hotspots: [
        {
          id: 'hs_activo_esencial',
          side: 'front',
          isClue: true,
          tag: 'ANOMALÍA 1 · ACTIVO ESENCIAL SIN JUNTA (ART. 160.f LSC)',
          text: 'ESTIPULACIÓN 2ª: «Cítricos y Fincas Miralles, S.L. transmite el 100% de la Finca Villa Miralles (82% del activo total de la sociedad) a Brisa Levantina, S.L. por 1.800.000 €, bastando la sola firma del administrador sin necesidad de acuerdo de Junta General».',
          foundMsg: '¡Bomba societaria! Al superar el 25% del último balance aprobado (aquí el 82%), Villa Miralles es un ACTIVO ESENCIAL: su enajenación es competencia exclusiva de la Junta General (art. 160.f LSC) y nunca puede hacerse a espaldas de los socios.'
        },
        {
          id: 'hs_decoy_front',
          side: 'front',
          isClue: false,
          text: 'ESTIPULACIÓN 4ª: «El comprador asume la inscripción registral y los tributos derivados de la transmisión conforme a ley».',
          decoyMsg: 'Esta cláusula es genérica. Fíjate mejor en la Estipulación 2ª, en las líneas apretadas junto a la firma… ¡y prueba a VOLTEAR EL PAPEL AL TRASLUZ!'
        },
        {
          id: 'hs_interlineado',
          side: 'front',
          isClue: true,
          tag: 'ANOMALÍA 2 · TEXTO APRETADO SOBRE FIRMA EN TINTA VERDE',
          text: 'CLÁUSULA FINAL (interlineado comprimido a 7 pt para caber justo encima de la firma en tinta verde): «Y en prueba de conformidad firman en la fecha ut supra». Firma: [Consuelo Miralles — TINTA VERDE].',
          foundMsg: '¡Mira cómo apretaron las últimas líneas! El texto fue impreso DESPUÉS sobre una hoja que ya estaba firmada en tinta verde semanas antes. Ahora voltea el papel al trasluz para confirmarlo.'
        },
        {
          id: 'hs_reverso_albaran',
          side: 'back',
          isClue: true,
          tag: '🔥 GIRO 2 · SELLO BLANQUEADO DE ALBARÁN DE AGOSTO (LEY 3/2013 CV)',
          text: 'MARCA DE AGUA / TAMPÓN QUÍMICAMENTE BLANQUEADO EN EL REVERSO (borde superior recortado 2 cm): «CAMPAÑA CITRÍCOLA AGOSTO 2024 · ALBARÁN PER ARROVAT (TOT COMPTAT) · ALFARRASSADOR Nº 18 · FIRMA EN BLANCO PARA ADUANA».',
          foundMsg: '¡¡GIRO 2 DESCUBIERTO!! No falsificaron la firma de Doña Consuelo: IMPRIMIERON un contrato entero sobre un viejo albarán de naranjas (LCRJA Ley 3/2013) que ella había firmado en blanco en agosto con su pluma verde, recortaron el encabezado y blanquearon el reverso.',
          evidence: 'ev_reverso',
          flag: 'reverso_descubierto'
        }
      ]
    },

    {
      id: 'act3_corcho',
      act: 3,
      actTitle: 'Acto III · El Corcho del Despacho',
      type: 'corkboard',
      scene: 'despachoNoche',
      title: '📌 EL CORCHO DEL DESPACHO · Teje la Hipótesis Oculta',
      subtitle: 'Conecta los 3 hilos rotos entre personajes y pruebas antes del amanecer. Si resuelves los 3, desbloquearás la pregunta dorada en sala.',
      slots: [
        {
          id: 'slot1',
          charA: 'ines',
          charB: 'alvaro',
          label: '¿Qué prueba demuestra que el contrato del 14/09 fue fabricado sobre una hoja en blanco?',
          options: [
            { text: 'Que el contrato se firmó sin la presencia de dos testigos notariales.', correct: false },
            { text: 'El reverso al trasluz con el sello blanqueado del albarán citrícola de agosto y el interlineado comprimido sobre la firma en tinta verde.', correct: true },
            { text: 'Que el precio se expresó en euros en lugar de pesetas antiguas.', correct: false }
          ]
        },
        {
          id: 'slot2',
          charA: 'mateu',
          charB: 'clara',
          label: '¿Qué hecho del 20 de septiembre hará estallar cualquier documento fechado en octubre con tinta verde?',
          options: [
            { text: 'El 20 de septiembre Doña Consuelo rompió su pluma de tinta verde contra el mármol del invernadero y pasó a escribir solo en tinta negra.', correct: true },
            { text: 'El 20 de septiembre llovió en Altea y se estropearon los naranjos.', correct: false },
            { text: 'El 20 de septiembre Mateu se jubiló y devolvió las llaves de la finca.', correct: false }
          ]
        },
        {
          id: 'slot3',
          charA: 'pau',
          charB: 'ines',
          label: '¿Qué arma societaria permite atacar directamente el patrimonio personal de quien controla Brisa Levantina?',
          options: [
            { text: 'Impugnar el pacto parasocial de La Pepica como si fueran estatutos inscritos.', correct: false },
            { text: 'Al llevar 14 meses sin inscribirse (>1 año), Brisa Levantina es sociedad irregular (art. 39 LSC): sus socios ocultos responden personal, solidaria e ilimitadamente.', correct: true },
            { text: 'Exigir la reducción de capital social por pérdidas del art. 327 LSC aplicable solo a S.A.', correct: false }
          ]
        }
      ]
    },

    // ================= ACTO IV (GIRO 3 + NEGOCIACIÓN + DILEMA ÉTICO) =================
    {
      id: 'act4_giro_ines',
      act: 4,
      actTitle: 'Acto IV · Pasillos y Cuchillos (Giro 3)',
      type: 'story',
      scene: 'colon',
      speaker: 'ines',
      audio: 'ines',
      evidenceGrant: ['ev_llamada_ines'],
      paragraphs: [
        '¡TERREMOTO ANTES DE ENTRAR A LA REUNIÓN DE CALLE COLÓN! Un exempleado despedido de la gestoría te reenvía de madrugada una <span class="caso-hl-alert">grabación telefónica filtrada de Inés Benavent</span> (escúchala arriba).',
        'Todo lo que creías sobre el bando enemigo da un vuelco brutal: <strong>Álvaro NO controla Brisa Levantina</strong>. El cerebro de guante blanco que ha robado los albaranes firmados en blanco, ha amañado el ticket de la AP-7, ha atado a Clara con el recibo y está vendiendo el acantilado al fondo turístico <strong>a espaldas de Álvaro y de Beatriz</strong> es la discreta directora financiera: <span class="caso-hl-alert">Inés Benavent</span>.',
        'Minutos después, en la sala acristalada, Beatriz e Inés te ponen sobre la mesa un cheque de <strong>600.000 € de acuerdo extrajudicial</strong> con pacto de confidencialidad… y por debajo de la mesa Inés te susurra: <em>«Acepta mi trato o entrégame la cabeza de Álvaro y yo te devuelvo la alquería sin manchar a tu clienta»</em>.'
      ],
      nextLabel: 'Decidir tu jugada legal y ética en la negociación →'
    },

    {
      id: 'act4_dec_negociacion',
      act: 4,
      actTitle: 'Acto IV · Dilema Deontológico y Procesal',
      type: 'decision',
      scene: 'colon',
      speaker: 'beatriz',
      auditId: 'q_masc_confidencial',
      prof: 'M. J. Romero Bella + G. J. Duyos (LO 1/2025 + art. 287 LEC)',
      law: 'Art. 9 LO 1/2025 (Confidencialidad MASC) · Art. 287 LEC (Prueba Ilícita)',
      intro: 'Beatriz te observa girando su estilográfica. Tienes que elegir tu postura frente a la oferta de pasillo Y decidir qué hacer con la grabación filtrada de Inés y la oferta MASC:',
      options: [
        {
          text: 'Rechazar el acuerdo envenenado SIN enseñar todavía tu as de la pluma verde, respetar la confidencialidad absoluta del MASC (art. 9 LO 1/2025) y NO aportar la grabación de terceros como prueba ilícita directa (art. 287 LEC), usándola solo como hoja de ruta para destrozar a Inés con pruebas lícitas en sala.',
          correct: true,
          cred: +14,
          trust: +8,
          bal: +12,
          etica: +20,
          fb: '¡Clase magistral de ética y estrategia! En sala nunca quemas tu mejor baza antes de tiempo, respetas la confidencialidad absoluta del MASC (art. 9 LO 1/2025) y evitas una impugnación por prueba ilícita del art. 287 LEC (grabación hecha por un tercero ajeno a la llamada). Llegas al juicio limpia y con factor sorpresa intacto.'
        },
        {
          text: 'Aceptar el cheque de 600.000 € y firmar el pacto de silencio ahora mismo para cerrar el pleito sin riesgo de juicio.',
          correct: false,
          cred: 0,
          trust: -5,
          bal: 0,
          flag: 'pacto_pasillo_aceptado',
          jumpTo: 'act5_ending',
          fb: 'Has elegido la salida pragmática: firmas el acuerdo en la Calle Colón. Clara evita la ruina inmediata, pero el acantilado se pierde e Inés queda impune… Pasando al desenlace y Autopsia.'
        },
        {
          text: 'Aceptar el trato secreto con Inés (dejarle el resort a cambio de salvar la alquería) y amenazar a Beatriz con reproducir su oferta MASC delante de la jueza.',
          correct: false,
          cred: -12,
          bal: +6,
          etica: -45,
          alert: 1,
          flag: 'pacto_turbio_ines',
          fb: '¡Peligro ético y procesal! Las ofertas realizadas dentro del MASC son estrictamente confidenciales (art. 9 LO 1/2025: su aportación está prohibida), y pactar en la sombra con Inés decepciona profundamente a Pau y te empuja hacia una Victoria Pírrica.'
        },
        {
          text: 'Enseñarle hoy mismo a Beatriz tu prueba estrella de la pluma verde rota y el reverso al trasluz como farol para ver si suben el cheque.',
          correct: false,
          cred: -10,
          bal: -12,
          alert: 2,
          fb: '¡Error táctico grave! Nunca regales tu prueba sorpresa antes de la vista si vas a juicio: Beatriz toma nota meticulosa de tus cartas y vendrá blindada para la emboscada en el Acto V (+2 Alerta Rival).'
        }
      ]
    },

    // ================= ACTO V (CIUTAT DE LA JUSTÍCIA + DUELO ACE ATTORNEY + 5 FINALES) =================
    {
      id: 'act5_apertura',
      act: 5,
      actTitle: 'Acto V · Sala 4 de la Ciutat de la Justícia',
      type: 'decision',
      scene: 'justicia',
      speaker: 'amparo',
      audio: 'amparo',
      auditId: 'q_art285',
      prof: 'Rosa Sendra Morera / Pilar Colomer (Q18 examen real UV!)',
      law: 'Arts. 270 y 285.2 LEC (Reposición in voce + Protesta)',
      intro: 'La luz entra a raudales en la Sala 4. Doña Amparo Seguí Pons da dos golpes secos con su lápiz hexagonal verde. Nada más proponer tus pruebas clave (el cuaderno del invernadero y la carta lacrada recién obtenida), Beatriz salta como un resorte pidiendo su inadmisión por extemporáneas (art. 265 LEC). Doña Amparo frunce el ceño y amaga con inadmitirlas. <strong>¡Tienes tres segundos para reaccionar!</strong>',
      options: [
        {
          text: 'Guardar silencio respetuoso y reservarte el argumento directamente para el recurso de apelación tras la sentencia.',
          correct: false,
          cred: -14,
          bal: -12,
          fb: '¡TRAMPA MORTAL DEL EXAMEN REAL (Q18)! Si no reaccionas en el acto frente a la inadmisión de prueba, pierdes definitivamente el derecho a reproducirla en apelación.'
        },
        {
          text: 'Justificar su aportación como documento de fecha/conocimiento posterior (art. 270 LEC) y, si Su Señoría inadmite cualquier prueba, interponer EN EL ACTO recurso de reposición in voce (resuelto oralmente) y formular PROTESTA ex art. 285.2 LEC.',
          correct: true,
          cred: +15,
          bal: +14,
          fb: '¡EL LÁPIZ VERDE DE DOÑA AMPARO SE DETIENE CON RESPETO! «Muy bien, letrada, técnica procesal de primera. Quedan admitidos los documentos ex art. 270 LEC y consta su fundamentación». Beatriz aprieta la mandíbula.'
        },
        {
          text: 'Interponer recurso de apelación directo por escrito suspendiendo la vista durante 20 días.',
          correct: false,
          cred: -12,
          bal: -10,
          fb: 'Incorrecto: contra la inadmisión de prueba en Audiencia Previa o vista NO cabe apelación directa ni suspensiva, sino reposición oral en el acto + protesta (art. 285.2 LEC).'
        },
        {
          text: 'Pedir que se declare en rebeldía a Brisa Levantina porque equivale automáticamente a allanamiento.',
          correct: false,
          cred: -12,
          bal: -10,
          fb: 'Error clásico de examen (Q17): la rebeldía procesal (art. 496.2 LEC) NUNCA equivale a allanamiento ni a admisión de hechos.'
        }
      ]
    },

    {
      id: 'act5_cross1',
      act: 5,
      actTitle: 'Acto V · El Acorralamiento (Interrogatorio 1/2)',
      type: 'cross',
      scene: 'justicia',
      witness: 'ines',
      title: '⚖️ INTERROGATORIO EN SALA · El Anexo del 2 de Octubre',
      subtitle: 'Inés Benavent y Álvaro exhiben un supuesto «anexo confirmatorio» fechado el 2 de octubre. Navega por sus frases (◀ ▶), PRESIONA para sacar el lapsus y pulsa ¡OBJECIÓN! presentando la prueba exacta.',
      statements: [
        {
          id: 'st1',
          text: '«Señoría, todo este pleito es un malentendido emocional. Doña Consuelo quería salvar la empresa vendiendo el acantilado a Brisa Levantina.»',
          press: 'Marta: «¿Y por qué una sociedad que lleva 14 meses sin inscribirse (art. 39 LSC) pagaba solo 1,8 millones por algo que vale 14?» Inés sonríe fría: «El precio lo fijó ella libremente, letrada.»',
          contradictionEvidence: null
        },
        {
          id: 'st2',
          text: '«Es cierto que el 14 de septiembre firmó el contrato privado, pero por si alguien dudaba, el 2 DE OCTUBRE firmó ante mí este anexo confirmatorio en el despacho.»',
          press: 'Marta: «Describa exactamente cómo firmó Doña Consuelo ese anexo del 2 de octubre, señora Benavent.» Inés cae en la trampa de su propia vanidad: «¡Con absoluta lucidez y, como hizo hasta su último aliento, usando su inseparable PLUMA DE TINTA VERDE!»',
          unlockHint: '💡 ¡AHÍ ESTÁ EL LAPSUS! Mira la fecha (2 de octubre) y la TINTA VERDE. Presenta la prueba que destruye esa afirmación.',
          contradictionEvidence: ['ev_cuaderno_pluma', 'ev_reverso']
        },
        {
          id: 'st3',
          text: '«Además, ni el jardinero Mateu puede desmentirlo: sus propios tickets de autopista demuestran que apenas salía de la finca y nunca acompañó a la señora.»',
          press: 'Marta: «¿Se refiere al famoso ticket de peaje de la AP-7 del 14 de septiembre de 2024?» Inés parpadea nerviosa por primera vez…',
          unlockHint: '💡 También puedes clavarle aquí el ticket imposible de la AP-7 si lo descubriste, ¡o ir a por la contradicción principal de la tinta verde en la frase 2!',
          contradictionEvidence: ['ev_ticket_ap7']
        },
        {
          id: 'st4',
          text: '«Por tanto, el contrato es plenamente válido y la nieta solo intenta quedarse con un patrimonio que jamás gestionó.»',
          press: 'Doña Amparo golpea con el lápiz verde: «Vuelva a revisar las fechas concretas de las declaraciones anteriores, letrada.»',
          contradictionEvidence: null
        }
      ],
      successTitle: '¡CONTRADICCIÓN DEMOLEDORA — GIRO 4!',
      successText: '¡LA SALA ENMUDECE! Proyectas en la pantalla el Cuaderno del Invernadero y el reverso al trasluz: <strong>el 20 de septiembre Doña Consuelo rompió su pluma de tinta verde contra el mármol</strong> ante Mateu y desde el 21 de septiembre solo escribió en <strong>tinta negra</strong>. Era físicamente imposible firmar nada en tinta verde el 2 de octubre. ¡Tanto el contrato del 14/09 como el anexo del 2/10 fueron impresos sobre albaranes antiguos firmados en blanco que solo Inés custodiaba!'
    },

    {
      id: 'act5_cross2',
      act: 5,
      actTitle: 'Acto V · Contraataque de Beatriz Valls (Interrogatorio 2/2)',
      type: 'decision',
      scene: 'justicia',
      speaker: 'beatriz',
      auditId: 'q_contraataque',
      prof: 'Estrategia Procesal + Psicología en Sala',
      law: 'Art. 373 LEC (Careo) · Art. 217 LEC (Carga de la Prueba)',
      intro: 'Beatriz Valls intenta su última estocada desesperada: agita el <strong>recibo de 45.000 € de Clara</strong> para hundir la credibilidad de tu clienta… pero aún no sabe que Inés la ha utilizado a ella y a Álvaro como marionetas. ¿Cómo rematas la vista?',
      options: [
        {
          text: 'Exponer con elegancia quirúrgica la Carta Lacrada en Tinta Negra (última voluntad real de Consuelo para atrapar al ladrón interno), reconocer el recibo B2B con fecha adulterada en tinta roja y demostrar que Inés ocultó a su propia abogada Beatriz el negocio del resort.',
          correct: true,
          cred: +15,
          trust: +15,
          bal: +18,
          etica: +15,
          fb: '¡JAQUE MATE EN SALA! Al leer la carta en tinta negra y ver que Inés la engañó ocultándole correos, el orgullo profesional de Beatriz Valls se impone: cierra su carpeta de cuero con un golpe seco y dice a la jueza: «Esta dirección letrada no sostiene documentos cuya autenticidad ha quedado comprometida». ¡Álvaro mira horrorizado a Inés mientras Héctor sonríe desde la bancada!'
        },
        {
          text: 'Atacar a Beatriz en público sacando su viejo romance roto con Héctor hace quince años para avergonzarla ante la jueza.',
          correct: false,
          cred: -18,
          bal: -10,
          etica: -30,
          fb: '¡TRES GOLPES SECOS DEL LÁPIZ VERDE! Doña Amparo te corta de inmediato: «¡Letrada, le llamo al orden! La vida privada de su compañera es improcedente en esta sala». Pierdes credibilidad y das oxígeno al rival.'
        },
        {
          text: 'Negar que la firma del recibo de 45.000 € sea de Clara y pedir que se suspenda el juicio indefinidamente.',
          correct: false,
          cred: -14,
          trust: -12,
          bal: -12,
          fb: 'Mala jugada: la firma de Clara en el recibo sí es auténtica (lo manipulado era la fecha en blanco). Mentir sobre un hecho comprobable hace que Doña Amparo pierda la confianza en tu defensa.'
        },
        {
          text: 'Callarte y dejar que Clara improvise una explicación llorando desde su asiento.',
          correct: false,
          cred: -12,
          trust: -15,
          bal: -14,
          fb: 'Beatriz aprovecha tu silencio para acorralar a Clara. Nunca dejes desprotegida a tu clienta en el momento decisivo del interrogatorio.'
        }
      ]
    },

    {
      id: 'act5_closing',
      act: 5,
      actTitle: 'Acto V · El Alegato Final (3 Pilares)',
      type: 'closing',
      scene: 'justicia',
      speaker: 'amparo',
      title: '⚖️ ALEGATO FINAL INTERACTIVO · Construye la Sentencia',
      subtitle: 'Doña Amparo te concede tres minutos de conclusiones. Elige los 3 pilares jurídicos exactos que blindan el fallo definitivo.',
      pillars: [
        {
          id: 'p1',
          label: 'Pilar 1 · Acción Principal y Nulidad del Contrato',
          options: [
            { text: 'Acción reivindicatoria por despojo posesorio y anulabilidad simple por error de cálculo.', correct: false },
            { text: 'Acción declarativa de dominio (art. 348 CC) + nulidad radical del contrato del 14/09 (fabricado sobre firma en blanco) y falta de acuerdo de Junta para activo esencial (art. 160.f LSC).', correct: true },
            { text: 'Resolución del contrato por cláusula penal moderable del art. 1154 CC.', correct: false }
          ]
        },
        {
          id: 'p2',
          label: 'Pilar 2 · Responsabilidad Societaria de Inés y Brisa Levantina',
          options: [
            { text: 'Responsabilidad personal, solidaria e ilimitada de los socios ocultos por sociedad devenida irregular >1 año (art. 39 LSC) + levantamiento del velo (STS 28/05/1984).', correct: true },
            { text: 'Exclusión automática de Inés por mayoría simple sin resolución judicial aunque tuviese el 30% del capital.', correct: false },
            { text: 'Inscripción forzosa de la servilleta de La Pepica como estatuto social vinculante.', correct: false }
          ]
        },
        {
          id: 'p3',
          label: 'Pilar 3 · Sucesión de Villa Miralles y Protección de Testigos',
          options: [
            { text: 'Obligar a Clara a hacer escritura de partición aunque sea heredera única y desahuciar a Mateu por contrato temporal.', correct: false },
            { text: 'Validez de la inscripción por heredero único (art. 14 LH), colación a valor de partición si reclaman legítima (art. 1045 CC) y recalificación en vivienda habitual de Mateu (LAU 2026).', correct: true },
            { text: 'Reclamar indemnización del art. 1438 CC a favor de la empresa en régimen de gananciales.', correct: false }
          ]
        }
      ]
    },

    {
      id: 'act5_ending',
      act: 5,
      actTitle: 'Sentencia y Autopsia Jurídica',
      type: 'ending',
      scene: 'epilogo'
    }
  ];

  const ENDINGS = {
    S: {
      code: 'S',
      stamp: '🏆 FINAL S · SENTENCIA MAGISTRAL (FINAL IDEAL)',
      title: 'La Cosecha Compartida',
      img: './assets/caso/escena-epilogo-atardecer.jpg',
      summary: 'Doña Amparo estima íntegramente tu demanda con imposición de costas a la parte contraria y felicita expresamente tu técnica procesal. El contrato del 14/09 es declarado nulo de pleno derecho, se levanta el velo sobre la sociedad irregular Brisa Levantina (art. 39 LSC) y la fiscalía abre diligencias contra Inés Benavent por falsedad documental.',
      epilogue: 'Al atardecer en Villa Miralles, el aroma a azahar baña el acantilado. Clara y Héctor leen juntos la carta en tinta negra de Doña Consuelo; Mateu sonríe bajo su sombrero panamá sabiendo que su casita de El Campello está blindada por la LAU 2026; e incluso Beatriz Valls te manda una breve nota desde la Calle Colón: «Algún día cenaremos en La Pepica, Marta. Prometo llegar en taxi, no en dos minutos andando». Has ganado con la ley limpia y has salvado a toda una familia.'
    },
    A: {
      code: 'A',
      stamp: '🤝 FINAL A · VICTORIA PRAGMÁTICA (AGRIDULCE)',
      title: 'Pacto en la Calle Colón',
      img: './assets/caso/escena-calle-colon.jpg',
      summary: 'Cerraste un acuerdo extrajudicial antes de llegar a sentencia. Clara recibe una compensación económica sólida y evita la ruina de su taller, pero el acuerdo incluye estricta confidencialidad.',
      epilogue: 'En el tren de vuelta hacia València miras el mar por la ventanilla. Salvaste el futuro económico de tu clienta sin asumir el riesgo de costas… pero las excavadoras llegarán pronto al acantilado del Cabo de las Huertas e Inés Benavent sigue sonriendo en la dirección del futuro resort. En la Autopsia verás lo cerca que estuviste de tumbar toda la trama en sala.'
    },
    B: {
      code: 'B',
      stamp: '⚖️ FINAL B · VICTORIA PÍRRICA',
      title: 'Victoria de Hierro',
      img: './assets/caso/escena-ciudad-justicia.jpg',
      summary: 'Has conseguido frenar la venta de Villa Miralles y ganas el pleito en lo sustancial, pero el precio ha sido altísimo: los atajos éticos o las fisuras en la relación con tu clienta y Pau han dejado heridas abiertas.',
      epilogue: 'Sales victoriosa de la Ciutat de la Justícia, pero sales sola. Pau recoge sus carpetas en silencio decepcionado con los tratos en la sombra, y Doña Amparo deja constancia en sentencia de una severa advertencia sobre confidencialidad y buena fe procesal. Has aprendido una verdad esencial de la abogacía: cómo ganas importa tanto como ganar.'
    },
    C: {
      code: 'C',
      stamp: '🎭 FINAL C · DERROTA TÉCNICA (LA EMBOSCADA)',
      title: 'La Emboscada de la Tinta Verde',
      img: './assets/caso/escena-despacho-noche.jpg',
      summary: 'Tenías la verdad en la mano, pero dejaste desprotegido un flanco procesal o revelaste tus cartas demasiado pronto. Beatriz Valls aprovechó el hueco exacto en la vista oral para girar el tablero ante Doña Amparo.',
      epilogue: 'Es la derrota más instructiva que puede vivir una litigadora: no perdiste por falta de razón, sino por un error procesal o táctico concreto (como ocurre tantas veces en el Juzgado… y en el examen del Máster). Revisa la Autopsia Jurídica abajo y rebobina al Acto clave para ejecutar la revancha perfecta.'
    },
    D: {
      code: 'D',
      stamp: '📉 FINAL D · CONDENA EN COSTAS',
      title: 'Colapso en Estrado',
      img: './assets/caso/escena-despacho-noche.jpg',
      summary: 'La acumulación de errores procesales (MASC, acción elegida, inadmisión de prueba o fallos societarios) hundió tu credibilidad ante Doña Amparo y la demanda fue desestimada con condena en costas.',
      epilogue: 'Marta toma un café bien cargado en Russafa repasando cada artículo del Código Civil, la LEC y la LSC marcados en rojo. Todo gran abogado recuerda el primer pleito que le enseñó a no subestimar un plazo ni un artículo procesal. Usa la Autopsia Jurídica y rebobina para volver a la Sala 4 con el cuchillo entre los dientes.'
    }
  };

  const IDEAL_AUTOPSY_CHECKLIST = [
    { id: 'q_masc_cautelares', act: 1, title: 'Cautelares previas (sin MASC) + MASC paralelo', law: 'Arts. 5 y 7 LO 1/2025 · Arts. 721–730 LEC', ideal: 'Pedir medidas cautelares previas (excluidas de MASC, a instancia de parte con caución) y activar el MASC obligatorio en paralelo.' },
    { id: 'q_declarativa', act: 1, title: 'Acción Declarativa de Dominio vs. Reivindicatoria', law: 'Art. 348 CC (Cardós Elena)', ideal: 'Ejercitar acción declarativa de dominio + nulidad, porque Clara YA posee físicamente Villa Miralles.' },
    { id: 'q_irregular', act: 2, title: 'Sociedad Devenida Irregular (>1 año)', law: 'Art. 39 LSC · Art. 127 CCom (Q19 examen UV)', ideal: 'Calificar a Brisa Levantina (14 meses sin inscribir) como irregular con responsabilidad personal, solidaria e ilimitada de sus socios.' },
    { id: 'q_lau_mateu', act: 2, title: 'Chantaje a Mateu (LAU 2026) + Prueba de la Pluma Verde', law: 'LAU RDL 29/2026 · Ley 3/2013 LCRJA CV', ideal: 'Desmontar el falso alquiler temporal de 11 meses (carga de prueba en arrendador) para que Mateu entregue el cuaderno del 20/09.' },
    { id: 'q_sucesiones_clara', act: 2, title: 'Heredero Único + Confrontación Empática con Clara', law: 'Art. 14 LH · Art. 1045 CC (Duyos)', ideal: 'Inscripción mediante instancia privada legitimada (sin partición) y lograr que Clara confiese el recibo y entregue la Carta en Tinta Negra.' },
    { id: 'q_alvaro_patrimonio', act: 2, title: 'Permuta de Solar, LCCI (3%/12m) y Art. 1438 CC', law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC', ideal: 'Identificar la vulnerabilidad real de Álvaro: sin tercería en solar, hipoteca pasivo (no carga) y 1438 CC exclusivo de separación de bienes.' },
    { id: 'q_parasocial', act: 2, title: 'Pacto Parasocial de La Pepica', law: 'Art. 29 y 160.f LSC · STS 103/2016', ideal: 'No pedir nulidad societaria solo por el pacto parasocial (inoponible), sino impugnar por activo esencial sin junta y levantamiento del velo.' },
    { id: 'q_preliminares', act: 3, title: 'Diligencias Preliminares + Reverso al Trasluz', law: 'Arts. 256–263 LEC · Art. 160.f LSC', ideal: 'Pedir exhibición del original (caución 3d / demanda 1m) y voltearlo al trasluz descubriendo el albarán de agosto.' },
    { id: 'q_masc_confidencial', act: 4, title: 'Confidencialidad MASC + Prueba Ilícita', law: 'Art. 9 LO 1/2025 · Art. 287 LEC', ideal: 'Rechazar el acuerdo sucio sin revelar tu as, respetar la confidencialidad MASC y no aportar ilícitamente la grabación de terceros.' },
    { id: 'q_art285', act: 5, title: 'Reacción a Inadmisión de Prueba en Sala', law: 'Arts. 270 y 285.2 LEC (Q18 examen UV)', ideal: 'Invocar documento posterior (art. 270) e interponer reposición in voce resuelta en el acto + protesta (art. 285.2).' },
    { id: 'q_contraataque', act: 5, title: 'Remate en Sala y Alegato de 3 Pilares', law: 'Arts. 217 y 373 LEC · Art. 39 y 160.f LSC', ideal: 'Desactivar el recibo de Clara con la Carta en Tinta Negra y exponer el engaño de Inés ante Beatriz sin caer en ataques personales.' }
  ];

  return {
    meta: {
      title: 'El Expediente de Villa Miralles',
      subtitle: 'La última firma bajo los naranjos · València ↔ Alacant',
      duration: '45–60 min',
      acts: 5,
      endingsCount: 5
    },
    CHARACTERS,
    SCENES,
    AUDIOS,
    EVIDENCE,
    ACT2_LOCATIONS,
    STEPS,
    ENDINGS,
    IDEAL_AUTOPSY_CHECKLIST
  };
})();
