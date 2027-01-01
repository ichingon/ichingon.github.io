/* static/app/lib/liuyao-engine.js */
(function (global) {
  'use strict';

  var CICLOS = {
    '木': { genera: '火', controla: '土' },
    '火': { genera: '土', controla: '金' },
    '土': { genera: '金', controla: '水' },
    '金': { genera: '水', controla: '木' },
    '水': { genera: '木', controla: '火' }
  };

  function valorANombre(v) {
    if (v === 6) return 'old_yin';
    if (v === 7) return 'young_yang';
    if (v === 8) return 'young_yin';
    if (v === 9) return 'old_yang';
    return 'young_yang';
  }

  function calcularDireccionesTrigrama(rawLines, lang) {
    var bit = function (v) { return (v === 7 || v === 9) ? 1 : 0; };
    var codInf = '' + bit(rawLines[0]) + bit(rawLines[1]) + bit(rawLines[2]);
    var codSup = '' + bit(rawLines[3]) + bit(rawLines[4]) + bit(rawLines[5]);
    var dirs = global.LiuYaoI18n.getGroup(lang, 'direcciones');
    return {
      codigoInferior: codInf,
      codigoSuperior: codSup,
      inferior: dirs[codInf] || dirs.unknown,
      superior: dirs[codSup] || dirs.unknown
    };
  }

  function evaluarRelacionConsultante(elemYongShen, elemConsultante, lang, overrides) {
    var i18n = global.LiuYaoI18n;
    if (!elemYongShen || !elemConsultante) {
      return i18n.getTerm(lang, 'relConsultante', 'none', overrides);
    }
    if (elemYongShen === elemConsultante) {
      return i18n.getTerm(lang, 'relConsultante', 'same', overrides);
    }
    if (CICLOS[elemYongShen] && CICLOS[elemYongShen].genera === elemConsultante) {
      return i18n.getTerm(lang, 'relConsultante', 'favors', overrides);
    }
    if (CICLOS[elemConsultante] && CICLOS[elemConsultante].genera === elemYongShen) {
      return i18n.getTerm(lang, 'relConsultante', 'supports', overrides);
    }
    if (CICLOS[elemYongShen] && CICLOS[elemYongShen].controla === elemConsultante) {
      return i18n.getTerm(lang, 'relConsultante', 'pressures', overrides);
    }
    if (CICLOS[elemConsultante] && CICLOS[elemConsultante].controla === elemYongShen) {
      return i18n.getTerm(lang, 'relConsultante', 'controls', overrides);
    }
    return i18n.getTerm(lang, 'relConsultante', 'none', overrides);
  }

  /**
   * Ejecuta todo el cálculo determinista de Liu Yao.
   * @param {Object} params
   * @param {number[]} params.rawLines - Array de 6 valores (6,7,8,9) de L1 a L6
   * @param {number[]} [params.changingLines] - Índices 1-based de líneas móviles
   * @param {string|Date} params.fecha - Fecha 'YYYY-MM-DD' o Date
   * @param {string} params.yongShen - Categoría Liu Qin (ej. '父母', '妻财', '子孙', '兄弟', '官鬼')
   * @param {string} [params.lang='es']
   * @param {Object} [params.overrides] - Sobrescrituras i18n del dominio
   */
  function analizar(params) {
    if (!global.najiaCore) {
      throw new Error('najiaCore no está cargado.');
    }
    var rawLines = params.rawLines || [];
    var changingLines = Array.isArray(params.changingLines) ? params.changingLines : [];
    var lang = params.lang || 'es';
    var yongShen = params.yongShen || '父母';
    var overrides = params.overrides || null;

    var fechaConsulta = (params.fecha instanceof Date)
      ? params.fecha
      : new Date(params.fecha + 'T12:00:00');

    var hexagrama = { lines: rawLines.map(valorANombre) };

    // 1. Datos reales del calendario chino (mes, día y vacío)
    var astroRaw = global.najiaCore.getAstrologyData(fechaConsulta);
    var monthGanZhi = astroRaw.monthJian || '';
    var monthBranch = monthGanZhi ? monthGanZhi[1] : '';
    var dayGanZhi = astroRaw.dayPillar ? astroRaw.dayPillar.slice(0, 2) : '';
    var dayBranch = dayGanZhi ? dayGanZhi[1] : '';
    var dayXunKong = astroRaw.dayXunKong || '';

    // 2. Capas Na Jia, análisis del Yong Shen e indicadores globales reales
    var benGua = global.najiaCore.getNaJiaData(hexagrama, fechaConsulta);
    var zhiGua = global.najiaCore.getNaJiaData(
      global.najiaCore.getTransformedHexagram(hexagrama),
      fechaConsulta
    );
    var analisis = global.najiaCore.performAnalysis(
      hexagrama.lines,
      benGua,
      zhiGua,
      yongShen,
      fechaConsulta
    );
    var movingIndices = changingLines.map(function (n) { return n - 1; });
    var indicadores = global.najiaCore.analyzeGlobalIndicators(
      benGua.map(function (l) { return l.branch; }),
      zhiGua.map(function (l) { return l.branch; }),
      movingIndices,
      monthBranch,
      dayBranch
    );

    // 3. Resumen del Yong Shen (estado + relación con consultante)
    var i18n = global.LiuYaoI18n;
    var tEst = i18n.getGroup(lang, 'estadosBase', overrides);
    var tTiempo = i18n.getGroup(lang, 'tiempo', overrides);

    var estadoYongShen = tEst.estable;
    var relacionConsultante = i18n.getTerm(lang, 'relConsultante', 'none', overrides);
    var indiceYongShen = -1;

    if (analisis && analisis.length > 0) {
      var a = analisis[0];
      indiceYongShen = a.lineIndex;
      var estados = [];

      if (a.self && a.self.isXunKong) estados.push(tEst.vacio);
      if (a.self && a.self.isRuMu) estados.push(tEst.tumulo);
      if (a.dayMonth) {
        if (a.dayMonth.monthRelation) {
          estados.push(i18n.traducirRelacionEstado(lang, a.dayMonth.monthRelation) + ' ' + tTiempo.porMes);
        }
        if (a.dayMonth.dayRelation) {
          estados.push(i18n.traducirRelacionEstado(lang, a.dayMonth.dayRelation) + ' ' + tTiempo.porDia);
        }
        if (a.dayMonth.dayClash) estados.push(tEst.chocadoDia);
        if (a.dayMonth.dayCombine) estados.push(tEst.unidoDia);
      }
      if (estados.length > 0) estadoYongShen = estados.join(', ');

      var lineaConsultante = benGua.find(function (l) { return l.shiYing === '世'; });
      if (lineaConsultante && a.yongShenLine) {
        relacionConsultante = evaluarRelacionConsultante(
          a.yongShenLine.fiveElement,
          lineaConsultante.fiveElement,
          lang,
          overrides
        );
      }
    }

    return {
      benGua: benGua,
      zhiGua: zhiGua,
      analisis: analisis,
      indicadores: indicadores,
      yongShen: yongShen,
      astro: {
        monthGanZhi: monthGanZhi,
        monthBranch: monthBranch,
        dayGanZhi: dayGanZhi,
        dayBranch: dayBranch,
        dayXunKong: dayXunKong,
        lunarDate: astroRaw.lunarDate || ''
      },
      direcciones: calcularDireccionesTrigrama(rawLines, lang),
      resumenYongShen: {
        indice: indiceYongShen,
        posicionTexto: indiceYongShen >= 0 ? ('Línea ' + (indiceYongShen + 1)) : '—',
        estado: estadoYongShen,
        relacionConsultante: relacionConsultante
      }
    };
  }

  /**
   * Formatea las 6 líneas en texto legible para enviar al prompt de la IA.
   */
  function formatearLineasParaIA(lyData, lang, overrides) {
    var i18n = global.LiuYaoI18n;
    var posShi = i18n.getTerm(lang, 'posiciones', 'shi', overrides);
    var posYing = i18n.getTerm(lang, 'posiciones', 'ying', overrides);
    var posFoco = i18n.getTerm(lang, 'posiciones', 'foco', overrides);
    var ninguna = i18n.getTerm(lang, 'estadosBase', 'ninguna', overrides);

    return lyData.benGua.map(function (l) {
      var pos = '';
      if (l.shiYing === '世') pos = posShi;
      else if (l.shiYing === '应') pos = posYing;
      if (l.liuQin === lyData.yongShen) {
        pos = pos ? (posFoco + ' · ' + pos) : posFoco;
      }
      var elemento = i18n.getTerm(lang, 'wuxing', l.fiveElement, overrides);
      var categoria = i18n.getTerm(lang, 'liuqin', l.liuQin, overrides);
      var espiritu = i18n.getTerm(lang, 'liushen', l.sixGod, overrides);
      return 'Elemento ' + elemento + ', categoría ' + categoria + ', espíritu ' + espiritu + ', posición ' + (pos || ninguna);
    });
  }

  global.LiuYaoEngine = {
    valorANombre: valorANombre,
    calcularDireccionesTrigrama: calcularDireccionesTrigrama,
    evaluarRelacionConsultante: evaluarRelacionConsultante,
    analizar: analizar,
    formatearLineasParaIA: formatearLineasParaIA
  };
})(window);