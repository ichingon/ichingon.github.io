const CACHE_NAME = 'elichingon-v18';

const CORE_ASSETS = [
  '/',
  '/en/',
  '/de/',

  // Orquestador general (consulta-oraculo) en los 3 idiomas
  '/consulta-oraculo/',
  '/en/oracle-consultation/',
  '/de/orakel-konsultation/',

  // Orquestador I Ching clásico (consulta-iching) en los 3 idiomas
  '/consulta-iching/',
  '/en/iching-consultation/',
  '/de/iging-befragung/',

  // Orquestador Objetos Perdidos (objetos-perdidos) en los 3 idiomas
  '/objetos-perdidos/',
  '/en/lost-objects/',
  '/de/verlorene-objekte/',

  // Índices de hexagramas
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
  '/de/hexagramme/erweiterte-korrespondenztabelle-des-i-ging/',

  // Módulos offline, librerías PDF locales y tutoriales
  '/app/entropia-iching.html',
  '/app/manual-iching.html',
  '/app/tutorial-iching-modal.html',
  '/app/tutorial-objeto-perdido-modal.html',
  '/app/lib/najia-core.bundle.js',
  '/app/lib/pdfmake.min.js',
  '/app/lib/vfs_fonts.js',
  '/app/lib/cover-posters.js',

  // Iconos, datos JSON, fuente PDF e imágenes
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',
  '/data/hexagramas.es.json',
  '/data/hexagramas.en.json',
  '/data/hexagramas.de.json',
  '/data/iching-font.b64',
  '/img/iching-cover-poster.jpg',
  '/img/dailingna-hexagrama33.jpg',
  '/video/dailingna-hexagram33.webp'
];

let precacheRunId = 0;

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

function isOfflineScopePath(pathname) {
  const path = pathname.toLowerCase();
  if (/^\/(en|de)?\/?$/.test(path)) return true;
  if (/(^|\/)(consulta-iching|iching-consultation|iging-befragung|objetos-perdidos|lost-objects|verlorene-objekte|consulta-oraculo|oracle-consultation|orakel-befragung)(\/|$)/.test(path)) return true;
  if (/(^|\/)(hexagramas|hexagrams|hexagramme|tablas|tables|tabellen)(\/|$)/.test(path)) return true;
  if (path.startsWith('/app/') || path.startsWith('/data/')) return true;
  return false;
}

function extractPageAssets(html) {
  const discovered = new Set();
  const regex = /(?:href|src)=["']([^"'#]+)["']/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith('data:') || raw.startsWith('mailto:') || raw.startsWith('javascript:')) {
      continue;
    }
    try {
      const resolved = new URL(raw, self.location.origin);
      if (
        resolved.origin === self.location.origin &&
        /\.(?:css|js|woff2?|ttf|png|jpe?g|webp|svg|ico)$/i.test(resolved.pathname)
      ) {
        discovered.add(resolved.pathname);
      }
    } catch (_) {}
  }
  return Array.from(discovered);
}

async function notifyClients(payload) {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const client of clients) {
    client.postMessage(payload);
  }
}

async function runPrecache(cleanFirst = false) {
  const currentRun = ++precacheRunId;

  if (cleanFirst) {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('elichingon-')).map((k) => caches.delete(k)));
  }

  if (currentRun !== precacheRunId) return;

  const cache = await caches.open(CACHE_NAME);
  const hexUrls = buildHexagramUrls();
  const themeAssetSet = new Set();
  let total = CORE_ASSETS.length + hexUrls.length;
  let done = 0;
  const batchSize = 8;

  await notifyClients({ type: 'PRECACHE_PROGRESS', done, total });

  // 1. Descargar rutas principales y extraer CSS, JS, fuentes e imágenes del tema
  for (let i = 0; i < CORE_ASSETS.length; i += batchSize) {
    if (currentRun !== precacheRunId) return;
    const batch = CORE_ASSETS.slice(i, i + batchSize);
    await Promise.allSettled(
      batch.map(async (url) => {
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (res && res.ok && currentRun === precacheRunId) {
            const contentType = res.headers.get('content-type') || '';
            if (contentType.includes('text/html')) {
              const htmlText = await res.clone().text();
              for (const assetUrl of extractPageAssets(htmlText)) {
                themeAssetSet.add(assetUrl);
              }
            }
            await cache.put(url, res);
          }
        } finally {
          done++;
        }
      })
    );
    if (currentRun !== precacheRunId) return;
    await notifyClients({ type: 'PRECACHE_PROGRESS', done, total });
  }

  // 2. Descargar assets del tema descubiertos + los 192 hexagramas
  const remainingUrls = [...Array.from(themeAssetSet), ...hexUrls];
  total = done + remainingUrls.length;
  await notifyClients({ type: 'PRECACHE_PROGRESS', done, total });

  for (let i = 0; i < remainingUrls.length; i += batchSize) {
    if (currentRun !== precacheRunId) return;
    const batch = remainingUrls.slice(i, i + batchSize);
    await Promise.allSettled(
      batch.map(async (url) => {
        try {
          const existing = await cache.match(url, { ignoreSearch: true });
          if (!existing) {
            const res = await fetch(url, { cache: 'no-store' });
            if (res && res.ok && currentRun === precacheRunId) {
              await cache.put(url, res);
            }
          }
        } finally {
          done++;
        }
      })
    );
    if (currentRun !== precacheRunId) return;
    await notifyClients({ type: 'PRECACHE_PROGRESS', done, total });
  }

  if (currentRun === precacheRunId) {
    await notifyClients({ type: 'PRECACHE_COMPLETE', done, total });
  }
}

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const oldKeys = keys.filter((k) => k.startsWith('elichingon-') && k !== CACHE_NAME);
      await self.clients.claim();

      if (oldKeys.length > 0) {
        await runPrecache(false);
        await Promise.all(oldKeys.map((k) => caches.delete(k)));
      }
    })()
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'START_PRECACHE') {
    event.waitUntil(runPrecache(true));
  } else if (data.type === 'CLEAR_CACHE') {
    precacheRunId++; // Cancela cualquier descarga en curso
    event.waitUntil(
      (async () => {
        const keys = await caches.keys();
        await Promise.all(
          keys.filter((k) => k.startsWith('elichingon-')).map((k) => caches.delete(k))
        );
        await notifyClients({ type: 'CACHE_CLEARED' });
      })()
    );
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // No cachear flujos multimedia pesados
  if (/\.(?:mp4|webm|ogg|mp3|wav)$/i.test(url.pathname)) {
    return;
  }

  event.respondWith(
    (async () => {
      const isOfflineEnabled = await caches.has(CACHE_NAME);
      if (!isOfflineEnabled) {
        return fetch(request);
      }

      if (request.mode === 'navigate' || request.destination === 'iframe' || url.pathname.endsWith('.html')) {
        try {
          const res = await fetch(request);
          if (res && res.status === 200 && isOfflineScopePath(url.pathname)) {
            const copy = res.clone();
            const cache = await caches.open(CACHE_NAME);
            await cache.put(url.pathname, copy);
          }
          return res;
        } catch {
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
            new Response('Sin conexión: esta vista no forma parte del paquete offline.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            })
          );
        }
      }

      // Cache-First aislado a la versión actual: nunca sirve JS de cachés viejas
      const currentCache = await caches.open(CACHE_NAME);
      const cached = await currentCache.match(request, { ignoreSearch: true });
      if (cached) {
        return cached;
      }

      try {
        const res = await fetch(request);
        if (res && res.status === 200 && /\.(?:css|js|woff2?|ttf|json|b64|png|jpe?g|webp|svg|ico)$/i.test(url.pathname)) {
          const copy = res.clone();
          const cache = await caches.open(CACHE_NAME);
          await cache.put(url.pathname, copy);
        }
        return res;
      } catch {
        if (url.pathname.endsWith('.css')) {
          const cache = await caches.open(CACHE_NAME);
          const keys = await cache.keys();
          const fallbackCss = keys.find((req) => new URL(req.url).pathname.endsWith('.css'));
          if (fallbackCss) return cache.match(fallbackCss);
        }
        return Response.error();
      }
    })()
  );
});
