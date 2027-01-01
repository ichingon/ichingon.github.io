/* static/app/lib/liuyao-i18n.js */
(function (global) {
  'use strict';

  var TERMS = {
    es: {
      liuqin: { '父母': 'Padres', '兄弟': 'Hermanos', '子孙': 'Descendencia', '妻财': 'Riqueza', '官鬼': 'Oficial' },
      liushen: { '青龙': 'Dragón verde', '朱雀': 'Gorrión bermellón', '勾陈': 'Tierra amarilla', '腾蛇': 'Serpiente', '白虎': 'Tigre blanco', '玄武': 'Tortuga oscura' },
      wuxing: { '金': 'Metal', '木': 'Madera', '水': 'Agua', '火': 'Fuego', '土': 'Tierra' },
      tablaHeader: ['Línea', 'Valor', 'Tipo', 'Elemento', 'Relación', 'Espíritu', 'Posición'],
      posiciones: { shi: 'Consultante', ying: 'Respuesta', foco: 'Foco principal' },
      tiposLinea: { '6': 'Yin móvil', '7': 'Yang estática', '8': 'Yin estática', '9': 'Yang móvil' },
      direcciones: {
        '000': 'Suroeste', '100': 'Este', '010': 'Norte', '001': 'Noreste',
        '110': 'Oeste', '101': 'Sur', '011': 'Sureste', '111': 'Noroeste',
        unknown: 'No definida'
      },
      tiempo: { mes: 'mes', dia: 'día', porMes: 'por el mes', porDia: 'por el día' },
      relConsultante: {
        same: 'El foco y el consultante comparten naturaleza',
        favors: 'El foco favorece al consultante',
        supports: 'El consultante sostiene al foco',
        pressures: 'El foco presiona al consultante',
        controls: 'El consultante retiene/controla al foco',
        none: 'Sin relación clara'
      },
      estadosBase: { estable: 'Estable', vacio: 'vacío', tumulo: 'en túmulo', chocadoDia: 'chocado por el día', unidoDia: 'unido por el día', ninguna: 'ninguna' }
    },
    en: {
      liuqin: { '父母': 'Parents', '兄弟': 'Siblings', '子孙': 'Offspring', '妻财': 'Wealth', '官鬼': 'Official' },
      liushen: { '青龙': 'Azure Dragon', '朱雀': 'Vermilion Bird', '勾陈': 'Yellow Earth', '腾蛇': 'Serpent', '白虎': 'White Tiger', '玄武': 'Dark Tortoise' },
      wuxing: { '金': 'Metal', '木': 'Wood', '水': 'Water', '火': 'Fire', '土': 'Earth' },
      tablaHeader: ['Line', 'Value', 'Type', 'Element', 'Relation', 'Spirit', 'Position'],
      posiciones: { shi: 'Consultant', ying: 'Response', foco: 'Main focus' },
      tiposLinea: { '6': 'Moving Yin', '7': 'Static Yang', '8': 'Static Yin', '9': 'Moving Yang' },
      direcciones: {
        '000': 'Southwest', '100': 'East', '010': 'North', '001': 'Northeast',
        '110': 'West', '101': 'South', '011': 'Southeast', '111': 'Northwest',
        unknown: 'Undefined'
      },
      tiempo: { mes: 'month', dia: 'day', porMes: 'by the month', porDia: 'by the day' },
      relConsultante: {
        same: 'The focus and the consultant share the same nature',
        favors: 'The focus favors the consultant',
        supports: 'The consultant supports the focus',
        pressures: 'The focus pressures the consultant',
        controls: 'The consultant retains/controls the focus',
        none: 'No clear relation'
      },
      estadosBase: { estable: 'Stable', vacio: 'empty', tumulo: 'in tomb', chocadoDia: 'clashed by day', unidoDia: 'combined by day', ninguna: 'none' }
    },
    de: {
      liuqin: { '父母': 'Eltern', '兄弟': 'Geschwister', '子孙': 'Nachkommen', '妻财': 'Reichtum', '官鬼': 'Beamter' },
      liushen: { '青龙': 'Azurdrache', '朱雀': 'Zinnobervogel', '勾陈': 'Gelbe Erde', '腾蛇': 'Schlange', '白虎': 'Weißer Tiger', '玄武': 'Dunkle Schildkröte' },
      wuxing: { '金': 'Metall', '木': 'Holz', '水': 'Wasser', '火': 'Feuer', '土': 'Erde' },
      tablaHeader: ['Linie', 'Wert', 'Typ', 'Element', 'Beziehung', 'Geist', 'Position'],
      posiciones: { shi: 'Konsultant', ying: 'Antwort', foco: 'Hauptfokus' },
      tiposLinea: { '6': 'Bewegtes Yin', '7': 'Statisches Yang', '8': 'Statisches Yin', '9': 'Bewegtes Yang' },
      direcciones: {
        '000': 'Südwesten', '100': 'Osten', '010': 'Norden', '001': 'Nordosten',
        '110': 'Westen', '101': 'Süden', '011': 'Südosten', '111': 'Nordwesten',
        unknown: 'Nicht definiert'
      },
      tiempo: { mes: 'Monat', dia: 'Tag', porMes: 'durch den Monat', porDia: 'durch den Tag' },
      relConsultante: {
        same: 'Fokus und Konsultant teilen dieselbe Natur',
        favors: 'Der Fokus begünstigt den Konsultanten',
        supports: 'Der Konsultant unterstützt den Fokus',
        pressures: 'Der Fokus setzt den Konsultanten unter Druck',
        controls: 'Der Konsultant hält/kontrolliert den Fokus',
        none: 'Keine klare Beziehung'
      },
      estadosBase: { estable: 'Stabil', vacio: 'leer', tumulo: 'im Grab', chocadoDia: 'vom Tag gestoßen', unidoDia: 'vom Tag verbunden', ninguna: 'keine' }
    }
  };

  var ESTADOS = {
    es: {
      '空': 'Vacío', '空亡': 'Vacío', '假空': 'Vacío aparente', '真空': 'Vacío real', '入墓': 'En túmulo',
      '月破': 'Roto por el mes', '日破': 'Roto por el día', '暗动': 'Movimiento oculto',
      '日冲': 'Chocado por el día', '日合': 'Unido por el día', '合起': 'Unido y activado', '绊住': 'Retenido/atado',
      '合处逢冲': 'Unión que encuentra choque', '真入墓': 'En túmulo real', '假入墓': 'En túmulo aparente',
      '旺': 'Próspero', '相': 'Fuerte', '休': 'En reposo', '囚': 'Encerrado', '死': 'Débil',
      '合旺': 'Unido y próspero', '回头生': 'Retorno generativo', '回头克': 'Retorno de control',
      '化进': 'Avanza', '化退': 'Retrocede', '化墓': 'Entra en túmulo', '化绝': 'Entra en extinción',
      '化空': 'Entra en vacío', '化破': 'Entra en ruptura'
    },
    en: {
      '空': 'Empty', '空亡': 'Empty', '假空': 'Apparent empty', '真空': 'True empty', '入墓': 'In tomb',
      '月破': 'Broken by month', '日破': 'Broken by day', '暗动': 'Hidden movement',
      '日冲': 'Clashed by day', '日合': 'Combined by day', '合起': 'Combined and activated', '绊住': 'Held/bound',
      '合处逢冲': 'Combination that finds clash', '真入墓': 'In true tomb', '假入墓': 'In apparent tomb',
      '旺': 'Prosperous', '相': 'Strong', '休': 'At rest', '囚': 'Imprisoned', '死': 'Weak',
      '合旺': 'Combined and prosperous', '回头生': 'Generative return', '回头克': 'Controlling return',
      '化进': 'Advances', '化退': 'Retreats', '化墓': 'Enters tomb', '化绝': 'Enters extinction',
      '化空': 'Enters emptiness', '化破': 'Enters rupture'
    },
    de: {
      '空': 'Leer', '空亡': 'Leer', '假空': 'Scheinbar leer', '真空': 'Wahrhaft leer', '入墓': 'Im Grab',
      '月破': 'Vom Monat gebrochen', '日破': 'Vom Tag gebrochen', '暗动': 'Verborgene Bewegung',
      '日冲': 'Vom Tag gestoßen', '日合': 'Vom Tag verbunden', '合起': 'Verbunden und aktiviert', '绊住': 'Gebunden/gehemmt',
      '合处逢冲': 'Verbindung, die Zusammenstoß findet', '真入墓': 'Im wahren Grab', '假入墓': 'Im scheinbaren Grab',
      '旺': 'Blühend', '相': 'Stark', '休': 'Ruhend', '囚': 'Eingesperrt', '死': 'Schwach',
      '合旺': 'Verbunden und blühend', '回头生': 'Generative Rückkehr', '回头克': 'Kontrollierende Rückkehr',
      '化进': 'Fortschritt', '化退': 'Rückschritt', '化墓': 'Eintritt ins Grab', '化绝': 'Eintritt in die Auslöschung',
      '化空': 'Eintritt in die Leere', '化破': 'Eintritt in den Bruch'
    }
  };

  var RELACIONES = {
    es: { sheng: 'Genera', ke: 'Controla', xie: 'Drena', hao: 'Consume', wang: 'Igual', hua_jin: 'Avanza', hua_tui: 'Retrocede' },
    en: { sheng: 'Generates', ke: 'Controls', xie: 'Drains', hao: 'Consumes', wang: 'Equal', hua_jin: 'Advances', hua_tui: 'Retreats' },
    de: { sheng: 'Erzeugt', ke: 'Kontrolliert', xie: 'Entleert', hao: 'Verbraucht', wang: 'Gleich', hua_jin: 'Fortschritt', hua_tui: 'Rückschritt' }
  };

  var RELACION_ESTADO = {
    es: { sheng: 'generado', ke: 'controlado', xie: 'drenado', hao: 'consumido', wang: 'igual' },
    en: { sheng: 'generated', ke: 'controlled', xie: 'drained', hao: 'consumed', wang: 'equal' },
    de: { sheng: 'erzeugt', ke: 'kontrolliert', xie: 'entleert', hao: 'verbraucht', wang: 'gleich' }
  };

  var INDICADORES = {
    es: {
      sanhe: 'Trinidad armónica', sanheMissing: 'Trinidad armónica incompleta',
      sanxing: 'Trinidad de castigo', sanxingMissing: 'Trinidad de castigo incompleta',
      liuchong: 'Seis choques', liuchongMain: 'Hexagrama principal en seis choques',
      liuchongToChong: 'Seis choques que cambian a seis choques',
      liuhe: 'Seis uniones', liuheMain: 'Hexagrama principal en seis uniones',
      liuheToHe: 'Seis uniones que cambian a seis uniones',
      chongToHe: 'Choque que encuentra unión', heToChong: 'Unión que encuentra choque',
      fanyin: 'Rebeldía', fanyinHex: 'Rebeldía del hexagrama', fanyinLine: 'Rebeldía de la línea {n}',
      fuyin: 'Eco', fuyinLine: 'Eco de la línea {n}',
      lianru: 'Cadena generativa', lianruChain: 'Cadena generativa de {n} elementos',
      sanheDetail: 'Múltiples fuerzas convergen. Si la trinidad favorece al foco, es muy auspicioso; si lo perjudica, es muy desfavorable.',
      sanxingDetail: 'Extremadamente desfavorable. Ciclos de castigo y choque, conflictos y daños.',
      sanxingAlert: 'Alerta. Si aparece la rama faltante, el conflicto estalla.',
      liuchongDetail: 'Las cosas se dispersan. El choque dispersa; los planes no se concretan.',
      liuchongTotal: 'Dispersión total, sin remedio.',
      chongToHeDetail: 'Primero sobresalto, luego alegría; primero dispersión, luego éxito.',
      heToChongDetail: 'Primero bueno, luego malo; primero se logra, luego se dispersa.',
      liuheDetail: 'Las cosas se logran, pero se estancan. Estabilidad que retrasa.',
      liuheTotal: 'Enredo permanente, sin salida.',
      fanyinDetail: 'Cambios constantes, hay que empezar de nuevo.',
      fanyinLineDetail: 'Movimiento que choca, una y otra vez.',
      fuyinDetail: 'Atrapado entre avanzar y retroceder, lamento doloroso.',
      lianruDetail: 'Los cinco elementos se generan en cadena; el flujo de energía está abierto.',
      sanheMissingDetail: 'Media unión activa. Cuando aparezca la rama faltante en el año, mes o día, la trinidad se completa y cobra efecto.'
    },
    en: {
      sanhe: 'Harmonic triad', sanheMissing: 'Incomplete harmonic triad',
      sanxing: 'Punishment triad', sanxingMissing: 'Incomplete punishment triad',
      liuchong: 'Six clashes', liuchongMain: 'Primary hexagram in six clashes',
      liuchongToChong: 'Six clashes changing to six clashes',
      liuhe: 'Six combinations', liuheMain: 'Primary hexagram in six combinations',
      liuheToHe: 'Six combinations changing to six combinations',
      chongToHe: 'Clash that finds combination', heToChong: 'Combination that finds clash',
      fanyin: 'Rebellion', fanyinHex: 'Hexagram rebellion', fanyinLine: 'Rebellion of line {n}',
      fuyin: 'Echo', fuyinLine: 'Echo of line {n}',
      lianru: 'Generative chain', lianruChain: 'Generative chain of {n} elements',
      sanheDetail: 'Multiple forces converge. If the triad favors the focus, it is very auspicious; if it harms it, very unfavorable.',
      sanxingDetail: 'Extremely unfavorable. Cycles of punishment and clash, conflict and damage.',
      sanxingAlert: 'Alert. If the missing branch appears, conflict erupts.',
      liuchongDetail: 'Things disperse. Clash disperses; plans do not materialize.',
      liuchongTotal: 'Total dispersion, beyond remedy.',
      chongToHeDetail: 'First shock, then joy; first dispersion, then success.',
      heToChongDetail: 'First good, then bad; first achieved, then dispersed.',
      liuheDetail: 'Things are achieved but stall. Stability that delays.',
      liuheTotal: 'Permanent entanglement, no way out.',
      fanyinDetail: 'Constant changes, must start over.',
      fanyinLineDetail: 'Movement that clashes, over and over.',
      fuyinDetail: 'Caught between advancing and retreating, painful lament.',
      lianruDetail: 'The five elements generate in chain; the energy flow is open.',
      sanheMissingDetail: 'Half-combination active. When the missing branch appears in the year, month, or day, the triad completes and takes effect.'
    },
    de: {
      sanhe: 'Harmonische Triade', sanheMissing: 'Unvollständige harmonische Triade',
      sanxing: 'Bestrafungstriade', sanxingMissing: 'Unvollständige Bestrafungstriade',
      liuchong: 'Sechs Zusammenstöße', liuchongMain: 'Haupthexagramm in sechs Zusammenstößen',
      liuchongToChong: 'Sechs Zusammenstöße wechseln zu sechs Zusammenstößen',
      liuhe: 'Sechs Verbindungen', liuheMain: 'Haupthexagramm in sechs Verbindungen',
      liuheToHe: 'Sechs Verbindungen wechseln zu sechs Verbindungen',
      chongToHe: 'Zusammenstoß, der Verbindung findet', heToChong: 'Verbindung, die Zusammenstoß findet',
      fanyin: 'Rebellion', fanyinHex: 'Hexagramm-Rebellion', fanyinLine: 'Rebellion der Linie {n}',
      fuyin: 'Echo', fuyinLine: 'Echo der Linie {n}',
      lianru: 'Generative Kette', lianruChain: 'Generative Kette aus {n} Elementen',
      sanheDetail: 'Mehrere Kräfte konvergieren. Wenn die Triade den Fokus begünstigt, ist sie sehr günstig; wenn sie ihm schadet, sehr ungünstig.',
      sanxingDetail: 'Äußerst ungünstig. Zyklen von Bestrafung und Zusammenstoß, Konflikt und Schaden.',
      sanxingAlert: 'Alarm. Wenn der fehlende Zweig erscheint, bricht der Konflikt aus.',
      liuchongDetail: 'Die Dinge zerstreuen sich. Zusammenstoß zerstreut; Pläne verwirklichen sich nicht.',
      liuchongTotal: 'Völlige Zerstreuung, ohne Heilung.',
      chongToHeDetail: 'Erst Schock, dann Freude; erst Zerstreuung, dann Erfolg.',
      heToChongDetail: 'Erst gut, dann schlecht; erst erreicht, dann zerstreut.',
      liuheDetail: 'Die Dinge werden erreicht, stocken aber. Stabilität, die verzögert.',
      liuheTotal: 'Dauerhafte Verstrickung, kein Ausweg.',
      fanyinDetail: 'Ständige Veränderungen, muss von vorne beginnen.',
      fanyinLineDetail: 'Bewegung, die zusammenstößt, immer wieder.',
      fuyinDetail: 'Gefangen zwischen Vorwärts und Rückwärts, schmerzhaftes Klagen.',
      lianruDetail: 'Die fünf Elemente erzeugen sich in Kette; der Energiefluss ist offen.',
      sanheMissingDetail: 'Halbverbindung aktiv. Sobald der fehlende Zweig in Jahr, Monat oder Tag erscheint, schließt sich die Triade und wird wirksam.'
    }
  };

  function resolveLang(lang) {
    return TERMS[lang] ? lang : 'es';
  }

  function getTerm(lang, group, key, overrides) {
    var l = resolveLang(lang);
    if (overrides && overrides[l] && overrides[l][group] && overrides[l][group][key] !== undefined) {
      return overrides[l][group][key];
    }
    var dict = TERMS[l];
    return (dict[group] && dict[group][key] !== undefined) ? dict[group][key] : key;
  }

  function getGroup(lang, group, overrides) {
    var l = resolveLang(lang);
    var base = TERMS[l][group];
    if (overrides && overrides[l] && overrides[l][group]) {
      if (Array.isArray(base)) return overrides[l][group];
      return Object.assign({}, base, overrides[l][group]);
    }
    return base;
  }

  function traducirRelacion(lang, v) {
    var d = RELACIONES[resolveLang(lang)];
    return d[v] || v || '';
  }

  function traducirRelacionEstado(lang, v) {
    var d = RELACION_ESTADO[resolveLang(lang)];
    return d[v] || v || '';
  }

  function traducirEstado(lang, v) {
    var d = ESTADOS[resolveLang(lang)];
    return d[v] || v || '';
  }

  function traducirIndicador(lang, ind) {
    var dict = INDICADORES[resolveLang(lang)];
    var tipo = ind.type || '';
    var msg = ind.message || '';
    var msgTrad = msg;

    if (tipo === 'SanHe') {
      msgTrad = msg.indexOf('缺一') > -1 ? dict.sanheMissing : dict.sanhe;
    } else if (tipo === 'SanXing') {
      msgTrad = (msg.indexOf('缺一') > -1 || msg.indexOf('聚齐两元') > -1) ? dict.sanxingMissing : dict.sanxing;
    } else if (tipo === 'LiuChong') {
      if (msg.indexOf('主卦') > -1) msgTrad = dict.liuchongMain;
      else if (msg.indexOf('合处逢冲') > -1) msgTrad = dict.heToChong;
      else if (msg.indexOf('变') > -1) msgTrad = dict.liuchongToChong;
      else msgTrad = dict.liuchong;
    } else if (tipo === 'LiuHe') {
      if (msg.indexOf('主卦') > -1) msgTrad = dict.liuheMain;
      else if (msg.indexOf('冲中逢合') > -1) msgTrad = dict.chongToHe;
      else if (msg.indexOf('变') > -1) msgTrad = dict.liuheToHe;
      else msgTrad = dict.liuhe;
    } else if (tipo === 'FanYin') {
      var nF = msg.match(/第(\d+)/);
      msgTrad = nF ? dict.fanyinLine.replace('{n}', nF[1]) : dict.fanyinHex;
    } else if (tipo === 'FuYin') {
      var nFu = msg.match(/第(\d+)/);
      msgTrad = nFu ? dict.fuyinLine.replace('{n}', nFu[1]) : dict.fuyin;
    } else if (tipo === 'LianRu') {
      var nL = msg.match(/(\d+)/);
      msgTrad = nL ? dict.lianruChain.replace('{n}', nL[1]) : dict.lianru;
    }

    var ramas = msg.match(/[子丑寅卯辰巳午未申酉戌亥]/g);
    var extraRamas = ramas && ramas.length > 0 ? ' (' + ramas.join(' ') + ')' : '';

    var det = ind.details || '';
    var detTrad = det;
    if (det.indexOf('多方力量汇聚') > -1) detTrad = dict.sanheDetail;
    else if (det.indexOf('目前半合') > -1) detTrad = dict.sanheMissingDetail;
    else if (det.indexOf('极度凶险') > -1) detTrad = dict.sanxingDetail;
    else if (det.indexOf('危险预警') > -1) detTrad = dict.sanxingAlert;
    else if (det.indexOf('事散') > -1) detTrad = dict.liuchongDetail;
    else if (det.indexOf('彻底离散') > -1) detTrad = dict.liuchongTotal;
    else if (det.indexOf('先惊后喜') > -1) detTrad = dict.chongToHeDetail;
    else if (det.indexOf('先好后坏') > -1) detTrad = dict.heToChongDetail;
    else if (det.indexOf('事成') > -1) detTrad = dict.liuheDetail;
    else if (det.indexOf('永远纠缠') > -1) detTrad = dict.liuheTotal;
    else if (det.indexOf('反复无常') > -1) detTrad = dict.fanyinDetail;
    else if (det.indexOf('动而逢冲') > -1) detTrad = dict.fanyinLineDetail;
    else if (det.indexOf('进退两难') > -1) detTrad = dict.fuyinDetail;
    else if (det.indexOf('五行连续相生') > -1) detTrad = dict.lianruDetail;

    return msgTrad + extraRamas + (detTrad && detTrad !== det ? ' — ' + detTrad : '');
  }

  global.LiuYaoI18n = {
    TERMS: TERMS,
    ESTADOS: ESTADOS,
    RELACIONES: RELACIONES,
    RELACION_ESTADO: RELACION_ESTADO,
    INDICADORES: INDICADORES,
    getTerm: getTerm,
    getGroup: getGroup,
    traducirRelacion: traducirRelacion,
    traducirRelacionEstado: traducirRelacionEstado,
    traducirEstado: traducirEstado,
    traducirIndicador: traducirIndicador
  };
})(window);