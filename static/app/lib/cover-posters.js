(function() {
  var COVER_POSTERS = [
    { id: '3coins', localized: false },
    { id: 'against-drunken-cat-paws', localized: false },
    { id: 'babbage-computer', localized: false },
    { id: 'chinese_lady_seated', localized: false },
    { id: 'daughter-of-dragon', localized: false },
    { id: 'el-hexagrama11-de-el-ichingon', localized: false },
    { id: 'el-ichingon-art-deco-poster', localized: false },
    { id: 'hex05', localized: false },
    { id: 'hex08', localized: false },
    { id: 'hex12', localized: false },
    { id: 'iching-as-mirror', localized: false },
    { id: 'marvelous-chinese-oracle', localized: true },
    { id: 'monkey-mind', localized: false },
    { id: 'moonlight', localized: false },
    { id: 'oraculo-binario', localized: true },
    { id: 'qing_dynasty1', localized: false },
    { id: 'renshou-pagoda', localized: false },
    { id: 'song-dynasty1', localized: false },
    { id: 'song-dynasty2', localized: false },
    { id: 'strange-loop-iching', localized: false },
    { id: 'suspiria', localized: false },
    { id: 'traje_chingon', localized: false },
    { id: 'woman-avenger1', localized: false },
    { id: 'woman-avenger2', localized: false },
    { id: 'woman-avenger3', localized: false }
  ];

  var DEFAULT_FALLBACK = '/img/iching-cover-poster.jpg';

  function hashFNV1a(str) {
    var hash = 2166136261;
    for (var i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function buildCoverSeed(seedData) {
    if (!seedData) return '';
    if (typeof seedData === 'string') return seedData.trim();

    var linesStr = Array.isArray(seedData.lines)
      ? seedData.lines.join('')
      : String(seedData.lines || '');

    return [
      String(seedData.date || '').trim(),
      String(seedData.name || '').trim(),
      String(seedData.title || '').trim(),
      String(seedData.context || '').trim(),
      linesStr.trim()
    ].join('|');
  }

  window.cargarImagenBase64 = function(url) {
    return fetch(url)
      .then(function(res) {
        if (!res.ok) throw new Error('Status ' + res.status);
        return res.blob();
      })
      .then(function(blob) {
        return new Promise(function(resolve) {
          var reader = new FileReader();
          reader.onloadend = function() { resolve(reader.result); };
          reader.onerror = function() { resolve(null); };
          reader.readAsDataURL(blob);
        });
      })
      .catch(function(err) {
        console.warn('Imagen no disponible para el PDF:', url, err);
        return null;
      });
  };

  window.getCoverUrl = function(lang, seedData) {
    var supported = ['es', 'en', 'de'];
    var safeLang = supported.indexOf(lang) !== -1 ? lang : 'en';
    var seed = buildCoverSeed(seedData);
    var picked;

    if (seed) {
      var index = hashFNV1a(seed) % COVER_POSTERS.length;
      picked = COVER_POSTERS[index];
    } else {
      picked = COVER_POSTERS[Math.floor(Math.random() * COVER_POSTERS.length)];
    }

    var filename = picked.localized
      ? picked.id + '.' + safeLang + '.jpg'
      : picked.id + '.jpg';

    return '/img/cover-posters/' + filename;
  };

  window.cargarPortadaBase64 = async function(lang, seedData, fallbackUrl) {
    var imgPath = window.getCoverUrl(lang, seedData);
    var data = await window.cargarImagenBase64(imgPath);
    if (!data) {
      data = await window.cargarImagenBase64(fallbackUrl || DEFAULT_FALLBACK);
    }
    return data;
  };
})();