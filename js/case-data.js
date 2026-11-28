/* =====================================================================
   MODO CASO · DATA: "EL EXPEDIENTE DE VILLA MIRALLES"
   Thriller Jurídico Interactivo (45-60 min) · Diálogos Vivos · Cero Sesgo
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
      bio: 'Heredera testamentaria de Villa Miralles. Sensible e inteligente, pero guarda silencios que pueden condicionar el juicio.'
    },
    alvaro: {
      id: 'alvaro',
      name: 'Álvaro Miralles Gascó',
      role: 'Hijo mayor · CEO de Cítricos y Fincas Miralles, S.L.',
      img: './assets/caso/ret-alvaro.jpg',
      bio: 'Ejecutivo carismático de la calle Colón. Asegura que vende el acantilado costero para salvar 200 nóminas.'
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
      bio: 'Letrada implacable y antigua alumna brillante de Doña Amparo. Exige expedientes impecables y no tolera que sus clientes le mientan.'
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
    villa: { img: './assets/caso/escena-villa-miralles.jpg', loc: '📍 Villa Miralles · Cabo de las Huertas / Altea (Alacant)' },
    colon: { img: './assets/caso/escena-calle-colon.jpg', loc: '📍 Sede Cítricos Miralles · Calle Colón, València' },
    carme: { img: './assets/caso/escena-bar-carme.jpg', loc: '📍 Bar El Fondillón · Barrio del Carme, València' },
    invernadero: { img: './assets/caso/escena-invernadero.jpg', loc: '📍 Invernadero de Villa Miralles · El Campello / Altea' },
    despachoNoche: { img: './assets/caso/escena-despacho-noche.jpg', loc: '📍 Despacho de Marta (01:20h) · Russafa, València' },
    justicia: { img: './assets/caso/escena-ciudad-justicia.jpg?v=amparo', loc: '📍 Sala 4 · Ciutat de la Justícia (Av. Prof. López Piñero 14, València)' },
    epilogo: { img: './assets/caso/escena-epilogo-atardecer.jpg', loc: '📍 Acantilado de Villa Miralles · Alacant al atardecer' }
  };

  const AUDIOS = {
    clara: {
      id: 'clara',
      title: '🎙️ Nota de voz de Clara (Altea · 08:14)',
      speaker: 'clara',
      src: './assets/caso/audio/audio-01-clara.mp3?v=es2',
      transcript: '«Hola Marta, perdona que te mande un audio tan rápido. Estoy en Villa Miralles, en Altea, y necesito tu ayuda. Hace tres semanas que falleció mi abuela Consuelo, y hoy mi tío Álvaro ha aparecido con un contrato para vender todo el acantilado en setenta y dos horas a una sociedad que nadie conoce, Brisa Levantina. Dice que si no firmo, me arruinan. Por favor, nos vemos en tu despacho de Russafa esta mañana.»'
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
      transcript: '«Marta, te dejo este mensaje de cortesía antes de que cometas un error de principiante. Yo no quiero destruir el legado de mi madre, quiero salvar doscientas nóminas. Y sobre la salud mental de Consuelo, te recuerdo que el veinte de marzo de dos mil veinticuatro estuvimos juntos viendo la Mascletà de las dos de la tarde en la Plaza del Ayuntamiento de Valencia, y ella estaba lúcida y de acuerdo con reestructurar la finca. Piénsalo bien antes de ir al juzgado.»'
    },
    hector: {
      id: 'hector',
      title: '🎙️ Mensaje de voz de Héctor (Bar El Fondillón · 17:18)',
      speaker: 'hector',
      src: './assets/caso/audio/audio-04-hector.mp3?v=es2',
      transcript: '«Así que eres la abogada nueva de mi sobrina Clara. Pásate por mi bar del Carme cuando quieras, Marta. En esta familia, si dices la verdad a la hora del arroz, te cambian la cerradura. Pero yo todavía guardo la servilleta firmada en La Pepica hace doce años, y sé perfectamente cómo juega Beatriz Valls cuando cree que tiene la partida ganada.»'
    },
    ines: {
      id: 'ines',
      title: '📞 Grabación de llamada · Inés Benavent (20:51)',
      speaker: 'ines',
      src: './assets/caso/audio/audio-05-ines.mp3?v=es2',
      transcript: '«Escúchame bien, que solo tengo treinta segundos antes de volver a la junta. Álvaro no tiene ni idea de que el fondo inversor me ha prometido la dirección del complejo hotelero cuando firmemos el traspaso del acantilado. La chica de Altea ya está atada con el recibo en blanco, el jardinero del invernadero no abrirá la boca tras enseñarle el recibo de la autopista, y la abogada de la calle Colón solo ve los papeles que yo le pongo en la carpeta. El viernes cerramos.»'
    },
    mateu: {
      id: 'mateu',
      title: '🎙️ Confesión de Mateu Llopis (El Campello · 19:10)',
      speaker: 'mateu',
      src: './assets/caso/audio/audio-06-mateu.mp3?v=es2',
      transcript: '«Señorita Marta, si me pregunta con respeto por Doña Consuelo, le diré la verdad aunque me cueste la casita de El Campello. El veinte de septiembre la señora descubrió que alguien usaba sus albaranes firmados en blanco. Se enfadó tanto, que estampó su famosa pluma de tinta verde contra la mesa de mármol del invernadero y la partió en dos. Desde aquel día, ni una sola firma suya volvió a ser en tinta verde. Todo lo escribió en negro.»'
    },
    amparo: {
      id: 'amparo',
      title: '⚖️ Apertura de Vista · Magistrada Doña Amparo (Sala 4)',
      speaker: 'amparo',
      src: './assets/caso/audio/audio-07-amparo.mp3?v=es2',
      transcript: '«Silencio en la sala cuarta de la Ciudad de la Justicia de Valencia. Letrada, este tribunal no juzga melodramas familiares, sino hechos probados y derecho vigente. Si sostiene que existe fraude documental y simulación societaria, demuéstrelo con el expediente en la mano y con absoluta técnica procesal. Tiene usted la palabra.»'
    }
  };

  const EVIDENCE = {
    ev_fotocopia: {
      id: 'ev_fotocopia',
      icon: '📄',
      title: 'Fotocopia del contrato del 14/09',
      tag: 'Acto I · Civil',
      summary: 'Supuesta venta privada del acantilado de Villa Miralles a Brisa Levantina por 1,8 M€ (valor real: 14 M€). Firma en tinta verde.'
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
      title: 'Certificación del Registro Mercantil de Alacant',
      tag: 'Acto II · Mercantil',
      summary: 'Brisa Levantina, S.L. otorgó escritura hace 14 meses y jamás presentó su inscripción en el Registro Mercantil.'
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
      tag: 'Acto II · Autopista',
      summary: 'Comprobante de 14,85 € supuestamente abonado por Mateu en la salida Altea–València de la AP-7 el 14 de septiembre de 2024.'
    },
    ev_acta_lph: {
      id: 'ev_acta_lph',
      icon: '🏛️',
      title: 'Acta de Junta del Edificio Eixample (LPH)',
      tag: 'Acto II · Prop. Horizontal',
      summary: 'Acta donde la gestoría dio por aprobada una cesión rechazada en Junta aplicando el voto presunto de los ausentes.'
    },
    ev_pepica_map: {
      id: 'ev_pepica_map',
      icon: '🗺️',
      title: 'Apunte de campo · Ciutat de la Justícia / La Pepica',
      tag: 'Acto I · Campo',
      summary: 'Declaración del testigo rival sobre el supuesto recorrido a pie de 2 minutos entre Av. Prof. López Piñero 14 y el Passeig de Neptú 6.'
    },
    ev_mascleta: {
      id: 'ev_mascleta',
      icon: '🧨',
      title: 'Apunte de campo · Audio del 20 de marzo',
      tag: 'Acto II · Campo',
      summary: 'Buzón de voz donde Álvaro sitúa a Doña Consuelo viendo la Mascletà el 20 de marzo de 2024 en la Plaza del Ayuntamiento.'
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
      summary: 'El 20 de septiembre Consuelo partió su pluma verde contra el mármol ante Mateu. Todas sus anotaciones posteriores están en tinta negra.'
    },
    ev_reverso: {
      id: 'ev_reverso',
      icon: '🔦',
      title: 'Reverso al trasluz del contrato original (14/09)',
      tag: 'Acto III · Forense',
      summary: 'En el reverso del original sobrevive el sello blanqueado de un albarán citrícola per arrovat de agosto de 2024 con el margen recortado.'
    },
    ev_llamada_ines: {
      id: 'ev_llamada_ines',
      icon: '📞',
      title: 'Grabación telefónica de Inés Benavent',
      tag: 'Acto IV · Grabación',
      summary: 'Llamada filtrada que confirma la deducción del Corcho: Inés negocia el complejo hotelero a espaldas de Álvaro y Beatriz.'
    },
    ev_carpeta_negra: {
      id: 'ev_carpeta_negra',
      icon: '✉️',
      title: 'Carta lacrada en tinta negra (última noche)',
      tag: 'Acto II · Confidencia',
      summary: 'Carta manuscrita por Doña Consuelo en tinta negra: confiesa su error con Héctor y explica la trampa de la pluma verde para atrapar al ladrón interno.'
    }
  };

  // Full readable Black-Ink Letter (unlocked ONLY when Clara trusts Marta!)
  const BLACK_INK_LETTER = {
    seal: '🔴 LACRE ROJO · ESCRITA EN TINTA NEGRA · 1 DE OCTUBRE DE 2024',
    title: 'Carta personal de Doña Consuelo Miralles (última noche)',
    paragraphs: [
      '«Querida Clara: si abres este sobre, ya no estaré aquí para sujetar el temporal que se avecina sobre Villa Miralles. Perdóname por cargarte con esta tormenta, pero eres la única persona de esta casa con ojos limpios.»',
      '«El veinte de septiembre descubrí que faltaban tres albaranes de la campaña de agosto que yo había dejado firmados en blanco con mi pluma verde. Alguien de la calle Colón preparaba el golpe desde dentro. Ante Mateu partí deliberadamente esa pluma contra el mármol del invernadero y pasé a escribir todo —incluida esta carta— en tinta negra. Si mañana aparece cualquier contrato fechado después de septiembre en tinta verde, sabréis que el ladrón usó aquellas hojas robadas.»',
      '«Te he nombrado heredera única por una razón muy sencilla: si hubiese dejado el acantilado a la sociedad familiar, lo habrían vaciado en silencio y ni Álvaro sabría quién le robaba la silla. Nombrándote a ti obligo a quien tiene las hojas firmadas a precipitarse, enseñar su contrato falso y quedar al descubierto ante un juez.»',
      '«Una última súplica, hija mía: busca a tu tío Héctor en el Carme. Hace doce años creí la versión de Álvaro y le cerré la puerta injustamente. Dale esta carta. No dejéis que el hormigón se trague los naranjos.»'
    ],
    signature: 'Consuelo Miralles (tinta negra · 1 de octubre de 2024)'
  };

  const ACT2_LOCATIONS = {
    russafa: {
      id: 'russafa',
      title: 'Imprenta familiar de Pau (Russafa)',
      subtitle: 'Revisa la nota del Registro Mercantil de Alacant y examina un dosier interno conseguido por Pau.',
      img: './assets/caso/escena-despacho-dia.jpg',
      badge: '🏛️ Mercantil + Mesa de Luz #1',
      audio: 'pau',
      speaker: 'pau',
      dialog: [
        { speaker: 'pau', text: '«¡Pasa, Marta, huele a tinta fresca! Mi padre tiene amigos en media Comunitat y esta mañana nos han caído dos carpetas encima de la mesa.»' },
        { speaker: 'marta', text: '«Dime primero qué ha salido del Registro Mercantil de Alacant sobre Brisa Levantina, S.L.»' },
        { speaker: 'pau', text: '«Agárrate: otorgaron escritura de constitución ante notario hace catorce meses… ¡y todavía no han presentado la inscripción en el Registro! Llevan más de un año operando así.»' },
        { speaker: 'marta', text: '«¿Catorce meses sin inscribir? Eso cambia completamente contra quién podemos dirigir el golpe…»' }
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
            text: 'Como sociedad devenida irregular (superado el año): se aplica régimen de sociedad colectiva y sus socios responden personal y solidariamente.',
            correct: true,
            cred: +10,
            bal: +8,
            reaction: 'Pau marca el apunte con rotulador amarillo: «Perfecto, Marta. Entonces quien mueva los hilos de Brisa Levantina responde con todo su patrimonio personal».',
            autopsyReason: 'Ex art. 39 LSC, transcurrido 1 año desde el otorgamiento de la escritura sin solicitar inscripción, la sociedad deviene irregular: si su objeto es mercantil aplica el régimen de la sociedad colectiva, respondiendo los socios personal, solidaria e ilimitadamente.'
          },
          {
            text: 'Como sociedad en formación todavía en trámite: únicamente responde el patrimonio social aportado hasta que un juzgado declare su nulidad.',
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
            text: 'Como sociedad extinguida de pleno derecho cuyos contratos anteriores resultan inexistentes sin responsabilidad patrimonial de fundadores.',
            correct: false,
            cred: -6,
            bal: -5,
            reaction: 'Pau guarda la certificación del Registro en la funda: «Apuntado así, veremos qué postura adopta el juzgado frente a esa nulidad automática».',
            autopsyReason: 'Inexacto: cualquier socio puede instar la disolución (art. 40 LSC), pero mientras opere como irregular los contratos existen y los socios responden personal y solidariamente (art. 39 LSC).'
          }
        ]
      },
      lightbox: {
        title: '🔍 MESA DE LUZ #1 · Dosier interno de gestión',
        subtitle: 'Lee el expediente completo sin prisas y toca las 3 irregularidades ocultas entre los distintos apartados.',
        targetCount: 3,
        canFlip: false,
        frontHeader: 'EXPEDIENTE INTERNO · CONTABILIDAD Y GESTIÓN FINCAS MIRALLES',
        frontSub: 'Anexos reservados · Dirección Financiera (Calle Colón, València)',
        hotspots: [
          {
            id: 'hs_decoy0',
            isClue: false,
            text: 'CONTROL DE TESORERÍA TRIMESTRAL: Conciliación bancaria de cuentas de explotación agrícola correspondientes al segundo trimestre de 2024 conforme a las cuentas anuales formuladas dentro del plazo de tres meses desde el cierre del ejercicio.',
            decoyMsg: 'Plazo ordinario correcto (art. 253 LSC: 3 meses para formular cuentas). Sigue revisando los documentos adjuntos.'
          },
          {
            id: 'hs_recibo',
            isClue: true,
            tag: 'HALLAZGO 1 · RECIBO PROFESIONAL TALLER DE CLARA (45.000 €)',
            text: 'RECIBO DE ADELANTO PROFESIONAL — Taller Cerámica Clara Miralles (Altea): «Recibí 45.000 € para adquisición de hornos del taller profesional. Cláusula penal: 150 €/día por retraso. Fecha añadida a bolígrafo rojo: 05/09/2024».',
            foundMsg: '¡Qué sorpresa! Clara firmó un adelanto profesional de 45.000 € con una fecha manuscrita en tinta roja añadida después. Te servirá mucho al hablar con ella en Altea.',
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
            tag: 'HALLAZGO 2 · COMPROBANTE DE AUTOPISTA AP-7 (14/09/2024)',
            text: 'JUSTIFICANTE ADJUNTO PARA SANCIONAR A MATEU LLOPIS: «Autopista AP-7 · Peaje Salida Altea – València · Fecha: 14/09/2024 · Importe abonado: 14,85 € · Vehículo Mercedes matrícula 4821-GKM».',
            foundMsg: 'Recoges el supuesto ticket de peaje de la AP-7 fechado el 14 de septiembre de 2024. Algo chirría con esa autopista y esa fecha…',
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
            foundMsg: 'Anotas esa maniobra en el edificio del Eixample: han dado por aprobado un acuerdo rechazado en Junta manipulando el voto presunto de los ausentes (art. 17.8 LPH).',
            evidence: 'ev_acta_lph',
            flag: 'lph_pillado'
          }
        ]
      },
      // Real OSINT #2 challenge AFTER Lightbox #1!
      postOsint: {
        flag: 'ap7_pillado',
        evidence: 'ev_ticket_ap7',
        badge: '🔍 VERIFICACIÓN DE CAMPO · HISTORIA REAL DE INFRAESTRUCTURAS',
        question: 'Has encontrado el ticket de «Peaje AP-7 · Salida Altea – València · 14/09/2024 · 14,85 €» que usan para presionar a Mateu. Si lo contrastas en la vida real, ¿qué anotas en tu libreta?',
        hint: 'Puedes comprobar en internet qué ocurrió exactamente con los peajes de la autopista AP-7 entre Alicante y Tarragona.',
        options: [
          { text: 'El ticket es falso porque la autopista AP-7 entre Alicante y València dejó de ser de peaje el 1 de enero de 2020.', correct: true },
          { text: 'El ticket es sospechoso solo por el importe: en 2024 el peaje Altea–València costaba exactamente 9,40 € y no 14,85 €.', correct: false },
          { text: 'El ticket es totalmente verosímil porque el tramo Altea–València de la AP-7 sigue siendo de pago hasta finales de 2026.', correct: false }
        ],
        reaction: 'Cierras la libreta tras anotar tu conclusión sobre la AP-7. Pau silba por lo bajo: «Si eso es verdad, alguien recicló un papel viejo cambiándole el año».',
        autopsyIdeal: 'La autopista AP-7 entre Alicante y Tarragona quedó liberada de peaje el 1 de enero de 2020. Un ticket de peaje de 2024 es físicamente imposible: fue manipulado a partir de un comprobante antiguo de 2019.'
      }
    },

    colon: {
      id: 'colon',
      title: 'Sede Calle Colón · Despacho de Álvaro',
      subtitle: 'Reunión tensa con Álvaro Miralles y su equipo. Indaga por qué tiene tanta prisa en cerrar la venta.',
      img: './assets/caso/escena-calle-colon.jpg',
      badge: '💼 Patrimonial + Familia + Audio',
      audio: 'alvaro',
      speaker: 'alvaro',
      dialog: [
        { speaker: 'alvaro', text: '«Pasa, Marta. Me alegra conocer a la abogada que ha convencido a mi sobrina de jugar a las heroínas. ¿Café? ¿Agua con gas?»' },
        { speaker: 'marta', text: '«Gracias, voy al grano. Quieren vender por 1,8 millones un acantilado tasado en 14 a una sociedad recién aparecida. ¿Por qué tanta prisa antes del viernes?»' },
        { speaker: 'alvaro', text: '«Los románticos pintáis acuarelas de la finca; yo pago doscientas nóminas cuando el granizo revienta la cosecha. Además, escuchaste mi mensaje de voz: mi madre estaba lucidísima.»' },
        { speaker: 'ines', text: '«Disculpe, señor Miralles, el banco llama por la permuta del solar de Alacant y el aval a primer requerimiento… y el abogado de su exmujer insiste en la liquidación de gananciales y la hipoteca del tercer año.»' },
        { speaker: 'alvaro', text: '«¡Ahora no, Inés, que estamos con visitas!» (Por un segundo, la sonrisa pulida de Álvaro se resquebraja por completo).' }
      ],
      osintChallenge: {
        flag: 'mascleta_pillada',
        evidence: 'ev_mascleta',
        badge: '🔍 VERIFICACIÓN DE CAMPO · CALENDARIO VALENCIANO',
        question: 'En su buzón de voz, Álvaro jura que estuvo con su madre el «20 de marzo de 2024 viendo la Mascletà de las 14:00 en la Plaza del Ayuntamiento de València». Si contrastas el calendario real, ¿qué anotas?',
        hint: 'Piensa (o comprueba fuera del juego) qué día exacto terminan las Fallas de València con la Nit de la Cremà.',
        options: [
          { text: 'La coartada falla por la hora: la Mascletà oficial de Fallas se dispara a las 12:00 del mediodía y nunca a las 14:00.', correct: false },
          { text: 'La coartada es verosímil porque en 2024 el 20 de marzo fue jornada fallera con disparo oficial en la plaza.', correct: false },
          { text: 'La coartada es falsa porque las Fallas acaban el 19 de marzo con la Cremà y el 20 de marzo no hay Mascletà.', correct: true }
        ],
        reaction: 'Anotas tu apunte en la libreta sin levantar la mirada. Álvaro se recoloca la americana sin saber exactamente qué detalle acabas de cazar.',
        autopsyIdeal: 'Las Fallas terminan el 19 de marzo (San José) con la Cremà: el 20 de marzo jamás existe Mascletà en la Plaza del Ayuntamiento.'
      },
      legalQuestion: {
        auditId: 'q_alvaro_patrimonio',
        act: 2,
        title: 'Diagnóstico del apuro financiero y familiar de Álvaro',
        prof: 'A. Primo Llácer + J. M. Cardós + M. J. Romero Bella',
        law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC',
        prompt: 'El lapsus de Inés acaba de destapar el verdadero agobio económico de Álvaro. En tu nota de estrategia, ¿cuál es el diagnóstico exacto de su situación?',
        options: [
          {
            text: 'En la permuta de solar conserva tercería de dominio ante quiebra del promotor, y en gananciales su exmujer puede exigirle la compensación del art. 1438 CC.',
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
            reaction: 'Anotas ese escenario en tu expediente. Al cerrar la puerta acristalada, Álvaro mira con nerviosismo la pantalla del móvil donde parpadea un aviso del banco.',
            autopsyReason: 'Al revés en ambos puntos: el aval a primer requerimiento es abstracto (no permite oponer excepciones del contrato subyacente salvo fraude), y el 7%/15 cuotas es para la SEGUNDA mitad (1ª mitad = 3%/12 cuotas, art. 24 LCCI).'
          },
          {
            text: 'En la permuta solo tiene derecho de crédito (sin tercería), su hipoteca en 1ª mitad vence al 3% o 12 cuotas, y en gananciales no cabe 1438 CC ni hipoteca como carga.',
            correct: true,
            cred: +10,
            bal: +8,
            reaction: 'Al mencionar de pasada el riesgo sin tercería de su solar y el vencimiento de su préstamo, Álvaro deja de limpiar las gafas durante dos segundos interminables. Has tocado hueso.',
            autopsyReason: 'Exacto (Cardós, Primo y Romero Bella): sin tercería de dominio en permuta de solar (STS 15/06/1992), vencimiento anticipado en 1ª mitad = 3% o 12 cuotas (art. 24 LCCI), art. 1438 CC exclusivo de separación de bienes e hipoteca = pasivo (no carga del matrimonio, STS 28/03/2011).'
          },
          {
            text: 'La indemnización por accidente de tráfico cobrada durante el matrimonio entra en el activo ganancial y permite saldar la hipoteca como carga ordinaria familiar.',
            correct: false,
            cred: -6,
            bal: -5,
            reaction: 'Apuntas ese encaje en tus notas y sales hacia la calle Colón reflexionando sobre el papel silencioso que juega Inés detrás de Álvaro.',
            autopsyReason: 'Error de Palmira Trelis: las indemnizaciones por daños personales son PRIVATIVAS (art. 1346.6º CC), y la hipoteca nunca es carga del matrimonio sino pasivo patrimonial al 50%.'
          }
        ]
      }
    },

    carme: {
      id: 'carme',
      title: 'Bar El Fondillón (Barrio del Carme)',
      subtitle: 'Reúnete con Héctor Miralles, el hermano desterrado. Guarda un documento de hace doce años.',
      img: './assets/caso/escena-bar-carme.jpg',
      badge: '🍷 Pacto Parasocial + El Carme',
      audio: 'hector',
      speaker: 'hector',
      dialog: [
        { speaker: 'hector', text: '«Siéntate, Marta. Pongo un poco de jazz bajito y te sirvo un agua —o un fondillón, si no tienes vista esta tarde—. Así que te toca enfrentarte a Beatriz Valls.»' },
        { speaker: 'marta', text: '«Por cómo pronuncias su nombre, diría que la conoces bastante mejor que yo.»' },
        { speaker: 'hector', text: '«Fuimos pareja hasta que mi hermano Álvaro montó aquel escándalo contable hace doce años para echarme. Bea eligió el despacho ganador y no la culpo… pero tiene un punto débil: detesta que sus clientes la dejen en ridículo mintiéndole.»' },
        { speaker: 'hector', text: '«Mira lo que guardo desde aquella noche en el Restaurante La Pepica: una servilleta de tela firmada por mi madre y todos los socios prometiendo no vender jamás el acantilado sin unanimidad. ¿Qué piensas hacer con ella?»' }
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
            text: 'Descartar por completo el documento porque los pactos parasociales carecen de cualquier eficacia entre firmantes mientras no consten en escritura.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Héctor dobla la servilleta despacio y la aparta: «Doce años guardándola para nada… en fin, suerte con tu pleito, abogada».',
            autopsyReason: 'Incorrecto: los pactos parasociales son plenamente válidos y exigibles entre firmantes (art. 1255 CC) aunque no estén en escritura ni inscritos; solo son inoponibles frente a la sociedad.'
          },
          {
            text: 'Acumular la acción contractual de incumplimiento del pacto parasocial ante el Juzgado de lo Mercantil como petición principal frente a la sociedad.',
            correct: false,
            cred: -6,
            bal: -4,
            reaction: 'Héctor se encoge de hombros: «Suena combativo, Marta, aunque me temo que nos discutirán la competencia desde el primer minuto. De momento me quedo tras la barra».',
            autopsyReason: 'Error competencial: el incumplimiento de un pacto parasocial corresponde al Juzgado de Primera Instancia (civil), mientras que la impugnación de acuerdos sociales va al Juzgado de lo Mercantil.'
          },
          {
            text: 'Tratar el pacto como inoponible a la sociedad (reclamable en 1ª Instancia) y atacar en lo Mercantil el acuerdo por activo esencial sin junta y velo.',
            correct: true,
            cred: +10,
            bal: +8,
            flag: 'hector_aliado',
            reaction: 'Héctor se reclina y sonríe de verdad por primera vez: «Por fin alguien que juega al mismo nivel que Beatriz. Si me necesitas en la Sala 4, cuenta conmigo: subiré al estrado».',
            autopsyReason: 'Impecable: el pacto parasocial es inoponible a la sociedad (art. 29 LSC, STS 103/2016) y se exige en 1ª Instancia; en el Mercantil impugnas por activo esencial sin junta (art. 160.f y 204 LSC, 1% minoría) + levantamiento del velo (STS 28/05/1984).'
          }
        ]
      }
    },

    invernadero: {
      id: 'invernadero',
      title: 'Invernadero de Villa Miralles (Alacant)',
      subtitle: 'Habla con Mateu Llopis, custodio de la finca durante 40 años. Parece asustado por una amenaza reciente.',
      img: './assets/caso/escena-invernadero.jpg',
      badge: '🍋 Arrendamientos + Invernadero',
      speaker: 'mateu',
      // Audio & notebook are NOT granted on entry — only EARNED if Marta wins Mateu's trust!
      dialog: [
        { speaker: 'mateu', text: '«Buenas tardes, señorita Marta. Si viene a hacer preguntas de juzgado, le ahorro el viaje: yo solo podo limoneros y abro la verja desde hace cuarenta años.»' },
        { speaker: 'marta', text: '«Mateu, el otro día mencionaste que Doña Consuelo rompió su pluma verde el 20 de septiembre. ¿Por qué tienes miedo de declarar ahora?»' },
        { speaker: 'mateu', text: '«Porque doña Inés vino ayer con una carpeta gris. Me enseñó un supuesto recibo de autopista y me dijo que mi casita de servicio tiene un alquiler temporal de once meses —el segundo seguido que me hacen firmar— y que en diez días me echa a la calle.»' },
        { speaker: 'marta', text: '«¿Y ese cuaderno de cuentas sobre la mesa de mármol? ¿Es de las ventas de naranjas per arrovat con el alfarrassador?»' },
        { speaker: 'mateu', text: '«Sí… y aquí dentro está apuntado lo de septiembre. Pero antes de jugarme mi casa a los sesenta y siete años, dígame la verdad: ¿puede echarme en diez días o no?»' }
      ],
      legalQuestion: {
        auditId: 'q_lau_mateu',
        act: 2,
        title: 'Defensa del hogar de Mateu (LAU 2026) y contratos agrarios',
        prof: 'José María Cardós Elena (LAU RDL 29/2026 + Ley 3/2013 CV)',
        law: 'LAU (RDL 29/2026) · Ley 3/2013 LCRJA CV',
        prompt: 'Mateu lleva años viviendo de forma permanente en la casita con dos «contratos temporales de 11 meses» consecutivos sin causa temporal. ¿Qué le respondes?',
        options: [
          {
            text: 'Que al figurar «temporada» e inferior a 12 meses se presume temporal, recayendo sobre Mateu la carga de probar ante el juez su necesidad de vivienda.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'El rostro de Mateu se apaga. Cierra el cuaderno de cuentas de golpe y se cala el sombrero panamá: «Entonces discúlpeme, señorita, pero a mi edad no puedo arriesgar mi techo».',
            autopsyReason: 'Al revés: tras la reforma LAU 2026 (RDL 29/2026), la calificación no depende del rótulo, exige causa temporal justificada y la carga de la prueba recae sobre el ARRENDADOR.'
          },
          {
            text: 'Que sin causa temporal probada por el arrendador y tras dos contratos seguidos deviene vivienda habitual (LAU 2026), y anotas la vigente Ley 3/2013 CV.',
            correct: true,
            cred: +10,
            bal: +10,
            flag: 'mateu_aliado',
            evidenceGrant: ['ev_cuaderno_pluma'],
            unlockAudio: 'mateu',
            reaction: 'Mateu suelta el aire contenido, sonríe emocionado y te entrega el <strong>Cuaderno del Invernadero</strong> junto con la pluma verde partida: «Gracias, Marta. Escuche la grabación que dejé preparada y cuente conmigo en el juzgado».',
            autopsyReason: 'Exacto (Cardós Elena): sin causa temporal real probada por el arrendador y tras dos contratos seguidos deviene vivienda habitual (5/7 + 3 años). Además la Ley 3/2013 LCRJA (per arrovat / alfarrassador) es la única ley civil foral valenciana vigente tras 2016.'
          },
          {
            text: 'Que le conviene firmar hoy una cláusula de renuncia anticipada al tanteo y retracto para negociar con Inés una prórroga voluntaria de otros dos años.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Mateu sacude la cabeza con desconfianza mirando los limoneros: «No pienso firmar ni un papel más a doña Inés. Mejor lo dejamos aquí, señorita».',
            autopsyReason: 'Incorrecto: la reforma LAU 2026 prohíbe expresamente la renuncia anticipada al derecho de tanteo y retracto en vivienda habitual.'
          },
          {
            text: 'Que su alquiler está blindado, pero los cuadernos de ventas per arrovat carecen de respaldo normativo porque el Constitucional anuló la Ley 3/2013 CV.',
            correct: false,
            cred: -6,
            bal: -4,
            reaction: 'Mateu te mira extrañado cerrando el cuaderno: «¿Anulada? Qué raro, en la cooperativa todos pesamos per arrovat… mejor me guardo el cuaderno hasta estar seguro».',
            autopsyReason: 'Trampa favorita de Cardós: la Ley 3/2013 de Contratos Agrarios de la Comunitat Valenciana es precisamente la ÚNICA ley civil foral valenciana que NO fue anulada por el TC en 2016.'
          }
        ]
      }
    },

    clara_altea: {
      id: 'clara_altea',
      title: 'Taller de Cerámica en Altea · Reunión con Clara',
      subtitle: 'Revisa el burofax registral que acaba de enviar Beatriz Valls y habla a solas con tu clienta.',
      img: './assets/caso/escena-villa-miralles.jpg',
      badge: '🏺 Sucesiones + Confidencia',
      speaker: 'clara',
      // Dynamic dialogue depending on whether Marta already discovered the 45.000€ receipt in Russafa!
      dialogIfRecibo: [
        { speaker: 'clara', text: '«Marta, menos mal que llegas. Acaba de entrar este burofax de Beatriz Valls intentando bloquear el Registro porque dice que aún no he otorgado escritura pública de cuaderno particional.»' },
        { speaker: 'marta', text: '«Antes de responder a Beatriz, Clara, pon tus manos sobre la mesa. He visto el recibo de 45.000 € de tu taller con la fecha en tinta roja… y vi la carpeta lacrada en tu bolso.»' },
        { speaker: 'clara', text: '«Yo… no te mentí por maldad, Marta. Mi taller iba a cerrar hace seis meses, Inés me ofreció ese adelanto sin fecha… y tenía pánico de que dejaras de verme como a la buena de la historia.»' }
      ],
      dialogNoRecibo: [
        { speaker: 'clara', text: '«Marta, menos mal que llegas. Acaba de entrar este burofax de Beatriz Valls intentando bloquear el Registro porque dice que aún no he otorgado escritura pública de cuaderno particional.»' },
        { speaker: 'marta', text: '«Resolveremos lo del Registro en un minuto, Clara. Pero llevo desde esta mañana notando que me ocultas algo: en tu bolso asomaba una carpeta con lacre rojo y tiemblas cada vez que sale el nombre de Inés.»' },
        { speaker: 'clara', text: '«Es que en mi familia el dinero siempre se usa como munición… firmé un adelanto de 45.000 € con Inés para salvar este taller y tengo miedo de lo que encuentren.»' }
      ],
      legalQuestion: {
        auditId: 'q_sucesiones_clara',
        act: 2,
        title: 'Respuesta al bloqueo registral (Heredero Único y Colación)',
        prof: 'Guillermo José Duyos Lledó (Q16 examen real UV)',
        law: 'Art. 14 LH · Arts. 818, 1045 y 1057.2 CC',
        prompt: 'Primero redactas la respuesta técnica al burofax de Beatriz Valls sobre la inscripción hereditaria de Villa Miralles:',
        options: [
          {
            text: 'Admites que la inscripción registral de un inmueble heredado exige siempre otorgar escritura pública de cuaderno particional ante notario.',
            correct: false,
            cred: -10,
            bal: -8,
            reaction: 'Envías ese borrador al despacho para preparar cita en notaría; Clara te mira preocupada al ver que el trámite se alargará más días.',
            autopsyReason: 'Error de examen (Duyos Q16): cuando hay heredero único NO existe partición; basta una instancia privada con firma legitimada notarialmente para inscribir en el Registro (art. 14 LH).'
          },
          {
            text: 'Rechazas la exigencia: al ser heredera única basta instancia privada con firma legitimada (art. 14 LH) y la colación se valora al tiempo de partición.',
            correct: true,
            cred: +10,
            bal: +8,
            reaction: 'Despachas la respuesta jurídica en tres minutos con pulso firme. Clara asiente aliviada al ver con qué seguridad desmontas a Beatriz.',
            autopsyReason: 'Clavado (Duyos Q16): el heredero único no hace partición (instancia privada legitimada ex art. 14 LH), y si concurren legitimarios las donaciones colacionables se valoran al momento de la partición (art. 1045 CC).'
          },
          {
            text: 'Propones nombrar un contador-partidor dativo ante notario (alcanzando el 75% del haber hereditario) para superar el veto de los tíos de Clara.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Anotas esa vía en tu respuesta. Clara frunce el ceño intentando entender por qué necesita repartir la casa si su abuela se la dejó entera.',
            autopsyReason: 'Doble fallo: el contador-partidor dativo requiere al menos el 50% del haber hereditario (no el 75%, art. 1057.2 CC) y además no procede cuando hay heredero único.'
          },
          {
            text: 'Replicas que las donaciones que recibió Álvaro hace doce años se colacionan a su valor histórico original de 2012 sin necesidad de actualizarlas.',
            correct: false,
            cred: -8,
            bal: -6,
            reaction: 'Remites la contestación por correo certificado mientras Clara se quita las gafas despacio, todavía nerviosa por su secreto.',
            autopsyReason: 'Error de colación: ex art. 1045 CC los bienes donados se valoran por el valor que tengan al tiempo de evaluarse los bienes hereditarios (partición), nunca por su valor histórico al donarse.'
          }
        ]
      },
      // Separate pure roleplay/trust choice AFTER the legal question!
      roleplayChoice: {
        prompt: 'Ahora toca hablar de persona a persona sobre la carpeta lacrada y el recibo de 45.000 €. ¿Cómo manejas a tu clienta?',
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
      speaker: 'clara',
      audio: 'clara',
      evidenceGrant: ['ev_fotocopia', 'ev_testamento'],
      dialog: [
        { speaker: 'pau', text: '«¡Marta, café doble! Acaba de entrar tu primera gran clienta y viene pálida desde Altea. Escucha la nota de voz que dejó hace veinte minutos.»' },
        { speaker: 'clara', text: '«Gracias por recibirme tan rápido, Marta. Mi abuela Consuelo falleció hace tres semanas y me dejó en testamento abierto Villa Miralles, la finca del acantilado en Alacant —tasada en catorce millones—.»' },
        { speaker: 'clara', text: '«Pero ayer mi tío Álvaro y su abogada Beatriz Valls aparecieron con esta fotocopia de un contrato privado del 14 de septiembre vendiendo el acantilado por 1,8 millones a una tal Brisa Levantina, S.L. ¡Quieren escriturarlo en setenta y dos horas!»' },
        { speaker: 'marta', text: '«Espera un momento, Clara… ¿qué era esa carpeta crema con lacre rojo que acabas de volver a meter en el bolso?»' },
        { speaker: 'clara', text: '«Nada, de verdad… cartas personales de mi abuela. Por favor, ayúdame a parar esa firma antes del viernes.»' }
      ],
      nextLabel: 'Analizar la urgencia procesal de las 72 horas →'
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
      intro: 'Pau despliega el calendario judicial: «Marta, si escrituran el viernes un tercero hipotecario (art. 34 LH) blindará el acantilado. Pero acaba de entrar en vigor la <strong>LO 1/2025 del MASC obligatorio</strong>. ¿Qué presentamos HOY mismo?»',
      options: [
        {
          text: 'Presentar hoy mismo la demanda ordinaria principal directamente sin intento previo de MASC, justificando en otrosí la urgencia patrimonial de las 72 horas.',
          correct: false,
          cred: -12,
          bal: -10,
          alert: 1,
          reaction: 'Pau sube la demanda completa a LexNET a toda prisa. Queda registrada, aunque pendiente del filtro de admisión del Letrado de la Administración de Justicia.',
          autopsyReason: 'Fallo grave de procedibilidad (arts. 264.4º y 403.2 LEC): en juicio ordinario civil acreditar un MASC previo es requisito obligatorio; la mera urgencia económica NO exime y aboca a inadmisión de plano.'
        },
        {
          text: 'Remitir hoy un escrito simple al Juzgado pidiendo que acuerde de oficio una anotación preventiva de demanda sin ofrecer caución por tratarse de herencia.',
          correct: false,
          cred: -12,
          bal: -8,
          alert: 1,
          reaction: 'Presentas el escrito al decanato confiando en la protección urgente del juzgado. Clara mira el reloj preocupada mientras esperáis providencia.',
          autopsyReason: 'Doble error de Duyos: en el proceso civil las medidas cautelares NUNCA se adoptan de oficio (art. 721.2 LEC, solo actor principal o reconvencional) y la caución previa es imperativa (art. 728.3 LEC).'
        },
        {
          text: 'Pedir hoy medidas cautelares previas (anotación preventiva con fumus, periculum y caución, exentas de MASC) y activar el MASC para demandar en plazo coordinado.',
          correct: true,
          cred: +10,
          trust: +8,
          bal: +10,
          reaction: 'Pau sale volando con la solicitud de cautelar y la caución mientras envías la oferta vinculante confidencial (MASC) con tu firma. Todo queda presentado antes del mediodía.',
          autopsyReason: 'Jugada maestra: las medidas cautelares previas (arts. 721–730 LEC) están EXCLUIDAS del MASC obligatorio (art. 5 LO 1/2025) y congelan el Registro en 48h; en paralelo activas el MASC (abogado preceptivo >2.000 €) coordinado con el plazo de 20 días para demandar (art. 7 LO 1/2025).'
        },
        {
          text: 'Enviar primero un burofax MASC y esperar obligatoriamente los 30 días naturales sin respuesta antes de dirigir cualquier petición cautelar ante el juzgado.',
          correct: false,
          cred: -8,
          trust: -10,
          bal: -10,
          reaction: 'Envías el burofax a la Calle Colón y apuntas el plazo de 30 días. Clara se muerde el labio: «¿Y si este viernes ya han firmado ante notario?»',
          autopsyReason: 'Error estratégico: no debías esperar 30 días para proteger el Registro. Las cautelares previas están exentas de MASC precisamente para evitar transmisiones irrevocables en 72 horas.'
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
      intro: 'Bajas a <strong>Villa Miralles (Alacant)</strong> para inspeccionar el terreno. Clara vive dentro y mantiene las llaves y la posesión pacífica del acantilado, pero <em>Brisa Levantina</em> exhibe su contrato privado discutiendo su titularidad. ¿Qué acción principal fijas en el suplico?',
      options: [
        {
          text: 'Acción declarativa de dominio acumulada a nulidad contractual, porque Clara ya posee físicamente la finca y necesita confirmar su titularidad frente al contrato.',
          correct: true,
          cred: +10,
          bal: +8,
          reaction: 'Dejas fijado el suplico en el borrador mientras contemplas el azul del Mediterráneo desde los naranjos. Clara te entrega las notas simples registrales.',
          autopsyReason: 'Clavado (Cardós Elena): cuando el propietario YA posee el bien y otro discute su titularidad, procede la acción declarativa de dominio (art. 348 CC) + nulidad radical, nunca la reivindicatoria.'
        },
        {
          text: 'Acción reivindicatoria del art. 348 CC con petición expresa de restitución posesoria y lanzamiento frente a Brisa Levantina por la perturbación de su título.',
          correct: false,
          cred: -10,
          bal: -8,
          reaction: 'Anotas la acción reivindicatoria como eje del suplico y guardas los planos catastrales en tu cartera antes de bajar hacia el jardín.',
          autopsyReason: 'Trampa clásica de Cardós: la reivindicatoria es para el propietario NO poseedor frente al poseedor no propietario. Como Clara ya posee la finca, la acción reivindicatoria fracasa.'
        },
        {
          text: 'Acción negatoria de servidumbre y gravámenes reales orientada a declarar la finca libre de cargas frente a la pretensión urbanística de los tíos de Clara.',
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
      dialog: [
        { speaker: 'mateu', text: '«¡Qué carácter tenía Doña Consuelo! El veinte de septiembre se enfadó tanto con unos papeles que estampó su vieja pluma verde contra el mármol del invernadero y la partió… en fin, buenas tardes, señorita.»' },
        { speaker: 'beatriz', text: '«Buenas tardes, Marta. Beatriz Valls. Me habían dicho que eras rápida en el Máster, pero meterte en un avispero familiar en tu primer gran asunto tiene mérito.»' },
        { speaker: 'marta', text: '«El mérito es presentar solo una fotocopia de 1,8 millones por una finca de catorce y esperar que nadie mire detrás, Beatriz.»' },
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
          { text: 'La declaración es físicamente imposible: entre Av. López Piñero 14 y La Pepica (Malvarrosa) hay ~4,5 km (>50 min a pie).', correct: true },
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
      law: 'Arts. 256–263 LEC · Diligencias Preliminares',
      dialog: [
        { speaker: 'pau', text: '«Llueve sobre Russafa y son la una y veinte, Marta. Tengo el pálpito de que esa fotocopia del 14 de septiembre esconde algo en el propio papel físico.»' },
        { speaker: 'marta', text: '«Exacto. Una fotocopia jamás te deja ver el grano del papel ni el reverso. Necesitamos obligar a la parte contraria a exhibir el documento original antes de formular la demanda.»' }
      ],
      intro: '¿Qué vía procesal solicitas al juzgado para exigir la exhibición del contrato original antes de presentar la demanda?',
      options: [
        {
          text: 'Prueba anticipada del art. 293 LEC sin prestar caución previa, beneficiándote así de un plazo legal de 6 meses completos para interponer la demanda principal.',
          correct: false,
          cred: -10,
          bal: -6,
          reaction: 'Presentas el escrito por esa vía a primera hora. Al final logras inspeccionar el original por presión sobre el expediente, aunque con una nota de reserva del juzgado.',
          autopsyReason: 'Error: la prueba anticipada exige temor fundado de que no pueda practicarse en juicio y da 2 meses (art. 295.3 LEC), no 6. Para exhibición previa proceden diligencias preliminares (art. 256 LEC).'
        },
        {
          text: 'Diligencias preliminares de exhibición documental (art. 256 LEC), prestando caución en 3 días y sabiendo que deberás presentar la demanda en el plazo de 1 mes.',
          correct: true,
          cred: +10,
          bal: +8,
          reaction: 'El juzgado despacha el auto de exhibición sin dilación y el procurador rival deposita el original sobre tu mesa de luz. Enciendes el flexo de latón.',
          autopsyReason: 'Exacto (Duyos): las diligencias preliminares (arts. 256–263 LEC) sirven para preparar el juicio mediante exhibición documental (nunca para anticipar prueba), exigen caución en 3 días y demanda en 1 mes.'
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
          autopsyReason: 'Incorrecto: el art. 256 LEC existe precisamente para obligar judicialmente a exhibir títulos y documentos esenciales antes de la demanda.'
        }
      ]
    },

    {
      id: 'act3_lightbox_reverso',
      act: 3,
      actTitle: 'Acto III · Examen del Contrato Original',
      type: 'lightbox',
      scene: 'despachoNoche',
      title: '🔦 MESA DE LUZ #2 · Contrato Original del 14/09',
      subtitle: 'Examina despacio el anverso con ojo forense y pulsa «🔄 Voltear al trasluz» para inspeccionar también el reverso del papel (3 hallazgos).',
      targetCount: 3,
      canFlip: true,
      frontHeader: 'CONTRATO PRIVADO DE COMPRAVENTA DE FINCA RÚSTICA Y ACANTILADO',
      frontSub: 'Original exhibido · Fechado en València a 14 de septiembre de 2024',
      backHeader: 'REVERSO DEL PAPEL AL TRASLUZ (LÁMPARA DE MESA DE LUZ)',
      backSub: 'Fibras del papel vistas a contraluz · Inspecciona el margen superior, el cuerpo y el pie',
      hotspots: [
        {
          id: 'hs_front_decoy1',
          side: 'front',
          isClue: false,
          text: 'REUNIDOS: De una parte, Dª Consuelo Miralles en representación de Cítricos y Fincas Miralles, S.L., y de otra, la mercantil compradora Brisa Levantina, S.L., con domicilio señalado en Alacant.',
          decoyMsg: 'Encabezamiento estándar del contrato. Fíjate mejor en las estipulaciones económicas y en el aspecto visual del cierre junto a la firma.'
        },
        {
          id: 'hs_activo_esencial',
          side: 'front',
          isClue: true,
          tag: 'HALLAZGO 1 · ENAJENACIÓN DEL 82% DEL ACTIVO SIN JUNTA',
          text: 'ESTIPULACIÓN 2ª: «Cítricos y Fincas Miralles, S.L. transmite el 100% de la Finca Villa Miralles (equivalente al 82% del activo total del último balance aprobado) a Brisa Levantina, S.L. por 1.800.000 €, bastando la sola firma del administrador sin necesidad de acuerdo de Junta General».',
          foundMsg: '¡Lo pillas al vuelo! Transmiten el 82% del activo social prescindiendo de la Junta General (art. 160.f LSC: superar el 25% convierte la finca en activo esencial de competencia exclusiva de la Junta).'
        },
        {
          id: 'hs_front_decoy2',
          side: 'front',
          isClue: false,
          text: 'ESTIPULACIÓN 4ª: «Todos los gastos notariales, registrales y tributos derivados de la elevación a público serán asumidos por la parte compradora conforme a ley».',
          decoyMsg: 'Cláusula fiscal rutinaria. Observa el párrafo final encima de la firma verde… y recuerda que puedes voltear la hoja al trasluz.'
        },
        {
          id: 'hs_interlineado',
          side: 'front',
          isClue: true,
          cramped: true,
          tag: 'HALLAZGO 2 · PÁRRAFO COMPRIMIDO SOBRE FIRMA PREVIA EN VERDE',
          text: 'ESTIPULACIÓN 5ª Y CIERRE: En prueba de absoluta conformidad con cuanto antecede, y renunciando las partes a cualquier reclamación ulterior sobre linderos, valoración catastral o acuerdos sociales complementarios, suscriben el presente documento privado por duplicado ejemplar en València, a catorce de septiembre de dos mil veinticuatro.',
          foundMsg: '¡Qué ojo! El tamaño de letra y el interlineado se encogen brutalmente en el último párrafo para encajar a la fuerza justo encima de una firma en tinta verde que YA estaba puesta en el papel. Voltea ahora el documento al trasluz.'
        },
        {
          id: 'hs_back_decoy1',
          side: 'back',
          isClue: false,
          text: 'BORDE SUPERIOR DEL FOLIO (28,1 cm de altura en lugar de los 29,7 cm estándar de un A4): leve sombra de guillotina artesanal.',
          decoyMsg: 'El folio mide 1,6 cm menos de lo normal porque alguien guillotinó el membrete superior… sigue mirando más abajo en el reverso al trasluz.'
        },
        {
          id: 'hs_back_decoy2',
          side: 'back',
          isClue: false,
          text: 'ZONA CENTRAL DEL REVERSO: transparencia de las cláusulas impresas con tóner láser moderno en el anverso.',
          decoyMsg: 'Eso es solo la tinta láser atravesando el papel. Enfoca la lámpara hacia el pie del reverso.'
        },
        {
          id: 'hs_reverso_albaran',
          side: 'back',
          isClue: true,
          tag: 'HALLAZGO 3 · SELLO BLANQUEADO DE ALBARÁN CITRÍCOLA DE AGOSTO',
          text: 'TAMPÓN QUÍMICAMENTE BLANQUEADO EN EL REVERSO: «CAMPAÑA CITRÍCOLA AGOSTO 2024 · ALBARÁN PER ARROVAT (TOT COMPTAT) · ALFARRASSADOR Nº 18 · FIRMA EN BLANCO PARA ADUANA».',
          foundMsg: '¡EL CORAZÓN DEL FRAUDE! No falsificaron la firma de Doña Consuelo: imprimieron todo el contrato encima de un albarán de naranjas firmado en blanco en agosto, guillotinaron el encabezado y blanquearon el reverso.',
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
      title: '📌 EL CORCHO DEL DESPACHO · Deduce Quién Mueve los Hilos',
      subtitle: 'Cruza todas tus pistas bajo la lluvia de Russafa. Fija tus 3 conclusiones estratégicas —incluido quién es realmente el cerebro oculto detrás de Brisa Levantina— antes del amanecer.',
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
          label: 'Hilo 2 · ¿Cómo demostrarás físicamente en sala que el contrato del 14/09 (y cualquier documento posterior en tinta verde) es un montaje?',
          options: [
            { text: 'Combinando el reverso al trasluz del albarán de agosto con la rotura de la pluma verde el 20/09 (desde el 21 todo es tinta negra).', correct: true },
            { text: 'Solicitando la nulidad automática del contrato privado porque las compraventas inmobiliarias sin escritura pública carecen de validez.', correct: false },
            { text: 'Alegando que un documento con interlineado irregular presume falsedad de firma aunque no exista ninguna prueba sobre la tinta usada.', correct: false }
          ]
        },
        {
          id: 'slot3',
          charA: 'pau',
          charB: 'ines',
          label: 'Hilo 3 · ¿Qué doble arma societaria te permite tumbar la venta y perseguir el patrimonio personal del verdadero responsable?',
          options: [
            { text: 'Ejecutar la servilleta de La Pepica directamente ante el Registro Mercantil para bloquear el cambio de titularidad del acantilado.', correct: false },
            { text: 'Instar la reducción obligatoria de capital por pérdidas del art. 327 LSC para suspender cautelarmente las facultades de la dirección.', correct: false },
            { text: 'Activo esencial sin acuerdo de Junta (art. 160.f LSC) + responsabilidad personal solidaria por sociedad irregular >1 año (art. 39 LSC).', correct: true }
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
      speaker: 'ines',
      audio: 'ines',
      evidenceGrant: ['ev_llamada_ines'],
      dialog: [
        { speaker: 'pau', text: '«¡Marta, tenías razón en el Corcho! Un antiguo compañero de la gestoría que escuchó tus preguntas ayer me ha pasado esta grabación telefónica de Inés Benavent. Escúchala antes de entrar a la sala de reuniones.»' },
        { speaker: 'marta', text: '«Así que Álvaro ni siquiera sabe que Inés está pactando la dirección del complejo hotelero a sus espaldas… y Beatriz tampoco conoce la mitad de la carpeta.»' },
        { speaker: 'beatriz', text: '«(Dentro de la sala acristalada) Seamos prácticas, Marta. Dentro de este marco de negociación MASC ofrecemos 600.000 € a tu clienta por desistir hoy, con estricta confidencialidad. Si entras en Sala 4 te advierto que no tendré piedad.»' },
        { speaker: 'ines', text: '«(Al salir un segundo al pasillo, en voz baja y helada) Escúchame, lista. Sé lo que husmeaste en Russafa. Si me dejas libre el proyecto hotelero, mañana mismo entrego a Álvaro y te devuelvo la alquería intacta. Tú eliges.»' }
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
      law: 'Art. 9 LO 1/2025 (Confidencialidad MASC) · Art. 287 LEC (Prueba Ilícita)',
      intro: 'Beatriz espera tu respuesta girando su estilográfica. Debes decidir tu postura frente al cheque MASC, el trato secreto de Inés y la grabación filtrada:',
      options: [
        {
          text: 'Aceptar ahora mismo el cheque de 600.000 € y firmar el acuerdo de confidencialidad con Beatriz para asegurar liquidez a Clara sin arriesgar en juicio.',
          correct: false,
          cred: 0,
          trust: -5,
          bal: 0,
          flag: 'pacto_pasillo_aceptado',
          jumpTo: 'act5_ending',
          reaction: 'Estampas tu firma junto a la de Beatriz en la sala acristalada de la Calle Colón. El cheque queda sellado y el pleito se archiva antes de llegar a la Ciutat de la Justícia…',
          autopsyReason: 'Salida pragmática (Final A): aseguras liquidez a Clara, pero entregas el acantilado e Inés queda impune cuando ya tenías pruebas para desarmarla en juicio.'
        },
        {
          text: 'Aceptar el trato secreto con Inés para salvar la alquería y advertir a Beatriz de que aportarás al juzgado su oferta MASC de 600.000 € como mala fe.',
          correct: false,
          cred: -12,
          bal: +4,
          etica: -45,
          alert: 1,
          flag: 'pacto_turbio_ines',
          reaction: 'Inés esboza una sonrisa gélida y asiente imperceptiblemente; en el pasillo, Pau te mira con una decepción silenciosa mientras recoge las carpetas.',
          autopsyReason: 'Doble infracción grave: las ofertas dentro del MASC tienen confidencialidad absoluta (art. 9 LO 1/2025: prohibido aportarlas en juicio) y pactar a oscuras con Inés arruina tu ética profesional.'
        },
        {
          text: 'Mostrar ya a Beatriz tu prueba del reverso al trasluz y la pluma verde como farol táctico para intentar arrancar una oferta mayor antes de ir a sala.',
          correct: false,
          cred: -10,
          bal: -12,
          alert: 2,
          reaction: 'Beatriz no pestañea mientras observa tus fotos; apunta tres notas rápidas con su estilográfica negra y cierra la carpeta: «Fascinante, Marta. Nos vemos en la Sala 4».',
          autopsyReason: 'Error táctico en negociación: enseñar tu prueba sorpresa antes del juicio si no vas a pactar regala al rival tiempo para blindarse en sala (+2 Alerta Rival).'
        },
        {
          text: 'Rechazar ambos acuerdos sin enseñar todavía tus cartas, respetar el secreto MASC y no aportar la grabación ilícita directa sino vencer con prueba lícita.',
          correct: true,
          cred: +12,
          trust: +8,
          bal: +10,
          etica: +20,
          reaction: 'Devuelves el borrador sin abrir tu carpeta y sostienes la mirada de Beatriz: «Nos vemos en la Sala 4». Al girar la esquina, Pau choca el puño contigo en silencio.',
          autopsyReason: 'Impecable: respetas la confidencialidad absoluta del MASC (art. 9 LO 1/2025), evitas la impugnación por prueba ilícita (art. 287 LEC: grabación hecha por un tercero ajeno a la llamada) y conservas el factor sorpresa.'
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
      // Dynamic dialogue built inside engine based on whether Marta earned Mateu/Clara's proofs!
      intro: 'Nada más proponer tus documentos recién obtenidos durante la instrucción, Beatriz salta como un resorte pidiendo su inadmisión por extemporáneos (art. 265 LEC). Doña Amparo mira a su antigua alumna Beatriz por encima de las gafas, golpea dos veces con su lápiz verde y amaga con inadmitir tu prueba. <strong>¡Tienes tres segundos!</strong>',
      options: [
        {
          text: 'Acatar en silencio la decisión de Su Señoría para no tensionar la sala y reservar directamente la impugnación probatoria para el futuro recurso de apelación.',
          correct: false,
          cred: -14,
          bal: -12,
          reaction: 'Doña Amparo te observa seria por encima de las gafas de media luna, hace una anotación con el lápiz verde y da paso al interrogatorio sin más trámite.',
          autopsyReason: 'Trampa real del examen UV (Q18): si no recurres en el acto la inadmisión de prueba, pierdes definitivamente el derecho a reproducirla en segunda instancia.'
        },
        {
          text: 'Amparar los documentos como de fecha o conocimiento posterior (art. 270 LEC) y, ante cualquier inadmisión, formular reposición in voce y protesta (art. 285.2).',
          correct: true,
          cred: +12,
          bal: +12,
          reaction: 'El lápiz verde de Doña Amparo se detiene con respeto seco: «Conste en acta la fundamentación de la letrada. Se admiten los documentos ex art. 270 LEC». Beatriz aprieta los labios.',
          autopsyReason: 'Técnica procesal de matrícula (Q18 examen UV): documentos de conocimiento posterior ex art. 270 LEC y, frente a toda inadmisión de prueba en AP/vista, recurso de reposición in voce resuelto en el acto + protesta (art. 285.2 LEC).'
        },
        {
          text: 'Anunciar en el acto recurso de apelación directo por escrito contra la inadmisión de prueba, solicitando la suspensión inmediata de la vista durante 20 días.',
          correct: false,
          cred: -12,
          bal: -10,
          reaction: 'Doña Amparo da dos toques secos con el lápiz verde sobre la mesa y te indica con sequedad que prosigas con el interrogatorio sin dilaciones.',
          autopsyReason: 'Error procesal: contra la inadmisión de prueba en Audiencia Previa o vista NO cabe apelación directa ni suspensiva, sino reposición oral en el acto + protesta (art. 285.2 LEC).'
        },
        {
          text: 'Solicitar que se declare en rebeldía procesal a la mercantil Brisa Levantina para que equivalga automáticamente a allanamiento y admisión de todos los hechos.',
          correct: false,
          cred: -12,
          bal: -10,
          reaction: 'Beatriz esconde una media sonrisa tras su carpeta mientras Doña Amparo mueve despacio la cabeza y da paso a los testigos.',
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
      title: '⚖️ INTERROGATORIO 1/2 · Inés Benavent y el Anexo del 2 de Octubre',
      subtitle: 'Inés exhibe un supuesto «anexo confirmatorio» fechado el 2 de octubre. Navega (◀ ▶), PRESIONA para arrancar detalles comprometidos y pulsa ¡OBJECIÓN! con la prueba exacta del Expediente.',
      statements: [
        {
          id: 'st1',
          text: '«Señoría, todo este pleito es un malentendido emocional. Doña Consuelo quería salvar la empresa vendiendo el acantilado a Brisa Levantina.»',
          press: 'Marta: «¿Y por qué una mercantil sin inscribir desde hace 14 meses pagaba 1,8 millones por un activo valorado en 14?» Inés sonríe helada: «El precio lo pactó ella libremente, letrada.»',
          contradictionEvidence: null
        },
        {
          id: 'st2',
          text: '«Además del contrato del 14 de septiembre, el 2 DE OCTUBRE Doña Consuelo firmó ante mí este anexo confirmatorio ratificando íntegramente la venta.»',
          pressedText: '«El 2 DE OCTUBRE Doña Consuelo firmó ante mí este anexo confirmatorio con total lucidez y usando su inseparable PLUMA DE TINTA VERDE.»',
          press: 'Marta: «Describa exactamente con qué útil firmó Doña Consuelo ante usted aquel 2 de octubre, señora Benavent.» Inés sonríe vanidosa: «¡Con su inseparable pluma de tinta verde, como hizo hasta su último día!» (Declaración ampliada en acta).',
          requirePress: true,
          contradictionEvidence: ['ev_cuaderno_pluma', 'ev_reverso']
        },
        {
          id: 'st3',
          text: '«El jardinero Mateu tampoco puede desmentir nada: su propio comprobante de peaje de la AP-7 del 14 de septiembre demuestra sus desplazamientos.»',
          press: 'Marta: «¿Ratifica bajo juramento que ese recibo de peaje de la AP-7 entre Altea y València corresponde al 14 de septiembre de 2024?» Inés duda una décima de segundo: «Consta en contabilidad, letrada.»',
          partialFlagMap: { ev_ticket_ap7: 'ap7_pillado' },
          partialEvidence: ['ev_ticket_ap7'],
          partialTitle: '¡PRIMER GOLPE EN SALA · PEAJE IMPOSIBLE!',
          partialText: 'Proyectas el ticket: «Señoría, la autopista AP-7 entre Alicante y Tarragona dejó de ser de peaje el 1 de enero de 2020. Ese comprobante de 2024 es un montaje manipulado». Álvaro mira atónito a Inés mientras Doña Amparo toma nota. ¡Aún falta rematar el anexo del 2 de octubre!'
        },
        {
          id: 'st4',
          text: '«En suma, Señoría, toda la documentación contable y societaria está en regla y no existe anomalía alguna.»',
          press: 'Doña Amparo golpea con el lápiz verde: «Vuelva a examinar las fechas concretas de las declaraciones anteriores, letrada.»',
          contradictionEvidence: null
        }
      ],
      successTitle: '¡CONTRADICCIÓN DEMOLEDORA EN SALA 4!',
      successText: '¡LA SALA ENMUDECE! Proyectas la prueba sobre la pantalla del juzgado: el reverso al trasluz delata un albarán de agosto guillotinado y blanqueado, y <strong>el 20 de septiembre Doña Consuelo partió su pluma de tinta verde contra el mármol</strong> —no volvió a escribir una sola línea en verde después de ese día—. Es físicamente imposible que firmara nada en tinta verde el 2 de octubre. Inés cierra su libreta gris con un golpe seco mientras Álvaro se pone blanco en la bancada.'
    },

    {
      id: 'act5_cross2',
      act: 5,
      actTitle: 'Acto V · Segundo Duelo en Estrado (Beatriz y Álvaro)',
      type: 'cross',
      scene: 'justicia',
      witness: 'beatriz',
      title: '⚖️ INTERROGATORIO 2/2 · El Contraataque de Beatriz Valls',
      subtitle: 'Beatriz intenta dar la vuelta al juicio con Álvaro en sala, sacando el recibo de 45.000 € de Clara. Presiona sus argumentos y presenta la prueba que fracture la defensa rival.',
      statements: [
        {
          id: 'b_st1',
          text: '«Señoría, incluso si hubiera defectos formales, mi cliente Álvaro Miralles actuó siempre de buena fe junto a su directora financiera para salvar doscientas nóminas.»',
          pressedText: '«Mi cliente Álvaro Miralles y Dª Inés Benavent jamás han tenido intereses ocultos ni pactos paralelos con ningún fondo hotelero sobre Villa Miralles.»',
          press: 'Marta: «¿Asegura usted, compañera, que Inés Benavent y Brisa Levantina actuaron de forma limpia y transparente, sin ocultar maniobras societarias a Álvaro ni a usted misma?» Beatriz levanta la barbilla: «Mi expediente está limpio, Marta: ni una sola irregularidad registral ni documental.»',
          requirePress: true,
          illicitEvidence: ['ev_llamada_ines'],
          contradictionEvidence: ['ev_irregular', 'ev_reverso']
        },
        {
          id: 'b_st2',
          text: '«Además, la supuesta heredera Clara Miralles ocultó un cobro de 45.000 € el 5 de septiembre y jamás explicó por qué su abuela la nombraría heredera universal.»',
          pressedText: '«No existe un solo documento auténtico de Doña Consuelo que explique ese testamento ni que desmienta que Clara se aprovechó de una anciana.»',
          press: 'Marta: «¿Afirma que Doña Consuelo no dejó constancia escrita en tinta negra explicando su última voluntad y el motivo de ese testamento?» Beatriz sonríe gélida: «Si existiera algo así, estaría sobre la mesa, letrada.»',
          requirePress: true,
          contradictionEvidence: ['ev_carpeta_negra', 'ev_recibo45']
        },
        {
          id: 'b_st3',
          text: '«Y sobre la salud mental de Doña Consuelo, D. Álvaro declaró que estuvieron juntos el 20 de marzo en la Mascletà de València acordando la reestructuración.»',
          press: 'Álvaro traga saliva desde la bancada cuando Marta abre su libreta de campo…',
          partialFlagMap: { ev_mascleta: 'mascleta_pillada', ev_pepica_map: 'pepica_pillada' },
          partialEvidence: ['ev_mascleta', 'ev_pepica_map'],
          partialTitle: '¡COARTADA REAL DESMONTADA EN DIRECTO!',
          partialTextByEv: {
            ev_mascleta: 'Marta abre el calendario real de València: «Señoría, las Fallas terminan el 19 de marzo con la Cremà: el 20 de marzo de 2024 NO existió ninguna Mascletà en la Plaza del Ayuntamiento». Álvaro enrojece en su asiento mientras Doña Amparo asiente admirada. ¡Ahora remata la contradicción principal!',
            ev_pepica_map: 'Marta despliega el plano real de València: «Señoría, su testigo juró caminar en dos minutos desde esta Ciutat de la Justícia hasta La Pepica en la Malvarrosa: son casi 4,5 kilómetros». Beatriz frunce el ceño al ver desmoronarse sus coartadas. ¡Ahora remata la contradicción principal!'
          },
          partialText: 'Marta contrasta las fechas y distancias reales de València dejando en evidencia las coartadas de la defensa rival. ¡Ahora remata la contradicción principal!'
        }
      ],
      successTitle: '¡FRACTURA TOTAL EN LA BANCADA RIVAL!',
      successText: 'El silencio en la Sala 4 corta el aire. Al quedar al descubierto el doble juego de Inés Benavent (sociedad irregular de 14 meses, negocio hotelero oculto y recibo con fecha adulterada en tinta roja), <strong>Álvaro se gira hacia Inés pálido de rabia</strong>: «¿Me estabas vendiendo a mí también?». <strong>Beatriz Valls</strong> cierra lentamente su carpeta de cuero y se dirige a su antigua profesora Doña Amparo: «Señoría, esta dirección letrada no sostiene documentos cuya integridad ha quedado comprometida».'
    },

    {
      id: 'act5_dec_remate',
      act: 5,
      actTitle: 'Acto V · El Remate de la Vista',
      type: 'decision',
      scene: 'justicia',
      speaker: 'amparo',
      auditId: 'q_contraataque',
      prof: 'Deontología y Estrategia Forense en Sala',
      law: 'Art. 373 LEC (Careo) · Art. 217 LEC (Carga de la Prueba)',
      intro: 'La defensa rival está rota en pedazos. Antes de pasar a conclusiones definitivas, Doña Amparo te concede un último turno de réplica. ¿Cómo cierras tu intervención frente a Beatriz, Álvaro e Inés?',
      options: [
        {
          text: 'Aprovechar el derrumbe para atacar en público el antiguo romance de Beatriz con Héctor hace quince años y demostrar parcialidad personal en toda la causa.',
          correct: false,
          cred: -16,
          bal: -10,
          etica: -30,
          reaction: 'Tres golpes secos del lápiz verde resuenan en la sala. Doña Amparo te corta secamente: «La vida privada de su compañera es improcedente en este estrado, letrada».',
          autopsyReason: 'Grave error deontológico: atacar la vida privada de la abogada contraria resta credibilidad ante la magistrada y ensucia una victoria que ya tenías encaminada.'
        },
        {
          text: 'Negar ante el tribunal que la firma del recibo de 45.000 € pertenezca a Clara y solicitar la suspensión indefinida del juicio para una pericial caligráfica.',
          correct: false,
          cred: -14,
          trust: -10,
          bal: -12,
          reaction: 'Clara baja la vista incómoda desde su banco mientras Doña Amparo anota la contradicción en silencio antes de dar paso a conclusiones.',
          autopsyReason: 'Error táctico: la firma de Clara en el recibo SÍ era auténtica (el fraude estaba en la fecha añadida a bolígrafo rojo en un préstamo B2B LCGC). Negar un hecho cierto daña tu credibilidad.'
        },
        {
          text: 'Mantener el rigor técnico sin golpes personales: asumir el recibo B2B con fecha adulterada, apoyarte en las pruebas lícitas y ofrecer una salida reconciliadora.',
          correct: true,
          cred: +12,
          trust: +12,
          bal: +12,
          etica: +15,
          reaction: 'Doña Amparo apoya la barbilla en dos dedos y asiente con una sombra casi imperceptible de respeto. Hasta Beatriz inclina levemente la cabeza antes de escuchar tus conclusiones.',
          autopsyReason: 'Cierre impecable de oficio y deontología: reconoces con honestidad el contexto real del recibo B2B (LCGC, sin ocultar hechos), mantienes el foco en la nulidad y la responsabilidad de Inés y te ganas el respeto pleno del tribunal.'
        },
        {
          text: 'Pedir a Clara que improvise un alegato personal entre lágrimas desde el estrado para conmover a la magistrada y compensar cualquier detalle técnico pendiente.',
          correct: false,
          cred: -10,
          trust: -12,
          bal: -10,
          reaction: 'Doña Amparo golpea suavemente la mesa con el lápiz verde: «Aquí resolvemos en Derecho, letrada, no en melodrama. Pase a sus conclusiones definitivas».',
          autopsyReason: 'En sala civil los hechos se sostienen con técnica procesal y carga de la prueba (art. 217 LEC), no improvisando apelaciones emocionales.'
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
      subtitle: 'Doña Amparo te concede tres minutos de conclusiones. Elige los 3 pilares jurídicos con los que blindas tu demanda; acto seguido se dictará Sentencia.',
      pillars: [
        {
          id: 'p1',
          label: 'Pilar 1 · Acción Principal y Nulidad del Contrato',
          options: [
            { text: 'Acción reivindicatoria de dominio del art. 348 CC con anulabilidad relativa por error esencial en el precio de la compraventa.', correct: false },
            { text: 'Acción declarativa de dominio (art. 348 CC), nulidad radical del contrato fabricado y falta de junta en activo esencial (art. 160.f).', correct: true },
            { text: 'Acción resolutoria del art. 1124 CC con moderación judicial equitativa de la cláusula penal por retraso del art. 1154 CC.', correct: false }
          ]
        },
        {
          id: 'p2',
          label: 'Pilar 2 · Responsabilidad Societaria de Inés y Brisa Levantina',
          options: [
            { text: 'Exclusión inmediata de socios por mayoría ordinaria sin necesidad de resolución judicial firme aunque superen el 25% social.', correct: false },
            { text: 'Eficacia directa frente a la sociedad del pacto parasocial de La Pepica para anular de pleno derecho el acuerdo impugnado.', correct: false },
            { text: 'Responsabilidad personal solidaria de socios por sociedad devenida irregular >1 año (art. 39 LSC) y levantamiento del velo.', correct: true }
          ]
        },
        {
          id: 'p3',
          label: 'Pilar 3 · Sucesión de Villa Miralles y Protección de Mateu',
          options: [
            { text: 'Inscripción de heredero único por instancia legitimada (art. 14 LH), colación en partición y vivienda habitual (LAU 2026).', correct: true },
            { text: 'Escritura pública obligatoria de cuaderno particional para heredero único y prórroga forzosa de contrato temporal de 11 meses.', correct: false },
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
      summary: 'Doña Amparo estima íntegramente tu demanda con imposición de costas a la parte contraria y elogia en sala tu rigor procesal. El contrato del 14/09 es declarado nulo de pleno derecho, se levanta el velo sobre la sociedad irregular Brisa Levantina (art. 39 LSC) y se deduce testimonio contra Inés Benavent.',
      epilogue: 'Al atardecer en Villa Miralles, el aroma a azahar baña el acantilado. Clara y Héctor leen juntos la carta en tinta negra de Doña Consuelo; Álvaro, humillado pero por fin despierto, acepta un pacto de gestión transparente para salvar la empresa sin destruir la finca; Mateu sonríe sabiendo su casita blindada por la LAU 2026; y Beatriz Valls te deja una breve nota desde la Calle Colón: «Algún día cenaremos en La Pepica, Marta. Prometo llegar en taxi, no en dos minutos andando».'
    },
    A: {
      code: 'A',
      stamp: '🤝 FINAL A · VICTORIA PRAGMÁTICA (AGRIDULCE)',
      title: 'Pacto en la Calle Colón',
      img: './assets/caso/escena-calle-colon.jpg',
      summary: 'Cerraste un acuerdo extrajudicial antes de entrar en la Ciutat de la Justícia. Clara recibe 600.000 € y evita la ruina de su taller, pero el acuerdo incluye estricta confidencialidad.',
      epilogue: 'En el tren de vuelta hacia València miras el mar por la ventanilla. Salvaste el futuro económico de tu clienta sin asumir el riesgo de costas… pero las excavadoras llegarán pronto al acantilado del Cabo de las Huertas e Inés Benavent sonríe al frente del futuro complejo hotelero. Ahora, en la Autopsia, verás lo cerca que estuviste de tumbar toda la trama en sala.'
    },
    B: {
      code: 'B',
      stamp: '⚖️ FINAL B · VICTORIA IMPERFECTA / PÍRRICA',
      title: 'Victoria de Hierro',
      img: './assets/caso/escena-ciudad-justicia.jpg?v=amparo',
      summary: 'Consigues frenar la venta de Villa Miralles y ganas el pleito en lo sustancial, pero tus grietas técnicas, la ausencia de aliados clave o un atajo ético en la negociación te impiden alcanzar la Sentencia Magistral.',
      epilogue: 'Sales victoriosa de la Sala 4, pero con sabor agridulce: Doña Amparo deja constancia de varias imprecisiones técnicas o de conducta procesal, o bien Clara y Héctor no logran cerrar las heridas familiares. Revisa abajo la Autopsia Jurídica: verás exactamente qué piezas te faltaron para lograr el Final S.'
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
      summary: 'La acumulación de errores procesales y sustantivos (MASC, acción ejercitada, inadmisión de prueba o régimen societario) hundió la demanda con condena en costas.',
      epilogue: 'Marta toma un café cargado en Russafa con la sentencia sobre la mesa, subrayando cada artículo del Código Civil, la LEC y la LSC. Ahora que conoces el desenlace, revisa tu Autopsia Jurídica y vuelve a la Sala 4 con todo el temario afilado.'
    }
  };

  const IDEAL_AUTOPSY_CHECKLIST = [
    { id: 'q_masc_cautelares', act: 1, title: 'Cautelares previas (sin MASC) + MASC paralelo', law: 'Arts. 5 y 7 LO 1/2025 · Arts. 721–730 LEC', ideal: 'Pedir medidas cautelares previas (excluidas de MASC, a instancia de parte con caución) y activar el MASC obligatorio en paralelo.' },
    { id: 'q_declarativa', act: 1, title: 'Acción Declarativa de Dominio vs. Reivindicatoria', law: 'Art. 348 CC (Cardós Elena)', ideal: 'Ejercitar acción declarativa de dominio + nulidad, porque Clara YA posee físicamente Villa Miralles.' },
    { id: 'q_irregular', act: 2, title: 'Sociedad Devenida Irregular (>1 año)', law: 'Art. 39 LSC · Art. 127 CCom (Q19 examen UV)', ideal: 'Calificar a Brisa Levantina (14 meses sin inscribir) como irregular con responsabilidad personal, solidaria e ilimitada de sus socios.' },
    { id: 'q_lau_mateu', act: 2, title: 'Defensa de Mateu (LAU 2026) + Ley 3/2013 CV', law: 'LAU RDL 29/2026 · Ley 3/2013 LCRJA CV', ideal: 'Desmontar el falso alquiler temporal de 11 meses (carga de prueba en arrendador) y reconocer vigente la Ley 3/2013 de contratos agrarios valencianos.' },
    { id: 'q_sucesiones_clara', act: 2, title: 'Heredero Único + Colación a valor de partición', law: 'Art. 14 LH · Art. 1045 CC (Duyos Q16)', ideal: 'Inscripción mediante instancia privada legitimada (sin partición) y valoración de donaciones colacionables al momento de la partición.' },
    { id: 'q_alvaro_patrimonio', act: 2, title: 'Permuta de Solar, LCCI (3%/12m) y Art. 1438 CC', law: 'STS 15/06/1992 · Art. 24 LCCI · Art. 1438 CC', ideal: 'Identificar la vulnerabilidad real de Álvaro: sin tercería en solar, 1ª mitad LCCI = 3%/12 cuotas, hipoteca pasivo (no carga) y 1438 CC solo separación de bienes.' },
    { id: 'q_parasocial', act: 2, title: 'Pacto Parasocial de La Pepica', law: 'Art. 29, 160.f y 204 LSC · STS 103/2016', ideal: 'No pedir nulidad societaria solo por el pacto parasocial (inoponible), sino impugnar en lo Mercantil por activo esencial sin junta y levantamiento del velo.' },
    { id: 'q_preliminares', act: 3, title: 'Diligencias Preliminares + Reverso al Trasluz', law: 'Arts. 256–263 LEC · Art. 160.f LSC', ideal: 'Pedir exhibición del original (caución 3d / demanda 1m) y voltearlo al trasluz descubriendo el albarán de agosto.' },
    { id: 'q_masc_confidencial', act: 4, title: 'Confidencialidad MASC + Prueba Ilícita', law: 'Art. 9 LO 1/2025 · Art. 287 LEC', ideal: 'Rechazar el acuerdo sucio sin revelar tu as, respetar la confidencialidad MASC y no aportar ilícitamente la grabación de terceros.' },
    { id: 'q_art285', act: 5, title: 'Reacción a Inadmisión de Prueba en Sala', law: 'Arts. 270 y 285.2 LEC (Q18 examen UV)', ideal: 'Invocar documento posterior (art. 270) e interponer reposición in voce resuelta en el acto + protesta (art. 285.2).' },
    { id: 'q_contraataque', act: 5, title: 'Remate Ético-Técnico en Sala', law: 'Arts. 217 y 373 LEC · Deontología', ideal: 'Mantener el rigor sin ataques personales a Beatriz, asumir el recibo B2B con fecha adulterada (LCGC) y cerrar con pruebas lícitas.' }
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
