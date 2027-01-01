/* static/app/lib/pdf-metadata.js */
(function (global) {
  'use strict';

  var PREFIX = 'ELICHINGON_V1:';
  var PLAIN_REGEX = /ELICHINGON_V1:([A-Za-z0-9+/=]+)/;
  // "ELICHINGON_V1:" en UTF-16BE hexadecimal (formato que a veces emite pdfMake)
  var HEX_REGEX = /0045004C0049004300480049004E0047004F004E005F00560031003A((?:00[0-9A-Fa-f]{2})+)/i;

  function encode(obj) {
    var jsonStr = JSON.stringify(obj);
    return btoa(unescape(encodeURIComponent(jsonStr)));
  }

  function decode(b64Str) {
    var jsonStr = decodeURIComponent(escape(atob(b64Str)));
    return JSON.parse(jsonStr);
  }

  /**
   * Devuelve la etiqueta lista para incrustar en docDefinition.info.keywords
   * Ejemplo: "ELICHINGON_V1:eyJ2IjoxLC..."
   */
  function buildKeywordTag(obj) {
    return PREFIX + encode(obj);
  }

  /**
   * Extrae y decodifica el JSON oculto desde un ArrayBuffer de PDF.
   */
  function extractFromBuffer(buffer) {
    var rawText = new TextDecoder('latin1').decode(buffer);
    var cleaned = rawText.replace(/\\(?:\r\n|\r|\n)/g, '').replace(/\u0000/g, '');
    var match = PLAIN_REGEX.exec(cleaned);
    if (match && match[1]) {
      return decode(match[1]);
    }

    var noNewlines = rawText.replace(/[\r\n\s]+/g, '');
    var hexMatch = HEX_REGEX.exec(noNewlines);
    if (hexMatch && hexMatch[1]) {
      var b64 = '';
      for (var i = 0; i < hexMatch[1].length; i += 4) {
        b64 += String.fromCharCode(parseInt(hexMatch[1].substr(i, 4), 16));
      }
      return decode(b64);
    }

    return null;
  }

  /**
   * Lee un objeto File (de un <input type="file">) y extrae su metadata.
   */
  async function extractFromFile(file) {
    if (!file) return null;
    var buffer = await file.arrayBuffer();
    return extractFromBuffer(buffer);
  }

  /**
   * Valida que la metadata corresponda al oráculo/módulo esperado.
   * @param {Object|null} meta - Objeto devuelto por extractFromFile/extractFromBuffer
   * @param {Object} expected - { type: 'iching' | 'liuyao', subtype?: 'objetos' | 'relaciones' | ... }
   * @returns {{ ok: boolean, reason?: string, meta?: Object, actualType?: string, actualSubtype?: string }}
   */
  function validate(meta, expected) {
    if (!meta || typeof meta !== 'object' || !meta.hexagram || !Array.isArray(meta.rawLines)) {
      return { ok: false, reason: 'invalid' };
    }

    expected = expected || {};

    if (expected.type && meta.type !== expected.type) {
      return {
        ok: false,
        reason: 'wrong_oracle',
        actualType: meta.type || 'unknown'
      };
    }

    if (expected.type === 'liuyao' && expected.subtype) {
      // Compatibilidad con PDFs antiguos de Objetos Perdidos que no tenían campo subtype
      var actualSubtype = meta.subtype || 'objetos';
      if (actualSubtype !== expected.subtype) {
        return {
          ok: false,
          reason: 'wrong_subtype',
          actualType: meta.type,
          actualSubtype: actualSubtype
        };
      }
    }

    return { ok: true, meta: meta };
  }

  global.ElIChingonPdfMeta = {
    PREFIX: PREFIX,
    encode: encode,
    decode: decode,
    buildKeywordTag: buildKeywordTag,
    extractFromBuffer: extractFromBuffer,
    extractFromFile: extractFromFile,
    validate: validate
  };
})(window);