// ── Fabrica de Bun — Service Worker ──────────────────────────────
const CACHE_NAME = 'fabricadebun-v13';

const PRECACHE_URLS = [
  './',
  './index.html',
  './calculator-drojdie.html',
  './cozonac-calculator.html',
  './styles.css',
  './i18n.js',
  './recipe-sheet.js',
  './row-stepper.js',
  './fonts/barlow-semi-condensed-500-latin.woff2',
  './fonts/barlow-semi-condensed-500-latin-ext.woff2',
  './fonts/barlow-semi-condensed-600-latin.woff2',
  './fonts/barlow-semi-condensed-600-latin-ext.woff2',
  './fonts/barlow-semi-condensed-700-latin.woff2',
  './fonts/barlow-semi-condensed-700-latin-ext.woff2',
  './manifest.json',
  './icon.svg',
];

// ── Install: pre-cache core assets ───────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

// ── Activate: clean up old caches ────────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: cache-first for local assets, network-first for HTML ──
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isLocal = url.origin === self.location.origin;
  const isHTML  = event.request.headers.get('accept')?.includes('text/html');

  if (isHTML && isLocal) {
    // Network-first for HTML (always get fresh page content)
    event.respondWith(
      fetch(event.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
  } else {
    // Cache-first for everything else (styles, icons, scripts)
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(res => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          }
          return res;
        });
      })
    );
  }
});
