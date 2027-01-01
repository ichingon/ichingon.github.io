/* static/app/lib/ritual-warning-modal.js */
(function (global) {
  'use strict';

  var DEFAULT_TEXTS = {
    es: {
      title: '⚠️ Advertencia ⚠️',
      desc: 'El oráculo no adivina el futuro; es un espejo que refleja tu estado actual. Al generar las líneas, mantén en mente siempre tu pregunta y su imagen precisa—una pregunta vaga solo devuelve un espejo borroso. Despójate de expectativas y preconcepciones antes de comenzar.',
      check: 'He comprendido la naturaleza del oráculo y me acerco sin expectativas ni intenciones mecánicas.',
      cancel: 'Cancelar',
      proceed: 'Comenzar Ritual ✨'
    },
    en: {
      title: '⚠️ Warning ⚠️',
      desc: 'The oracle does not tell the future; it is a mirror reflecting your current state. When generating the lines, keep your question and its precise image in mind—a vague question only returns a blurry mirror. Strip away expectations and preconceptions before beginning.',
      check: 'I understand the nature of the oracle and approach it without expectations or mechanical intentions.',
      cancel: 'Cancel',
      proceed: 'Begin Ritual ✨'
    },
    de: {
      title: '⚠️ Warnung ⚠️',
      desc: 'Das Orakel wahrsagt nicht; es ist ein Spiegel, der deinen aktuellen Zustand widerspiegelt. Behalte beim Generieren der Linien immer deine Frage im Kopf—eine vage Frage liefert nur einen verschwommenen Spiegel. Lege Erwartungen und Vorurteile ab, bevor du beginnst.',
      check: 'Ich verstehe die Natur des Orakels und nähere mich ihm ohne Erwartungen oder mechanische Absichten.',
      cancel: 'Abbrechen',
      proceed: 'Ritual beginnen ✨'
    }
  };

  var currentOnConfirm = null;
  var currentMeta = { oracle: 'iching', lang: 'es' };

  function resolveTexts(lang, customTexts) {
    var l = DEFAULT_TEXTS[lang] ? lang : 'es';
    var base = DEFAULT_TEXTS[l];
    if (!customTexts) return base;
    if (customTexts[l]) return Object.assign({}, base, customTexts[l]);
    return Object.assign({}, base, customTexts);
  }

  function ensureModal(imageUrl) {
    var existing = document.getElementById('ritualWarningModal');
    if (existing) {
      if (imageUrl) {
        var imgEl = existing.querySelector('img');
        if (imgEl) imgEl.src = imageUrl;
      }
      return existing;
    }

    var imgSrc = imageUrl || '/video/dailingna-hexagram33.webp';
    var wrapper = document.createElement('div');
    wrapper.id = 'ritualWarningModal';
    wrapper.style.cssText = 'display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); z-index: 9999; justify-content: center; align-items: center; padding: 16px; box-sizing: border-box;';

    wrapper.innerHTML =
      '<div style="background: rgba(20, 20, 20, 0.98); border: 1px solid var(--app-accent, #f59e0b); max-width: 480px; width: 100%; padding: 24px; border-radius: 4px; text-align: center; box-sizing: border-box;">' +
        '<img src="' + imgSrc + '" alt="黛灵娜 en la cima de la montaña" style="width: 260px; height: 260px; border-radius: 50%; object-fit: cover; border: 1px solid var(--app-accent, #f59e0b); margin: 0 auto 16px auto; display: block;">' +
        '<h3 id="modalTitleText" style="font-size: 1.1rem; color: #fff; margin: 0 0 10px 0; letter-spacing: 0.5px;"></h3>' +
        '<p id="modalDescText" style="font-size: 0.82rem; color: #ccc; line-height: 1.5; text-align: justify; margin-bottom: 16px;"></p>' +
        '<label style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.78rem; color: #aaa; text-align: left; margin-bottom: 20px; cursor: pointer;">' +
          '<input type="checkbox" id="confirmRitualCheck" style="margin-top: 2px; cursor: pointer;">' +
          '<span id="modalCheckText"></span>' +
        '</label>' +
        '<div style="display: flex; gap: 10px;">' +
          '<button type="button" class="btn-action" id="modalCancelBtn" style="background: transparent; border-color: #555; color: #888; margin-top: 0;"></button>' +
          '<button type="button" class="btn-action" id="btnProceedConsultation" disabled style="opacity: 0.5; cursor: not-allowed; background-color: #f59e0b; border-color: #d97706; color: #111827; font-weight: 600; margin-top: 0;"></button>' +
        '</div>' +
      '</div>';

    var host = document.querySelector('.oracle-page, .objetos-page, .consulta-iching-page') || document.body;
    host.appendChild(wrapper);

    var chk = wrapper.querySelector('#confirmRitualCheck');
    var btnCancel = wrapper.querySelector('#modalCancelBtn');
    var btnProceed = wrapper.querySelector('#btnProceedConsultation');

    chk.addEventListener('change', function () {
      btnProceed.disabled = !chk.checked;
      btnProceed.style.opacity = chk.checked ? '1' : '0.5';
      btnProceed.style.cursor = chk.checked ? 'pointer' : 'not-allowed';
    });

    btnCancel.addEventListener('click', function () {
      if (global.ElIChingonUtils && typeof global.ElIChingonUtils.trackEvent === 'function') {
        global.ElIChingonUtils.trackEvent('ritual_cancelled', currentMeta);
      }
      cerrar();
    });

    btnProceed.addEventListener('click', function () {
      if (btnProceed.disabled) return;
      if (global.ElIChingonUtils && typeof global.ElIChingonUtils.trackEvent === 'function') {
        global.ElIChingonUtils.trackEvent('ritual_confirmed', currentMeta);
      }
      var cb = currentOnConfirm;
      cerrar();
      if (typeof cb === 'function') cb();
    });

    return wrapper;
  }

  /**
   * Abre el modal de advertencia ritual.
   * @param {Object} opts
   * @param {string} [opts.oracle='iching'] - Identificador del oráculo para métricas
   * @param {string} [opts.lang='es'] - Idioma ('es' | 'en' | 'de')
   * @param {Function} opts.onConfirm - Callback al confirmar y pulsar "Comenzar Ritual"
   * @param {Object} [opts.texts] - Sobrescrituras opcionales ({ es: { desc: '...' }, en: {...}, de: {...} })
   * @param {string} [opts.imageUrl] - Ruta opcional si algún módulo usa otra imagen
   */
  function abrir(opts) {
    opts = opts || {};
    var modal = ensureModal(opts.imageUrl);
    var lang = opts.lang || 'es';
    var t = resolveTexts(lang, opts.texts);

    currentMeta = {
      oracle: opts.oracle || 'iching',
      lang: lang
    };

    modal.querySelector('#modalTitleText').textContent = t.title;
    modal.querySelector('#modalDescText').textContent = t.desc;
    modal.querySelector('#modalCheckText').textContent = t.check;
    modal.querySelector('#modalCancelBtn').textContent = t.cancel;
    modal.querySelector('#btnProceedConsultation').textContent = t.proceed;

    var chk = modal.querySelector('#confirmRitualCheck');
    var btnProceed = modal.querySelector('#btnProceedConsultation');
    chk.checked = false;
    btnProceed.disabled = true;
    btnProceed.style.opacity = '0.5';
    btnProceed.style.cursor = 'not-allowed';

    currentOnConfirm = typeof opts.onConfirm === 'function' ? opts.onConfirm : null;
    modal.style.display = 'flex';
  }

  function cerrar() {
    var modal = document.getElementById('ritualWarningModal');
    if (modal) modal.style.display = 'none';
    currentOnConfirm = null;
  }

  global.ElIChingonRitualModal = {
    DEFAULT_TEXTS: DEFAULT_TEXTS,
    abrir: abrir,
    cerrar: cerrar
  };
})(window);