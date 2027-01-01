/* static/app/lib/consultation-utils.js */
(function (global) {
  'use strict';

  /**
   * Devuelve la fecha local actual en formato ISO (AAAA-MM-DD).
   */
  function getTodayISO() {
    var hoy = new Date();
    var y = hoy.getFullYear();
    var m = String(hoy.getMonth() + 1).padStart(2, '0');
    var d = String(hoy.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  /**
   * Valida una fecha AAAA-MM-DD.
   * @param {string} fechaStr
   * @param {Object} [opts] - { allowFuture?: boolean } (por defecto false)
   */
  function isValidDateISO(fechaStr, opts) {
    opts = opts || {};
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fechaStr || '');
    if (!match) return false;
    var anio = parseInt(match[1], 10);
    var mes = parseInt(match[2], 10);
    var dia = parseInt(match[3], 10);
    if (mes < 1 || mes > 12 || dia < 1 || dia > 31) return false;
    var fechaObj = new Date(anio, mes - 1, dia);
    if (
      fechaObj.getFullYear() !== anio ||
      fechaObj.getMonth() !== mes - 1 ||
      fechaObj.getDate() !== dia
    ) {
      return false;
    }
    if (!opts.allowFuture) {
      var hoy = new Date();
      hoy.setHours(23, 59, 59, 999);
      if (fechaObj > hoy) return false;
    }
    return true;
  }

  /**
   * Alterna entre modo interactivo y entrada manual en el formulario.
   * @param {Object} [opts] - { defaultDate?: string }
   */
  function toggleEntryMode(opts) {
    opts = opts || {};
    var defaultDate = opts.defaultDate || getTodayISO();
    var entry = document.querySelector('input[name="entryType"]:checked');
    var isManual = !!(entry && entry.value === 'manual');

    var interactiveOpts = document.getElementById('interactiveOptions');
    var dateGroup = document.getElementById('dateGroup');
    var dateInput = document.getElementById('consultationDate');
    var dateError = document.getElementById('dateErrorMsg');

    if (interactiveOpts) interactiveOpts.style.display = isManual ? 'none' : 'block';
    if (dateGroup) dateGroup.style.display = isManual ? 'block' : 'none';
    if (dateError) dateError.style.display = 'none';

    if (dateInput) {
      if (isManual) {
        dateInput.removeAttribute('readonly');
        if (!dateInput.value) dateInput.value = defaultDate;
        dateInput.style.backgroundColor = '#111';
        dateInput.style.cursor = 'text';
      } else {
        dateInput.setAttribute('readonly', 'readonly');
        dateInput.value = defaultDate;
        dateInput.style.backgroundColor = '#1a1a1a';
        dateInput.style.cursor = 'not-allowed';
      }
    }
  }

  /**
   * Actualiza botones y avisos según el estado de conexión (online/offline).
   * @param {Object} opts - { btnAiId, offlineAiNoticeId, btnImportId, offlineImportNoticeId }
   */
  function updateNetworkUI(opts) {
    opts = opts || {};
    var online = navigator.onLine;
    var btnAi = opts.btnAiId ? document.getElementById(opts.btnAiId) : null;
    var offlineAiNotice = opts.offlineAiNoticeId ? document.getElementById(opts.offlineAiNoticeId) : null;
    var btnImport = opts.btnImportId ? document.getElementById(opts.btnImportId) : null;
    var offlineImportNotice = opts.offlineImportNoticeId ? document.getElementById(opts.offlineImportNoticeId) : null;

    if (btnAi) {
      btnAi.disabled = !online;
      btnAi.style.opacity = online ? '1' : '0.45';
      btnAi.style.cursor = online ? 'pointer' : 'not-allowed';
    }
    if (offlineAiNotice) {
      offlineAiNotice.style.display = online ? 'none' : 'block';
    }
    if (btnImport) {
      btnImport.disabled = !online;
      btnImport.style.opacity = online ? '1' : '0.5';
      btnImport.style.cursor = online ? 'pointer' : 'not-allowed';
    }
    if (offlineImportNotice) {
      offlineImportNotice.style.display = online ? 'none' : 'block';
    }
  }

  /**
   * Suscribe los eventos 'online' y 'offline' para mantener la UI y el iframe de IA sincronizados.
   */
  function bindNetworkEvents(opts) {
    opts = opts || {};
    global.addEventListener('online', function () {
      updateNetworkUI(opts);
      if (opts.aiFrameId && opts.aiModalUrl) {
        var frame = document.getElementById(opts.aiFrameId);
        if (frame) {
          frame.src = opts.aiModalUrl + '?lang=' + encodeURIComponent(opts.lang || 'es') + '&t=' + Date.now();
        }
      }
      if (typeof opts.onOnline === 'function') opts.onOnline();
    });

    global.addEventListener('offline', function () {
      updateNetworkUI(opts);
      if (typeof opts.onOffline === 'function') opts.onOffline();
    });
  }

  /**
   * Normaliza método y modo para el registro de métricas anónimas.
   */
  function normalizeCastParams(state, eventData) {
    state = state || {};
    eventData = eventData || {};
    var metodo = 'monedas';
    var modo = 'progresivo';

    if (state.entryType === 'manual' || eventData.method === 'manual') {
      metodo = 'manual';
      modo = 'manual';
    } else {
      if (state.method === 'yarrow') metodo = 'varillas';
      if (state.mode === 'final' || eventData.mode === 'final') modo = 'final';
    }
    return { metodo: metodo, modo: modo };
  }

  /**
   * Envía un evento anónimo a Umami si está disponible y hay conexión.
   * @param {string} eventName
   * @param {Object} [props]
   */
  function trackEvent(eventName, props) {
    if (!navigator.onLine || !eventName) return;
    if (global.umami && typeof global.umami.track === 'function') {
      try {
        global.umami.track(eventName, props || {});
      } catch (e) {}
    }
  }

  /**
   * Envía la métrica anónima a /api/log-consulta y registra cast_completed en Umami.
   * @param {Object} opts - { metodo, modo, lang, divinacion? }
   */
  function logConsultationMetric(opts) {
    if (!navigator.onLine) return;
    opts = opts || {};

    trackEvent('cast_completed', {
      oracle: opts.divinacion || 'iching',
      method: opts.metodo || 'monedas',
      mode: opts.modo || 'progresivo',
      lang: opts.lang || 'es'
    });

    var payload = {
      metodo: opts.metodo || 'monedas',
      modo: opts.modo || 'progresivo',
      idioma: opts.lang || 'es'
    };
    if (opts.divinacion) {
      payload.divinacion = opts.divinacion;
    }
    fetch('/api/log-consulta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(function () {});
  }

  /**
   * Oculta el formulario y lanza el iframe del motor (entropía o manual).
   */
  function launchEngineIframe(opts) {
    opts = opts || {};
    var formWrap = document.getElementById(opts.formWrapId || 'formWrap');
    var resultWrap = document.getElementById(opts.resultWrapId || 'resultWrap');
    var simWrap = document.getElementById(opts.simulationWrapId || 'simulationWrap');
    var frame = document.getElementById(opts.frameId);

    if (formWrap) formWrap.style.display = 'none';
    if (resultWrap) resultWrap.style.display = 'none';

    if (frame) {
      var lang = encodeURIComponent(opts.lang || 'es');
      if (opts.entryType === 'manual') {
        frame.src = (opts.manualUrl || '/app/manual-iching.html') + '?lang=' + lang;
      } else {
        frame.src = (opts.entropyUrl || '/app/entropia-iching.html') +
          '?lang=' + lang +
          '&method=' + encodeURIComponent(opts.method || 'coins') +
          '&mode=' + encodeURIComponent(opts.mode || 'progressive');
      }
    }

    if (simWrap) simWrap.style.display = 'block';
  }

  global.ElIChingonUtils = {
    getTodayISO: getTodayISO,
    isValidDateISO: isValidDateISO,
    toggleEntryMode: toggleEntryMode,
    updateNetworkUI: updateNetworkUI,
    bindNetworkEvents: bindNetworkEvents,
    normalizeCastParams: normalizeCastParams,
    logConsultationMetric: logConsultationMetric,
    launchEngineIframe: launchEngineIframe,
    trackEvent: trackEvent
  };
})(window);