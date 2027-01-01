/* static/app/lib/liuyao-pdf-builder.js */
(function (global) {
  'use strict';

  var GOOGLE_PREFERRED_URL = 'https://www.google.com/preferences/favorites?q=elichingon.com';

  var BASE_PDF_TEXTS = {
    es: {
      importOfflineErr: 'Necesitas conexión a internet para importar el informe y procesarlo con IA.',
      importInvalidErr: 'Este archivo no contiene datos válidos de una consulta de El I Chingón.',
      importWrongOracleErr: 'Este PDF pertenece a otro oráculo. Impórtalo en la sección correspondiente.',
      coverTitle: 'Informe de Consulta Liu Yao',
      preparedFor: 'Generado el {date} por elichingon.com para {name}',
      prefaceTitle: '⚠️ Advertencia del Oráculo ⚠️',
      prefaceText: 'Este informe no entrega respuestas predigeridas ni soluciones automáticas. Es un mapa de las fuerzas en juego, pero el trabajo de asimilación recae enteramente sobre ti.\n\nMuchas de las indicaciones quizás no cobren sentido de inmediato. Guarda este documento y vuelve a revisarlo con el tiempo.',
      p1Title: 'Parte 1: Tu Consulta',
      p1Subject: 'Asunto (Título):',
      p1Name: 'Nombre o Pseudónimo:',
      p1Contexto: 'Contexto o descripción:',
      p1Fecha: 'Fecha de la consulta:',
      p1Categoria: 'Categoría:',
      p2Title: 'Parte 2: El Método Liu Yao',
      p2Text1: 'El método Liu Yao, también conocido como Wen Wang Gua o método de las seis líneas, es un sistema tradicional chino de interpretación que se remonta a la dinastía Han. A diferencia de la consulta clásica del I Ching, que se apoya en los textos canónicos de los hexagramas, este método asigna a cada una de las seis líneas un elemento, un tronco y una rama del calendario chino, y establece entre ellas relaciones de generación y control.',
      p2Text2: 'A partir de la línea representativa (Yong Shen) se analiza su posición dentro del hexagrama, su relación con la línea que representa al consultante, y las fuerzas temporales del mes y del día. El resultado no es una predicción cerrada, sino un mapa de las fuerzas en juego.',
      p2UrlLabel: 'Para una explicación más detallada del método, consulta:',
      p2Url: 'https://www.wikiwand.com/es/Wen_Wang_Gua',
      p3Title: 'Parte 3: Tu Lectura',
      p3SummarySubject: 'Asunto:',
      p3SummaryCategoria: 'Línea representativa:',
      p3SummaryFecha: 'Fecha de la consulta:',
      p3TableTitle: 'Tabla de líneas (de arriba a abajo, L6 a L1):',
      p3AnalysisTitle: 'Análisis del foco principal',
      p3AnalysisEmpty: 'Sin datos de análisis disponibles.',
      p3IndicatorsTitle: 'Indicadores globales',
      p3IndicatorsEmpty: 'No se detectaron patrones globales relevantes.',
      iaTitle: 'Análisis de 黛灵娜 (Interpretación IA)',
      iaSubject: 'Asunto:',
      iaContexto: 'Contexto:',
      epilogueTitle: 'Epílogo',
      epilogueText: 'Gracias por confiar en 黛灵娜. Este informe es un registro vivo de tu consulta. Guárdalo, déjalo reposar y vuelve a él cuando los acontecimientos maduren.\n\nLa sabiduría no se consume de prisa; se digiere con paciencia y silencio.',
      trustpilotCta: 'Si esta lectura te brindó claridad, apoya este santuario de privacidad compartiendo tu experiencia honesta en Trustpilot. No recopilamos correos electrónicos ni rastreamos usuarios; tu reseña es la única forma en que podemos dar a conocer este oráculo independiente a otros que puedan necesitar la sabiduría del I Ching.',
      googlePrefCta: '¿Usas Google para buscar sobre el I Ching? Añade elichingon.com como fuente preferida:',
      googlePrefBtnText: 'Añadir El I Chingón como fuente preferida en Google',
      signatureName: '黛灵娜',
      signatureSite: 'elichingon.com'
    },
    en: {
      importOfflineErr: 'An internet connection is required to import the report and process it with AI.',
      importInvalidErr: 'This file does not contain valid consultation data from El I Chingón.',
      importWrongOracleErr: 'This PDF belongs to another oracle. Please import it on the corresponding page.',
      coverTitle: 'Liu Yao Consultation Report',
      preparedFor: 'Generated on {date} by elichingon.com for {name}',
      prefaceTitle: '⚠️ Oracle Warning ⚠️',
      prefaceText: 'This report does not offer ready-made answers or automatic solutions. It serves as a map of the forces at play, but the work of assimilation rests entirely upon you.\n\nMany of the indications may not make sense immediately. Keep this document and revisit it over time.',
      p1Title: 'Part 1: Your Consultation',
      p1Subject: 'Topic (Title):',
      p1Name: 'Name or Pseudonym:',
      p1Contexto: 'Context or description:',
      p1Fecha: 'Consultation date:',
      p1Categoria: 'Category:',
      p2Title: 'Part 2: The Liu Yao Method',
      p2Text1: 'The Liu Yao method, also known as Wen Wang Gua or the six-line method, is a traditional Chinese system of interpretation dating back to the Han dynasty. Unlike the classic I Ching consultation, which relies on the canonical texts of the hexagrams, this method assigns each of the six lines an element, a stem and a branch of the Chinese calendar, and establishes generation and control relationships between them.',
      p2Text2: 'Starting from the representative line (Yong Shen), its position within the hexagram, its relationship with the consultant line, and the temporal forces of the month and day are analyzed. The result is not a closed prediction, but a map of the forces at play.',
      p2UrlLabel: 'For a more detailed explanation of the method, see:',
      p2Url: 'https://en.wikipedia.org/wiki/Wen_Wang_Gua',
      p3Title: 'Part 3: Your Reading',
      p3SummarySubject: 'Topic:',
      p3SummaryCategoria: 'Representative line:',
      p3SummaryFecha: 'Consultation date:',
      p3TableTitle: 'Line table (top to bottom, L6 to L1):',
      p3AnalysisTitle: 'Main focus analysis',
      p3AnalysisEmpty: 'No analysis data available.',
      p3IndicatorsTitle: 'Global indicators',
      p3IndicatorsEmpty: 'No relevant global patterns detected.',
      iaTitle: "黛灵娜's Analysis (AI Interpretation)",
      iaSubject: 'Topic:',
      iaContexto: 'Context:',
      epilogueTitle: 'Epilogue',
      epilogueText: 'Thank you for trusting 黛灵娜. This report is a living record of your consultation. Keep it, let it rest, and return to it as events mature.\n\nWisdom is not consumed in haste; it is digested with patience and silence.',
      trustpilotCta: "If this reading brought you clarity, support this privacy-first sanctuary by sharing your honest experience on Trustpilot. We do not collect emails or track users; your review is the only way we can make this independent oracle known to others who might need the I Ching's wisdom.",
      googlePrefCta: 'Use Google to search about the I Ching? Add elichingon.com as a preferred source:',
      googlePrefBtnText: 'Add El I Chingón as a Preferred Source on Google',
      signatureName: '黛灵娜',
      signatureSite: 'elichingon.com'
    },
    de: {
      importOfflineErr: 'Für den PDF-Import und die KI-Auswertung ist eine Internetverbindung erforderlich.',
      importInvalidErr: 'Diese Datei enthält keine gültigen Konsultationsdaten von El I Chingón.',
      importWrongOracleErr: 'Dieses PDF gehört zu einem anderen Orakel. Bitte importiere es auf der entsprechenden Seite.',
      coverTitle: 'Liu Yao Konsultationsbericht',
      preparedFor: 'Erstellt am {date} von elichingon.com für {name}',
      prefaceTitle: '⚠️ Warnung des Orakels ⚠️',
      prefaceText: 'Dieser Bericht liefert keine vorgefertigten Antworten oder mechanischen Lösungen. Er dient als Landkarte der wirkenden Kräfte, doch die Arbeit der inneren Verarbeitung liegt ganz bei dir.\n\nViele der Hinweise werden vielleicht nicht sofort Sinn ergeben. Bewahre dieses Dokument auf und kehre mit der Zeit zu ihm zurück.',
      p1Title: 'Teil 1: Deine Konsultation',
      p1Subject: 'Thema (Titel):',
      p1Name: 'Name oder Pseudonym:',
      p1Contexto: 'Kontext oder Beschreibung:',
      p1Fecha: 'Datum der Konsultation:',
      p1Categoria: 'Kategorie:',
      p2Title: 'Teil 2: Die Liu-Yao-Methode',
      p2Text1: 'Die Liu-Yao-Methode, auch bekannt als Wen Wang Gua oder Sechs-Linien-Methode, ist ein traditionelles chinesisches Interpretationssystem, das bis in die Han-Dynastie zurückreicht. Anders als die klassische I-Ging-Konsultation, die auf den kanonischen Texten der Hexagramme beruht, ordnet diese Methode jeder der sechs Linien ein Element, einen Stamm und einen Zweig des chinesischen Kalenders zu und stellt Erzeugungs- und Kontrollbeziehungen zwischen ihnen her.',
      p2Text2: 'Ausgehend von der repräsentativen Linie (Yong Shen) werden ihre Position im Hexagramm, ihre Beziehung zur Linie des Konsultanten sowie die zeitlichen Kräfte von Monat und Tag analysiert. Das Ergebnis ist keine geschlossene Vorhersage, sondern eine Landkarte der wirkenden Kräfte.',
      p2UrlLabel: 'Für eine ausführlichere Erklärung der Methode siehe:',
      p2Url: 'https://uaya.org/de/learn/iching/advanced-studies/wen-wang-gua/reference/terminology/',
      p3Title: 'Teil 3: Deine Lesung',
      p3SummarySubject: 'Thema:',
      p3SummaryCategoria: 'Repräsentative Linie:',
      p3SummaryFecha: 'Datum der Konsultation:',
      p3TableTitle: 'Linientabelle (oben nach unten, L6 bis L1):',
      p3AnalysisTitle: 'Analyse des Hauptfokus',
      p3AnalysisEmpty: 'Keine Analysedaten verfügbar.',
      p3IndicatorsTitle: 'Globale Indikatoren',
      p3IndicatorsEmpty: 'Keine relevanten globalen Muster erkannt.',
      iaTitle: 'Analyse von 黛灵娜 (KI-Interpretation)',
      iaSubject: 'Thema:',
      iaContexto: 'Kontext:',
      epilogueTitle: 'Epilog',
      epilogueText: 'Vielen Dank für dein Vertrauen in 黛灵娜. Dieser Bericht ist ein lebendiges Protokoll deiner Konsultation. Bewahre ihn auf, lass ihn ruhen und kehre zu ihm zurück, wenn die Ereignisse reifen.\n\nWeisheit wird nicht in Eile konsumiert; sie wird mit Geduld und Stille verdaut.',
      trustpilotCta: 'Wenn diese Lesung dir Klarheit gebracht hat, unterstütze diesen Zufluchtsort der Privatsphäre, indem du deine ehrliche Erfahrung auf Trustpilot teilst. Wir sammeln keine E-Mails und tracken keine Nutzer; deine Bewertung ist der einzige Weg, wie wir dieses unabhängige Orakel anderen bekannt machen können, die die Weisheit des I Ging vielleicht brauchen.',
      googlePrefCta: 'Nutzt du Google für die Suche nach dem I Ging? Füge elichingon.com als bevorzugte Quelle hinzu:',
      googlePrefBtnText: 'El I Chingón als bevorzugte Quelle bei Google hinzufügen',
      signatureName: '黛灵娜',
      signatureSite: 'elichingon.com'
    }
  };

  function getTexts(lang, domainTexts) {
    var l = BASE_PDF_TEXTS[lang] ? lang : 'es';
    var base = BASE_PDF_TEXTS[l];
    if (domainTexts && domainTexts[l]) {
      return Object.assign({}, base, domainTexts[l]);
    }
    return base;
  }

  /**
   * Genera y descarga un informe PDF de Liu Yao para cualquier dominio.
   * @param {Object} opts
   * @param {string} opts.lang - 'es' | 'en' | 'de'
   * @param {string} opts.subtype - Ej. 'objetos', 'relaciones', 'negocios'
   * @param {string} opts.subject - Título/asunto principal (ej. st.objeto)
   * @param {string} opts.nombre - Nombre o pseudónimo
   * @param {string} opts.contexto - Contexto o descripción
   * @param {string} opts.categoria - Yong Shen ('父母', '妻财', etc.)
   * @param {string} opts.fecha - 'YYYY-MM-DD'
   * @param {Object} opts.result - { hexagram, derivedHexagram, rawLines, changingLines, method, mode }
   * @param {Object} opts.liuyao - Resultado de LiuYaoEngine.analizar(...)
   * @param {Object} [opts.datosIA] - { interpretation, objeto/subject, contexto }
   * @param {Object} [opts.i18nOverrides] - Sobrescrituras para LiuYaoI18n
   * @param {Object} [opts.pdfTexts] - Sobrescrituras de textos del PDF por idioma
   * @param {Object} [opts.metaExtra] - Campos extra para el JSON de metadata
   * @param {Object} opts.assets - { fontUrl, coverFallbackUrl, dailingnaUrl }
   * @param {string} [opts.keywordsPrefix] - Ej. 'I Ching, Liu Yao, Wen Wang Gua, lost objects, El I Chingon'
   * @param {string} [opts.filenamePrefix] - Ej. 'ElIChingon-LiuYao'
   * @param {string} [opts.buttonId] - ID del botón PDF para estado de carga
   */
  async function generar(opts) {
    var lang = opts.lang || 'es';
    var t = getTexts(lang, opts.pdfTexts);
    var i18n = global.LiuYaoI18n;
    var overrides = opts.i18nOverrides || null;
    var datosIA = opts.datosIA || null;
    var hayIA = !!(datosIA && datosIA.interpretation);

    var btn = opts.buttonId ? document.getElementById(opts.buttonId) : null;
    var originalText = btn ? btn.innerText : '';
    if (btn && !hayIA) {
      btn.innerText = '⏳ ...';
      btn.disabled = true;
    }

    try {
      var resFont = await fetch(opts.assets.fontUrl);
      if (!resFont.ok) throw new Error('No se pudo cargar la fuente: ' + resFont.status);
      var base64FontData = await resFont.text();

      var result = opts.result;
      var ly = opts.liuyao;
      var rawLines = result.rawLines || [];
      var contextoMostrar = (datosIA && datosIA.contexto !== undefined) ? datosIA.contexto : (opts.contexto || '');
      var nombreMostrar = opts.nombre || opts.subject || 'Consultante';

      var logoData = await global.cargarPortadaBase64(lang, {
        date: opts.fecha,
        name: opts.nombre,
        title: opts.subject,
        context: contextoMostrar,
        lines: rawLines
      }, opts.assets.coverFallbackUrl);

      var dailingnaData = await global.cargarImagenBase64(opts.assets.dailingnaUrl);

      global.pdfMake.vfs = { 'IChingCustom.ttf': base64FontData.trim() };
      global.pdfMake.fonts = {
        IChingCustom: {
          normal: 'IChingCustom.ttf',
          bold: 'IChingCustom.ttf',
          italics: 'IChingCustom.ttf',
          bolditalics: 'IChingCustom.ttf'
        }
      };

      var prepText = t.preparedFor.replace('{date}', opts.fecha).replace('{name}', nombreMostrar);

      function traducirLiuQin(v) { return i18n.getTerm(lang, 'liuqin', v, overrides); }
      function traducirLiuShen(v) { return i18n.getTerm(lang, 'liushen', v, overrides); }
      function traducirWuXing(v) { return i18n.getTerm(lang, 'wuxing', v, overrides); }
      function traducirTipo(v) { return i18n.getTerm(lang, 'tiposLinea', String(v), overrides); }

      // Tabla de 6 líneas (L6 a L1)
      var headers = i18n.getGroup(lang, 'tablaHeader', overrides);
      var tableBody = [headers.map(function (h) {
        return { text: h, fontSize: 8.5, bold: true };
      })];

      for (var i = 5; i >= 0; i--) {
        var l = ly.benGua[i];
        var valor = rawLines[i];
        var posicion = '';
        if (l.shiYing === '世') posicion = i18n.getTerm(lang, 'posiciones', 'shi', overrides);
        else if (l.shiYing === '应') posicion = i18n.getTerm(lang, 'posiciones', 'ying', overrides);
        if (l.liuQin === opts.categoria && !posicion) {
          posicion = i18n.getTerm(lang, 'posiciones', 'foco', overrides);
        } else if (l.liuQin === opts.categoria) {
          posicion = i18n.getTerm(lang, 'posiciones', 'foco', overrides) + ' · ' + posicion;
        }
        if (!posicion) posicion = '—';

        tableBody.push([
          { text: 'L' + (i + 1), fontSize: 8.5 },
          { text: String(valor || ''), fontSize: 8.5 },
          { text: traducirTipo(valor), fontSize: 8.5 },
          { text: traducirWuXing(l.fiveElement), fontSize: 8.5 },
          { text: traducirLiuQin(l.liuQin), fontSize: 8.5 },
          { text: traducirLiuShen(l.sixGod), fontSize: 8.5 },
          { text: posicion, fontSize: 8.5 }
        ]);
      }

      // Análisis del Yong Shen
      var tTiempo = i18n.getGroup(lang, 'tiempo', overrides);
      var analysisLines = [];
      if (ly.analisis && ly.analisis.length > 0) {
        ly.analisis.forEach(function (a) {
          var line = a.yongShenLine;
          analysisLines.push({ text: 'L' + (a.lineIndex + 1) + ' (' + traducirWuXing(line.fiveElement) + '):', fontSize: 10, bold: true, margin: [0, 6, 0, 2] });
          var estados = [];
          if (a.self && a.self.isXunKong) estados.push(i18n.traducirEstado(lang, '空亡'));
          if (a.self && a.self.isRuMu) estados.push(i18n.traducirEstado(lang, '入墓'));
          if (a.dayMonth) {
            if (a.dayMonth.monthRelation) estados.push(i18n.traducirRelacionEstado(lang, a.dayMonth.monthRelation) + ' (' + tTiempo.mes + ')');
            if (a.dayMonth.dayRelation) estados.push(i18n.traducirRelacionEstado(lang, a.dayMonth.dayRelation) + ' (' + tTiempo.dia + ')');
            if (a.dayMonth.dayClash) estados.push(i18n.traducirEstado(lang, '日冲'));
            if (a.dayMonth.dayCombine) estados.push(i18n.traducirEstado(lang, '日合'));
          }
          analysisLines.push({ text: estados.join(' · ') || '—', fontSize: 9.5, margin: [10, 0, 0, 4] });
          if (a.movingLines && a.movingLines.length) {
            var movs = a.movingLines.map(function (m) { return 'L' + (m.index + 1) + ' ' + i18n.traducirRelacion(lang, m.relation); }).join(', ');
            analysisLines.push({ text: movs, fontSize: 9.5, margin: [10, 0, 0, 4] });
          }
          if (a.transformation && a.transformation.hasTransformation) {
            analysisLines.push({ text: i18n.traducirRelacion(lang, a.transformation.relation), fontSize: 9.5, margin: [10, 0, 0, 4] });
          }
        });
      } else {
        analysisLines.push({ text: t.p3AnalysisEmpty, fontSize: 9.5, italics: true });
      }

      // Indicadores globales
      var indicatorLines = [];
      if (ly.indicadores && ly.indicadores.length > 0) {
        ly.indicadores.forEach(function (ind) {
          indicatorLines.push({ text: '• ' + i18n.traducirIndicador(lang, ind), fontSize: 9.5, margin: [0, 2, 0, 2] });
        });
      } else {
        indicatorLines.push({ text: t.p3IndicatorsEmpty, fontSize: 9.5, italics: true });
      }

      // Portada + Advertencia
      var coverStack = [
        { text: t.coverTitle, fontSize: 24, alignment: 'center', margin: [0, 10, 0, 8] },
        { text: prepText, fontSize: 11, color: '#555555', alignment: 'center', margin: [0, 0, 0, 20] }
      ];

      if (logoData) coverStack.push({ image: logoData, width: 360, alignment: 'center', link: 'https://elichingon.com/', margin: [0, 0, 0, 10] });
      else coverStack.push({ text: '☰   LIU YAO   ☷', fontSize: 16, alignment: 'center', margin: [0, 20, 0, 40] });

      coverStack.push(
        { text: t.prefaceTitle, fontSize: 14, alignment: 'center', bold: true, pageBreak: 'before', margin: [0, 160, 0, 15] },
        { text: t.prefaceText, fontSize: 10.5, alignment: 'justify', italics: true, color: '#333333', margin: [35, 0, 35, 30], lineHeight: 1.5 },
        { text: 'elichingon.com', link: 'https://elichingon.com/', color: '#0055aa', decoration: 'underline', fontSize: 9.5, alignment: 'center', margin: [0, 10, 0, 0] }
      );

      var categoriaTexto = i18n.getTerm(lang, 'liuqinFull', opts.categoria, overrides);

      var docContent = [
        { stack: coverStack, pageBreak: 'after' },
        {
          stack: [
            { text: t.p1Title, fontSize: 15, margin: [0, 0, 0, 10] },
            { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1, lineColor: '#000' }], margin: [0, 0, 0, 15] },
            { text: t.p1Subject, fontSize: 10.5, margin: [0, 0, 0, 2] },
            { text: opts.subject || '-', fontSize: 10, bold: true, margin: [0, 0, 0, 10] },
            { text: t.p1Name, fontSize: 10.5, margin: [0, 0, 0, 2] },
            { text: opts.nombre || '-', fontSize: 10, margin: [0, 0, 0, 10] },
            { text: t.p1Contexto, fontSize: 10.5, margin: [0, 0, 0, 2] },
            { text: contextoMostrar || '-', fontSize: 10, alignment: 'justify', lineHeight: 1.4, margin: [0, 0, 0, 10] },
            { text: t.p1Fecha, fontSize: 10.5, margin: [0, 0, 0, 2] },
            { text: opts.fecha, fontSize: 10, margin: [0, 0, 0, 10] },
            { text: t.p1Categoria, fontSize: 10.5, margin: [0, 0, 0, 2] },
            { text: categoriaTexto, fontSize: 10, margin: [0, 0, 0, 10] }
          ],
          pageBreak: 'after'
        },
        {
          stack: [
            { text: t.p2Title, fontSize: 15, margin: [0, 0, 0, 10] },
            { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1, lineColor: '#000' }], margin: [0, 0, 0, 15] },
            { text: t.p2Text1, fontSize: 10, alignment: 'justify', margin: [0, 0, 0, 10], lineHeight: 1.5 },
            { text: t.p2Text2, fontSize: 10, alignment: 'justify', margin: [0, 0, 0, 15], lineHeight: 1.5 },
            { text: t.p2UrlLabel, fontSize: 9.5, color: '#444', margin: [0, 0, 0, 4] },
            { text: t.p2Url, link: t.p2Url, color: '#0055aa', decoration: 'underline', fontSize: 9.5 }
          ],
          pageBreak: 'after'
        },
        {
          stack: [
            { text: t.p3Title, fontSize: 15, margin: [0, 0, 0, 10] },
            { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1, lineColor: '#000' }], margin: [0, 0, 0, 15] },
            { text: t.p3SummarySubject + ' ' + (opts.subject || '-'), fontSize: 10, margin: [0, 0, 0, 4] },
            { text: t.p3SummaryCategoria + ' ' + categoriaTexto, fontSize: 10, margin: [0, 0, 0, 4] },
            { text: t.p3SummaryFecha + ' ' + opts.fecha, fontSize: 10, margin: [0, 0, 0, 15] },
            { text: t.p3TableTitle, fontSize: 11, margin: [0, 0, 0, 8] },
            { table: { headerRows: 1, widths: ['auto', 'auto', 'auto', 'auto', 'auto', 'auto', '*'], body: tableBody }, layout: 'lightHorizontalLines', margin: [0, 0, 0, 20] },
            { text: t.p3AnalysisTitle, fontSize: 11, margin: [0, 0, 0, 6] },
            { stack: analysisLines },
            { text: t.p3IndicatorsTitle, fontSize: 11, margin: [0, 15, 0, 6] },
            { stack: indicatorLines }
          ],
          pageBreak: 'after'
        }
      ];

      // Sección IA (opcional)
      if (hayIA) {
        var iaSubjectVal = datosIA.objeto || datosIA.subject || opts.subject || '-';
        var iaStack = [
          { text: t.iaTitle, fontSize: 15, margin: [0, 0, 0, 10] },
          { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1, lineColor: '#000' }], margin: [0, 0, 0, 15] },
          { text: t.iaSubject + ' ' + iaSubjectVal, fontSize: 10.5, bold: true, margin: [0, 0, 0, 4] }
        ];
        if (contextoMostrar) {
          iaStack.push({ text: t.iaContexto, fontSize: 10.5, bold: true, margin: [0, 0, 0, 2] });
          iaStack.push({ text: contextoMostrar, fontSize: 10, italics: true, margin: [0, 0, 0, 15], lineHeight: 1.3 });
        } else {
          iaStack.push({ canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5, lineColor: '#cccccc' }], margin: [0, 0, 0, 15] });
        }
        iaStack.push({ text: datosIA.interpretation, fontSize: 10, lineHeight: 1.5, alignment: 'justify' });
        docContent.push({ stack: iaStack, pageBreak: 'after' });
      }

      // Epílogo + Trustpilot + Google Preferred Source
      var partesCta = t.trustpilotCta.split('Trustpilot');
      var epilogueStack = [
        { text: t.epilogueTitle, fontSize: 15, margin: [0, 0, 0, 10] },
        { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1, lineColor: '#000' }], margin: [0, 0, 0, 15] },
        { text: t.epilogueText, fontSize: 10, alignment: 'justify', margin: [0, 0, 0, 15], lineHeight: 1.5 },
        {
          text: [
            partesCta[0] || '',
            { text: 'Trustpilot', link: 'https://www.trustpilot.com/review/elichingon.com', color: '#0055aa', decoration: 'underline' },
            partesCta[1] || ''
          ],
          fontSize: 10,
          margin: [0, 0, 0, 14],
          lineHeight: 1.5,
          alignment: 'justify'
        },
        { text: t.googlePrefCta, fontSize: 9.5, color: '#333333', margin: [0, 0, 0, 6] },
        {
          table: {
            widths: ['auto'],
            body: [[{
              text: [
                { text: 'G', bold: true, color: '#4285F4', fontSize: 11.5 },
                { text: 'o', bold: true, color: '#EA4335', fontSize: 11.5 },
                { text: 'o', bold: true, color: '#FBBC05', fontSize: 11.5 },
                { text: 'g', bold: true, color: '#4285F4', fontSize: 11.5 },
                { text: 'l', bold: true, color: '#34A853', fontSize: 11.5 },
                { text: 'e', bold: true, color: '#EA4335', fontSize: 11.5 },
                { text: '  ★  ' + t.googlePrefBtnText, bold: true, color: '#1a73e8', fontSize: 9.5, decoration: 'underline' }
              ],
              link: GOOGLE_PREFERRED_URL,
              fillColor: '#f8f9fa',
              margin: [10, 6, 10, 6]
            }]]
          },
          layout: {
            hLineWidth: function () { return 0.8; },
            vLineWidth: function () { return 0.8; },
            hLineColor: function () { return '#dadce0'; },
            vLineColor: function () { return '#dadce0'; }
          },
          margin: [0, 0, 0, 18]
        }
      ];

      if (dailingnaData) epilogueStack.push({ image: dailingnaData, width: 240, alignment: 'center', margin: [0, 10, 0, 15] });
      epilogueStack.push(
        { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 120, y2: 0, lineWidth: 0.5, lineColor: '#555' }], margin: [0, 0, 0, 8] },
        { text: t.signatureName, fontSize: 10.5, margin: [0, 0, 0, 2] },
        { text: t.signatureSite, link: 'https://elichingon.com/', color: '#0055aa', decoration: 'underline', fontSize: 9.5 }
      );
      docContent.push({ stack: epilogueStack });

      // Metadata oculta para re-importación offline -> IA
      var metaObj = Object.assign({
        v: 1,
        type: 'liuyao',
        subtype: opts.subtype || 'objetos',
        lang: lang,
        nombre: opts.nombre || '',
        contexto: contextoMostrar || '',
        categoria: opts.categoria || '父母',
        fecha: opts.fecha,
        entryType: opts.entryType || 'interactive',
        method: opts.method || 'coins',
        mode: opts.mode || 'progressive',
        hexagram: result.hexagram,
        derivedHexagram: result.derivedHexagram || null,
        rawLines: rawLines,
        changingLines: result.changingLines || []
      }, opts.metaExtra || {});

      var metaTag = global.ElIChingonPdfMeta.buildKeywordTag(metaObj);
      var kwPrefix = opts.keywordsPrefix || 'I Ching, Liu Yao, Wen Wang Gua, El I Chingon';

      var docDefinition = {
        pageSize: 'A4',
        pageMargins: [40, 40, 40, 50],
        defaultStyle: { font: 'IChingCustom', fontSize: 10, color: '#111111', lineHeight: 1.4 },
        info: {
          title: 'El I Chingón - ' + t.coverTitle,
          author: 'Dài Líng Nà (黛灵娜) - elichingon.com',
          subject: 'Liu Yao Consultation Report',
          keywords: kwPrefix + ' | ' + metaTag,
          creator: 'elichingon.com'
        },
        content: docContent
      };

      var suffix = hayIA ? '-IA' : '';
      var prefix = opts.filenamePrefix || 'ElIChingon-LiuYao';
      var filename = prefix + '-' + opts.fecha + '-Hex' + result.hexagram + suffix + '.pdf';

      if (global.ElIChingonUtils && typeof global.ElIChingonUtils.trackEvent === 'function') {
        global.ElIChingonUtils.trackEvent('pdf_download', {
          oracle: 'liuyao-' + (opts.subtype || 'general'),
          tier: hayIA ? 'ai' : 'free',
          lang: lang
        });
      }

      global.pdfMake.createPdf(docDefinition).download(filename);
    } catch (err) {
      console.error('Error al generar el PDF:', err);
      alert('Error: ' + err.message);
    } finally {
      if (btn && !hayIA) {
        btn.innerText = originalText;
        btn.disabled = false;
      }
    }
  }

  global.LiuYaoPdfBuilder = {
    BASE_PDF_TEXTS: BASE_PDF_TEXTS,
    getTexts: getTexts,
    generar: generar
  };
})(window);