const CACHE_NAME = 'elichingon-v8';

const CORE_ASSETS = [
  '/',
  '/consulta-iching/',
  '/hexagramas/',
  '/en/hexagrams/',
  '/de/hexagramme/',

  // Tabla 1 (Buscador 8x8) en los 3 idiomas
  '/hexagramas/buscador-hexagramas-i-ching/',
  '/en/hexagrams/i-ching-lookup-chart/',
  '/de/hexagramme/i-ging-nachschlagetabelle/',

  // Tabla 2 (Secuencia Rey Wen / Correspondencias) en los 3 idiomas
  '/hexagramas/tabla-avanzada-correspondencias-i-ching/',
  '/en/hexagrams/advanced-i-ching-correspondence-table/',
  '/de/hexagramme/erweitere-korrespondenztabelle-des-i-ging/',

  // Iconos, datos JSON, fuente PDF, módulos locales y animación
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',
  '/data/hexagramas.es.json',
  '/data/hexagramas.en.json',
  '/data/hexagramas.de.json',
  '/data/iching-font.b64',
  '/app/entropia-iching.html',
  '/app/manual-iching.html',
  '/app/tutorial-iching-modal.html',
  '/app/lib/najia-core.bundle.js',
  '/video/dailingna-hexagram33.webp'
];

function buildHexagramUrls() {
  const bases = ['/hexagramas', '/en/hexagrams', '/de/hexagramme'];
  const urls = [];
  for (const base of bases) {
    for (let i = 1; i <= 64; i++) {
      const num = String(i).padStart(2, '0');
      urls.push(`${base}/hex${num}/`);
    }
  }
  return urls;
}

async function precacheHexagrams() {
  const cache = await caches.open(CACHE_NAME);
  const urls = buildHexagramUrls();
  const batchSize = 8;

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    await Promise.allSettled(
      batch.map(async (url) => {
        const cached = await cache.match(url);
        if (!cached) {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        }
      })
    );
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      let cachedCount = 0;
      await Promise.allSettled(
        CORE_ASSETS.map(async (url) => {
          const res = await fetch(url);
          if (res.ok) {
            await cache.put(url, res);
            cachedCount++;
          }
        })
      );
      if (cachedCount > 0) {
        self.skipWaiting();
      }
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const entries = await cache.keys();
      if (entries.length > 0) {
        const keys = await caches.keys();
        await Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        );
      }
      await self.clients.claim();
      await precacheHexagrams();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(url.pathname, copy));
          }
          return res;
        })
        .catch(async () => {
          const altPath = url.pathname.endsWith('/')
            ? url.pathname.slice(0, -1)
            : `${url.pathname}/`;
          const cached =
            (await caches.match(request, { ignoreSearch: true })) ||
            (await caches.match(url.pathname)) ||
            (await caches.match(altPath)) ||
            (await caches.match('/'));
          return (
            cached ||
            new Response('Modo sin conexión: abre esta vista una vez con conexión para guardarla.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            })
          );
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});