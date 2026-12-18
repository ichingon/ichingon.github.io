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
    { id: 'qing_dynasty1', localized: false },
    { id: 'renshou-pagoda', localized: false },
    { id: 'song-dynasty1', localized: false },
    { id: 'song-dynasty2', localized: false },
    { id: 'strange-loop-iching', localized: false },
    { id: 'suspiria', localized: false },
    { id: 'traje_chingon', localized: false },
    { id: 'woman-avenger1', localized: false },
    { id: 'woman-avenger1', localized: false },
    { id: 'woman-avenger3', localized: false }
  ];

  var DEFAULT_FALLBACK = '/img/iching-cover-poster.jpg';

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

  window.getRandomCoverUrl = function(lang) {
    var supported = ['es', 'en', 'de'];
    var safeLang = supported.indexOf(lang) !== -1 ? lang : 'en';
    var lastId = null;

    try {
      lastId = sessionStorage.getItem('iching_last_poster');
    } catch (e) {}

    var pool = COVER_POSTERS.filter(function(p) { return p.id !== lastId; });
    if (pool.length === 0) pool = COVER_POSTERS;

    var picked = pool[Math.floor(Math.random() * pool.length)];

    try {
      sessionStorage.setItem('iching_last_poster', picked.id);
    } catch (e) {}

    var filename = picked.localized
      ? picked.id + '.' + safeLang + '.jpg'
      : picked.id + '.jpg';

    return '/img/cover-posters/' + filename;
  };

  window.cargarPortadaAleatoriaBase64 = async function(lang, fallbackUrl) {
    var imgPath = window.getRandomCoverUrl(lang);
    var data = await window.cargarImagenBase64(imgPath);
    if (!data) {
      data = await window.cargarImagenBase64(fallbackUrl || DEFAULT_FALLBACK);
    }
    return data;
  };
})();