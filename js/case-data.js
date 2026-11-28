/* =====================================================================
   MODO CASO · DATA: "EL EXPEDIENTE DE VILLA MIRALLES"
   Thriller Jurídico Interactivo (45-60 min) · Cero Sesgo · Sin Spoilers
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
      bio: 'Heredera testamentaria de Villa Miralles. Sensible e inteligente, pero guarda secretos que pueden marcar el juicio.'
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
      summary: 'Instituye a Clara heredera universal de Villa Miralles y de las participaciones patrimoniales familiares.'
    },
    ev_irregular: {
      id: 'ev_irregular',
      icon: '🏢',
      title: 'Nota del Registro Mercantil de Alacant',
      tag: 'Acto II · Mercantil',
      summary: 'Brisa Levantina, S.L. otorgó escritura de constitución hace 14 meses y todavía no figura inscrita en el Registro Mercantil.'
    },
    ev_recibo45: {
      id: 'ev_recibo45',
      icon: '🧾',
      title: 'Recibo de 45.000 € (Taller de Clara)',
      tag: 'Acto II · Contratos',
      summary: 'Adelanto profesional para hornos del taller de cerámica firmado por Clara con una fecha manuscrita en tinta roja (05/09/2024).'
    },
    ev_ticket_ap7: {
      id: 'ev_ticket_ap7',
      icon: '🛣️',
      title: 'Ticket de «Peaje AP-7» (14/09/2024)',
      tag: 'Acto II · Expediente',
      summary: 'Comprobante de 14,85 € supuestamente abonado por Mateu en la salida Altea–València de la AP-7 el 14 de septiembre de 2024.'
    },
    ev_pepica_map: {
      id: 'ev_pepica_map',
      icon: '🗺️',
      title: 'Nota de campo · Ciutat de la Justícia / La Pepica',
      tag: 'Acto I · Campo',
      summary: 'Declaración del testigo rival sobre el recorrido a pie entre Av. Prof. López Piñero 14 y el Passeig de Neptú 6.'
    },
    ev_mascleta: {
      id: 'ev_mascleta',
      icon: '🧨',
      title: 'Nota de campo · Audio del 20 de marzo',
      tag: 'Acto II · Campo',
      summary: 'Buzón de voz donde Álvaro sitúa a Doña Consuelo en la Mascletà del 20 de marzo de 2024 en la Plaza del Ayuntamiento.'
    },
    ev_servilleta: {
      id: 'ev_servilleta',
      icon: '🍷',
      title: 'Servilleta firmada en La Pepica',
      tag: 'Acto II · Societario',
      summary: 'Acuerdo privado entre Consuelo y sus hijos comprometiéndose a no enajenar el acantilado sin unanimidad familiar.'
    },
    ev_cuaderno_pluma: {
      id: 'ev_cuaderno_pluma',
      icon: '🖋️',
      title: 'Cuaderno del Invernadero + Pluma verde rota (20/09)',
      tag: 'Acto II · Invernadero',
      summary: 'El 20 de septiembre Consuelo partió su pluma verde contra el mármol ante Mateu. Todas sus notas posteriores están escritas en tinta negra.'
    },
    ev_reverso: {
      id: 'ev_reverso',
      icon: '🔦',
      title: 'Reverso al trasluz del contrato original (14/09)',
      tag: 'Acto III · Forense',
      summary: 'En el reverso del original sobrevive el sello blanqueado de un albarán citrícola per arrovat de agosto de 2024 con el borde recortado.'
    },
    ev_llamada_ines: {
      id: 'ev_llamada_ines',
      icon: '📞',
      title: 'Llamada filtrada de Inés Benavent',
      tag: 'Acto IV · Grabación',
      summary: 'Grabación obtenida por un exempleado donde Inés revela que negocia la dirección del hotel a espaldas de Álvaro y Beatriz.'
    },
    ev_carpeta_negra: {
      id: 'ev_carpeta_negra',
      icon: '✉️',
      title: 'Carta lacrada en tinta negra (última noche)',
      tag: 'Acto II · Confidencia',
      summary: 'Carta autógrafa de Doña Consuelo en tinta negra: pide perdón a Héctor y explica por qué dejó Villa Miralles a Clara como trampa.'
    }
  };

  // =====================================================================
  // ALL OPTIONS STRICTLY LENGTH-BALANCED (ZERO BIAS) & BALANCED POSITIONS
  // NO MID-GAME RIGHT/WRONG FEEDBACK: ONLY DIEGETIC NARRATIVE REACTIONS!
  // FULL LEGAL EXPLANATIONS APPEAR ONLY IN THE FINAL AUTOPSIA JURÍDICA.
  // =====================================================================

  const ACT2_LOCATIONS = {
    russafa: {
      id: 'russafa',
      title: 'Imprenta del padre de Pau (Russafa)',
      subtitle: 'Nota del Registro Mercantil de Alacant + análisis forense del dosier reservado de Inés.',
      img: './assets/caso/escena-despacho-dia.jpg',
      badge: '🏛️ Mercantil + Mesa de Luz #1',
      audio: 'pau',
      speaker: 'pau',
      intro: [
        'Pau te espera entre bobinas de papel en la vieja imprenta de Russafa, agitando dos folios manchados de café y una lupa de cuentahílos.',
        '«Marta, escucha primero mi nota de voz y luego mira la certificación del <span class="caso-hl-clue">Registro Mercantil de Alacant</span>: <strong>Brisa Levantina, S.L.</strong> otorgó escritura pública hace <strong>14 meses</strong>… y todavía no ha presentado la inscripción.»'
      ],
      evidenceGrant: ['ev_irregular'],
      legalQuestion: {
        auditId: 'q_irregular',
        act: 2,
        title: 'Calificación de Brisa Levantina (14 meses sin inscribir)',
        prof: 'J. L. López Guardiola / P. Tortajada (Q19 examen UV)',
        law: 'Art. 39 LSC · Art. 127 CCom',
        prompt: 'Pau te pregunta cómo enfocar en tu estrategia la situación registral de Brisa Levantina, S.L. tras 14 meses desde su escritura sin inscribirse:',
        options: [
          {
            // A — CORRECT (balanced ~150 chars)
            text: 'Calificarla como sociedad devenida irregular (superado el año): se aplica régimen de sociedad colectiva y sus socios responden personal y solidariamente.',
            correct: true,
            cred: +12,
            bal: +10,
            reaction: 'Pau anota tu enfoque en la carpeta de estrategia societaria con un pósit amarillo: «Entendido, Marta. Entonces podemos ir directamente contra el patrimonio personal de quien esté detrás».',
            autopsyReason: 'Ex art. 39 LSC, transcurrido 1 año desde el otorgamiento de la escritura sin solicitar inscripción, la sociedad deviene irregular: si su objeto es mercantil aplica el régimen de la sociedad colectiva, respondiendo los socios personal, solidaria e ilimitadamente.'
          },
          {
            // B — WRONG (~151 chars)
            text: 'Tratarla todavía como sociedad en formación pendiente de trámite: únicamente responde el patrimonio social aportado hasta que un juez declare su nulidad.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Pau subraya tu indicación y guarda la certificación registral en la funda de plástico: «Vale, apuntado como sociedad en formación para no abrir aún frente contra los socios».',
            autopsyReason: 'Error de examen (Q19): la sociedad en formación dura como máximo 1 año (o hasta verificarse la voluntad de no inscribir). Al cumplirse 14 meses ya es sociedad irregular (art. 39 LSC) con responsabilidad personal y solidaria de socios.'
          },
          {
            // C — WRONG (~150 chars)
            text: 'Aceptar que la compraventa es plenamente eficaz frente a terceros porque la inscripción mercantil de una S.L. tiene efectos meramente declarativos.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Pau frunce ligeramente el ceño pero toma nota en silencio: «De acuerdo, entonces no atacamos la falta de personalidad jurídica de Brisa Levantina».',
            autopsyReason: 'Incorrecto: la inscripción en el Registro Mercantil de una S.L. es constitutiva para adquirir la personalidad jurídica propia de la sociedad de capital (art. 33 LSC), nunca meramente declarativa.'
          },
          {
            // D — WRONG (~150 chars)
            text: 'Sostener que la falta de inscripción provoca la extinción automática de todos sus contratos previos sin responsabilidad patrimonial de sus fundadores.',
            correct: false,
            cred: -6,
            bal: -5,
            reaction: 'Pau cierra el cuaderno y te pasa la lupa: «Apuntado así en el borrador, aunque tendremos que ver cómo reacciona el juzgado mercantil a esa tesis».',
            autopsyReason: 'Inexacto: cualquier socio puede instar la disolución (art. 40 LSC), pero los contratos celebrados no desaparecen sin responsabilidad; precisamente responden personal y solidariamente los socios (art. 39 LSC).'
          }
        ]
      },
      lightbox: {
        title: '🔍 MESA DE LUZ #1 · Dosier reservado de Inés',
        subtitle: 'Examina el papel y señala los 3 pasajes sospechosos que quieres incorporar a tu expediente para analizarlos antes del juicio.',
        targetCount: 3,
        canFlip: false,
        frontHeader: 'EXPEDIENTE INTERNO · CONTABILIDAD Y GESTIÓN FINCAS MIRALLES',
        frontSub: 'Anexos reservados por Dª Inés Benavent (Control Financiero)',
        hotspots: [
          {
            id: 'hs_recibo',
            isClue: true,
            tag: 'HALLAZGO 1 · RECIBO TALLER DE CLARA (45.000 €)',
            text: 'RECIBO DE ADELANTO PROFESIONAL — Taller Cerámica Clara Miralles (Altea): «Recibí 45.000 € para hornos del taller profesional. Cláusula penal: 150 €/día por retraso. Fecha: [añadida a bolígrafo rojo: 05/09/2024]».',
            foundMsg: 'Has subrayado el recibo del taller profesional de Clara: llama la atención la cláusula penal por retraso y esa fecha añadida a bolígrafo rojo. Queda guardado en tu Expediente.',
            evidence: 'ev_recibo45',
            flag: 'sabe_recibo45'
          },
          {
            id: 'hs_decoy1',
            isClue: false,
            text: 'Fianza de alquiler del local comercial anexo en València: 2 mensualidades en metálico más aval bancario adicional de 6 meses.',
            decoyMsg: 'Lo revisas con la lupa: parece un clausulado estándar de local comercial. Sigue examinando el resto del documento.'
          },
          {
            id: 'hs_ap7',
            isClue: true,
            tag: 'HALLAZGO 2 · TICKET DE PEAJE AP-7 (14/09/2024)',
            text: 'COMPROBANTE DE GASTO ADJUNTO CONTRA MATEU LLOPIS: «Autopista AP-7 · Peaje Salida Altea – València · Fecha: 14/09/2024 · Importe abonado: 14,85 € · Vehículo Mercedes matrícula 4821-GKM».',
            foundMsg: 'Has destacado el ticket de peaje de la AP-7 fechado en septiembre de 2024 (14,85 €). ¿Seguro que existía ese peaje en 2024? Guardado en tu Expediente.',
            evidence: 'ev_ticket_ap7',
            flag: 'ap7_pillado',
            osint: true
          },
          {
            id: 'hs_lph',
            isClue: true,
            tag: 'HALLAZGO 3 · ACTA DE JUNTA DEL EDIFICIO EIXAMPLE',
            text: 'ACTA JUNTA PROPIETARIOS EDIFICIO EIXAMPLE: «La propuesta de ceder la azotea fue RECHAZADA en Junta por mayoría de asistentes, pero al no oponerse los ausentes en 30 días, computamos su voto presunto como SÍ y declaramos aprobado el acuerdo».',
            foundMsg: 'Has marcado ese cómputo del voto presunto de los ausentes sobre una propuesta que había sido rechazada en Junta. Lo anotas en tu Expediente.',
            flag: 'lph_pillado'
          }
        ]
      }
    },

    colon: {
      id: 'colon',
      title: 'Sede Calle Colón · Despacho de Álvaro',
      subtitle: 'Reunión tensa con Álvaro Miralles. Descubre su situación patrimonial y escucha su buzón de voz.',
      img: './assets/caso/escena-calle-colon.jpg',
      badge: '💼 Patrimonial + Familia + Audio',
      audio: 'alvaro',
      speaker: 'alvaro',
      intro: [
        'Álvaro te recibe en una sala acristalada de la Calle Colón limpiando despacio sus gafas de sol. «Los románticos pintáis acuarelas de la finca, Marta; yo pago 200 nóminas cuando el granizo revienta la cosecha».',
        'Sobre el aparador alcanzas a leer el resumen de sus frentes personales: una promoción fallida en Alacant mediante <em>permuta de solar por obra futura</em>, un <em>aval a primer requerimiento</em>, una hipoteca en su 3.er año de 10 y la liquidación de su reciente divorcio en régimen de gananciales.'
      ],
      osintChallenge: {
        flag: 'mascleta_pillada',
        evidence: 'ev_mascleta',
        badge: '🔍 APUNTE DE INVESTIGACIÓN DE CAMPO · VALÈNCIA',
        question: 'En su audio, Álvaro sitúa a Doña Consuelo el «20 de marzo de 2024 viendo la Mascletà de las 14:00 en la Plaza del Ayuntamiento de València». Si compruebas el calendario real, ¿qué anotas en tu libreta?',
        hint: 'Puedes contrastar el dato fuera del juego si quieres: calendario oficial de las Fallas de València.',
        options: [
          { text: 'La coartada hace aguas porque la Mascletà de Fallas se dispara a las 12:00 del mediodía y nunca a las 14:00.', correct: false },
          { text: 'La coartada es coherente porque en 2024 el 20 de marzo fue festivo fallero y se celebró la última Mascletà.', correct: false },
          { text: 'La coartada es falsa porque las Fallas acaban el 19 de marzo con la Cremà y el 20 de marzo no existe Mascletà.', correct: true }
        ],
        reaction: 'Cierras tu libreta de campo tras anotar tu conclusión sobre la fecha del 20 de marzo. Álvaro sonríe sin saber exactamente qué acabas de apuntar.',
        autopsyIdeal: 'Las Fallas terminan el 19 de marzo (San José) con la Cremà: el 20 de marzo jamás hay Mascletà en la Plaza del Ayuntamiento (la hora de las 14:00 sí era correcta).'
      },
      legalQuestion: {
        auditId: 'q_alvaro_patrimonio',
        act: 2,
        title: 'Diagnóstico patrimonial y familiar de Álvaro',
        prof: 'A. Primo Llácer + J. M. Cardós + M. J. Romero Bella',
        law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC',
        prompt: 'Antes de despedirte, resumes en tu nota interna la verdadera debilidad jurídica de Álvaro para usarla como palanca negociadora:',
        options: [
          {
            // A — WRONG (~170 chars)
            text: 'En la permuta de solar conserva tercería de dominio si quiebra el promotor, y en su divorcio en gananciales su exmujer puede exigirle la compensación del art. 1438 CC.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Guardas la nota interna en tu cartera. Álvaro te acompaña hasta el ascensor con una sonrisa confiada, convencido de que no has medido del todo su verdadera presión financiera.',
            autopsyReason: 'Doble fallo clásico: en la permuta de solar por obra futura el cedente NO tiene tercería de dominio (solo derecho de crédito, STS 15/06/1992), y el art. 1438 CC SOLO cabe en separación de bienes, nunca en gananciales.'
          },
          {
            // B — WRONG (~170 chars)
            text: 'Su aval a primer requerimiento le deja oponer defectos de obra al banco, y su hipoteca en primera mitad exige impagar el 7% del capital o 15 cuotas para vencer.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Anotas esos cálculos en tu dosier. Al cerrar la puerta acristalada, Álvaro consulta nervioso la pantalla del móvil donde parpadea un correo de su entidad bancaria.',
            autopsyReason: 'Al revés en ambos puntos: el aval a primer requerimiento es abstracto (no permite oponer excepciones del contrato subyacente salvo fraude), y el 7%/15 cuotas es para la SEGUNDA mitad (1ª mitad = 3%/12 cuotas, art. 24 LCCI).'
          },
          {
            // C — CORRECT (~171 chars)
            text: 'En la permuta solo tiene derecho de crédito (sin tercería), su hipoteca en 1ª mitad vence al 3% o 12 cuotas (LCCI), y en gananciales no cabe 1438 CC ni hipoteca como carga.',
            correct: true,
            cred: +12,
            bal: +10,
            reaction: 'Anotas con precisión quirúrgica los tres frentes en tu carpeta. Al ver que mencionas de pasada su permuta y el aval, Álvaro deja de limpiar las gafas durante un segundo largo.',
            autopsyReason: 'Triplete exacto de Cardós, Primo y Romero Bella: sin tercería en permuta de solar (STS 15/06/1992), vencimiento anticipado en 1ª mitad al 3% o 12 cuotas (art. 24 LCCI), art. 1438 CC exclusivo de separación de bienes e hipoteca = pasivo (no carga del matrimonio, STS 28/03/2011).'
          },
          {
            // D — WRONG (~170 chars)
            text: 'La indemnización por accidente de tráfico cobrada durante el matrimonio entra en el activo ganancial y permite saldar la hipoteca como carga ordinaria del matrimonio.',
            correct: false,
            cred: -6,
            bal: -5,
            reaction: 'Incorporas esa previsión a tu informe familiar sobre Álvaro y bajas hacia la calle Colón pensando en cómo afectará a la negociación.',
            autopsyReason: 'Error de Palmira Trelis: las indemnizaciones por daños personales son bienes PRIVATIVOS (art. 1346.6º CC), y la hipoteca nunca es carga del matrimonio sino pasivo patrimonial al 50%.'
          }
        ]
      }
    },

    carme: {
      id: 'carme',
      title: 'Bar El Fondillón (Barrio del Carme)',
      subtitle: 'Reúnete con Héctor Miralles, el hermano desterrado. Guarda la servilleta firmada en La Pepica.',
      img: './assets/caso/escena-bar-carme.jpg',
      badge: '🍷 Pacto Parasocial + El Carme',
      audio: 'hector',
      speaker: 'hector',
      intro: [
        'En la penumbra cálida del Carme suena un saxofón suave. Héctor despliega sobre el mármol una vieja <span class="caso-hl-clue">servilleta de tela del Restaurante La Pepica</span> firmada hace doce años por Doña Consuelo y sus hijos: todos se comprometieron a <em>no vender jamás el acantilado sin unanimidad familiar</em>.',
        '«Toma, abogada», te dice con media sonrisa ácida. «¿Qué vas a hacer con esto delante de Beatriz Valls? Te aviso de que se sabe la Ley de Sociedades de memoria.»'
      ],
      evidenceGrant: ['ev_servilleta'],
      legalQuestion: {
        auditId: 'q_parasocial',
        act: 2,
        title: 'Uso procesal de la Servilleta de La Pepica',
        prof: 'J. L. López Guardiola / P. Tortajada (Mercantil UV)',
        law: 'Art. 29 y 204 LSC · STS 103/2016 · STS 28/05/1984',
        prompt: 'Le explicas a Héctor cuál será tu planteamiento jurídico con esa servilleta firmada entre socios:',
        options: [
          {
            // A — WRONG (~165 chars)
            text: 'Impugnar directamente el acuerdo de la Junta en lo Mercantil apoyándonos solo en la servilleta, porque un pacto unánime entre socios prevalece siempre sobre estatutos.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Héctor apura su copa y enarca una ceja: «Si tú lo dices, abogada… pero me da que Bea lleva años esperando que alguien le entre exactamente por ese carril».',
            autopsyReason: 'Trampa clásica de López Guardiola: los pactos parasociales son inoponibles a la sociedad (art. 29 LSC) y, según la STS 103/2016, su mero incumplimiento NO basta por sí solo para anular un acuerdo social.'
          },
          {
            // B — WRONG (~165 chars)
            text: 'Descartar por completo el documento porque los pactos parasociales carecen de cualquier eficacia entre firmantes mientras no se eleven a escritura y se inscriban.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Héctor dobla la servilleta con gesto escéptico y la desliza despacio hacia el borde de la mesa: «Doce años guardándola para que acabe en el cajón… en fin, tú mandas».',
            autopsyReason: 'Incorrecto: los pactos parasociales sí son válidos y exigibles entre las partes firmantes (art. 1255 CC) aunque no consten en escritura ni en el Registro; solo son inoponibles frente a la sociedad.'
          },
          {
            // C — WRONG (~165 chars)
            text: 'Acumular la acción contractual de incumplimiento del pacto parasocial ante el Juzgado de lo Mercantil como cuestión principal junto con una querella por administración.',
            correct: false,
            cred: -6,
            bal: -4,
            reaction: 'Héctor asiente despacio sin soltar del todo la servilleta: «Suena agresivo, Marta. Ya veremos si el juez mercantil te compra esa acumulación o nos devuelve el escrito».',
            autopsyReason: 'Error competencial: el incumplimiento contractual de un pacto parasocial se ventila ante el Juzgado de Primera Instancia (civil), mientras la impugnación de acuerdos sociales corresponde al Juzgado de lo Mercantil.'
          },
          {
            // D — CORRECT (~166 chars)
            text: 'Tratar el pacto como inoponible a la sociedad (reclamable en 1ª Instancia) y atacar en lo Mercantil el acuerdo lesivo por activo esencial sin junta y levantamiento del velo.',
            correct: true,
            cred: +12,
            bal: +10,
            flag: 'hector_aliado',
            reaction: 'Héctor se reclina hacia atrás y sonríe por primera vez en toda la tarde: «Vaya… por fin alguien que lee el tablero tan fino como Bea. Cuenta conmigo si necesitas que declare».',
            autopsyReason: 'Enfoque impecable: el pacto parasocial es inoponible a la sociedad (art. 29 LSC, STS 103/2016) y se exige en 1ª Instancia; en el Mercantil impugnas por lesión del interés social / falta de acuerdo de junta para activo esencial (art. 160.f y 204 LSC, legitimación 1%) + levantamiento del velo (STS 28/05/1984).'
          }
        ]
      }
    },

    invernadero: {
      id: 'invernadero',
      title: 'Invernadero de Villa Miralles (Alacant)',
      subtitle: 'Habla con Mateu Llopis, custodio de la finca durante 40 años. Inés amenaza con echarlo de su casa.',
      img: './assets/caso/escena-invernadero.jpg',
      badge: '🍋 Arrendamientos + Invernadero',
      audio: 'mateu',
      speaker: 'mateu',
      intro: [
        'El invernadero huele a azahar y tierra húmeda. Mateu gira su sombrero panamá entre las manos: «La señora Inés me dice que mi casita de servicio tiene un <em>contrato temporal de 11 meses</em> —el segundo seguido que me hacen firmar— y que en diez días me echa a la calle si hablo».',
        'Sobre la mesa de mármol descansa el viejo <span class="caso-hl-clue">cuaderno de ventas de naranjas per arrovat</span> (pesadas por el <em>alfarrassador</em>) y una <strong>pluma estilográfica verde partida en dos</strong>.'
      ],
      evidenceGrant: ['ev_cuaderno_pluma'],
      legalQuestion: {
        auditId: 'q_lau_mateu',
        act: 2,
        title: 'Respuesta al desahucio de Mateu y albaranes agrarios',
        prof: 'José María Cardós Elena (LAU RDL 29/2026 + Ley 3/2013 CV)',
        law: 'LAU (RDL 29/2026) · Ley 3/2013 LCRJA CV',
        prompt: 'Mateu te mira esperando saber si Inés puede echarlo de verdad en diez días y qué valor tienen esos cuadernos agrarios valencianos:',
        options: [
          {
            // A — WRONG (~164 chars)
            text: 'Le avisas de que al figurar «temporada» e inferior a 12 meses el contrato se presume temporal, recayendo sobre Mateu la carga de probar su necesidad de vivienda.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'El rostro de Mateu se ensombrece. Apoya el sombrero sobre el cuaderno y baja la vista: «Entonces mejor no me meta en líos, señorita… a mi edad no puedo quedarme en la calle».',
            autopsyReason: 'Al revés: tras la reforma LAU 2026 (RDL 29/2026, temario Cardós), el arrendamiento temporal (32 días–12 meses) exige causa temporal justificada y la carga de la prueba recae en el ARRENDADOR, nunca en el inquilino.'
          },
          {
            // B — CORRECT (~165 chars)
            text: 'Le explicas que sin causa temporal probada por el arrendador y tras dos contratos seguidos deviene vivienda habitual (LAU 2026), y anotas la vigente Ley 3/2013 CV.',
            correct: true,
            cred: +12,
            bal: +12,
            flag: 'mateu_aliado',
            reaction: 'Mateu suelta un suspiro hondo, se quita el sombrero y te entrega el cuaderno abierto por el 20 de septiembre: «Nadie me había hablado con tanta claridad desde que murió la señora. Escuche lo que le grabé».',
            autopsyReason: 'Exacto: en la reforma LAU 2026, sin causa temporal real acreditada por el arrendador —y más aún tras 2 contratos consecutivos— el contrato se recalifica en vivienda habitual (prórroga obligatoria 5/7 + 3 años). Además la Ley 3/2013 LCRJA (per arrovat / alfarrassador) es la única ley foral valenciana vigente tras las STC de 2016.'
          },
          {
            // C — WRONG (~164 chars)
            text: 'Le propones firmar hoy una cláusula de renuncia anticipada a su derecho de tanteo y retracto a cambio de que Inés le prorrogue el alquiler temporal otros dos años.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Mateu sacude lentamente la cabeza mirando los limoneros: «No me fío de firmar más papeles con doña Inés, señorita. Ya bastante daño nos han hecho las firmas rápidas».',
            autopsyReason: 'Incorrecto: la reforma LAU 2026 prohíbe expresamente la renuncia anticipada al derecho de tanteo y retracto en arrendamientos de vivienda habitual.'
          },
          {
            // D — WRONG (~164 chars)
            text: 'Le aclaras que el alquiler sí está protegido, pero le adviertes de que los albaranes per arrovat carecen de marco legal porque el Constitucional anuló la Ley 3/2013.',
            correct: false,
            cred: -6,
            bal: -4,
            reaction: 'Mateu arquea las cejas extrañado: «¿Anulada? Qué raro, en la cooperativa siguen pesando per arrovat todos los años… pero bueno, llévese el cuaderno si le sirve».',
            autopsyReason: 'Trampa favorita de Cardós Elena: la Ley 3/2013 de Contratos Agrarios de la Comunitat Valenciana (a ull, per arrovat, alfarrassador, tornallom) es la ÚNICA ley civil foral valenciana que NO fue anulada por el TC en 2016.'
          }
        ]
      }
    },

    clara_altea: {
      id: 'clara_altea',
      title: 'Taller de Clara en Altea (Confrontación)',
      subtitle: 'Giro 1: Clara ocultó el recibo de 45.000 € y la carpeta lacrada. Además, Beatriz intenta bloquear el Registro.',
      img: './assets/caso/escena-villa-miralles.jpg',
      badge: '🎭 Giro 1 + Sucesiones',
      speaker: 'clara',
      intro: [
        'Encuentras a Clara limpiándose pigmento azul de los dedos. Su rostro palidece cuando pones sobre la mesa las cartas boca arriba: sabes del <strong>recibo de 45.000 €</strong> de su taller y viste asomar la <span class="caso-hl-clue">carpeta lacrada</span> en su bolso la primera mañana.',
        'Además, acaba de llegar un burofax de Beatriz Valls intentando frenar la inscripción de Villa Miralles porque <em>«Clara aún no ha otorgado escritura pública de cuaderno particional notarial»</em>.'
      ],
      legalQuestion: {
        auditId: 'q_sucesiones_clara',
        act: 2,
        title: 'Inscripción de Heredero Único y Secreto de Clara',
        prof: 'Guillermo José Duyos Lledó (Q16 examen real UV)',
        law: 'Art. 14 LH · Arts. 818, 1045 y 1057.2 CC',
        prompt: 'Respondes al bloqueo registral de Beatriz y decides cómo gestionar los secretos de tu clienta antes del juicio:',
        options: [
          {
            // A — WRONG (~170 chars)
            text: 'Admites que hace falta escritura pública de partición notarial para inscribir la finca, y acuerdas con Clara no mencionar el recibo de 45.000 € para evitar distracciones.',
            correct: false,
            cred: -12,
            trust: -10,
            bal: -10,
            reaction: 'Clara parece aliviada al oír que no removerás el recibo, aunque vuelve a cerrar su bolso deprisa sin enseñarte la carpeta lacrada: «Gracias, Marta… mejor dejarlo apartado».',
            autopsyReason: 'Doble error: (1) el heredero único NO hace partición (basta instancia privada con firma legitimada ex art. 14 LH, Q16 examen UV); (2) ocultar el recibo permite a Beatriz detonarlo por sorpresa en sala.'
          },
          {
            // B — WRONG (~170 chars)
            text: 'Propones designar un contador-partidor dativo (que exige el 75% del haber hereditario) y reprendes duramente a Clara advirtiendo que podrías dejar hoy mismo su defensa.',
            correct: false,
            cred: -6,
            trust: -25,
            bal: -6,
            reaction: 'Clara se quita las gafas con los ojos vidriosos y retrocede un paso: «Si tampoco tú confías en mí, Marta, no tiene sentido que te enseñe nada más hoy».',
            autopsyReason: 'El contador-partidor dativo exige el 50% del haber hereditario (no 75%, art. 1057.2 CC) y no procede con heredero único. Además, quebrar la confianza de tu clienta te impide obtener la Carta en Tinta Negra.'
          },
          {
            // C — CORRECT (~171 chars)
            text: 'Rechazas la partición —al ser heredera única basta instancia privada legitimada (art. 14 LH) y colación al momento de partición— y pides a Clara sinceridad con empatía.',
            correct: true,
            cred: +12,
            trust: +20,
            bal: +10,
            flag: 'clara_confeso',
            evidenceGrant: ['ev_carpeta_negra'],
            reaction: 'Clara respira hondo, se quita las gafas despacio y saca por fin la <strong>carpeta con lacre rojo</strong> de su bolso: «Tienes razón, Marta. Si voy a confiar en alguien, es en ti. Lee esta carta en tinta negra de mi abuela».',
            autopsyReason: 'Jugada impecable (Duyos Q16): el heredero único no hace partición (instancia privada con firma legitimada ex art. 14 LH); las donaciones en colación se valoran al momento de la partición (art. 1045 CC); y ganarte la confianza de Clara desbloquea la Carta en Tinta Negra.'
          },
          {
            // D — WRONG (~170 chars)
            text: 'Sostienes que las donaciones antiguas a Álvaro se colacionan a su valor histórico de hace 12 años y pides a Clara que guarde la carpeta lacrada hasta después de sentencia.',
            correct: false,
            cred: -10,
            trust: -5,
            bal: -8,
            reaction: 'Clara asiente obediente y guarda la carpeta en un cajón del taller bajo llave: «Como tú digas, Marta, ya me dirás cuándo hace falta sacarla».',
            autopsyReason: 'Error de colación: ex art. 1045 CC los bienes donados se valoran al momento de evaluarse los bienes hereditarios (partición), no al tiempo de la donación; y dejar fuera la carpeta lacrada te desarma en sala.'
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
      nextLabel: 'Decidir el movimiento urgente de las próximas 72 horas →'
    },

    {
      id: 'act1_dec_masc',
      act: 1,
      actTitle: 'Acto I · La Hoja de Encargo',
      type: 'decision',
      scene: 'despachoDia',
      speaker: 'pau',
      auditId: 'q_masc_cautelares',
      prof: 'Guillermo José Duyos Lledó · LO 1/2025 (MASC y Cautelares)',
      law: 'Arts. 5 y 7 LO 1/2025 · Arts. 264.4º y 721–730 LEC',
      intro: 'Pau te mira nervioso con el calendario en la mano: «Marta, si firman ante notario el viernes perdemos el acantilado frente a terceros hipotecarios (art. 34 LH). Pero acaba de entrar en vigor la <strong>LO 1/2025 del MASC obligatorio</strong>. ¿Qué presentamos HOY mismo?»',
      options: [
        {
          // A — WRONG (~170 chars)
          text: 'Presentar hoy mismo la demanda ordinaria principal directamente sin intento previo de MASC, justificando en otrosí la urgencia patrimonial inminente de las 72 horas.',
          correct: false,
          cred: -14,
          bal: -10,
          alert: 1,
          reaction: 'Pau prepara la demanda completa a toda velocidad y la presenta telemáticamente por LexNET. Horas después llega el justificante de registro, aunque queda pendiente el examen de admisión del LAJ.',
          autopsyReason: 'Fallo grave de procedibilidad (arts. 264.4º y 403.2 LEC): en el juicio ordinario civil acreditar un MASC previo es obligatorio y la mera urgencia económica NO exime; conlleva inadmisión de plano.'
        },
        {
          // B — WRONG (~170 chars)
          text: 'Enviar hoy un escrito breve al Juzgado solicitando que acuerde de oficio una anotación preventiva de demanda sin ofrecer caución previa por tratarse de una herencia.',
          correct: false,
          cred: -12,
          bal: -8,
          alert: 1,
          reaction: 'Remites el escrito al decanato pidiendo la intervención protectora del juzgado. Clara pregunta si el Registro quedará bloqueado antes del viernes; toca esperar la providencia.',
          autopsyReason: 'Doble error de Duyos: en el proceso civil las medidas cautelares NUNCA se acuerdan de oficio (art. 721.2 LEC, solo actor principal o reconvencional) y la caución previa es imperativa (art. 728.3 LEC).'
        },
        {
          // C — CORRECT (~171 chars)
          text: 'Pedir hoy medidas cautelares previas (anotación preventiva con fumus, periculum y caución, exentas de MASC) y lanzar en paralelo el MASC para demandar en plazo coordinado.',
          correct: true,
          cred: +14,
          trust: +10,
          bal: +12,
          reaction: 'Pau sale disparado con el poder y el resguardo de caución mientras tú remites la oferta vinculante confidencial (MASC) con firma de letrada. El expediente queda en marcha antes del mediodía.',
          autopsyReason: 'Jugada perfecta: las medidas cautelares previas (arts. 721–730 LEC) están EXCLUIDAS del MASC obligatorio (art. 5 LO 1/2025) y congelan el Registro de inmediato; en paralelo inicias el MASC (abogado preceptivo >2.000 €) coordinado con el plazo de 20 días para la demanda (art. 7 LO 1/2025).'
        },
        {
          // D — WRONG (~170 chars)
          text: 'Enviar primero un burofax MASC y esperar obligatoriamente los 30 días naturales sin respuesta antes de dirigir cualquier solicitud de medida cautelar ante el juzgado.',
          correct: false,
          cred: -8,
          trust: -12,
          bal: -10,
          reaction: 'Envías el burofax a la Calle Colón y anotas en la agenda el plazo de 30 días. Clara se muerde los labios mirando el reloj: «¿Y si el viernes ya han firmado ante notario?»',
          autopsyReason: 'Error estratégico: no había que esperar 30 días para bloquear el Registro. Las medidas cautelares previas están exentas de MASC precisamente para evitar que un tercero hipotecario (art. 34 LH) blinde el bien en 72 horas.'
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
      intro: 'Viajas a <strong>Villa Miralles (Alacant)</strong> para inspeccionar la finca. Clara vive dentro y conserva las llaves y la posesión pacífica del acantilado, pero <em>Brisa Levantina</em> exhibe su contrato privado perturbando su título de propiedad. ¿Qué acción principal incluyes en el suplico de tu demanda?',
      options: [
        {
          // A — CORRECT (~156 chars)
          text: 'Acción declarativa de dominio acumulada a nulidad contractual, porque Clara ya posee físicamente la finca y necesita confirmar su titularidad frente al contrato.',
          correct: true,
          cred: +12,
          bal: +10,
          reaction: 'Fijas ese suplico en el borrador de demanda mientras contemplas el acantilado desde la terraza. Clara te entrega las copias de las llaves y las notas simples.',
          autopsyReason: 'Clavado (Cardós Elena): cuando el propietario YA posee el inmueble y otro discute su titularidad, procede la acción declarativa de dominio (art. 348 CC) + nulidad radical, nunca la reivindicatoria.'
        },
        {
          // B — WRONG (~156 chars)
          text: 'Acción reivindicatoria del art. 348 CC con petición expresa de restitución posesoria y lanzamiento frente a Brisa Levantina por la perturbación de su título.',
          correct: false,
          cred: -10,
          bal: -8,
          reaction: 'Anotas la acción reivindicatoria como eje principal del suplico y guardas los planos catastrales en tu maletín antes de salir al jardín.',
          autopsyReason: 'Trampa clásica de Cardós: la acción reivindicatoria corresponde al propietario NO poseedor frente al poseedor no propietario. Como Clara ya tiene la posesión pacífica, la reivindicatoria falla en su presupuesto.'
        },
        {
          // C — WRONG (~156 chars)
          text: 'Acción negatoria de servidumbre y gravámenes reales orientada a declarar la finca libre de cargas frente a la pretensión urbanística de los tíos de Clara.',
          correct: false,
          cred: -8,
          bal: -6,
          reaction: 'Dejas marcada la acción negatoria en tus notas de campo mientras bajas por los escalones de piedra hacia los naranjos.',
          autopsyReason: 'Error de acción real: la acción negatoria protege frente a gravámenes o derechos reales limitados (servidumbres, inmisiones), no frente a quien discute la titularidad íntegra del dominio.'
        },
        {
          // D — WRONG (~156 chars)
          text: 'Expediente de jurisdicción voluntaria de deslinde ante el Letrado de la Administración de Justicia para fijar registralmente el perímetro completo del acantilado.',
          correct: false,
          cred: -8,
          bal: -5,
          reaction: 'Apuntas el expediente de deslinde en el cuaderno y te diriges hacia la verja principal de Villa Miralles.',
          autopsyReason: 'Improcedente: el deslinde (LJV fincas no inscritas / art. 200 LH notarial inscritas) solo fija linderos confusos entre colindantes, no anula una compraventa fraudulenta ni declara el dominio.'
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
        'Mientras Beatriz te entrega un acta notarial de manifestaciones, Mateu murmura casi para sí: <span class="caso-hl-clue">«Qué genio tenía Doña Consuelo… el 20 de septiembre se enfadó tanto con unos papeles que estampó su vieja pluma verde contra el mármol y la partió»</span>. Beatriz ni le presta atención y sonríe fría: <em>«Por cierto, Marta, uno de nuestros empleados declara que el 14 de septiembre salió a las 13:55 de la <strong>Ciutat de la Justícia de València</strong> (Av. Professor López Piñero 14), cruzó la acera y en dos minutos estaba entregando el contrato a Doña Consuelo en la terraza frente al mar del <strong>Restaurante La Pepica</strong>»</em>.'
      ],
      osintChallenge: {
        flag: 'pepica_pillada',
        evidence: 'ev_pepica_map',
        badge: '🔍 APUNTE DE INVESTIGACIÓN DE CAMPO · GOOGLE MAPS VALÈNCIA',
        question: 'Beatriz acaba de soltar esa coartada entre la Ciutat de la Justícia (Av. Prof. López Piñero 14) y el Restaurante La Pepica (Passeig de Neptú 6). ¿Qué anotas en tu libreta?',
        hint: 'Puedes comprobar ambos puntos reales en Google Maps antes de responder.',
        options: [
          { text: 'La declaración encaja geográficamente porque el Restaurante La Pepica está justo frente a la Ciutat de la Justícia.', correct: false },
          { text: 'La declaración es físicamente imposible: entre Av. López Piñero 14 y La Pepica (Malvarrosa) hay ~4,5 km (>50 min a pie).', correct: true },
          { text: 'La declaración es falsa porque el Restaurante La Pepica está situado en el puerto deportivo de Alacant y no en València.', correct: false }
        ],
        reaction: 'Anotas tu observación geográfica en la libreta sin inmutarte. Beatriz arquea ligeramente una ceja al verte escribir y se despide con un seco «Nos vemos en València, Marta».',
        autopsyIdeal: 'En el mapa real de València, la Ciutat de la Justícia (junto a la Ciutat de les Arts) está a casi 4,5 km del Restaurante La Pepica (Passeig de Neptú 6, Playa de la Malvarrosa): imposible cruzar en dos minutos andando.'
      },
      nextLabel: 'Comenzar Acto II · Agenda de Instrucción →'
    },

    // ================= ACTO II =================
    {
      id: 'act2_agenda',
      act: 2,
      actTitle: 'Acto II · Días de Instrucción (València ↔ Alacant)',
      type: 'agenda',
      scene: 'despachoDia',
      maxTurns: 4,
      locationsOrder: ['russafa', 'invernadero', 'clara_altea', 'colon', 'carme']
    },

    // ================= ACTO III =================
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
      intro: 'Es pasada la medianoche en Russafa y llueve sobre los tejados. Solo tienes una <em>fotocopia</em> del contrato del 14 de septiembre, pero sospechas que el <strong>documento original</strong> esconde una trampa física en el papel. ¿Qué vía judicial solicitas para obligar a exhibir el original antes de la demanda?',
      options: [
        {
          // A — WRONG (~158 chars)
          text: 'Prueba anticipada del art. 293 LEC sin prestar caución previa, beneficiándote así de un plazo legal de 6 meses completos para interponer la demanda principal.',
          correct: false,
          cred: -10,
          bal: -6,
          reaction: 'Presentas el escrito por esa vía a primera hora. Al final consigues acceder al original gracias a la presión sobre el expediente, aunque el trámite te deja una nota de reserva del juzgado.',
          autopsyReason: 'Error: la prueba anticipada exige temor fundado de imposibilidad de práctica futura y da 2 meses (art. 295.3 LEC), no 6. Para exhibición previa de contratos proceden diligencias preliminares (art. 256 LEC).'
        },
        {
          // B — CORRECT (~159 chars)
          text: 'Diligencias preliminares de exhibición documental (art. 256 LEC), prestando caución en 3 días y sabiendo que deberás presentar la demanda en el plazo de 1 mes.',
          correct: true,
          cred: +12,
          bal: +10,
          reaction: 'El juzgado despacha el auto de exhibición sin dilación y el procurador rival se ve obligado a depositar el original sobre tu mesa de luz. Es hora de examinar el papel.',
          autopsyReason: 'Exacto (Duyos): las diligencias preliminares (arts. 256–263 LEC) sirven para preparar el juicio mediante exhibición documental (nunca para anticipar prueba), exigen caución en 3 días y demanda en 1 mes (auto concesorio irrecurrible).'
        },
        {
          // C — WRONG (~158 chars)
          text: 'Aseguramiento de prueba del art. 297 LEC alegando riesgo de extravío del papel, lo que te garantiza un margen legal de 1 año entero antes de formular demanda.',
          correct: false,
          cred: -8,
          bal: -5,
          reaction: 'Tramitas la solicitud de aseguramiento y, tras un intercambio tenso de escritos con Beatriz, logras finalmente poner el original bajo tu flexo de trabajo.',
          autopsyReason: 'Fallo de plazo y figura: el aseguramiento de prueba preserva una fuente en peligro y exige demandar en 20 días (art. 298.4 LEC), no en 1 año.'
        },
        {
          // D — WRONG (~158 chars)
          text: 'Esperar pasivamente hasta la Audiencia Previa para pedir el original oralmente, porque antes de la demanda el juez civil carece de potestad para exigir papeles.',
          correct: false,
          cred: -8,
          bal: -6,
          reaction: 'Decides no activar trámites previos, aunque Pau consigue de madrugada una inspección fugaz del original depositado en la gestoría antes del cierre.',
          autopsyReason: 'Incorrecto: el art. 256 LEC existe precisamente para obligar judicialmente a exhibir títulos y documentos esenciales antes de interponer la demanda.'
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
      subtitle: 'Inspecciona el anverso y pulsa «🔄 Voltear al trasluz» para descubrir los 3 detalles ocultos del papel original.',
      targetCount: 3,
      canFlip: true,
      frontHeader: 'CONTRATO PRIVADO DE COMPRAVENTA DE FINCA RÚSTICA Y ACANTILADO',
      frontSub: 'Original exhibido · Fechado en València a 14 de septiembre de 2024',
      backHeader: 'REVERSO DEL PAPEL AL TRASLUZ (LÁMPARA DE MESA DE LUZ)',
      backSub: 'Fibra de papel envejecido vista a contraluz — Archivo Interno',
      hotspots: [
        {
          id: 'hs_activo_esencial',
          side: 'front',
          isClue: true,
          tag: 'DETALLE 1 · ENAJENACIÓN DEL 82% DEL ACTIVO SIN JUNTA',
          text: 'ESTIPULACIÓN 2ª: «Cítricos y Fincas Miralles, S.L. transmite el 100% de la Finca Villa Miralles (82% del activo total de la sociedad) a Brisa Levantina, S.L. por 1.800.000 €, bastando la sola firma del administrador sin necesidad de acuerdo de Junta General».',
          foundMsg: 'Subrayas esa cláusula: venden el 82% del activo social prescindiendo expresamente de la Junta General (art. 160.f LSC: umbral del 25% = activo esencial).'
        },
        {
          id: 'hs_decoy_front',
          side: 'front',
          isClue: false,
          text: 'ESTIPULACIÓN 4ª: «El comprador asume la inscripción registral y los tributos derivados de la transmisión conforme a ley».',
          decoyMsg: 'Cláusula fiscal rutinaria. Observa las otras estipulaciones… ¡y prueba a pulsar «🔄 Voltear al trasluz»!'
        },
        {
          id: 'hs_interlineado',
          side: 'front',
          isClue: true,
          tag: 'DETALLE 2 · LÍNEAS APRETADAS SOBRE FIRMA EN TINTA VERDE',
          text: 'CLÁUSULA FINAL (interlineado comprimido a 7 pt para caber justo encima de la firma en tinta verde): «Y en prueba de conformidad firman en la fecha ut supra». Firma: [Consuelo Miralles — TINTA VERDE].',
          foundMsg: 'Anotas la anomalía tipográfica: el último párrafo se encogió a la fuerza para cuadrar encima de una firma en tinta verde ya estampada. ¡Voltea el papel al trasluz!'
        },
        {
          id: 'hs_reverso_albaran',
          side: 'back',
          isClue: true,
          tag: '🔥 GIRO 2 · SELLO BLANQUEADO DE ALBARÁN DE AGOSTO',
          text: 'MARCA DE AGUA / TAMPÓN QUÍMICAMENTE BLANQUEADO EN EL REVERSO (borde superior recortado 2 cm): «CAMPAÑA CITRÍCOLA AGOSTO 2024 · ALBARÁN PER ARROVAT (TOT COMPTAT) · ALFARRASSADOR Nº 18 · FIRMA EN BLANCO PARA ADUANA».',
          foundMsg: '¡¡DESCUBRIMIENTO BRUTAL!! No falsificaron la firma de Doña Consuelo: imprimieron todo el contrato encima de un albarán de naranjas firmado en blanco en agosto, recortaron el encabezado y blanquearon el reverso.',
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
      title: '📌 EL CORCHO DEL DESPACHO · Fija tu Teoría del Caso',
      subtitle: 'Elige tu hipótesis para cada uno de los 3 hilos antes del amanecer y fíjala en el corcho. Tu teoría guiará el juicio (no sabrás si acertaste en todo hasta la Sentencia).',
      slots: [
        {
          id: 'slot1',
          charA: 'ines',
          charB: 'alvaro',
          label: 'Hilo 1 · ¿Cómo demuestras que el contrato del 14/09 fue fabricado?',
          options: [
            { text: 'Por la ausencia de dos testigos presenciales y del sello colegial del notario en la última página del documento privado.', correct: false },
            { text: 'Por el sello blanqueado del albarán citrícola de agosto en el reverso al trasluz y el texto comprimido sobre firma en verde.', correct: true },
            { text: 'Por haberse pactado el pago aplazado en transferencia bancaria sin constituir previamente un depósito notarial en metálico.', correct: false }
          ]
        },
        {
          id: 'slot2',
          charA: 'mateu',
          charB: 'clara',
          label: 'Hilo 2 · ¿Qué dato del 20 de septiembre compromete cualquier firma posterior en tinta verde?',
          options: [
            { text: 'Que el 20 de septiembre se registró un temporal fuerte en la costa de Altea que impidió a la matriarca salir de Villa Miralles.', correct: false },
            { text: 'Que el 20 de septiembre Mateu entregó las llaves del invernadero y dejó de llevar el cuaderno de cuentas de los naranjos.', correct: false },
            { text: 'Que el 20 de septiembre Doña Consuelo partió su pluma verde contra el mármol y desde entonces solo escribió en tinta negra.', correct: true }
          ]
        },
        {
          id: 'slot3',
          charA: 'pau',
          charB: 'ines',
          label: 'Hilo 3 · ¿Qué vía societaria golpea el patrimonio personal de quien controla Brisa Levantina?',
          options: [
            { text: 'Al llevar 14 meses sin inscribirse (>1 año), es sociedad irregular (art. 39 LSC) y sus socios responden personal y solidariamente.', correct: true },
            { text: 'Exigir la inscripción forzosa de la servilleta de La Pepica en el Registro Mercantil para convertirla en estatuto de obligado cumplimiento.', correct: false },
            { text: 'Instar la reducción obligatoria de capital por pérdidas del art. 327 LSC reservada para sociedades anónimas por debajo de dos tercios.', correct: false }
          ]
        }
      ]
    },

    // ================= ACTO IV =================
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
        'Todo lo que creías sobre el bando enemigo da un vuelco brutal: <strong>Álvaro NO controla Brisa Levantina</strong>. El cerebro de guante blanco que ha usado los albaranes firmados en blanco, ha amañado el recibo de la autopista, ha atado a Clara con el préstamo y está vendiendo el acantilado al fondo hotelero <strong>a espaldas de Álvaro y de Beatriz</strong> es la discreta directora financiera: <span class="caso-hl-alert">Inés Benavent</span>.',
        'Minutos después, en la sala acristalada, Beatriz e Inés te ponen sobre la mesa un cheque de <strong>600.000 € de acuerdo extrajudicial MASC</strong> con pacto de confidencialidad… y en el pasillo Inés te susurra aparte: <em>«Si me dejas libre el complejo hotelero, yo misma hundo a Álvaro y te devuelvo la alquería hoy»</em>.'
      ],
      nextLabel: 'Decidir tu jugada estratégica y ética en la negociación →'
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
      intro: 'Beatriz te observa girando su estilográfica. Debes elegir tu postura frente a la oferta de pasillo, el ofrecimiento secreto de Inés y el uso de la grabación filtrada:',
      options: [
        {
          // A — WRONG (ends early with Final A) (~165 chars)
          text: 'Aceptar ahora mismo el cheque de 600.000 € y firmar el acuerdo de confidencialidad con Beatriz para asegurar liquidez a Clara y evitar cualquier riesgo de juicio.',
          correct: false,
          cred: 0,
          trust: -5,
          bal: 0,
          flag: 'pacto_pasillo_aceptado',
          jumpTo: 'act5_ending',
          reaction: 'Estampas tu firma junto a la de Beatriz en la sala acristalada de la Calle Colón. El cheque queda sellado y el pleito se archiva antes de pisar el juzgado…',
          autopsyReason: 'Salida pragmática (Final A): aseguras una suma económica a Clara, pero renuncias al acantilado y dejas impune la falsedad documental de Inés cuando ya tenías pruebas sólidas para ganar en sala.'
        },
        {
          // B — WRONG (~165 chars)
          text: 'Aceptar el trato secreto con Inés para salvar la alquería y advertir a Beatriz de que aportarás al juzgado su oferta MASC de 600.000 € como prueba de mala fe.',
          correct: false,
          cred: -12,
          bal: +6,
          etica: -45,
          alert: 1,
          flag: 'pacto_turbio_ines',
          reaction: 'Inés esboza una sonrisa gélida y asiente imperceptiblemente; al salir al pasillo, Pau te mira con una decepción silenciosa mientras recoge las carpetas.',
          autopsyReason: 'Doble infracción grave: las ofertas dentro del MASC gozan de confidencialidad absoluta (art. 9 LO 1/2025: prohibido aportarlas en juicio) y el pacto turbio con Inés compromete tu integridad (empuja a Victoria Pírrica).'
        },
        {
          // C — WRONG (~165 chars)
          text: 'Mostrar ya a Beatriz tu prueba de la pluma verde rota y el reverso al trasluz como farol táctico para intentar arrancar una oferta mejor antes de ir a juicio.',
          correct: false,
          cred: -10,
          bal: -12,
          alert: 2,
          reaction: 'Beatriz no pestañea mientras observa tus fotos; toma tres notas rápidas con su estilográfica negra y cierra la carpeta: «Fascinante, Marta. Nos vemos en la Sala 4».',
          autopsyReason: 'Error táctico en negociación: mostrar tu prueba reina antes del juicio si no vas a firmar el acuerdo regala el factor sorpresa al rival, que acude a sala preparado para contraatacar.'
        },
        {
          // D — CORRECT (~166 chars)
          text: 'Rechazar ambos acuerdos sin enseñar todavía tu baza de la pluma verde, respetar el secreto MASC y no aportar la grabación ilícita directa sino atacar con prueba lícita.',
          correct: true,
          cred: +14,
          trust: +8,
          bal: +12,
          etica: +20,
          reaction: 'Te levantas con serenidad, devuelves el borrador del acuerdo sin abrir tu carpeta y miras a Beatriz a los ojos: «Nos vemos en la Ciutat de la Justícia». Pau sonríe cómplice tras de ti.',
          autopsyReason: 'Impecable: respetas la confidencialidad absoluta del MASC (art. 9 LO 1/2025), evitas impugnación por prueba ilícita (art. 287 LEC: grabación de llamada ajena por tercero) y conservas intacto el golpe sorpresa en sala.'
        }
      ]
    },

    // ================= ACTO V =================
    {
      id: 'act5_apertura',
      act: 5,
      actTitle: 'Acto V · Sala 4 de la Ciutat de la Justícia',
      type: 'decision',
      scene: 'justicia',
      speaker: 'amparo',
      audio: 'amparo',
      auditId: 'q_art285',
      prof: 'Rosa Sendra Morera / Pilar Colomer (Q18 examen real UV)',
      law: 'Arts. 270 y 285.2 LEC (Reposición in voce + Protesta)',
      intro: 'La luz entra a raudales en la Sala 4. Doña Amparo Seguí Pons da dos golpes secos con su lápiz hexagonal verde. Nada más proponer tus pruebas recién obtenidas (el cuaderno del invernadero y la carta lacrada), Beatriz pide su inadmisión por extemporáneas (art. 265 LEC). Doña Amparo frunce el ceño y amaga con inadmitirlas. <strong>¡Tienes tres segundos para reaccionar!</strong>',
      options: [
        {
          // A — WRONG (~159 chars)
          text: 'Acatar en silencio la decisión de Su Señoría para no tensionar la sala y reservar directamente la impugnación probatoria para el futuro recurso de apelación.',
          correct: false,
          cred: -14,
          bal: -12,
          reaction: 'Doña Amparo te observa por encima de sus gafas de media luna, anota algo en su folio con el lápiz verde y da paso al siguiente punto del señalamiento sin más comentarios.',
          autopsyReason: 'Trampa real del examen UV (Q18): ante la inadmisión de prueba en Audiencia Previa o vista, callarse hace perder definitivamente el derecho a reproducirla en segunda instancia.'
        },
        {
          // B — CORRECT (~160 chars)
          text: 'Amparar los documentos como de fecha o conocimiento posterior (art. 270 LEC) y, ante cualquier inadmisión, formular reposición in voce y protesta (art. 285.2).',
          correct: true,
          cred: +15,
          bal: +14,
          reaction: 'El lápiz verde de Doña Amparo se detiene en el aire. Asiente con gesto seco, deja constancia en el acta de grabación y te concede la venia para proseguir con el interrogatorio.',
          autopsyReason: 'Técnica procesal de matrícula (Q18 examen UV): los documentos de conocimiento posterior caben ex art. 270 LEC, y frente a cualquier inadmisión de prueba en sala es obligatorio interponer recurso de reposición in voce resuelto en el acto + protesta (art. 285.2 LEC).'
        },
        {
          // C — WRONG (~159 chars)
          text: 'Anunciar en el acto recurso de apelación directo por escrito contra la inadmisión de prueba, solicitando la suspensión inmediata de la vista durante 20 días.',
          correct: false,
          cred: -12,
          bal: -10,
          reaction: 'Doña Amparo da dos toques secos con el lápiz verde sobre el estrado y te indica secamente que continúes con el interrogatorio sin dilaciones.',
          autopsyReason: 'Error procesal: contra la inadmisión de prueba en Audiencia Previa o vista NO cabe apelación directa ni suspensiva, sino recurso de reposición oral en el acto y protesta (art. 285.2 LEC).'
        },
        {
          // D — WRONG (~159 chars)
          text: 'Solicitar que se declare en rebeldía procesal a la mercantil Brisa Levantina para que equivalga automáticamente a allanamiento y admisión de todos los hechos.',
          correct: false,
          cred: -12,
          bal: -10,
          reaction: 'Beatriz oculta una media sonrisa tras su carpeta mientras Doña Amparo mueve la cabeza despacio y te ordena pasar al interrogatorio de testigos.',
          autopsyReason: 'Error clásico del examen UV (Q17): la rebeldía procesal (art. 496.2 LEC) NUNCA equivale a allanamiento ni a admisión tácita de los hechos de la demanda.'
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
      subtitle: 'Inés Benavent exhibe un supuesto «anexo confirmatorio» fechado el 2 de octubre. Navega por sus frases (◀ ▶), PRESIONA para sacar el lapsus y pulsa ¡OBJECIÓN! presentando la prueba contradictoria del Expediente.',
      statements: [
        {
          id: 'st1',
          text: '«Señoría, todo este pleito es un malentendido emocional. Doña Consuelo quería salvar la empresa vendiendo el acantilado a Brisa Levantina.»',
          press: 'Marta: «¿Y por qué una sociedad sin inscribir desde hace 14 meses pagaba solo 1,8 millones por algo tasado en 14?» Inés sonríe fría: «El precio lo fijó ella libremente, letrada.»',
          contradictionEvidence: null
        },
        {
          id: 'st2',
          text: '«Es cierto que el 14 de septiembre firmó el contrato privado, pero por si alguien dudaba, el 2 DE OCTUBRE firmó ante mí este anexo confirmatorio en el despacho.»',
          press: 'Marta: «Describa exactamente cómo firmó Doña Consuelo ese anexo del 2 de octubre, señora Benavent.» Inés cae en su propia vanidad: «¡Con absoluta lucidez y usando su inseparable PLUMA DE TINTA VERDE!»',
          unlockHint: '💡 Escucha bien ese detalle: 2 de octubre y PLUMA DE TINTA VERDE. Revisa tu Expediente.',
          contradictionEvidence: ['ev_cuaderno_pluma', 'ev_reverso']
        },
        {
          id: 'st3',
          text: '«Además, ni el jardinero Mateu puede desmentirlo: sus propios tickets de autopista demuestran que apenas salía de la finca y nunca acompañó a la señora.»',
          press: 'Marta: «¿Se refiere al supuesto ticket de peaje de la AP-7 del 14 de septiembre de 2024?» Inés parpadea nerviosa por primera vez…',
          unlockHint: '💡 Tienes en tu Expediente el ticket de la AP-7 de 2024… o puedes atacar la frase 2 con la prueba de la tinta verde.',
          contradictionEvidence: ['ev_ticket_ap7']
        },
        {
          id: 'st4',
          text: '«Por tanto, el contrato es plenamente válido y la nieta solo intenta quedarse con un patrimonio que jamás gestionó.»',
          press: 'Doña Amparo golpea suavemente con el lápiz verde: «Concéntrese en las fechas concretas de las declaraciones anteriores, letrada.»',
          contradictionEvidence: null
        }
      ],
      successTitle: '¡CONTRADICCIÓN EN SALA — GIRO 4!',
      successText: '¡LA SALA ENMUDECE! Proyectas la prueba en pantalla: <strong>el 20 de septiembre Doña Consuelo rompió su pluma de tinta verde contra el mármol</strong> ante Mateu y desde el 21 de septiembre solo escribió en <strong>tinta negra</strong> —y el reverso al trasluz delata los albaranes antiguos de agosto firmados en blanco. La coartada del 2 de octubre acaba de estallar en plena Sala 4.'
    },

    {
      id: 'act5_cross2',
      act: 5,
      actTitle: 'Acto V · Contraataque de Beatriz Valls (Interrogatorio 2/2)',
      type: 'decision',
      scene: 'justicia',
      speaker: 'beatriz',
      auditId: 'q_contraataque',
      prof: 'Estrategia Procesal y Deontología en Sala',
      law: 'Art. 373 LEC (Careo) · Art. 217 LEC (Carga de la Prueba)',
      intro: 'Beatriz Valls intenta su última estocada: agita el <strong>recibo de 45.000 € de Clara</strong> para dinamitar la credibilidad de tu clienta… pero aún ignora que Inés la ha utilizado también a ella y a Álvaro. ¿Cómo respondes en sala?',
      options: [
        {
          // A — WRONG (~164 chars)
          text: 'Atacar a Beatriz delante del tribunal sacando a relucir su antiguo romance roto con Héctor hace quince años para demostrar animadversión personal hacia la familia.',
          correct: false,
          cred: -18,
          bal: -10,
          etica: -30,
          reaction: 'Tres golpes secos del lápiz verde resuenan en la sala. Doña Amparo te llama severamente al orden mientras Beatriz se recompone con una mirada helada.',
          autopsyReason: 'Grave error deontológico y procesal: atacar la vida privada de la compañera rival es impertinente y provoca la censura inmediata del tribunal, restándote credibilidad.'
        },
        {
          // B — WRONG (~164 chars)
          text: 'Negar rotundamente que la firma del recibo de 45.000 € pertenezca a Clara y pedir al tribunal que suspenda hoy la vista para practicar una caligráfica indefinida.',
          correct: false,
          cred: -14,
          trust: -12,
          bal: -12,
          reaction: 'Clara agacha la cabeza avergonzada desde su asiento y Doña Amparo toma nota en silencio de la incongruencia mientras Beatriz sonríe triunfante.',
          autopsyReason: 'Error táctico: la firma del recibo SÍ era auténtica (lo manipulado era la fecha añadida en tinta roja y el fraude B2B). Negar un hecho verificable hunde tu credibilidad ante la jueza.'
        },
        {
          // C — CORRECT (~165 chars)
          text: 'Exhibir la Carta en Tinta Negra (el cebo real de Consuelo), asumir el préstamo B2B con fecha adulterada y revelar que Inés ocultó el proyecto hotelero a Beatriz.',
          correct: true,
          cred: +15,
          trust: +15,
          bal: +18,
          etica: +15,
          reaction: 'El silencio en la Sala 4 es absoluto. Beatriz revisa el anexo, descubre que Inés le ocultó los correos y cierra lentamente su carpeta de cuero mirando con frialdad a su propia clienta.',
          autopsyReason: 'Remate magistral: la honestidad procesal desactiva la bomba del recibo (contrato B2B LCGC manipulado en fecha), la Carta en Tinta Negra ilumina el plan de Consuelo y el orgullo profesional de Beatriz rompe la defensa rival.'
        },
        {
          // D — WRONG (~164 chars)
          text: 'Guardar silencio estratégico sobre el recibo y permitir que Clara improvise una explicación emotiva desde su asiento para despertar la compasión de la magistrada.',
          correct: false,
          cred: -12,
          trust: -15,
          bal: -14,
          reaction: 'Clara empieza a hablar atropelladamente y se contradice dos veces ante las preguntas afiladas de Beatriz. Doña Amparo golpea el estrado dando por concluido el turno.',
          autopsyReason: 'Nunca dejes sin dirección técnica a tu clienta bajo fuego cruzado; en el interrogatorio hay que controlar el relato con hechos y pruebas.'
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
      title: '⚖️ ALEGATO FINAL · Eleva tus Conclusiones a Definitivas',
      subtitle: 'Doña Amparo te concede tres minutos de conclusiones. Elige los 3 pilares jurídicos con los que cierras el juicio; tras elevarlos, escucharás la Sentencia.',
      pillars: [
        {
          id: 'p1',
          label: 'Pilar 1 · Acción Principal y Nulidad del Contrato',
          options: [
            { text: 'Acción reivindicatoria de despojo posesorio acumulada a anulabilidad relativa por error aritmético en el precio del contrato.', correct: false },
            { text: 'Acción declarativa de dominio (art. 348 CC), nulidad radical del contrato y falta de junta en activo esencial (art. 160.f).', correct: true },
            { text: 'Acción resolutoria del art. 1124 CC solicitando moderación judicial de la cláusula penal por retraso al amparo del art. 1154.', correct: false }
          ]
        },
        {
          id: 'p2',
          label: 'Pilar 2 · Responsabilidad Societaria de Inés y Brisa Levantina',
          options: [
            { text: 'Exclusión automática de Inés por acuerdo de mayoría simple sin necesidad de sentencia judicial firme aunque supere el 25%.', correct: false },
            { text: 'Inscripción registral forzosa de la servilleta de La Pepica como pacto parasocial oponible directamente frente a la sociedad.', correct: false },
            { text: 'Responsabilidad personal y solidaria de socios por sociedad devenida irregular >1 año (art. 39 LSC) y levantamiento del velo.', correct: true }
          ]
        },
        {
          id: 'p3',
          label: 'Pilar 3 · Sucesión de Villa Miralles y Protección de Mateu',
          options: [
            { text: 'Inscripción de heredero único por instancia legitimada (art. 14 LH), colación en partición y vivienda habitual (LAU 2026).', correct: true },
            { text: 'Obligación de otorgar escritura pública de partición notarial para heredero único y validez del contrato temporal de 11 meses.', correct: false },
            { text: 'Reclamación de indemnización por trabajo doméstico del art. 1438 CC a favor de la empresa en régimen económico de gananciales.', correct: false }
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
      summary: 'Doña Amparo estima íntegramente tu demanda con imposición de costas a la parte contraria y felicita expresamente tu técnica procesal. El contrato del 14/09 es declarado nulo de pleno derecho, se levanta el velo sobre la sociedad irregular Brisa Levantina (art. 39 LSC) y se deduce testimonio contra Inés Benavent.',
      epilogue: 'Al atardecer en Villa Miralles, el aroma a azahar baña el acantilado. Clara y Héctor leen juntos la carta en tinta negra de Doña Consuelo; Mateu sonríe bajo su sombrero panamá sabiendo que su casita de El Campello está blindada por la LAU 2026; e incluso Beatriz Valls te manda una breve nota desde la Calle Colón: «Algún día cenaremos en La Pepica, Marta. Prometo llegar en taxi, no en dos minutos andando».'
    },
    A: {
      code: 'A',
      stamp: '🤝 FINAL A · VICTORIA PRAGMÁTICA (AGRIDULCE)',
      title: 'Pacto en la Calle Colón',
      img: './assets/caso/escena-calle-colon.jpg',
      summary: 'Cerraste un acuerdo extrajudicial antes de llegar a sentencia. Clara recibe una compensación económica sólida y evita la ruina de su taller, pero el acuerdo incluye estricta confidencialidad.',
      epilogue: 'En el tren de vuelta hacia València miras el mar por la ventanilla. Salvaste el futuro económico de tu clienta sin asumir el riesgo de costas… pero las excavadoras llegarán pronto al acantilado del Cabo de las Huertas e Inés Benavent sigue sonriendo al frente del futuro complejo hotelero. Ahora, con el resultado en la mano, la Autopsia te muestra lo cerca que estuviste de tumbar toda la trama en sala.'
    },
    B: {
      code: 'B',
      stamp: '⚖️ FINAL B · VICTORIA PÍRRICA',
      title: 'Victoria de Hierro',
      img: './assets/caso/escena-ciudad-justicia.jpg',
      summary: 'Has conseguido frenar la venta de Villa Miralles y ganas el pleito en lo sustancial, pero con grietas técnicas o un precio ético y personal alto que te impidió alcanzar la Sentencia Magistral.',
      epilogue: 'Sales victoriosa de la Ciutat de la Justícia, pero con sabor agridulce. Alguna imprecisión jurídica o un atajo en la negociación dejó heridas abiertas y una advertencia seca de Doña Amparo. Revisa abajo tu Autopsia Jurídica: ahora verás exactamente qué decisiones te alejaron del Final Ideal (S).'
    },
    C: {
      code: 'C',
      stamp: '🎭 FINAL C · DERROTA TÉCNICA (LA EMBOSCADA)',
      title: 'La Emboscada de la Tinta Verde',
      img: './assets/caso/escena-despacho-noche.jpg',
      summary: 'Tenías la verdad al alcance de la mano, pero dejaste desprotegido un flanco procesal o revelaste tus cartas antes de tiempo. Beatriz Valls aprovechó el hueco exacto en la vista oral para girar el tablero ante Doña Amparo.',
      epilogue: 'Es la derrota más didáctica que puede vivir una litigadora: no perdiste por falta de razón, sino por errores técnicos concretos que solo estallan al leer la Sentencia. Revisa ahora la Autopsia Jurídica paso a paso y rebobina al Acto clave para ejecutar la revancha perfecta.'
    },
    D: {
      code: 'D',
      stamp: '📉 FINAL D · CONDENA EN COSTAS',
      title: 'Colapso en Estrado',
      img: './assets/caso/escena-despacho-noche.jpg',
      summary: 'La acumulación de errores procesales y sustantivos (MASC, acción ejercitada, inadmisión de prueba o calificación societaria) hundió tu demanda ante Doña Amparo con condena en costas.',
      epilogue: 'Marta toma un café bien cargado en Russafa con la sentencia sobre la mesa, repasando cada artículo del Código Civil, la LEC y la LSC. Ahora que ya conoces el desenlace, abre la Autopsia Jurídica para entender cada fallo y vuelve a la Sala 4 con el caso dominado.'
    }
  };

  const IDEAL_AUTOPSY_CHECKLIST = [
    { id: 'q_masc_cautelares', act: 1, title: 'Cautelares previas (sin MASC) + MASC paralelo', law: 'Arts. 5 y 7 LO 1/2025 · Arts. 721–730 LEC', ideal: 'Pedir medidas cautelares previas (excluidas de MASC, a instancia de parte con caución) y activar el MASC obligatorio en paralelo.' },
    { id: 'q_declarativa', act: 1, title: 'Acción Declarativa de Dominio vs. Reivindicatoria', law: 'Art. 348 CC (Cardós Elena)', ideal: 'Ejercitar acción declarativa de dominio + nulidad, porque Clara YA posee físicamente Villa Miralles.' },
    { id: 'q_irregular', act: 2, title: 'Sociedad Devenida Irregular (>1 año)', law: 'Art. 39 LSC · Art. 127 CCom (Q19 examen UV)', ideal: 'Calificar a Brisa Levantina (14 meses sin inscribir) como irregular con responsabilidad personal, solidaria e ilimitada de sus socios.' },
    { id: 'q_lau_mateu', act: 2, title: 'Chantaje a Mateu (LAU 2026) + Ley 3/2013 CV', law: 'LAU RDL 29/2026 · Ley 3/2013 LCRJA CV', ideal: 'Desmontar el falso alquiler temporal de 11 meses (carga de prueba en arrendador) y reconocer vigente la Ley 3/2013 de contratos agrarios valencianos.' },
    { id: 'q_sucesiones_clara', act: 2, title: 'Heredero Único + Confrontación Empática con Clara', law: 'Art. 14 LH · Art. 1045 CC (Duyos Q16)', ideal: 'Inscripción mediante instancia privada legitimada (sin partición) y lograr que Clara confiese el recibo y entregue la Carta en Tinta Negra.' },
    { id: 'q_alvaro_patrimonio', act: 2, title: 'Permuta de Solar, LCCI (3%/12m) y Art. 1438 CC', law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC', ideal: 'Identificar la vulnerabilidad real de Álvaro: sin tercería en solar, 1ª mitad LCCI = 3%/12 cuotas, hipoteca pasivo (no carga) y 1438 CC solo separación de bienes.' },
    { id: 'q_parasocial', act: 2, title: 'Pacto Parasocial de La Pepica', law: 'Art. 29, 160.f y 204 LSC · STS 103/2016', ideal: 'No pedir nulidad societaria solo por el pacto parasocial (inoponible), sino impugnar en lo Mercantil por activo esencial sin junta y levantamiento del velo.' },
    { id: 'q_preliminares', act: 3, title: 'Diligencias Preliminares + Reverso al Trasluz', law: 'Arts. 256–263 LEC · Art. 160.f LSC', ideal: 'Pedir exhibición del original (caución 3d / demanda 1m) y voltearlo al trasluz descubriendo el albarán de agosto.' },
    { id: 'q_masc_confidencial', act: 4, title: 'Confidencialidad MASC + Prueba Ilícita', law: 'Art. 9 LO 1/2025 · Art. 287 LEC', ideal: 'Rechazar el acuerdo sucio sin revelar tu as, respetar la confidencialidad MASC y no aportar ilícitamente la grabación de terceros.' },
    { id: 'q_art285', act: 5, title: 'Reacción a Inadmisión de Prueba en Sala', law: 'Arts. 270 y 285.2 LEC (Q18 examen UV)', ideal: 'Invocar documento posterior (art. 270) e interponer reposición in voce resuelta en el acto + protesta (art. 285.2).' },
    { id: 'q_contraataque', act: 5, title: 'Remate en Sala y Alegato de 3 Pilares', law: 'Arts. 217 y 373 LEC · Arts. 39 y 160.f LSC', ideal: 'Desactivar el recibo de Clara con la Carta en Tinta Negra y exponer el engaño de Inés ante Beatriz sin ataques personales.' }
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
