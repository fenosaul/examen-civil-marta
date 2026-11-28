/* =====================================================================
   MODO CASO · DATA: "EL EXPEDIENTE DE VILLA MIRALLES"
   Cronología coherente Oct–Nov 2026 · Titularidad exacta · Cero sesgo
   ===================================================================== */
window.CASE_DATA = (function () {
  'use strict';

  const CHARACTERS = {
    marta: {
      id: 'marta',
      name: 'Marta',
      role: 'Abogada defensora · ICAV (Russafa, València)',
      img: './assets/marta-avatar.jpg',
      bio: 'Recién colegiada en València con raíces en Alacant. Su primer gran litigio civil y societario.'
    },
    clara: {
      id: 'clara',
      name: 'Clara Miralles Bellver',
      role: 'Tu clienta · Sobrina-nieta de Doña Consuelo (Restauradora en Altea)',
      img: './assets/caso/ret-clara.jpg',
      bio: 'Instituida heredera única de Doña Consuelo (fallecida sin hijos, padres ni cónyuge). Sensible e inteligente, pero guarda silencios que pueden condicionar el juicio.'
    },
    alvaro: {
      id: 'alvaro',
      name: 'Álvaro Miralles Gascó',
      role: 'Sobrino mayor · Administrador de Cítricos y Fincas Miralles, S.L.',
      img: './assets/caso/ret-alvaro.jpg',
      bio: 'Ejecutivo carismático de la calle Colón. Asegura que vende el acantilado de la sociedad para salvar 200 nóminas.'
    },
    ines: {
      id: 'ines',
      name: 'Inés Benavent',
      role: 'Directora financiera · Cítricos y Fincas Miralles, S.L.',
      img: './assets/caso/ret-ines.jpg',
      bio: 'Discreta, calculadora y metódica. Lleva quince años en la sombra moviendo las cuentas, albaranes y actas de la familia.'
    },
    beatriz: {
      id: 'beatriz',
      name: 'Beatriz «Bea» Valls Roca',
      role: 'Abogada rival · Despacho de élite en Calle Colón',
      img: './assets/caso/ret-beatriz.jpg',
      bio: 'Letrada implacable y antigua alumna brillante de Doña Amparo. Exige expedientes impecables y no tolera que sus clientes le mientan.'
    },
    mateu: {
      id: 'mateu',
      name: 'Mateu Llopis',
      role: 'Chófer y jardinero mayor · Villa Miralles (Altea)',
      img: './assets/caso/ret-mateu.jpg',
      bio: 'Cuarenta años cuidando los naranjos y el invernadero. Vive en una casita anexa en alquiler independiente; fue el confidente leal de Doña Consuelo.'
    },
    hector: {
      id: 'hector',
      name: 'Héctor Miralles Gascó',
      role: 'Sobrino menor desterrado · Bar El Fondillón (El Carme)',
      img: './assets/caso/ret-hector.jpg',
      bio: 'Expulsado de la empresa familiar hace doce años tras un escándalo contable. Regenta un bar de jazz en el Carme.'
    },
    amparo: {
      id: 'amparo',
      name: 'Doña Amparo Seguí Pons',
      role: 'Magistrada · Sala 4, Ciutat de la Justícia de València',
      img: './assets/caso/ret-amparo.jpg',
      bio: 'Veterana temida y admirada; fue mentora universitaria de Beatriz Valls. Tres toques de su lápiz verde significan «al grano».'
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
    villa: { img: './assets/caso/escena-villa-miralles.jpg', loc: '📍 Villa Miralles · Altea (Alacant)' },
    colon: { img: './assets/caso/escena-calle-colon.jpg', loc: '📍 Sede Cítricos Miralles · Calle Colón, València' },
    carme: { img: './assets/caso/escena-bar-carme.jpg', loc: '📍 Bar El Fondillón · Barrio del Carme, València' },
    invernadero: { img: './assets/caso/escena-invernadero.jpg', loc: '📍 Invernadero de Villa Miralles · Altea (Alacant)' },
    despachoNoche: { img: './assets/caso/escena-despacho-noche.jpg', loc: '📍 Despacho de Marta (01:20h) · Russafa, València' },
    justicia: { img: './assets/caso/escena-ciudad-justicia.jpg?v=amparo', loc: '📍 Sala 4 · Ciutat de la Justícia (Av. Prof. López Piñero 14, València)' },
    epilogo: { img: './assets/caso/escena-epilogo-atardecer.jpg', loc: '📍 Acantilado de Villa Miralles · Altea al atardecer' }
  };

  const AUDIOS = {
    clara: {
      id: 'clara',
      title: '🎙️ Nota de voz de Clara (desde Altea · 08:14)',
      speaker: 'clara',
      src: './assets/caso/audio/audio-01-clara.mp3?v=es2',
      transcript: '«Hola Marta, perdona que te mande un audio tan rápido. Estoy en Villa Miralles, en Altea, y necesito tu ayuda. Hace tres semanas que falleció mi tía-abuela Consuelo, y hoy mi tío Álvaro ha aparecido con un contrato para vender todo el acantilado en setenta y dos horas a una sociedad que nadie conoce, Brisa Levantina. Dice que si no firmo, me arruinan. Por favor, nos vemos en tu despacho de Russafa esta mañana.»'
    },
    pau: {
      id: 'pau',
      title: '🎙️ Nota de voz de Pau (desde la imprenta · hace 10 min)',
      speaker: 'pau',
      src: './assets/caso/audio/audio-02-pau.mp3?v=es4',
      transcript: '«¡Marta, ven volando al despacho de Russafa! Acabo de salir de la imprenta de mi padre y me han soltado dos bombas. Primera: el Registro Mercantil de Alicante confirma que Brisa Levantina otorgó escritura hace catorce meses y todavía no se ha inscrito. Y segunda: nos han conseguido una copia del dosier interno de contabilidad de la calle Colón. ¡Subo ahora mismo con las carpetas para que lo revisemos en tu mesa!»'
    },
    alvaro: {
      id: 'alvaro',
      title: '🎙️ Buzón de voz de Álvaro Miralles (hace 1 hora)',
      speaker: 'alvaro',
      src: './assets/caso/audio/audio-03-alvaro.mp3?v=es3',
      transcript: '«Marta, te dejo este mensaje de cortesía antes de que cometas un error de principiante. Yo no quiero destruir el legado de mi tía Consuelo, quiero salvar doscientas nóminas. Y sobre su salud mental, te recuerdo que el veinte de marzo de dos mil veintiséis estuvimos juntos viendo la Mascletà de las dos de la tarde en la Plaza del Ayuntamiento de Valencia, y ella estaba lúcida y de acuerdo con reestructurar la finca. Piénsalo bien antes de ir al juzgado.»'
    },
    hector: {
      id: 'hector',
      title: '🎙️ Mensaje de voz de Héctor (recibido esta tarde)',
      speaker: 'hector',
      src: './assets/caso/audio/audio-04-hector.mp3?v=es2',
      transcript: '«Así que eres la abogada nueva de mi sobrina Clara. Pásate por mi bar del Carme cuando quieras, Marta. En esta familia, si dices la verdad a la hora del arroz, te cambian la cerradura. Pero yo todavía guardo la servilleta firmada en La Pepica hace doce años, y sé perfectamente cómo juega Beatriz Valls cuando cree que tiene la partida ganada.»'
    },
    ines: {
      id: 'ines',
      title: '📞 Grabación telefónica filtrada · Inés Benavent (20:51)',
      speaker: 'ines',
      src: './assets/caso/audio/audio-05-ines.mp3?v=es4',
      transcript: '«Escúchame rápido, que entro ahora en la reunión de la calle Colón. Cierra lo de mi dirección en el futuro complejo hotelero antes de mañana al mediodía. Álvaro sigue creyendo que todo esto salva las nóminas, y Beatriz Valls solo ve los papeles que yo le dejo en la carpeta. Nadie va a tocar la firma del jueves. Te llamo al salir.»'
    },
    mateu: {
      id: 'mateu',
      title: '🎙️ Testimonio grabado en tu móvil · Mateu Llopis (Invernadero)',
      speaker: 'mateu',
      src: './assets/caso/audio/audio-06-mateu.mp3?v=es4',
      transcript: '«Quede grabado para el juzgado, señorita Marta, ahora que sé que mi casita está protegida. Soy Mateu Llopis, jardinero de Villa Miralles desde hace cuarenta años. El veinte de septiembre de dos mil veintiséis, Doña Consuelo descubrió que le faltaban albaranes de agosto firmados en blanco. Se enfadó tanto, que estampó su pluma de tinta verde contra la mesa de mármol del invernadero y la partió en dos delante de mí. Desde el veintiuno de septiembre hasta que falleció el dos de octubre, no volvió a firmar ni una sola línea en verde. Todo lo escribió en tinta negra.»'
    },
    amparo: {
      id: 'amparo',
      title: '⚖️ En directo desde el estrado · Magistrada Doña Amparo (Sala 4)',
      speaker: 'amparo',
      src: './assets/caso/audio/audio-07-amparo.mp3?v=es2',
      transcript: '«Silencio en la sala cuarta de la Ciudad de la Justicia de Valencia. Letrada, este tribunal no juzga melodramas familiares, sino hechos probados y derecho vigente. Si sostiene que existe fraude documental y simulación societaria, demuéstrelo con el expediente en la mano y con absoluta técnica procesal. Tiene usted la palabra.»'
    }
  };

  const EVIDENCE = {
    ev_fotocopia: {
      id: 'ev_fotocopia',
      icon: '📄',
      title: 'Fotocopia del contrato del 14/09/2026',
      tag: 'Acto I · Contrato',
      summary: 'Supuesta venta privada del Acantilado (Finca 4.103, 82% del activo de Cítricos y Fincas Miralles, S.L.) y derechos anexos sobre la Alquería a Brisa Levantina por 1,8 M€ (valor real: 14 M€). Firma en tinta verde.'
    },
    ev_testamento: {
      id: 'ev_testamento',
      icon: '📜',
      title: 'Testamento + Nota Simple de Villa Miralles',
      tag: 'Acto I · Titularidad',
      summary: 'Doña Consuelo murió el 02/10/2026 SIN legitimarios (ni hijos, ni padres, ni cónyuge). Instituye heredera única a Clara: (1) Finca 4.102 (Alquería e Invernadero, titularidad personal de Consuelo, poseída por Clara); (2) 85% de Cítricos y Fincas Miralles, S.L., propietaria de la Finca 4.103 (Acantilado, 82% del activo social).'
    },
    ev_irregular: {
      id: 'ev_irregular',
      icon: '🏢',
      title: 'Certificación del Registro Mercantil de Alacant',
      tag: 'Acto II · Mercantil',
      summary: 'Brisa Levantina, S.L. otorgó escritura en agosto de 2025 (hace 14 meses) y jamás presentó su inscripción en el Registro Mercantil.'
    },
    ev_recibo45: {
      id: 'ev_recibo45',
      icon: '🧾',
      title: 'Recibo de 45.000 € (Taller de Clara)',
      tag: 'Acto II · Contratos',
      summary: 'Adelanto profesional para hornos del taller de cerámica firmado por Clara con una fecha manuscrita en tinta roja añadida después (05/09/2026).'
    },
    ev_ticket_ap7: {
      id: 'ev_ticket_ap7',
      icon: '🛣️',
      title: 'Ticket de «Peaje AP-7» (14/09/2026)',
      tag: 'Acto II · Autopista',
      summary: 'Comprobante de 14,85 € supuestamente abonado por Mateu en la salida Altea–València de la AP-7 el 14 de septiembre de 2026.'
    },
    ev_acta_lph: {
      id: 'ev_acta_lph',
      icon: '🏛️',
      title: 'Acta de Junta del Edificio Eixample (LPH)',
      tag: 'Acto II · Prop. Horizontal',
      summary: 'Acta donde la dirección financiera dio por aprobada una cesión rechazada en Junta aplicando abusivamente el voto presunto de ausentes.'
    },
    ev_pepica_map: {
      id: 'ev_pepica_map',
      icon: '🗺️',
      title: 'Apunte de campo · Ciutat de la Justícia / La Pepica',
      tag: 'Acto I · Campo',
      summary: 'Declaración del testigo rival afirmando caminar 2 minutos entre Av. Prof. López Piñero 14 y el Passeig de Neptú 6 (Playa de la Malvarrosa).'
    },
    ev_mascleta: {
      id: 'ev_mascleta',
      icon: '🧨',
      title: 'Apunte de campo · Audio del 20 de marzo de 2026',
      tag: 'Acto II · Campo',
      summary: 'Buzón de voz donde Álvaro sitúa a Doña Consuelo viendo la Mascletà el 20 de marzo de 2026 en la Plaza del Ayuntamiento.'
    },
    ev_servilleta: {
      id: 'ev_servilleta',
      icon: '🍷',
      title: 'Servilleta firmada en La Pepica',
      tag: 'Acto II · Societario',
      summary: 'Pacto privado entre Consuelo y sus sobrinos comprometiéndose a no enajenar el acantilado sin unanimidad familiar.'
    },
    ev_cuaderno_pluma: {
      id: 'ev_cuaderno_pluma',
      icon: '🖋️',
      title: 'Cuaderno del Invernadero + Pluma verde rota (20/09/2026)',
      tag: 'Acto II · Invernadero',
      summary: 'El 20 de septiembre de 2026 Consuelo partió su pluma verde contra el mármol ante Mateu. Todas sus anotaciones posteriores están en tinta negra.'
    },
    ev_reverso: {
      id: 'ev_reverso',
      icon: '🔦',
      title: 'Reverso al trasluz del contrato original (14/09/2026)',
      tag: 'Acto III · Forense',
      summary: 'En el reverso del original sobrevive el sello blanqueado de un albarán citrícola per arrovat de agosto de 2026 con el margen superior guillotinado.'
    },
    ev_llamada_ines: {
      id: 'ev_llamada_ines',
      icon: '📞',
      title: 'Grabación telefónica de Inés Benavent',
      tag: 'Acto IV · Grabación',
      summary: 'Llamada ajena grabada por un tercero (prueba ilícita por vulneración del secreto de comunicaciones ex art. 11.1 LOPJ e incidente del art. 287 LEC). Confirma el pacto hotelero de Inés.'
    },
    ev_carpeta_negra: {
      id: 'ev_carpeta_negra',
      icon: '✉️',
      title: 'Carta lacrada en tinta negra (01/10/2026)',
      tag: 'Acto II · Confidencia',
      summary: 'Carta manuscrita por Doña Consuelo en tinta negra la víspera de fallecer: explica la trampa de la pluma verde y pide perdón a Héctor.'
    }
  };

  const BLACK_INK_LETTER = {
    seal: '🔴 LACRE ROJO · ESCRITA EN TINTA NEGRA · 1 DE OCTUBRE DE 2026',
    title: 'Carta personal de Doña Consuelo Miralles (víspera de su fallecimiento)',
    paragraphs: [
      '«Querida Clara: si abres este sobre, ya no estaré aquí para sujetar el temporal que se avecina sobre Villa Miralles. Como no tengo hijos, padres ni marido, eres mi heredera única: la Alquería y el Invernadero pasan directamente a tus manos, y con mi 85% de la sociedad familiar tendrás también la llave del Acantilado.»',
      '«El veinte de septiembre descubrí que faltaban tres albaranes de la campaña de agosto de 2026 que yo había dejado firmados en blanco con mi pluma verde. Alguien de la calle Colón preparaba el golpe desde dentro. Ante Mateu partí deliberadamente esa pluma contra el mármol del invernadero y pasé a escribir todo —incluida esta carta— en tinta negra. Si aparece cualquier anexo fechado después del 20 de septiembre en tinta verde, sabréis que el ladrón usó aquellas hojas robadas.»',
      '«Te he nombrado heredera única por una razón muy clara: si hubiese dejado el control a los administradores de la calle Colón, habrían vaciado la sociedad en silencio y ni Álvaro sabría quién le estaba vendiendo la finca por detrás. Dejándote la mayoría obligo a quien tiene las hojas firmadas a precipitarse y quedar al descubierto ante un juez.»',
      '«Una última súplica, pequeña: busca a tu tío Héctor en el Carme. Hace doce años creí la versión de Álvaro y le cerré la puerta injustamente. Dale esta carta. No dejéis que el hormigón se trague los naranjos.»'
    ],
    signature: 'Consuelo Miralles (tinta negra · 1 de octubre de 2026)'
  };

  const ACT2_LOCATIONS = {
    russafa: {
      id: 'russafa',
      title: 'Despacho de Russafa · Carpetas de Pau',
      subtitle: 'Pau acaba de traerte desde la imprenta familiar la nota del Registro Mercantil sobre Brisa Levantina y un dosier reservado.',
      img: './assets/caso/escena-despacho-dia.jpg',
      locLabel: '📍 Despacho de Marta · Russafa, València · Martes 27 oct 2026',
      badge: '🏛️ Mercantil + Mesa de Luz #1',
      speaker: 'pau',
      sceneLead: 'Martes 27 de octubre de 2026. Estás revisando el expediente en tu despacho de Russafa cuando te entra una nota de voz acelerada de Pau desde la imprenta de su padre.',
      dialog: [
        { audio: 'pau', caption: '🎧 <strong>Nota de voz recibida hace 10 minutos:</strong> Pau te avisa desde la imprenta antes de subir corriendo al despacho (pulsa ▶ o abre la transcripción).' },
        { stageNote: '🚪 Diez minutos después, Pau entra sin aliento en el despacho y extiende dos carpetas gruesas sobre tu mesa.' },
        { speaker: 'marta', text: '«Acabo de escuchar tu audio, Pau. ¿De verdad Brisa Levantina lleva catorce meses desde la escritura ante notario sin presentarse a inscripción?»' },
        { speaker: 'pau', text: '«Literal, aquí tienes la certificación del Registro Mercantil de Alacant: escritura de agosto de 2025 y cero inscripción. Además, el dosier de contabilidad que te traigo de la calle Colón quema en las manos… primero fijemos la calificación societaria.»' }
      ],
      evidenceGrant: ['ev_irregular'],
      legalQuestion: {
        auditId: 'q_irregular',
        act: 2,
        title: 'Calificación de Brisa Levantina (14 meses sin inscribir)',
        prof: 'J. L. López Guardiola / P. Tortajada (Q19 examen UV)',
        law: 'Art. 39 LSC · Art. 127 CCom',
        prompt: 'Pau abre la carpeta de estrategia societaria: «¿Cómo calificamos a Brisa Levantina tras 14 meses desde su escritura sin inscribirse?»',
        options: [
          {
            text: 'Sociedad irregular tras superar el año: rige el régimen de la sociedad colectiva y sus socios efectivos responden personal y solidariamente ex art. 39 LSC.',
            correct: true,
            cred: +10,
            bal: +8,
            reaction: 'Pau marca el apunte con rotulador amarillo: «Perfecto, Marta. En cuanto acreditemos quién es socio efectivo de Brisa Levantina, responderá con todo su patrimonio personal».',
            autopsyReason: 'Ex art. 39 LSC, transcurrido 1 año desde el otorgamiento de la escritura sin solicitar inscripción, la sociedad deviene irregular: si su objeto es mercantil se aplica el régimen de la sociedad colectiva, respondiendo los socios efectivos personal, solidaria e ilimitadamente (una vez probada su condición de socios/gestores).'
          },
          {
            text: 'Como sociedad en formación en trámite: solo responde el patrimonio social aportado hasta que un juzgado declare su nulidad registral.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Pau anota la calificación y cierra la carpeta registral: «Apuntado como sociedad en formación para no abrir aún frente personal contra socios».',
            autopsyReason: 'Error de examen (Q19): la sociedad en formación dura como máximo 1 año. Superados los 12 meses (aquí 14) deviene sociedad irregular (art. 39 LSC) con responsabilidad personal, solidaria e ilimitada.'
          },
          {
            text: 'Como sociedad plenamente eficaz frente a terceros porque la inscripción mercantil de una S.L. produce efectos estrictamente declarativos.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Pau arquea ligeramente una ceja pero apunta tu criterio: «De acuerdo, entonces no atacaremos su personalidad jurídica en la demanda».',
            autopsyReason: 'Incorrecto: la inscripción en el Registro Mercantil de una S.L. es constitutiva para adquirir la personalidad jurídica propia de sociedad de capital (art. 33 LSC).'
          },
          {
            text: 'Como sociedad extinguida de pleno derecho cuyos contratos anteriores resultan inexistentes sin responsabilidad patrimonial alguna de sus fundadores.',
            correct: false,
            cred: -6,
            bal: -5,
            reaction: 'Pau guarda la certificación del Registro en la funda: «Apuntado así, veremos qué postura adopta el juzgado frente a esa nulidad automática».',
            autopsyReason: 'Inexacto: cualquier socio puede instar la disolución (art. 40 LSC), pero mientras opere como irregular los contratos existen y los socios efectivos responden personal y solidariamente (art. 39 LSC).'
          }
        ]
      },
      lightbox: {
        title: '🔍 MESA DE LUZ #1 · Dosier interno de contabilidad',
        subtitle: 'Lee el expediente conseguido por Pau y toca los 3 pasajes sospechosos ocultos entre los documentos ordinarios.',
        targetCount: 3,
        canFlip: false,
        frontHeader: 'EXPEDIENTE INTERNO · CONTABILIDAD Y GESTIÓN FINCAS MIRALLES',
        frontSub: 'Anexos reservados · Dirección Financiera (Calle Colón, València · 2026)',
        hotspots: [
          {
            id: 'hs_decoy0',
            isClue: false,
            text: 'CONTROL DE TESORERÍA TRIMESTRAL: Conciliación bancaria de cuentas de explotación agrícola del segundo trimestre de 2026 conforme a cuentas anuales formuladas dentro del plazo de tres meses desde el cierre del ejercicio.',
            decoyMsg: 'Plazo ordinario correcto (art. 253 LSC: 3 meses para formular cuentas). Sigue revisando el resto del dosier.'
          },
          {
            id: 'hs_recibo',
            isClue: true,
            tag: 'HALLAZGO 1 · RECIBO PROFESIONAL TALLER DE CLARA (45.000 €)',
            text: 'RECIBO DE ADELANTO PROFESIONAL — Taller Cerámica Clara Miralles (Altea): «Recibí 45.000 € para adquisición de hornos del taller profesional. Cláusula penal: 150 €/día por retraso. Fecha añadida a bolígrafo rojo: 05/09/2026».',
            foundMsg: '¡Vaya sorpresa! Clara firmó un adelanto profesional de 45.000 € con una fecha manuscrita en tinta roja añadida después. Te será clave al hablar con ella en Altea.',
            evidence: 'ev_recibo45',
            flag: 'sabe_recibo45'
          },
          {
            id: 'hs_decoy1',
            isClue: false,
            text: 'CONTRATO DE LOCAL COMERCIAL ANEXO (VALÈNCIA): Arrendamiento para uso distinto de vivienda. Fianza legal de 2 mensualidades en metálico más aval bancario adicional de 6 mensualidades.',
            decoyMsg: 'Correcto en uso distinto de vivienda: fianza legal de 2 meses y garantías adicionales sin el tope de 2 meses de vivienda habitual (art. 36 LAU).'
          },
          {
            id: 'hs_ap7',
            isClue: true,
            tag: 'HALLAZGO 2 · COMPROBANTE DE AUTOPISTA AP-7 (14/09/2026)',
            text: 'JUSTIFICANTE ADJUNTO PARA PRESIONAR A MATEU LLOPIS: «Autopista AP-7 · Peaje Salida Altea – València · Fecha: 14/09/2026 · Importe abonado: 14,85 € · Vehículo Mercedes matrícula 4821-GKM».',
            foundMsg: 'Recoges el supuesto ticket de peaje de la AP-7 fechado el 14 de septiembre de 2026. Algo chirría con esa autopista y esa fecha…',
            evidence: 'ev_ticket_ap7'
          },
          {
            id: 'hs_decoy2',
            isClue: false,
            text: 'PÓLIZA DE SEGURO MULTIRRIESGO AGRÍCOLA: Cobertura de pedrisco en bancales de l’Horta y Altea renovada anualmente mediante cargo domiciliado.',
            decoyMsg: 'Póliza ordinaria sin nada extraño. Revisa el acta comunitaria del final.'
          },
          {
            id: 'hs_lph',
            isClue: true,
            tag: 'HALLAZGO 3 · ACTA DE JUNTA DEL EDIFICIO EIXAMPLE (LPH)',
            text: 'ACTA JUNTA DE PROPIETARIOS EDIFICIO EIXAMPLE: «La propuesta de ceder la azotea fue RECHAZADA en Junta por mayoría de asistentes, pero al no oponerse los ausentes en 30 días, computamos su voto presunto como SÍ y declaramos aprobado el acuerdo».',
            foundMsg: 'Anotas esa irregularidad grave en la gestión del Eixample: han dado por aprobado un acuerdo rechazado en Junta manipulando el voto presunto de los ausentes (art. 17.8 LPH).',
            evidence: 'ev_acta_lph',
            flag: 'lph_pillado'
          }
        ]
      },
      postOsint: {
        flag: 'ap7_pillado',
        evidence: 'ev_ticket_ap7',
        badge: '🔍 VERIFICACIÓN DE CAMPO · HISTORIA REAL DE INFRAESTRUCTURAS',
        question: 'Has encontrado el ticket de «Peaje AP-7 · Salida Altea – València · 14/09/2026 · 14,85 €» usado contra Mateu. Si lo contrastas en el mundo real, ¿qué anotas en tu libreta?',
        hint: 'Puedes comprobar en internet qué ocurrió con los peajes de la autopista AP-7 entre Alicante y Tarragona.',
        options: [
          { text: 'El ticket es falso porque la autopista AP-7 entre Alicante y València dejó de ser de peaje el 1 de enero de 2020.', correct: true },
          { text: 'El ticket es sospechoso solo por el importe: en 2026 el peaje Altea–València cuesta exactamente 9,40 € y no 14,85 €.', correct: false },
          { text: 'El ticket es totalmente verosímil porque el tramo Altea–València de la AP-7 sigue siendo de pago hasta finales de 2027.', correct: false }
        ],
        reaction: 'Cierras la libreta tras anotar tu conclusión sobre la AP-7. Pau silba por lo bajo: «Si eso es así, alguien recicló un comprobante antiguo cambiándole el año».',
        autopsyIdeal: 'La autopista AP-7 entre Alicante y Tarragona quedó liberada de peaje el 1 de enero de 2020. Un ticket de peaje de 2026 es físicamente imposible.'
      }
    },

    colon: {
      id: 'colon',
      title: 'Sede Calle Colón · Despacho de Álvaro',
      subtitle: 'Reunión tensa con Álvaro Miralles y su directora financiera Inés. Averigua qué urgencia real les empuja.',
      img: './assets/caso/escena-calle-colon.jpg',
      locLabel: '📍 Sede Cítricos Miralles · Calle Colón, València · Martes 27 oct 2026',
      badge: '💼 Patrimonial + Familia + Audio',
      speaker: 'alvaro',
      sceneLead: 'Martes 27 de octubre en la Calle Colón de València. Mientras subes en el ascensor hacia el despacho de Álvaro Miralles, reproduces el buzón de voz que dejó en tu teléfono hace una hora.',
      dialog: [
        { audio: 'alvaro', caption: '🎧 <strong>En el ascensor antes de entrar:</strong> escucha el buzón de voz de Álvaro (o abre la transcripción). Fíjate bien en la fecha concreta que menciona.' },
        { stageNote: '🚪 Se abren las puertas acristaladas de la 5ª planta. Álvaro te recibe tras su mesa mientras Inés Benavent ordena unas carpetas al fondo.' },
        { speaker: 'alvaro', text: '«Pasa, Marta. Me alegra conocer a la abogada que ha convencido a mi sobrina Clara de jugar a las heroínas. ¿Escuchaste mi mensaje sobre aquella Mascletà del 20 de marzo con mi tía Consuelo? Estaba lucidísima.»' },
        { speaker: 'marta', text: '«Lo he escuchado con mucha atención, Álvaro. Y precisamente por eso me cuesta entender que quieran vender por 1,8 millones un acantilado tasado en 14 antes del jueves.»' },
        { speaker: 'alvaro', text: '«Porque el mundo real tiene bancos, Marta. Entregué un solar a cambio de obra futura a una promotora que acaba de quebrar, firmé un aval a primer requerimiento y además llevo tres años arrastrando la hipoteca en plena liquidación de gananciales de mi divorcio.»' },
        { speaker: 'ines', text: '«(Cortándole en seco con mirada helada) Señor Miralles, no tiene por qué airear su situación personal ante la abogada contraria.» (Álvaro enmudece al instante y se recoloca las gafas).' }
      ],
      osintChallenge: {
        flag: 'mascleta_pillada',
        evidence: 'ev_mascleta',
        badge: '🔍 VERIFICACIÓN DE CAMPO · CALENDARIO VALENCIANO',
        question: 'En su buzón de voz, Álvaro jura que estuvo con Doña Consuelo el «20 de marzo de 2026 viendo la Mascletà de las 14:00 en la Plaza del Ayuntamiento de València». Si contrastas el calendario oficial de Fallas 2026, ¿qué anotas?',
        hint: 'Comprueba (o recuerda) qué día exacto terminan las Fallas de València con la Nit de la Cremà.',
        options: [
          { text: 'La coartada falla por la hora: la Mascletà oficial de Fallas se dispara a las 12:00 del mediodía y nunca a las 14:00.', correct: false },
          { text: 'La coartada es verosímil porque en 2026 el 20 de marzo fue jornada fallera con disparo oficial en la plaza.', correct: false },
          { text: 'La coartada es falsa: en el programa oficial de Fallas 2026 acaban el 19 de marzo (Cremà) y el 20 no hubo Mascletà.', correct: true }
        ],
        reaction: 'Anotas tu apunte en la libreta sin levantar la vista. Álvaro se recoloca la americana sin saber qué detalle acabas de cazar.',
        autopsyIdeal: 'Según el programa oficial de Fallas 2026 del Ayuntamiento de València, las fiestas terminan el 19 de marzo (San José) con la Cremà y el 20 de marzo de 2026 no hubo Mascletà.'
      },
      legalQuestion: {
        auditId: 'q_alvaro_patrimonio',
        act: 2,
        title: 'Diagnóstico del apuro financiero y familiar de Álvaro',
        prof: 'A. Primo Llácer + J. M. Cardós + M. J. Romero Bella',
        law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC',
        prompt: 'El desliz de Álvaro acaba de revelar los frentes personales que lo ahogan. ¿Cuál es el diagnóstico jurídico exacto que anotas en tu estrategia?',
        options: [
          {
            text: 'En la permuta de solar conserva tercería ante quiebra del promotor, y en gananciales su exmujer puede exigirle la compensación del art. 1438 CC.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Guardas el informe en tu maletín. Al despedirte en el ascensor, Álvaro recupera su aplomo paternalista, convencido de que sigues sin medir el tamaño real de su apuro.',
            autopsyReason: 'Doble fallo clásico: en la permuta de solar por obra futura el cedente NO tiene tercería de dominio (solo derecho de crédito, STS 15/06/1992), y el art. 1438 CC SOLO cabe en separación de bienes, nunca en gananciales.'
          },
          {
            text: 'Su aval a primer requerimiento le permite oponer defectos de obra al banco, y su hipoteca en 1ª mitad exige impagar el 7% del capital o 15 cuotas para vencer.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Anotas ese escenario en tu expediente. Al cerrar la puerta acristalada, Álvaro mira nervioso la pantalla del móvil donde parpadea un aviso del banco.',
            autopsyReason: 'Al revés en ambos puntos: el aval a primer requerimiento es abstracto (no permite oponer excepciones del contrato subyacente salvo fraude), y el 7%/15 cuotas es para la SEGUNDA mitad (1ª mitad = 3%/12 cuotas, art. 24 LCCI).'
          },
          {
            text: 'En la permuta solo tiene crédito sin tercería, su hipoteca en 1ª mitad vence al 3% o 12 cuotas, y en gananciales no cabe 1438 CC ni hipoteca como carga.',
            correct: true,
            cred: +10,
            bal: +8,
            reaction: 'Al mencionar de pasada el riesgo sin tercería de su solar y el vencimiento de su préstamo, Álvaro deja de limpiar las gafas durante dos segundos interminables. Has tocado hueso.',
            autopsyReason: 'Exacto (Cardós, Primo y Romero Bella): sin tercería de dominio en permuta de solar (STS 15/06/1992), vencimiento anticipado en 1ª mitad = 3% o 12 cuotas previo requerimiento de pago con 1 mes de plazo y advertencia (art. 24 LCCI), art. 1438 CC exclusivo de separación de bienes e hipoteca = pasivo (no carga del matrimonio, STS 28/03/2011).'
          },
          {
            text: 'La indemnización por accidente de tráfico cobrada durante el matrimonio entra en el activo ganancial y permite saldar la hipoteca como carga ordinaria familiar.',
            correct: false,
            cred: -6,
            bal: -5,
            reaction: 'Apuntas ese encaje en tus notas y sales hacia la calle Colón reflexionando sobre el papel silencioso que juega Inés detrás de Álvaro.',
            autopsyReason: 'Error en régimen económico matrimonial: las indemnizaciones por daños personales son PRIVATIVAS (art. 1346.6º CC), y la hipoteca nunca es carga del matrimonio sino pasivo patrimonial al 50%.'
          }
        ]
      }
    },

    carme: {
      id: 'carme',
      title: 'Bar El Fondillón (Barrio del Carme)',
      subtitle: 'Reúnete con Héctor Miralles, el sobrino desterrado de la familia. Guarda un acuerdo antiguo y conoce a Beatriz.',
      img: './assets/caso/escena-bar-carme.jpg',
      locLabel: '📍 Bar El Fondillón · Barrio del Carme, València · Martes 27 oct 2026',
      badge: '🍷 Pacto Parasocial + El Carme',
      speaker: 'hector',
      sceneLead: 'Martes 27 de octubre en el Barrio del Carme de València. Antes de empujar la puerta de madera de El Fondillón, vuelves a escuchar el mensaje de voz con el que Héctor Miralles te citó aquí.',
      dialog: [
        { audio: 'hector', caption: '🎧 <strong>En la puerta del bar:</strong> mensaje de voz recibido de Héctor antes de reunirte con él (pulsa ▶ o abre la transcripción).' },
        { stageNote: '🎷 Empujas la puerta de El Fondillón. Suena jazz suave y Héctor te invita a sentarte en la barra.' },
        { speaker: 'hector', text: '«Me alegro de que hayas venido, Marta. Te pongo un agua —o un fondillón, si no tienes vista mañana—. Así que te toca enfrentarte a Beatriz Valls.»' },
        { speaker: 'marta', text: '«Por cómo pronuncias su nombre en tu mensaje, diría que la conoces bastante mejor que yo.»' },
        { speaker: 'hector', text: '«Fuimos pareja hasta que mi hermano Álvaro montó aquel escándalo contable hace doce años para echarme. Bea eligió el despacho ganador y no la culpo… pero tiene un punto débil: detesta que sus clientes la dejen en ridículo mintiéndole.»' },
        { speaker: 'hector', text: '«Y lo prometido es deuda: aquí tienes la servilleta de La Pepica firmada por nuestra tía Consuelo y los socios prometiendo no vender jamás el acantilado sin unanimidad. ¿Qué piensas hacer con ella?»' }
      ],
      evidenceGrant: ['ev_servilleta'],
      legalQuestion: {
        auditId: 'q_parasocial',
        act: 2,
        title: 'Uso procesal de la Servilleta de La Pepica',
        prof: 'J. L. López Guardiola / P. Tortajada (Mercantil UV)',
        law: 'Art. 29, 160.f y 204 LSC · STS 103/2016 · STS 28/05/1984',
        prompt: 'Héctor apoya los codos sobre el mármol esperando tu criterio técnico sobre ese pacto privado entre socios:',
        options: [
          {
            text: 'Impugnar directamente el acuerdo de la Junta en lo Mercantil apoyándonos solo en la servilleta, pues un pacto unánime prevalece sobre estatutos.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Héctor apura su copa con una sonrisa escéptica: «Me da que Bea lleva media carrera esperando a alguien que entre por ese carril. Te dejo la servilleta, pero no me llames al juzgado».',
            autopsyReason: 'Trampa clásica de López Guardiola: los pactos parasociales son inoponibles a la sociedad (art. 29 LSC) y, según la STS 103/2016, su mero incumplimiento NO basta por sí solo para anular un acuerdo social.'
          },
          {
            text: 'Descartar por completo el documento porque los pactos parasociales carecen de cualquier eficacia entre firmantes mientras no consten en escritura pública.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Héctor dobla la servilleta despacio y la aparta: «Doce años guardándola para nada… en fin, suerte con tu pleito, abogada».',
            autopsyReason: 'Incorrecto: los pactos parasociales son plenamente válidos y exigibles entre firmantes (art. 1255 CC) aunque no estén en escritura ni inscritos; solo son inoponibles frente a la sociedad.'
          },
          {
            text: 'Acumular la acción contractual de incumplimiento del pacto parasocial ante la Sección de lo Mercantil como petición principal frente a la propia sociedad.',
            correct: false,
            cred: -6,
            bal: -4,
            reaction: 'Héctor se encoge de hombros: «Suena combativo, Marta, aunque me temo que nos discutirán la legitimación y el cauce desde el primer minuto. De momento me quedo tras la barra».',
            autopsyReason: 'Error procesal: el pacto parasocial es inoponible frente a la sociedad (art. 29 LSC), de modo que la acción contractual de cumplimiento se ejercita entre los socios firmantes en la Sección Civil y no como acción directa contra la sociedad.'
          },
          {
            text: 'Tratar el pacto como inoponible a la sociedad, exigible entre firmantes, y atacar la venta por falta de junta sobre activo esencial del art. 160.f LSC.',
            correct: true,
            cred: +10,
            bal: +8,
            flag: 'hector_aliado',
            reaction: 'Héctor se reclina y sonríe de verdad por primera vez: «Por fin alguien que juega al mismo nivel que Beatriz. Si me necesitas en la Sala 4, cuenta conmigo: subiré al estrado».',
            autopsyReason: 'Impecable: el pacto parasocial es inoponible a la sociedad (art. 29 LSC, STS 103/2016) y se exige entre firmantes en la Sección Civil; por su parte, la venta del 82% del patrimonio (activo esencial, art. 160.f LSC) sin Junta frente a adquirente sin buena fe se ataca por ineficacia por falta de poder (y en la Sección de lo Mercantil si hubiera acuerdo social impugnable ex art. 204 LSC).'
          }
        ]
      }
    },

    invernadero: {
      id: 'invernadero',
      title: 'Invernadero de Villa Miralles (Altea)',
      subtitle: 'Habla con Mateu Llopis, custodio de la finca durante 40 años. Alguien lo está presionando con su alquiler.',
      img: './assets/caso/escena-invernadero.jpg',
      locLabel: '📍 Invernadero de Villa Miralles · Altea (Alacant) · Martes 27 oct 2026',
      badge: '🍋 Arrendamientos + Invernadero',
      speaker: 'mateu',
      sceneLead: 'Martes 27 de octubre en Altea. Encuentras a Mateu Llopis dentro del viejo invernadero de hierro forjado de Villa Miralles. Está nervioso y evita mirarte: necesita saber con honestidad jurídica cómo defender su vivienda antes de abrir la boca.',
      dialog: [
        { speaker: 'mateu', text: '«Buenas, señorita Marta. Si viene a hacer preguntas de juzgado, le ahorro el viaje: yo solo podo limoneros y abro la verja desde hace cuarenta años.»' },
        { speaker: 'marta', text: '«Mateu, ayer dejaste caer que Doña Consuelo rompió su pluma verde el 20 de septiembre. ¿Por qué tienes miedo de declarar ahora?»' },
        { speaker: 'mateu', text: '«Porque doña Inés vino con su carpeta gris. Me enseñó un supuesto recibo de autopista y me amenazó con echarme en diez días de la casita anexa donde pago mi alquiler mensual aparte —sin formar parte de mi sueldo— tras renovarme el pasado 15 de octubre de 2026 ya el tercer contrato «temporal» de once meses seguido.»' },
        { speaker: 'marta', text: '«¿Y ese cuaderno de cuentas sobre la mesa de mármol? ¿Es de las ventas de naranjas per arrovat con el alfarrassador?»' },
        { speaker: 'mateu', text: '«Sí… y aquí dentro está apuntado lo de septiembre. Pero antes de jugarme mi casa a los sesenta y siete años, dígame con claridad según la reforma de alquileres en vigor desde el 8 de octubre de 2026: ¿tengo defensa real frente a ese desahucio?»' }
      ],
      legalQuestion: {
        auditId: 'q_lau_mateu',
        act: 2,
        title: 'Defensa del hogar de Mateu (LAU RDL 29/2026) y contratos agrarios',
        prof: 'José María Cardós Elena (LAU RDL 29/2026 + Ley 3/2013 CV)',
        law: 'LAU (RDL 29/2026, DT 8.ª y art. 5.a) · Ley 3/2013 LCRJA CV',
        prompt: 'Mateu paga renta independiente (no vivienda de cargo ex art. 5.a LAU) y le renovaron el 15 de octubre de 2026 su tercer «contrato temporal de 11 meses» seguido sin causa temporal real. ¿Qué criterio jurídico le trasladas?',
        options: [
          {
            text: 'Que al figurar el rótulo «temporada» e inferior a 12 meses se presume temporal, recayendo sobre Mateu la carga de probar su necesidad de vivienda.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'El rostro de Mateu se apaga. Cierra el cuaderno de cuentas de golpe y se cala el sombrero panamá: «Entonces discúlpeme, señorita, pero a mi edad no puedo arriesgar mi techo».',
            autopsyReason: 'Al revés: tras la reforma LAU de octubre de 2026 (RDL 29/2026), la calificación no depende del rótulo, exige causa temporal justificada y la carga de la prueba recae sobre el ARRENDADOR.'
          },
          {
            text: 'Que tiene sólida defensa como vivienda habitual bajo el RDL 29/2026 por encadenar más de dos contratos sin causa probada y sigue vigente la Ley 3/2013 CV.',
            correct: true,
            cred: +10,
            bal: +10,
            flag: 'mateu_aliado',
            evidenceGrant: ['ev_cuaderno_pluma'],
            unlockAudio: 'mateu',
            reaction: 'Mateu agradece tu franqueza técnica, sonríe aliviado y te entrega el <strong>Cuaderno del Invernadero</strong> junto con la pluma verde partida: «Gracias por no venderme humo y defender mi alquiler aparte, Marta. Grábeme esto ahora mismo en su teléfono por si hace falta en la vista».',
            autopsyReason: 'Exacto (Cardós Elena + BOE RDL 29/2026, en vigor el 8/10/2026 y aplicable a la renovación del 15/10/2026 conforme a la DT 8.ª LAU): al ser alquiler independiente con renta (no vivienda de cargo del art. 5.a LAU), encadenar más de dos contratos temporales consecutivos sin causa temporal real acreditada por el arrendador fundamenta su calificación como vivienda habitual. Además, la Ley 3/2013 LCRJA (per arrovat) es la única ley civil valenciana del ciclo foral 2007–2013 que sobrevivió a las STC de 2016 (junto a la histórica Ley 6/1986 de Arrendamientos Históricos).'
          },
          {
            text: 'Que le conviene firmar hoy mismo una cláusula de renuncia anticipada al tanteo y retracto para negociar con Inés una prórroga voluntaria de dos años.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Mateu sacude la cabeza con desconfianza mirando los limoneros: «No pienso firmar ni un papel más a doña Inés. Mejor lo dejamos aquí, señorita».',
            autopsyReason: 'Incorrecto: la reforma LAU 2026 prohíbe expresamente la renuncia anticipada al derecho de tanteo y retracto en vivienda habitual.'
          },
          {
            text: 'Que su alquiler cuenta con defensa, pero los cuadernos de ventas per arrovat carecen de respaldo legal porque el Constitucional anuló la Ley 3/2013 CV.',
            correct: false,
            cred: -6,
            bal: -4,
            reaction: 'Mateu te mira extrañado cerrando el cuaderno: «¿Anulada? Qué raro, en la cooperativa todos pesamos per arrovat… mejor me guardo el cuaderno hasta estar seguro».',
            autopsyReason: 'Trampa favorita de Cardós: la Ley 3/2013 de Contratos Agrarios de la Comunitat Valenciana es la única de las leyes civiles valencianas recientes (2007–2013) que NO fue anulada por el TC en 2016 (permaneciendo vigente junto a la Ley 6/1986 de Arrendamientos Históricos).'
          }
        ]
      }
    },

    clara_altea: {
      id: 'clara_altea',
      title: 'Casa-Taller de Clara junto a Villa Miralles (Altea)',
      subtitle: 'Revisa el burofax registral que acaba de enviar Beatriz Valls y habla a solas con tu clienta.',
      img: './assets/caso/escena-villa-miralles.jpg',
      locLabel: '📍 Casa-Taller de Clara junto a Villa Miralles · Altea · Martes 27 oct 2026',
      badge: '🏺 Sucesiones + Confidencia',
      speaker: 'clara',
      sceneLead: 'Visitas a Clara en su casa-taller de cerámica junto a los naranjos de Villa Miralles, en Altea. Beatriz Valls acaba de mandar un burofax intentando bloquear la inscripción de la Alquería (Finca 4.102) en el Registro de la Propiedad, y necesitas aclarar qué guarda en la carpeta lacrada.',
      dialogIfRecibo: [
        { speaker: 'clara', text: '«Marta, menos mal que llegas. Acaba de entrar este burofax de Beatriz Valls intentando bloquear la inscripción de la Alquería (Finca 4.102) porque dice que aún no he otorgado escritura pública de cuaderno particional.»' },
        { speaker: 'marta', text: '«Antes de responder a Beatriz, Clara, pon tus manos sobre la mesa. He visto el recibo de 45.000 € de tu taller con la fecha en tinta roja… y vi la carpeta lacrada en tu bolso.»' },
        { speaker: 'clara', text: '«Yo… no te mentí por maldad, Marta. Mi taller iba a cerrar hace seis meses, Inés me ofreció ese adelanto sin fecha… y tenía pánico de que dejaras de verme como a la buena de la historia.»' }
      ],
      dialogNoRecibo: [
        { speaker: 'clara', text: '«Marta, menos mal que llegas. Acaba de entrar este burofax de Beatriz Valls intentando bloquear la inscripción de la Alquería (Finca 4.102) porque dice que aún no he otorgado escritura pública de cuaderno particional.»' },
        { speaker: 'marta', text: '«Resolveremos lo del Registro en un minuto, Clara. Pero llevo desde ayer notando que me ocultas algo: en tu bolso asomaba una carpeta con lacre rojo y tiemblas cada vez que sale el nombre de Inés.»' },
        { speaker: 'clara', text: '«Es que en mi familia el dinero siempre se usa como munición… firmé un adelanto de 45.000 € con Inés para salvar este taller y tengo miedo de lo que encuentren.»' }
      ],
      legalQuestion: {
        auditId: 'q_sucesiones_clara',
        act: 2,
        title: 'Inscripción de Heredero Único sin Legitimarios (art. 14 LH)',
        prof: 'Guillermo José Duyos Lledó (Q16 examen real UV)',
        law: 'Art. 14 LH · Art. 807 CC · Art. 1057.2 CC',
        prompt: 'Recuerda la Nota Simple: Doña Consuelo murió SIN legitimarios (ni hijos, ni padres, ni cónyuge) instituyendo a Clara heredera única de la Alquería (Finca 4.102). ¿Cómo respondes al burofax de Beatriz?',
        options: [
          {
            text: 'Admites que la inscripción registral de un inmueble heredado exige siempre otorgar escritura pública de cuaderno particional ante notario español.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Envías ese borrador al despacho para preparar cita en notaría; Clara te mira preocupada al ver que el trámite se alargará más días.',
            autopsyReason: 'Error de examen (Duyos Q16): cuando hay heredero único sin legitimarios ni persona autorizada para adjudicar (art. 14 LH), NO hay partición; basta el título sucesorio con instancia privada legitimada.'
          },
          {
            text: 'Rechazas la exigencia: al ser heredera única sin legitimarios ni adjudicador basta título sucesorio e instancia legitimada ex art. 14 LH.',
            correct: true,
            cred: +10,
            bal: +8,
            reaction: 'Despachas la respuesta jurídica en tres minutos con pulso firme. Clara asiente aliviada al ver con qué seguridad desmontas a Beatriz.',
            autopsyReason: 'Impecable (Duyos Q16 + art. 14 LH): al no existir legitimarios (ni descendientes, ni ascendientes, ni cónyuge ex art. 807 CC) ni persona autorizada para adjudicar, el heredero único inscribe acompañando el título sucesorio (testamento, defunción y últimas voluntades) a una instancia privada con firma legitimada notarialmente.'
          },
          {
            text: 'Propones nombrar un contador-partidor dativo ante notario reuniendo el 75% del haber hereditario para superar el veto registral de los sobrinos.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Anotas esa vía en tu respuesta. Clara frunce el ceño intentando entender por qué necesita repartir la casa si es la única heredera.',
            autopsyReason: 'Doble fallo: el contador-partidor dativo requiere al menos el 50% del haber hereditario (no 75%, art. 1057.2 CC) y no procede con heredero único sin legitimarios.'
          },
          {
            text: 'Replicas que los sobrinos deben abrir primero un procedimiento de división judicial de herencia para colacionar donaciones valoradas a año 2014.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Remites la contestación por correo certificado mientras Clara se quita las gafas despacio, todavía nerviosa por su secreto.',
            autopsyReason: 'Doble error: Álvaro y Héctor no son herederos forzosos/legitimarios (sobrinos colaterales), y además en colación (art. 1045 CC) se valora al tiempo de la partición, nunca al valor histórico.'
          }
        ]
      },
      roleplayChoice: {
        prompt: 'Resuelto lo del Registro, toca hablar de persona a persona sobre la carpeta lacrada y el recibo de 45.000 €. ¿Cómo gestionas a tu clienta?',
        options: [
          {
            text: 'Hablarle con empatía firme: le explicas que solo podrás defenderla en sala si te cuenta hoy toda la verdad y te entrega la carpeta lacrada.',
            trust: +22,
            etica: +10,
            flag: 'clara_confeso',
            evidenceGrant: ['ev_carpeta_negra', 'ev_recibo45'],
            showLetter: true,
            reaction: 'A Clara se le empañan los ojos. Saca la carpeta con lacre rojo del bolso y la deja en tus manos: «Tienes razón, Marta. Léela entera ahora mismo…»'
          },
          {
            text: 'Reprenderla con dureza por haberte ocultado datos y advertirle que su falta de transparencia puede costarle hoy mismo tu renuncia profesional.',
            trust: -25,
            etica: -5,
            reaction: 'Clara da un paso atrás y vuelve a guardar la carpeta bajo llave en su taller: «Si tampoco tú me crees, Marta, haz tu trabajo técnico y déjame en paz».'
          },
          {
            text: 'Quitarle hierro para no agobiarla y acordar no remover el recibo ni abrir la carpeta privada salvo que la parte contraria lo saque en el juicio.',
            trust: -5,
            bal: -8,
            reaction: 'Clara suspira aliviada y guarda la carpeta en un cajón: «Gracias por no presionarme, Marta… ojalá ni haga falta sacarlo en el juzgado».'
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
      locLabel: '📍 Despacho de Marta · Russafa, València · Lunes 26 oct 2026, 10:30h',
      speaker: 'clara',
      evidenceGrant: ['ev_fotocopia', 'ev_testamento'],
      sceneLead: 'Lunes 26 de octubre de 2026, 10:30h. Clara salió de Altea nada más mandarte una nota de voz a las 08:14 y acaba de llegar a tu despacho de Russafa tras dos horas de carretera. Antes de hacerla pasar, Pau te acerca el audio.',
      dialog: [
        { speaker: 'pau', text: '«¡Marta, café doble! Tu primera gran clienta acaba de llegar pálida desde Altea tras dos horas de carretera y espera en recepción. Antes de hacerla pasar, escucha la nota de voz que te mandó a primera hora.»' },
        { audio: 'clara', caption: '🎧 <strong>Antes de que entre Clara:</strong> reproduces el WhatsApp de voz que te dejó a las 08:14 desde Altea antes de coger el coche (pulsa ▶ o abre la transcripción).' },
        { stageNote: '🚪 Pau abre la puerta de recepción. Clara Miralles entra con un maletín de cuero y extiende el testamento, la Nota Simple y una fotocopia sobre tu escritorio.' },
        { speaker: 'clara', text: '«Gracias por recibirme tan rápido, Marta. Te traigo los papeles completos: mi tía-abuela Consuelo murió sin hijos, padres ni marido, así que soy heredera única de la Alquería y el Invernadero en Altea (Finca 4.102) y de su 85% en Cítricos y Fincas Miralles, S.L., propietaria del Acantilado (Finca 4.103, el 82% del activo social, tasado en 14 millones).»' },
        { speaker: 'clara', text: '«Aquí tienes la fotocopia que trajeron hoy temprano mi tío Álvaro y su abogada Beatriz Valls: un contrato privado del 14 de septiembre de 2026 vendiendo el acantilado por apenas 1,8 millones. ¡El jueves al mediodía —en setenta y dos horas— quieren elevarlo a escritura pública!»' },
        { speaker: 'marta', text: '«Espera un segundo, Clara… ¿qué era esa carpeta crema sellada con lacre rojo que acabas de volver a esconder en tu bolso?»' },
        { speaker: 'clara', text: '«Nada importante, de verdad… cartas personales de mi tía-abuela. Por favor, dime cómo paramos esa firma antes del jueves.»' }
      ],
      nextLabel: 'Decidir el movimiento procesal urgente (72 horas) →'
    },

    {
      id: 'act1_dec_masc',
      act: 1,
      actTitle: 'Acto I · Urgencia de 72 Horas',
      type: 'decision',
      scene: 'despachoDia',
      speaker: 'pau',
      auditId: 'q_masc_cautelares',
      prof: 'Guillermo José Duyos Lledó · LO 1/2025 (en vigor desde abril 2025)',
      law: 'Arts. 5.3 y 7.3 LO 1/2025 · Arts. 721–730 LEC · Art. 71 LH',
      sceneLead: 'Solo quedan 72 horas hasta la cita notarial del jueves 29 al mediodía. Si escrituran e inscriben a favor de un tercero protegido por la fe pública registral, recuperar la finca será casi imposible. En 2026 la LO 1/2025 (MASC obligatorio) está plenamente vigente.',
      intro: 'Pau despliega el calendario judicial: «Marta, necesitamos dar publicidad registral al litigio antes del jueves sin que nos inadmitan la futura demanda por culpa del MASC obligatorio (LO 1/2025). ¿Qué presentamos HOY mismo?»',
      options: [
        {
          text: 'Presentar hoy mismo la demanda ordinaria principal directamente sin intento previo de MASC, justificando en otrosí la urgencia patrimonial de las 72 horas.',
          correct: false,
          cred: -12,
          bal: -10,
          alert: 1,
          reaction: 'Pau sube la demanda completa a LexNET a toda prisa. Queda registrada, aunque pendiente del filtro de procedibilidad del Letrado de la Administración de Justicia.',
          autopsyReason: 'Fallo grave de procedibilidad (arts. 264.4º y 403.2 LEC): en juicio ordinario civil acreditar un MASC previo es requisito obligatorio (LO 1/2025); la mera urgencia económica NO exime y aboca a inadmisión.'
        },
        {
          text: 'Remitir hoy un escrito simple al Juzgado pidiendo que acuerde de oficio una anotación preventiva de demanda sin ofrecer caución por tratarse de herencia.',
          correct: false,
          cred: -12,
          bal: -8,
          alert: 1,
          reaction: 'Presentas el escrito al decanato confiando en la protección urgente del juzgado. Clara mira el reloj preocupada mientras esperáis providencia.',
          autopsyReason: 'Doble error de Duyos: en el proceso civil las medidas cautelares rigen por principio de justicia rogada (art. 721.2 LEC, no de oficio salvo contadas excepciones en procesos especiales) y como regla general requieren ofrecimiento de caución (art. 728.3 LEC).'
        },
        {
          text: 'Pedir cautelares previas de anotación preventiva con fumus, periculum y caución, exentas de MASC, y activar el MASC paralelo para demandar en plazo legal.',
          correct: true,
          cred: +10,
          trust: +8,
          bal: +10,
          reaction: 'Pau registra la solicitud de cautelar previa con caución mientras envías la oferta confidencial MASC con tu firma. Si el tribunal estima la anotación preventiva, cualquier adquirente posterior quedará sujeto a sus efectos.',
          autopsyReason: 'Jugada maestra: las medidas cautelares previas (arts. 721–730 LEC) están expresamente EXCLUIDAS del MASC obligatorio (art. 5.3 LO 1/2025); la anotación preventiva de demanda (art. 727.5ª LEC y art. 71 LH) no prohíbe transmitir pero da publicidad al litigio y sujeta al tercero a su resultado. En paralelo activas el MASC coordinando el plazo de demanda conforme al art. 7.3 LO 1/2025 y art. 730.2 LEC.'
        },
        {
          text: 'Enviar primero un burofax MASC y esperar obligatoriamente los 30 días naturales sin respuesta antes de dirigir cualquier petición cautelar ante el juzgado.',
          correct: false,
          cred: -8,
          trust: -10,
          bal: -10,
          reaction: 'Envías el burofax a la Calle Colón y apuntas el plazo de 30 días. Clara se muerde el labio: «¿Y si el jueves ya han firmado ante notario?»',
          autopsyReason: 'Error estratégico: no debías esperar 30 días para pedir tutela cautelar. Las cautelares previas están exentas de MASC precisamente para evitar transmisiones a terceros de buena fe en 72 horas.'
        }
      ]
    },

    {
      id: 'act1_dec_accion',
      act: 1,
      actTitle: 'Acto I · Villa Miralles',
      type: 'decision',
      scene: 'villa',
      speaker: 'marta',
      auditId: 'q_declarativa',
      prof: 'José María Cardós Elena (Civil Patrimonial · Sesión 1)',
      law: 'Art. 348 CC · Acción Declarativa vs. Reivindicatoria',
      sceneLead: 'Esa misma tarde viajas a Alacant para inspeccionar Villa Miralles sobre el terreno. Compruebas que Clara vive dentro de la Alquería (Finca 4.102) y tiene las llaves y la posesión pacífica, pero Brisa Levantina exhibe el contrato del 14/09 discutiendo su titularidad.',
      intro: 'Para blindar la Alquería (Finca 4.102) que Clara YA posee físicamente frente a quien perturba su título con el contrato privado, ¿qué acción principal fijas en el suplico?',
      options: [
        {
          text: 'Acción declarativa de dominio acumulada a nulidad contractual, porque Clara ya posee la finca y necesita confirmar su titularidad frente al contrato.',
          correct: true,
          cred: +10,
          bal: +8,
          reaction: 'Dejas fijado el suplico en el borrador mientras contemplas el azul del Mediterráneo desde los naranjos de Altea. Clara te entrega copia de las notas simples registrales.',
          autopsyReason: 'Clavado (Cardós Elena): cuando el propietario YA posee el inmueble y otro discute su titularidad, procede la acción declarativa de dominio (art. 348 CC) + nulidad radical, nunca la reivindicatoria. (Nota procesal: aislada, una acción real seguiría el fuero del inmueble ex art. 52.1.1º LEC; aquí la acción principal de nulidad contractual contra las sociedades se sustancia en València ex art. 51 LEC).'
        },
        {
          text: 'Acción reivindicatoria del art. 348 CC con petición de restitución posesoria y lanzamiento frente a Brisa Levantina por discutir su título.',
          correct: false,
          cred: -10,
          bal: -8,
          reaction: 'Anotas la acción reivindicatoria como eje del suplico y guardas los planos catastrales en tu cartera antes de bajar hacia el jardín.',
          autopsyReason: 'Trampa clásica de Cardós: la reivindicatoria es para el propietario NO poseedor frente al poseedor no propietario. Como Clara ya posee la Alquería, la acción reivindicatoria fracasa.'
        },
        {
          text: 'Acción negatoria de servidumbre y gravámenes reales orientada a declarar la finca libre de cargas frente a la pretensión de los tíos de Clara.',
          correct: false,
          cred: -8,
          bal: -6,
          reaction: 'Dejas marcada la acción negatoria en tus notas de campo mientras bajas por los escalones de piedra hacia la verja principal.',
          autopsyReason: 'Error de acción real: la negatoria defiende la propiedad frente a gravámenes o derechos reales limitados (servidumbres, inmisiones), no frente a quien discute la titularidad completa.'
        },
        {
          text: 'Expediente de jurisdicción voluntaria de deslinde ante el Letrado de la Administración de Justicia para fijar registralmente el perímetro completo del acantilado.',
          correct: false,
          cred: -8,
          bal: -5,
          reaction: 'Apuntas el expediente de deslinde en el cuaderno y te encaminas hacia los limoneros junto a la entrada.',
          autopsyReason: 'Improcedente: el deslinde (LJV fincas no inscritas / art. 200 LH notarial inscritas) solo fija linderos confusos entre colindantes, no anula una compraventa fraudulenta.'
        }
      ]
    },

    {
      id: 'act1_encuentro_verja',
      act: 1,
      actTitle: 'Acto I · La Verja de los Naranjos',
      type: 'story',
      scene: 'villa',
      speaker: 'beatriz',
      sceneLead: 'Al salir por la verja de hierro de Villa Miralles, escuchas un comentario fugaz del viejo jardinero Mateu y te topas cara a cara por primera vez con tu rival: la temida abogada Beatriz Valls.',
      dialog: [
        { speaker: 'mateu', text: '«¡Qué carácter tenía Doña Consuelo! El veinte de septiembre se enfadó tanto con unos papeles que estampó su vieja pluma verde contra el mármol del invernadero y la partió… en fin, buenas tardes, señorita.»' },
        { speaker: 'beatriz', text: '«Buenas tardes, Marta. Beatriz Valls. Me habían dicho que eras rápida en el Máster, pero meterte en un avispero familiar en tu primer gran asunto tiene mérito.»' },
        { speaker: 'marta', text: '«El mérito es presentar solo una fotocopia de 1,8 millones por un acantilado de catorce y esperar que nadie mire detrás, Beatriz.»' },
        { speaker: 'beatriz', text: '«Qué frase tan literaria. Lástima que en sala pesen las pruebas: aquí tienes el acta notarial de un testigo que el 14 de septiembre salió a las 13:55 de la Ciutat de la Justícia de València (Av. Prof. López Piñero 14), cruzó la acera y en dos minutos estaba entregando el contrato a Doña Consuelo en la terraza frente al mar del Restaurante La Pepica.»' }
      ],
      osintChallenge: {
        flag: 'pepica_pillada',
        evidence: 'ev_pepica_map',
        badge: '🔍 VERIFICACIÓN DE CAMPO · GOOGLE MAPS VALÈNCIA',
        question: 'Beatriz sostiene que un testigo caminó «dos minutos cruzando la acera» entre la Ciutat de la Justícia (Av. Prof. López Piñero 14) y el Restaurante La Pepica (Passeig de Neptú 6). ¿Qué anotas?',
        hint: 'Puedes comprobar ambos puntos reales en Google Maps antes de responder.',
        options: [
          { text: 'La declaración encaja geográficamente porque el Restaurante La Pepica está justo enfrente de la Ciutat de la Justícia.', correct: false },
          { text: 'La declaración es físicamente imposible: entre Av. López Piñero 14 y La Pepica en la Malvarrosa hay ~4 km y más de 45 min a pie.', correct: true },
          { text: 'La declaración es falsa porque el Restaurante La Pepica está situado en el puerto deportivo de Alacant y no en València.', correct: false }
        ],
        reaction: 'Anotas tu observación geográfica en la libreta sin mover un músculo. Beatriz hace girar su estilográfica negra y dorada con frialdad: «Nos vemos en València, Marta».',
        autopsyIdeal: 'En el mapa real de València, la Ciutat de la Justícia (junto a la Ciutat de les Arts) está a casi 4,5 km de La Pepica (Passeig de Neptú 6, Playa de la Malvarrosa): imposible ir andando en 2 minutos.'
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
      locationsOrder: ['russafa', 'invernadero', 'clara_altea', 'colon', 'carme']
    },

    // ================= ACTO III =================
    {
      id: 'act3_preliminares',
      act: 3,
      actTitle: 'Acto III · La Noche en Russafa',
      type: 'decision',
      scene: 'despachoNoche',
      speaker: 'pau',
      auditId: 'q_preliminares',
      prof: 'Guillermo José Duyos Lledó (Litigación · Actos Preparatorios)',
      law: 'Arts. 256.1.4º y 256.3 LEC · Diligencias Preliminares Societarias',
      sceneLead: 'Miércoles 28 de octubre de 2026, 01:20h. Llueve suavemente sobre los tejados de Russafa. Con tus cautelares ya presentadas y antes de formalizar la demanda principal, Clara —como heredera única del 85% de Cítricos y Fincas Miralles, S.L.— necesita ver el contrato ORIGINAL del 14 de septiembre en poder de la sociedad.',
      dialog: [
        { speaker: 'pau', text: '«Tengo el pálpito de hijo de impresor, Marta: esa fotocopia del 14 de septiembre esconde algo en el propio papel físico.»' },
        { speaker: 'marta', text: '«Exacto. Una fotocopia jamás te deja ver el grano del papel ni el reverso. Como Clara es socia mayoritaria heredera del 85% de la sociedad, podemos exigir judicialmente a la propia S.L. que exhiba el original antes de demandar.»' }
      ],
      intro: '¿Qué acto preparatorio judicial solicitas en nombre de Clara (socia mayoritaria) para exigir a la sociedad la exhibición del contrato original antes de formular la demanda principal?',
      options: [
        {
          text: 'Prueba anticipada del art. 293 LEC sin prestar caución previa, beneficiándote así de un plazo legal de 6 meses completos para interponer la demanda principal.',
          correct: false,
          cred: -10,
          bal: -6,
          reaction: 'Presentas el escrito por esa vía a primera hora. Al final logras inspeccionar el original por presión sobre el expediente, aunque con una nota de reserva del juzgado.',
          autopsyReason: 'Error: la prueba anticipada exige temor fundado de que no pueda practicarse en juicio y da 2 meses (art. 295.3 LEC), no 6. Para exhibición de documentos societarios al socio proceden diligencias preliminares (art. 256.1.4º LEC).'
        },
        {
          text: 'Diligencias preliminares del art. 256.1.4º LEC de exhibición de documentos societarios al socio, con caución en 3 días y demanda en 1 mes para no perderla.',
          correct: true,
          cred: +10,
          bal: +8,
          reaction: 'El tribunal admite la diligencia preliminar ex art. 256.1.4º LEC (exhibición de documentos y cuentas de la sociedad al socio) y el procurador de la S.L. deposita el original sobre tu mesa de luz.',
          autopsyReason: 'Exacto (Duyos + arts. 256.1.4º y 256.3 LEC): las diligencias preliminares solo proceden en supuestos tasados; aquí encaja el art. 256.1.4º LEC (petición de un socio o comunero de exhibición de documentos y cuentas de la sociedad dirigida frente a la S.L./administrador), con caución en 3 días y demanda en 1 mes desde su terminación so pena de perder la caución.'
        },
        {
          text: 'Aseguramiento de prueba del art. 297 LEC alegando riesgo de extravío del papel, lo que te garantiza un margen legal de 1 año entero antes de formular demanda.',
          correct: false,
          cred: -8,
          bal: -5,
          reaction: 'Tramitas el aseguramiento y, tras un cruce áspero con Beatriz, logras finalmente poner el original bajo tu flexo de trabajo.',
          autopsyReason: 'Fallo de plazo y figura: el aseguramiento de prueba preserva una fuente en peligro y exige presentar la demanda en 20 días (art. 298.4 LEC), no en 1 año.'
        },
        {
          text: 'Esperar pasivamente hasta la Audiencia Previa para pedir el original oralmente, porque antes de la demanda el juez civil carece de potestad para exigir papeles.',
          correct: false,
          cred: -8,
          bal: -6,
          reaction: 'Descartas el trámite previo, aunque Pau consigue de madrugada una inspección fugaz del original depositado en la gestoría antes del cierre.',
          autopsyReason: 'Incorrecto: el art. 256.1 LEC permite obligar judicialmente a exhibir títulos y documentos encajados en sus supuestos legales antes de la demanda.'
        }
      ]
    },

    {
      id: 'act3_lightbox_reverso',
      act: 3,
      actTitle: 'Acto III · Examen del Contrato Original',
      type: 'lightbox',
      scene: 'despachoNoche',
      sceneLead: 'Tienes por fin el contrato original del 14 de septiembre de 2026 bajo tu lámpara de escritorio. Examina cada cláusula del anverso y dale la vuelta al papel al trasluz.',
      title: '🔦 MESA DE LUZ #2 · Contrato Original del 14/09/2026',
      subtitle: 'Encuentra los 4 indicios clave repartidos entre el anverso (2) y el reverso al trasluz (2).',
      targetCount: 4,
      canFlip: true,
      frontHeader: 'CONTRATO PRIVADO DE COMPRAVENTA · ACANTILADO Y FINCA 4.103',
      frontSub: 'Original exhibido · Fechado en València a 14 de septiembre de 2026',
      backHeader: 'REVERSO DEL PAPEL AL TRASLUZ (LÁMPARA DE MESA DE LUZ)',
      backSub: 'Fibras del papel vistas a contraluz · Inspecciona el margen superior, el cuerpo y el pie',
      hotspots: [
        {
          id: 'hs_front_decoy1',
          side: 'front',
          isClue: false,
          text: 'REUNIDOS: De una parte, Cítricos y Fincas Miralles, S.L. representada por Dª Consuelo Miralles, y de otra, la mercantil compradora Brisa Levantina, S.L., con domicilio señalado en Alacant.',
          decoyMsg: 'Encabezamiento estándar del contrato. Fíjate mejor en las estipulaciones económicas y en el aspecto visual del cierre junto a la firma.'
        },
        {
          id: 'hs_activo_esencial',
          side: 'front',
          isClue: true,
          tag: 'HALLAZGO 1 · ENAJENACIÓN DEL 82% DEL ACTIVO SIN JUNTA',
          text: 'ESTIPULACIÓN 2ª: «Cítricos y Fincas Miralles, S.L. transmite el 100% de la Finca 4.103 —Acantilado de Villa Miralles— (equivalente al 82% del activo total del último balance aprobado) a Brisa Levantina, S.L. por 1.800.000 €, bastando la sola firma del administrador sin necesidad de acuerdo de Junta General».',
          foundMsg: '¡Lo pillas al vuelo! Aunque el art. 160.f LSC presume el carácter esencial cuando el importe de la operación supera el 25% del activo del último balance, aquí además la Finca 4.103 representa materialmente el 82% del patrimonio de la sociedad (tasada en 14 M€), exigiendo acuerdo de Junta General.'
        },
        {
          id: 'hs_front_decoy2',
          side: 'front',
          isClue: false,
          text: 'ESTIPULACIÓN 4ª: «Todos los gastos notariales, registrales y tributos derivados de la elevación a público serán asumidos por la parte compradora conforme a ley».',
          decoyMsg: 'Cláusula fiscal rutinaria. Observa el interlineado del último párrafo encima de la firma verde… y recuerda usar «🔄 Voltear al trasluz».'
        },
        {
          id: 'hs_interlineado',
          side: 'front',
          isClue: true,
          cramped: true,
          tag: 'HALLAZGO 2 · PÁRRAFO COMPRIMIDO SOBRE FIRMA PREVIA EN VERDE',
          text: 'ESTIPULACIÓN 5ª Y CIERRE: En prueba de absoluta conformidad con cuanto antecede, y renunciando las partes a cualquier reclamación ulterior sobre linderos, valoración catastral o acuerdos sociales complementarios, suscriben el presente documento privado por duplicado ejemplar en València, a catorce de septiembre de dos mil veintiséis.',
          foundMsg: '¡Qué ojo! El interlineado se encoge de golpe en el último párrafo para encajar a la fuerza justo encima de una firma en tinta verde que YA estaba estampada en la hoja. Voltea ahora el papel al trasluz.'
        },
        {
          id: 'hs_back_guillotina',
          side: 'back',
          isClue: true,
          tag: 'HALLAZGO 3 · FOLIO RECORTADO CON GUILLOTINA (28,1 CM)',
          text: 'BORDE SUPERIOR DEL FOLIO (28,1 cm de altura en lugar de los 29,7 cm estándar de un A4): marca recta y limpia de corte de guillotina en el margen superior.',
          foundMsg: '¡Indicio físico real! El folio mide 1,6 cm menos que un A4 porque alguien guillotinó el membrete impreso en la parte superior del documento original. Sigue bajando la luz hacia el pie del reverso.'
        },
        {
          id: 'hs_back_decoy2',
          side: 'back',
          isClue: false,
          text: 'ZONA CENTRAL DEL REVERSO: ligera transparencia normal de las cláusulas impresas con tóner láser moderno en el anverso.',
          decoyMsg: 'Eso es solo la tinta láser atravesando el papel. Enfoca la lámpara hacia el pie del reverso.'
        },
        {
          id: 'hs_reverso_albaran',
          side: 'back',
          isClue: true,
          tag: 'HALLAZGO 4 · SELLO BLANQUEADO DE ALBARÁN CITRÍCOLA DE AGOSTO',
          text: 'TAMPÓN QUÍMICAMENTE BLANQUEADO EN EL REVERSO: «CAMPAÑA CITRÍCOLA AGOSTO 2026 · ALBARÁN PER ARROVAT (TOT COMPTAT) · ALFARRASSADOR Nº 18 · FIRMA EN BLANCO PARA ADUANA».',
          foundMsg: '¡EL CORAZÓN DEL FRAUDE! No falsificaron la firma de Doña Consuelo: imprimieron todo el contrato encima de un albarán de naranjas firmado en blanco en agosto de 2026, guillotinaron el encabezado y blanquearon el reverso.',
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
      sceneLead: 'Son las tres de la madrugada. Has clavado todas tus pruebas y fotos en el corcho del despacho. Antes de reunirte mañana con Beatriz en Calle Colón, debes fijar tu Teoría del Caso en tres hilos decisivos.',
      title: '📌 EL CORCHO DEL DESPACHO · Deduce Quién Mueve los Hilos',
      subtitle: 'Elige tu hipótesis para cada hilo. No te avisaremos ahora si aciertas o fallas: tu teoría guiará el resto de la partida y se evaluará en la Autopsia final.',
      slots: [
        {
          id: 'slot1',
          charA: 'alvaro',
          charB: 'ines',
          label: 'Hilo 1 · Cruzando el acceso a los albaranes de agosto, el recibo en tinta roja de Clara y el ticket AP-7, ¿quién controla realmente Brisa Levantina?',
          options: [
            { text: 'Álvaro Miralles en solitario con el respaldo de Beatriz Valls, usando a Inés únicamente como contable ajena a la operación.', correct: false },
            { text: 'Inés Benavent en la sombra: solo ella custodiaba los albaranes en blanco, ató a Clara con el recibo y presionó a Mateu.', correct: true },
            { text: 'Héctor Miralles desde el Carme como venganza por su expulsión hace doce años, haciéndose pasar por el fondo comprador.', correct: false }
          ]
        },
        {
          id: 'slot2',
          charA: 'mateu',
          charB: 'clara',
          label: 'Hilo 2 · ¿Cómo demostrarás físicamente en sala el montaje documental del 14/09 y de cualquier anexo posterior en tinta verde?',
          options: [
            { text: 'El reverso al trasluz prueba el fraude del 14/09 sobre albarán de agosto, y la pluma verde rota el 20/09 desmiente cualquier firma verde posterior.', correct: true },
            { text: 'Solicitando la nulidad automática del contrato privado porque las compraventas inmobiliarias sin escritura pública carecen de validez.', correct: false },
            { text: 'Alegando que un documento con interlineado irregular presume falsedad de firma aunque no exista ninguna prueba sobre la tinta usada.', correct: false }
          ]
        },
        {
          id: 'slot3',
          charA: 'pau',
          charB: 'ines',
          label: 'Hilo 3 · ¿Qué doble arma societaria te permite tumbar la venta del Acantilado (Finca 4.103) y perseguir el patrimonio del responsable?',
          options: [
            { text: 'Ejecutar la servilleta de La Pepica directamente ante el Registro Mercantil para bloquear el cambio de titularidad del acantilado.', correct: false },
            { text: 'Instar la reducción obligatoria de capital por pérdidas del art. 327 LSC para suspender cautelarmente las facultades de la dirección.', correct: false },
            { text: 'Activo esencial sin Junta ex art. 160.f LSC y responsabilidad solidaria por sociedad irregular de más de un año ex art. 39 LSC.', correct: true }
          ]
        }
      ]
    },

    // ================= ACTO IV =================
    {
      id: 'act4_negociacion_intro',
      act: 4,
      actTitle: 'Acto IV · Pasillos y Cuchillos (Calle Colón)',
      type: 'story',
      scene: 'colon',
      locLabel: '📍 Vestíbulo y Sala de Juntas · Calle Colón, València · Jueves 29 oct 2026, 09:30h',
      speaker: 'ines',
      evidenceGrant: ['ev_llamada_ines'],
      sceneLead: 'Jueves 29 de octubre de 2026, 09:30h (a dos horas y media de la cita notarial del mediodía). Estás en el vestíbulo de la Calle Colón antes de la reunión MASC con Beatriz Valls e Inés Benavent cuando Pau llega corriendo con un audio.',
      dialog: [
        { speaker: 'pau', text: '«¡Marta, clavaste tu deducción anoche en el Corcho! Un antiguo compañero de la gestoría me ha pasado esta grabación telefónica de Inés Benavent. Escúchala antes de entrar.»' },
        { audio: 'ines', caption: '🎧 <strong>Pau te pasa los auriculares en el pasillo:</strong> escucha esta breve grabación (o abre la transcripción) antes de entrar a la sala de juntas.' },
        { speaker: 'marta', text: '«Así que Álvaro sigue sin saber que Inés negocia la dirección del complejo hotelero a sus espaldas… y Beatriz solo ve la parte de la carpeta que Inés le sirve.»' },
        { stageNote: '🚪 Entráis en la sala acristalada. Beatriz Valls espera con un borrador impreso e Inés os observa con frialdad.' },
        { speaker: 'beatriz', text: '«Seamos prácticas, Marta. Dentro de esta negociación MASC ofrecemos 600.000 € a tu clienta por desistir hoy, bajo el deber de confidencialidad de la LO 1/2025. Si entras en Sala 4 no tendré piedad.»' },
        { speaker: 'ines', text: '«(Al cruzarse contigo un segundo en el pasillo, en voz baja y helada) Escúchame, lista. Sé lo que husmeaste en Russafa. Si me dejas libre el complejo hotelero, mañana mismo entrego a Álvaro y te devuelvo la alquería intacta. Tú eliges.»' }
      ],
      nextLabel: 'Decidir tu jugada legal y ética en Calle Colón →'
    },

    {
      id: 'act4_dec_negociacion',
      act: 4,
      actTitle: 'Acto IV · La Encrucijada de Calle Colón',
      type: 'decision',
      scene: 'colon',
      speaker: 'beatriz',
      auditId: 'q_masc_confidencial',
      prof: 'M. J. Romero Bella + G. J. Duyos (LO 1/2025 + art. 287 LEC)',
      law: 'Art. 9 LO 1/2025 (Confidencialidad MASC) · Art. 11.1 LOPJ y Art. 287 LEC (Prueba Ilícita)',
      sceneLead: 'Tienes tres frentes abiertos a la vez: un cheque de 600.000 € sobre la mesa (que pondría fin inmediato al pleito si Clara lo acepta), un trato turbio ofrecido por Inés en el pasillo y una grabación obtenida por un tercero ajeno a la llamada.',
      intro: 'Beatriz espera tu respuesta girando su estilográfica. ¿Qué decides ahora mismo?',
      options: [
        {
          text: 'Aceptar ahora mismo el cheque de 600.000 € tras consultarlo con Clara y cerrar el acuerdo MASC con Beatriz para asegurar liquidez sin riesgo de costas.',
          correct: false,
          isStrategicSettlement: true,
          cred: 0,
          trust: -2,
          bal: 0,
          flag: 'pacto_pasillo_aceptado',
          jumpTo: 'act5_ending',
          reaction: 'Tras consultarlo por teléfono con Clara —que acepta la seguridad del acuerdo—, estampas tu firma junto a la de Beatriz en la Calle Colón. El pleito se archiva antes de llegar a juicio…',
          autopsyReason: 'Opción transaccional legítima (Final A): con consentimiento informado de Clara no es un error jurídico; aseguras liquidez inmediata sin riesgo de costas, aunque renuncias a anular el contrato en sala y recuperar el acantilado.'
        },
        {
          text: 'Aceptar el trato secreto con Inés para salvar la alquería y advertir a Beatriz de que aportarás al juzgado su oferta MASC de 600.000 € como prueba de mala fe.',
          correct: false,
          cred: -12,
          bal: +4,
          etica: -45,
          alert: 1,
          flag: 'pacto_turbio_ines',
          reaction: 'Inés esboza una sonrisa gélida y asiente imperceptiblemente; en el pasillo, Pau te mira con una decepción silenciosa mientras recoge las carpetas.',
          autopsyReason: 'Doble infracción grave: el proceso MASC y sus ofertas están protegidos por el deber de confidencialidad (salvo las excepciones tasadas del art. 9 LO 1/2025) y pactar a oscuras con Inés arruina tu deontología.'
        },
        {
          text: 'Mostrar a Beatriz tu prueba del reverso al trasluz como farol táctico para intentar arrancar una oferta mayor antes de ir a juicio.',
          correct: false,
          cred: -10,
          bal: -12,
          alert: 2,
          reaction: 'Beatriz no pestañea mientras observa tus fotos; apunta tres notas rápidas con su estilográfica negra y cierra la carpeta: «Fascinante, Marta. Nos vemos en la Sala 4».',
          autopsyReason: 'Error táctico en negociación: enseñar tu prueba sorpresa antes del juicio si no vas a pactar regala al rival tiempo para blindarse en sala (+2 Alerta Rival).'
        },
        {
          text: 'Rechazar ambos acuerdos sin enseñar tus cartas, respetar la confidencialidad MASC del art. 9 y vencer en juicio solo con prueba lícita.',
          correct: true,
          cred: +12,
          trust: +8,
          bal: +10,
          etica: +20,
          reaction: 'Devuelves el borrador sin abrir tu carpeta y sostienes la mirada de Beatriz: «Nos vemos en la Sala 4». Al girar la esquina, Pau choca el puño contigo en silencio.',
          autopsyReason: 'Impecable: respetas el deber de confidencialidad MASC (art. 9 LO 1/2025, con solo excepciones tasadas), descartas usar como prueba directa la grabación hecha por un tercero ajeno a la llamada (vulneración del secreto de comunicaciones: art. 11.1 LOPJ e incidente del art. 287 LEC) y conservas el factor sorpresa.'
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
      locLabel: '📍 Sala 4 · Sección Civil del Tribunal de Instancia (Ciutat de la Justícia, València) · Nov 2026',
      speaker: 'amparo',
      auditId: 'q_art285',
      prof: 'Rosa Sendra Morera / Pilar Colomer (Q18 examen real UV)',
      law: 'Art. 285.2 LEC (Inadmisión de prueba · Reposición in voce y Protesta) · Arts. 51 y 53 LEC',
      sceneLead: 'Noviembre de 2026. Sala 4 de la Sección Civil del Tribunal de Instancia de València (fuero civil en València ex arts. 51 y 53 LEC por domicilio social de la codemandada Cítricos y Fincas Miralles, S.L. y acumulación con Brisa Levantina; en paralelo dejaste reservada la pieza societaria en lo Mercantil). En la fase de admisión de prueba, Beatriz impugna como «impertinentes e inútiles» (art. 283 LEC) tus dos pruebas estrella: la pericial sobre el reverso al trasluz y la testifical de Mateu.',
      intro: 'Doña Amparo mira a su antigua alumna por encima de las gafas, golpea dos veces con su lápiz verde y amaga con inadmitir esa prueba testifical y pericial. <strong>¡Tienes tres segundos para reaccionar conforme a la LEC!</strong>',
      options: [
        {
          text: 'Acatar en silencio la resolución de Su Señoría para no tensionar la sala y reservar directamente la impugnación probatoria para el futuro recurso de apelación.',
          correct: false,
          cred: -14,
          bal: -12,
          flag: 'prueba_inadmitida_apertura',
          reaction: 'Doña Amparo te observa seria por encima de las gafas de media luna y declara firme la inadmisión de la pericial del reverso y la testifical de Mateu antes de dar paso a los interrogatorios.',
          autopsyReason: 'Trampa real del examen UV (Q18): si no recurres en reposición oral ni formulas protesta contra la inadmisión de un medio de prueba (art. 285.2 LEC), pierdes la prueba en sala y el derecho a reproducirla en segunda instancia.'
        },
        {
          text: 'Formular recurso de reposición in voce resuelto en el acto contra la inadmisión de prueba y, si se desestima, protesta ex art. 285.2 LEC.',
          correct: true,
          cred: +12,
          bal: +12,
          reaction: 'El lápiz verde de Doña Amparo se detiene con respeto seco: «Conste en acta la reposición fundada de la letrada. Se admiten la pericial sobre el reverso y la testifical propuesta». Beatriz aprieta los labios.',
          autopsyReason: 'Técnica procesal de matrícula (Q18 examen UV + art. 285.2 LEC): contra las resoluciones del tribunal sobre admisión o inadmisión de medios de prueba en Audiencia Previa o vista solo cabe recurso de reposición oral sustanciado y resuelto en el acto, y si se desestima, protesta para hacer valer la cuestión en apelación. (Distinto del art. 272 LEC, que rige para documentos extemporáneos).'
        },
        {
          text: 'Anunciar en el acto recurso de apelación directo por escrito contra la inadmisión de prueba, pidiendo suspender la vista durante veinte días.',
          correct: false,
          cred: -12,
          bal: -10,
          flag: 'prueba_inadmitida_apertura',
          reaction: 'Doña Amparo da dos toques secos con el lápiz verde: «No cabe apelación directa, letrada. Quedan inadmitidas la pericial y la testifical; prosiga el interrogatorio».',
          autopsyReason: 'Error procesal: contra la inadmisión de prueba en Audiencia Previa o vista NO cabe apelación directa ni suspensiva, sino reposición oral en el acto + protesta (art. 285.2 LEC).'
        },
        {
          text: 'Pedir la rebeldía procesal de Brisa Levantina para que equivalga automáticamente a allanamiento y admisión tácita de todos los hechos.',
          correct: false,
          cred: -12,
          bal: -10,
          flag: 'prueba_inadmitida_apertura',
          reaction: 'Beatriz esconde una media sonrisa tras su carpeta mientras Doña Amparo mueve despacio la cabeza, mantiene la inadmisión probatoria y da paso a los interrogatorios.',
          autopsyReason: 'Error clásico del examen UV (Q17): la rebeldía procesal (art. 496.2 LEC) NUNCA equivale a allanamiento ni a admisión tácita de los hechos.'
        }
      ]
    },

    {
      id: 'act5_cross1',
      act: 5,
      actTitle: 'Acto V · Primer Duelo en Estrado (Inés Benavent)',
      type: 'cross',
      scene: 'justicia',
      witness: 'ines',
      sceneLead: 'Inés Benavent sube al estrado como testigo clave de la gestión financiera y saca su baza sorpresa: un supuesto «anexo confirmatorio» fechado el 2 de octubre de 2026 ratificando la venta del 14 de septiembre.',
      title: '⚖️ INTERROGATORIO 1/2 · Desmonta a Inés Benavent',
      subtitle: 'Revisa sus declaraciones una por una, presiona para fijar el detalle en acta y presenta la prueba lícita EXACTA que desmiente esa afirmación.',
      statements: [
        {
          id: 'st1',
          text: '«Señoría, el contrato del 14 de septiembre de 2026 se redactó íntegro sobre papel limpio en presencia de Doña Consuelo, sin ninguna irregularidad física.»',
          pressedText: '«El contrato del 14 de septiembre de 2026 fue impreso de principio a fin en un folio nuevo antes de que Doña Consuelo estampara su firma en verde.»',
          press: 'Marta: «¿Afirma bajo juramento que el documento del 14 de septiembre se imprimió sobre un folio virgen y no sobre un papel reutilizado?» Inés sonríe fría: «Por supuesto, letrada: un folio completamente nuevo.»',
          requirePress: true,
          contradictionEvidence: ['ev_reverso'],
          customSuccessTitle: '¡FRAUDE DEL 14 DE SEPTIEMBRE DESENMASCARADO!',
          customSuccessText: 'Proyectas el <strong>reverso al trasluz y la medición del folio</strong> en la pantalla de la Sala 4: aparece el tampón blanqueado del <strong>albarán citrícola per arrovat de agosto de 2026</strong>, el recorte de guillotina de 1,6 cm y el párrafo comprimido sobre una firma previa. ¡Demuestras que el contrato del 14/09 fue fabricado sobre una hoja firmada en blanco! Inés pierde el color mientras Álvaro se gira atónito hacia ella.'
        },
        {
          id: 'st2',
          text: '«Además del contrato del 14 de septiembre, el 2 DE OCTUBRE Doña Consuelo firmó ante mí este anexo confirmatorio ratificando íntegramente la venta.»',
          pressedText: '«El 2 DE OCTUBRE Doña Consuelo firmó ante mí este anexo confirmatorio con total lucidez y usando su inseparable PLUMA DE TINTA VERDE.»',
          press: 'Marta: «Describa exactamente con qué útil firmó Doña Consuelo ante usted aquel 2 de octubre, señora Benavent.» Inés cae en su vanidad: «¡Con su inseparable pluma de tinta verde, como hizo hasta su último día!» (Declaración ampliada en acta).',
          requirePress: true,
          contradictionEvidence: ['ev_cuaderno_pluma'],
          customSuccessTitle: '¡TESTIMONIO PULVERIZADO — LA TRAMPA DE LA PLUMA VERDE!',
          customSuccessText: '¡LA SALA ENMUDECE! Exhibes el <strong>Cuaderno del Invernadero y la pluma verde partida en dos</strong>: el 20 de septiembre de 2026 Doña Consuelo partió esa misma pluma contra el mármol ante Mateu y desde el día 21 anotó todo en tinta negra. Su juramento de haberla visto firmar el 2 de octubre «con su inseparable pluma verde» queda frontalmente desacreditado ante Doña Amparo.'
        },
        {
          id: 'st3',
          text: '«El jardinero Mateu tampoco puede desmentir nada: su propio comprobante de peaje de la AP-7 del 14 de septiembre de 2026 demuestra sus desplazamientos.»',
          press: 'Marta: «¿Ratifica que ese recibo de peaje de la AP-7 entre Altea y València corresponde al 14 de septiembre de 2026?» Inés duda una décima de segundo: «Consta en contabilidad, letrada.»',
          partialFlagMap: { ev_ticket_ap7: 'ap7_pillado' },
          partialEvidence: ['ev_ticket_ap7'],
          partialTitle: '¡IMPACTO EN SALA · PEAJE INEXISTENTE!',
          partialText: 'Proyectas el comprobante: «Señoría, la autopista AP-7 entre Alicante y Tarragona quedó libre de peaje el 1 de enero de 2020. Ese recibo de 2026 es un montaje». Álvaro mira atónito a Inés mientras Doña Amparo toma nota. ¡Ahora remata la contradicción sobre el contrato del 14/09 o la pluma verde!'
        },
        {
          id: 'st4',
          text: '«En quince años de gestión financiera jamás he manipulado un acta ni alterado el resultado de una votación en ningún inmueble vinculado a la familia.»',
          press: 'Marta: «¿Sostiene que nunca ha dado por aprobado un acuerdo que había sido rechazado en votación, ni siquiera en las actas del Edificio Eixample?» Inés aprieta los labios: «Nunca, letrada.»',
          partialEvidence: ['ev_acta_lph'],
          partialTitle: '¡PATRÓN DE MANIPULACIÓN ACREDITADO (ART. 17.8 LPH)!',
          partialText: 'Exhibes el <strong>Acta del Edificio Eixample</strong>: «Señoría, la señora Benavent dio por aprobada una cesión rechazada en Junta aplicando abusivamente el voto presunto de ausentes contra el art. 17.8 LPH». Doña Amparo anota esa falta de credibilidad con su lápiz verde. ¡Ahora remata el fraude del contrato o la pluma verde!'
        }
      ],
      successTitle: '¡CONTRADICCIÓN EN SALA 4!',
      successText: 'La coartada documental de Inés Benavent queda pulverizada ante Doña Amparo.'
    },

    {
      id: 'act5_cross2',
      act: 5,
      actTitle: 'Acto V · Segundo Duelo en Estrado (Álvaro Miralles · Art. 301 LEC)',
      type: 'cross',
      scene: 'justicia',
      witness: 'alvaro',
      sceneLead: 'Con Inés tambaleándose, llega el interrogatorio de parte del administrador demandado, Álvaro Miralles (art. 301 LEC), mientras su abogada Beatriz Valls asiste desde la bancada de estrados.',
      title: '⚖️ INTERROGATORIO 2/2 · Interrogatorio de Parte a Álvaro Miralles',
      subtitle: 'Cada afirmación exige su prueba lícita exacta (recuerda: la grabación de terceros es ilícita ex art. 287 LEC en cualquier declaración).',
      statements: [
        {
          id: 'b_st1',
          text: '«Señoría, la compradora Brisa Levantina, S.L. es una sociedad plenamente constituida e inscrita y yo no necesitaba acuerdo de Junta para vender el acantilado.»',
          pressedText: '«Brisa Levantina, S.L. figura debidamente inscrita en el Registro Mercantil de Alacant como sociedad de capital regular y nuestra operación cumple toda la LSC.»',
          press: 'Marta: «¿Asegura usted bajo interrogatorio de parte que Brisa Levantina, S.L. está inscrita en el Registro Mercantil de Alacant?» Álvaro consulta a Inés con la mirada y responde nervioso: «Eso me garantizó mi dirección financiera: todo inscrito y en regla.»',
          requirePress: true,
          contradictionEvidence: ['ev_irregular'],
          customSuccessTitle: '¡FRACTURA TOTAL EN LA BANCADA RIVAL!',
          customSuccessText: 'Exhibes la <strong>Certificación del Registro Mercantil de Alacant</strong>: Brisa Levantina lleva <strong>14 meses sin inscribir</strong> (sociedad irregular ex <strong>art. 39 LSC</strong>, responsabilidad personal solidaria de sus socios efectivos), sumado a la venta del 82% del activo sin acuerdo de Junta (presunción de activo esencial >25%, <strong>art. 160.f LSC</strong>). <strong>Álvaro se gira hacia Inés pálido de rabia</strong> al descubrir que le ocultó el expediente entero, y desde la bancada <strong>Beatriz Valls</strong> cierra lentamente su carpeta de cuero mirando a su antigua profesora Doña Amparo: «Señoría, esta dirección letrada no sostiene operaciones cuya irregularidad registral se me ha ocultado».'
        },
        {
          id: 'b_st2',
          text: '«Además, Clara Miralles cobró 45.000 € el 5 de septiembre y no existe un solo documento auténtico de mi tía Consuelo explicando por qué la nombró heredera única.»',
          pressedText: '«Niego que exista una sola línea manuscrita de mi tía Consuelo explicando ese testamento o advirtiendo sobre maniobras internas en la calle Colón.»',
          press: 'Marta: «¿Sostiene entonces que Doña Consuelo no dejó ninguna carta manuscrita antes de morir explicando su voluntad y los albaranes sustraídos?» Álvaro aprieta la mandíbula: «Ni una sola línea, letrada.»',
          requirePress: true,
          contradictionEvidence: ['ev_carpeta_negra'],
          partialEvidence: ['ev_recibo45'],
          partialTitle: '¡FECHA ADULTERADA DEL RECIBO DESMONTADA!',
          partialText: 'Exhibes el <strong>Recibo profesional de 45.000 €</strong> señalando que la fecha «05/09/2026» fue añadida a bolígrafo rojo con posterioridad en un adelanto B2B para hornos del taller. Debilitas el ataque contra Clara, aunque sin un documento de Doña Consuelo sobre su testamento aún debes rematar el interrogatorio (puedes atacar la irregularidad registral de Brisa Levantina en la declaración 1).',
          customSuccessTitle: '¡LA CARTA EN TINTA NEGRA SILENCIA LA SALA!',
          customSuccessText: 'Exhibes la <strong>Carta Lacrada en Tinta Negra del 1 de octubre de 2026</strong>: Doña Consuelo explica de su puño y letra por qué nombró heredera única a Clara, denuncia los albaranes de agosto sustraídos y pide perdón a Héctor. <strong>Álvaro comprende por fin que Inés los manipuló a todos</strong> y, desde su bancada, <strong>Beatriz Valls</strong> cierra su carpeta de cuero con orgullo profesional herido: «Señoría, esta defensa no puede avalar un expediente cuyos hechos esenciales se me ocultaron».'
        },
        {
          id: 'b_st3',
          text: '«Y sobre la lucidez de mi tía Consuelo, reitero que estuvimos juntos el 20 de marzo de 2026 viendo la Mascletà de Fallas en la Plaza del Ayuntamiento.»',
          press: 'Álvaro traga saliva en el estrado cuando Marta abre su libreta de verificaciones de campo…',
          partialFlagMap: { ev_mascleta: 'mascleta_pillada' },
          partialEvidence: ['ev_mascleta'],
          partialTitle: '¡COARTADA DE FALLAS DESMONTADA!',
          partialTextByEv: {
            ev_mascleta: 'Marta cita el programa oficial de Fallas 2026 del Ayuntamiento de València: «Señoría, las Fallas concluyeron el 19 de marzo con la Cremà: el 20 de marzo de 2026 NO se disparó ninguna Mascletà en la Plaza del Ayuntamiento». Álvaro enrojece en el estrado mientras Doña Amparo asiente. ¡Ahora remata la contradicción principal!'
          },
          partialText: 'Desmontas la coartada de la Mascletà del 20 de marzo de 2026. ¡Ahora remata la contradicción principal!'
        },
        {
          id: 'b_st4',
          text: '«Por último, nuestro testigo de entrega firmó acta jurando que el 14 de septiembre caminó dos minutos desde esta Ciutat de la Justícia hasta La Pepica para entregar el contrato.»',
          press: 'Beatriz revisa incómoda el acta notarial desde su bancada mientras Marta abre su mapa de València…',
          partialFlagMap: { ev_pepica_map: 'pepica_pillada' },
          partialEvidence: ['ev_pepica_map'],
          partialTitle: '¡COARTADA GEOGRÁFICA DESMONTADA!',
          partialTextByEv: {
            ev_pepica_map: 'Marta despliega el plano real de València: «Señoría, desde esta Ciutat de la Justícia (Av. Prof. López Piñero 14) hasta La Pepica en la Playa de la Malvarrosa hay casi 4,5 kilómetros: más de 50 minutos andando». Beatriz aprieta los labios. ¡Ahora remata la contradicción principal!'
          },
          partialText: 'Desmontas la coartada geográfica de La Pepica. ¡Ahora remata la contradicción principal!'
        }
      ],
      successTitle: '¡FRACTURA TOTAL EN LA BANCADA RIVAL!',
      successText: 'Álvaro queda desacreditado en el estrado y Beatriz Valls deja de sostener un expediente contaminado ante Doña Amparo.'
    },

    {
      id: 'act5_dec_remate',
      act: 5,
      actTitle: 'Acto V · El Remate de la Vista',
      type: 'decision',
      scene: 'justicia',
      speaker: 'amparo',
      auditId: 'q_contraataque',
      prof: 'Deontología y Técnica Forense (Arts. 40, 217 y 435 LEC)',
      law: 'Art. 40 LEC (Prejudicialidad) · Art. 217 LEC · Art. 435 LEC',
      sceneLead: 'La defensa rival acaba de resquebrajarse en directo. Antes de pasar a conclusiones definitivas, Doña Amparo te concede un breve turno de precisión procesal y probatoria.',
      intro: '¿Cuál es el movimiento técnico más sólido antes de tus conclusiones finales?',
      options: [
        {
          text: 'Pedir al Juzgado civil que imponga directamente en esta misma sentencia una pena de prisión a Inés por estafa sin deducir testimonio ni aplicar el art. 40 LEC.',
          correct: false,
          cred: -14,
          bal: -10,
          etica: -15,
          reaction: 'Tres golpes secos del lápiz verde resuenan en la sala. Doña Amparo te recuerda secamente que un juzgado civil carece de jurisdicción para imponer penas.',
          autopsyReason: 'Error de orden jurisdiccional (art. 40 LEC y art. 9 LOPJ): un juez civil NUNCA impone penas criminales; en caso de indicios de delito, procede en su caso deducir testimonio al orden penal (y valorar la prejudicialidad penal del art. 40 LEC).'
        },
        {
          text: 'Negar ante el tribunal que la firma del recibo profesional de 45.000 € pertenezca a Clara y solicitar la suspensión indefinida de la vista para nueva pericial.',
          correct: false,
          cred: -14,
          trust: -10,
          bal: -12,
          reaction: 'Clara baja la vista incómoda desde su banco mientras Doña Amparo anota la contradicción en silencio antes de dar paso a conclusiones.',
          autopsyReason: 'Error táctico y de carga de la prueba: la firma de Clara en el recibo B2B SÍ era auténtica (la manipulación estaba en la fecha añadida en rojo). Negar un hecho verificable daña tu credibilidad.'
        },
        {
          text: 'Mantener el rigor probatorio del art. 217 LEC: asumir el recibo B2B con fecha adulterada en rojo, sostener tus pruebas lícitas y pasar a conclusiones.',
          correct: true,
          cred: +12,
          trust: +12,
          bal: +12,
          etica: +15,
          reaction: 'Doña Amparo apoya la barbilla en dos dedos y asiente con una sombra casi imperceptible de respeto. Hasta Beatriz inclina levemente la cabeza antes de escuchar tus conclusiones.',
          autopsyReason: 'Cierre impecable de oficio y técnica procesal (art. 217 LEC): asumes con rigor el contexto real del recibo B2B con fecha adulterada, mantienes el foco en las pruebas lícitas practicadas y pasas con solvencia a conclusiones.'
        },
        {
          text: 'Solicitar ahora diligencias finales del art. 435 LEC para aportar pruebas ordinarias que ya conocías antes del juicio y olvidaste proponer en la Audiencia Previa.',
          correct: false,
          cred: -12,
          bal: -10,
          reaction: 'Doña Amparo golpea con el lápiz verde: «Las diligencias finales no existen para suplir pruebas que pudieron proponerse en tiempo y forma, letrada. Pase a conclusiones».',
          autopsyReason: 'Trampa clásica de LEC (art. 435.1.1ª): NO proceden diligencias finales respecto de pruebas que hubieran podido proponerse en tiempo y forma por las partes.'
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
      sceneLead: 'Último paso antes de la Sentencia. Doña Amparo te concede tres minutos para elevar tus conclusiones definitivas resumiendo los tres pilares jurídicos del caso.',
      title: '⚖️ ALEGATO FINAL · Eleva tus Conclusiones a Definitivas',
      subtitle: 'Elige los 3 pilares exactos respetando la titularidad real (Alquería personal de Consuelo vs. Acantilado 82% de la sociedad) y los frentes jurídicos del expediente.',
      pillars: [
        {
          id: 'p1',
          label: 'Pilar 1 · Nulidad del Contrato del 14/09 y Titularidad de las Fincas',
          options: [
            { text: 'Acción reivindicatoria posesoria sobre la Alquería y anulabilidad relativa por mero error aritmético en el precio del Acantilado.', correct: false },
            { text: 'Nulidad por abuso de firma en blanco e ineficacia por falta de junta del art. 160.f LSC más declarativa en la Alquería ex art. 348 CC.', correct: true },
            { text: 'Acción resolutoria del art. 1124 CC solicitando moderación judicial equitativa de la cláusula penal por retraso del art. 1154 CC.', correct: false }
          ]
        },
        {
          id: 'p2',
          label: 'Pilar 2 · Responsabilidad Societaria de Brisa Levantina',
          options: [
            { text: 'Exclusión inmediata de socios por mayoría ordinaria sin necesidad de resolución judicial firme aunque superen el 25% social.', correct: false },
            { text: 'Eficacia directa frente a la sociedad del pacto parasocial de La Pepica para anular de pleno derecho el acuerdo impugnado.', correct: false },
            { text: 'Responsabilidad personal solidaria de los socios efectivos por sociedad irregular de más de un año ex art. 39 LSC una vez acreditados.', correct: true }
          ]
        },
        {
          id: 'p3',
          label: 'Pilar 3 · Inscripción Hereditaria de Clara y Defensa Paralela de Mateu',
          options: [
            { text: 'Inscripción de heredera única con título e instancia legitimada ex art. 14 LH y defensa paralela de Mateu bajo el RDL 29/2026.', correct: true },
            { text: 'Escritura pública obligatoria de cuaderno particional para heredera única y prórroga forzosa de contrato temporal de 11 meses.', correct: false },
            { text: 'Indemnización por trabajo doméstico del art. 1438 CC aplicable en gananciales y cómputo del voto presunto sobre rechazo LPH.', correct: false }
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
      summary: 'Doña Amparo estima íntegramente tu demanda con imposición de costas a la parte contraria y elogia en sala tu rigor procesal. Se declara la nulidad radical del contrato fabricado el 14/09 sobre el Acantilado (Finca 4.103, 82% del activo social sin Junta ex art. 160.f LSC frente a adquirente sin buena fe), la responsabilidad solidaria sobre la sociedad irregular Brisa Levantina (art. 39 LSC) y queda despejada la titularidad de Clara sobre la Alquería de Altea (Finca 4.102).',
      epilogue: 'Al atardecer en Villa Miralles (Altea), el aroma a azahar baña el acantilado. Clara y Héctor leen juntos la carta en tinta negra de Doña Consuelo; Mateu sonríe sabiendo que su alquiler independiente cuenta con sólida defensa conforme al RDL 29/2026; Álvaro asume por fin una auditoría transparente bajo el control mayoritario de Clara; y Beatriz Valls te deja una nota breve desde la Calle Colón: «Algún día cenaremos en La Pepica, Marta. Prometo llegar en taxi, no en dos minutos andando».'
    },
    A: {
      code: 'A',
      stamp: '🤝 FINAL A · SALIDA TRANSACCIONAL (AGRIDULCE)',
      title: 'Pacto en la Calle Colón',
      img: './assets/caso/escena-calle-colon.jpg',
      summary: 'Cerraste, con el consentimiento informado de Clara, un acuerdo extrajudicial MASC de 600.000 € antes de vencer el plazo notarial. Clara evita la ruina de su taller sin asumir riesgo de costas ni años de litigio.',
      epilogue: 'Mientras caminas de vuelta desde la Calle Colón hacia tu despacho en Russafa, sostienes el sobre sellado en tu maletín. Es una decisión profesionalmente legítima que salva la liquidez de tu clienta… pero las excavadoras llegarán pronto al acantilado de Altea e Inés Benavent sonríe al frente del futuro complejo hotelero. Ahora, en la Autopsia, verás lo cerca que estuviste de tumbar toda la trama en sala.'
    },
    B: {
      code: 'B',
      stamp: '⚖️ FINAL B · VICTORIA IMPERFECTA / PÍRRICA',
      title: 'Victoria de Hierro',
      img: './assets/caso/escena-ciudad-justicia.jpg?v=amparo',
      summary: 'Consigues frenar la venta del Acantilado y ganas el pleito en lo sustancial, pero alguna grieta técnica clave, un intento de prueba ilícita, pocas verificaciones de campo o la ausencia de aliados decisivos te impiden alcanzar la Sentencia Magistral.',
      epilogue: 'Sales victoriosa de la Sala 4, pero con sabor agridulce: Doña Amparo deja constancia de varias imprecisiones técnicas o probatorias, o bien no lograste reunir a tiempo las piezas clave de Clara y Mateu. Revisa abajo tu Autopsia Jurídica: verás exactamente qué te faltó para el Final S.'
    },
    C: {
      code: 'C',
      stamp: '🎭 FINAL C · DERROTA TÉCNICA (LA EMBOSCADA)',
      title: 'La Emboscada de la Tinta Verde',
      img: './assets/caso/escena-despacho-noche.jpg',
      summary: 'Tenías la razón material de tu parte, pero varios fallos procesales o estratégicos dejaron flancos abiertos que Beatriz Valls aprovechó en sala para tumbar tu demanda ante Doña Amparo.',
      epilogue: 'Es la derrota más instructiva para una litigadora: no perdiste por falta de verdad, sino por detalles técnicos concretos que solo estallan al leer la Sentencia. Abre la Autopsia Jurídica abajo y rebobina al Acto clave para ejecutar la revancha perfecta.'
    },
    D: {
      code: 'D',
      stamp: '📉 FINAL D · CONDENA EN COSTAS',
      title: 'Colapso en Estrado',
      img: './assets/caso/escena-despacho-noche.jpg',
      summary: 'La acumulación de errores procesales, probatorios o de técnica jurídica hundió tu credibilidad ante Doña Amparo y la demanda fue desestimada con condena en costas.',
      epilogue: 'Marta toma un café cargado en Russafa con la sentencia sobre la mesa, subrayando cada artículo del Código Civil, la LEC y la LSC. Ahora que conoces el desenlace, revisa tu Autopsia Jurídica y vuelve a la Sala 4 con todo el temario afilado.'
    }
  };

  const IDEAL_AUTOPSY_CHECKLIST = [
    { id: 'q_masc_cautelares', act: 1, title: 'Cautelares previas (sin MASC) + MASC paralelo', law: 'Arts. 5.3 y 7.3 LO 1/2025 · Arts. 721–730 LEC · Art. 71 LH', ideal: 'Pedir cautelares previas (anotación preventiva con fumus, periculum y caución, exentas de MASC ex art. 5.3 LO 1/2025, para dar publicidad registral al litigio) y activar el MASC en paralelo.' },
    { id: 'q_declarativa', act: 1, title: 'Acción Declarativa de Dominio (Alquería Finca 4.102)', law: 'Art. 348 CC · Arts. 51, 52.1.1º y 53 LEC', ideal: 'Ejercitar acción declarativa de dominio + nulidad, porque Clara YA posee físicamente la Alquería.' },
    { id: 'q_irregular', act: 2, title: 'Sociedad Devenida Irregular (>1 año)', law: 'Art. 39 LSC · Art. 127 CCom (Q19 examen UV)', ideal: 'Calificar a Brisa Levantina (14 meses sin inscribir) como irregular con responsabilidad personal y solidaria de sus socios efectivos.' },
    { id: 'q_lau_mateu', act: 2, title: 'Defensa paralela de Mateu (LAU RDL 29/2026) + Ley 3/2013 CV', law: 'LAU RDL 29/2026 (DT 8.ª y art. 5.a) · Ley 3/2013 LCRJA CV', ideal: 'Al ser alquiler independiente renovado el 15/10/2026 (DT 8.ª LAU) tras >2 contratos temporales seguidos sin causa probada por el arrendador, defender vivienda habitual y reconocer vigente la Ley 3/2013 CV.' },
    { id: 'q_sucesiones_clara', act: 2, title: 'Heredera Única sin Legitimarios (art. 14 LH)', law: 'Art. 14 LH · Art. 807 CC (Duyos Q16)', ideal: 'Al no existir legitimarios (descendientes, ascendientes ni cónyuge) ni persona autorizada para adjudicar, inscribir la Alquería acompañando el título sucesorio (testamento, defunción y últimas voluntades) a instancia privada legitimada.' },
    { id: 'q_alvaro_patrimonio', act: 2, title: 'Permuta de Solar, LCCI (3%/12m) y Art. 1438 CC', law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC', ideal: 'Identificar la vulnerabilidad real de Álvaro: sin tercería en solar, 1ª mitad LCCI = 3%/12 cuotas (previo requerimiento de 1 mes), hipoteca pasivo (no carga) y 1438 CC solo separación de bienes.' },
    { id: 'q_parasocial', act: 2, title: 'Pacto Parasocial de La Pepica', law: 'Art. 29, 160.f y 204 LSC · STS 103/2016', ideal: 'Tratar el pacto como inoponible a la sociedad (exigible en civil entre firmantes) y atacar la venta por falta de junta sobre activo esencial (art. 160.f LSC) y abuso de firma en blanco.' },
    { id: 'q_preliminares', act: 3, title: 'Diligencias Preliminares (art. 256.1.4º) + Reverso al Trasluz', law: 'Arts. 256.1.4º y 256.3 LEC · Art. 160.f LSC', ideal: 'Pedir exhibición de documentos societarios en nombre de Clara como socia mayoritaria (art. 256.1.4º LEC; caución en 3 días y demanda en 1 mes para no perderla) e inspeccionar los 4 indicios del original.' },
    { id: 'q_masc_confidencial', act: 4, title: 'Confidencialidad MASC + Prueba Ilícita', law: 'Art. 9 LO 1/2025 · Art. 11.1 LOPJ · Art. 287 LEC', ideal: 'Rechazar ambos acuerdos sin revelar tu as, respetar la confidencialidad MASC (excepciones tasadas art. 9) y no usar la grabación ilícita de terceros (art. 11.1 LOPJ y art. 287 LEC).' },
    { id: 'q_art285', act: 5, title: 'Inadmisión de Prueba en Sala (Art. 285.2 LEC)', law: 'Art. 285.2 LEC (Q18 examen UV)', ideal: 'Frente a la inadmisión de medios de prueba en Audiencia Previa o vista, interponer recurso de reposición in voce (resuelto en el acto) y, si se desestima, protesta (art. 285.2 LEC).' },
    { id: 'q_contraataque', act: 5, title: 'Remate Técnico-Probatorio en Sala', law: 'Arts. 40, 217 y 435 LEC', ideal: 'Mantener el rigor probatorio del art. 217 LEC (asumiendo el recibo B2B con fecha adulterada), sin pedir condena penal al juez civil ni diligencias finales improcedentes.' }
  ];

  return {
    meta: {
      title: 'El Expediente de Villa Miralles',
      subtitle: 'La última firma bajo los naranjos · València ↔ Alacant',
      acts: 5,
      endingsCount: 5
    },
    CHARACTERS,
    SCENES,
    AUDIOS,
    EVIDENCE,
    BLACK_INK_LETTER,
    ACT2_LOCATIONS,
    STEPS,
    ENDINGS,
    IDEAL_AUTOPSY_CHECKLIST
  };
})();
