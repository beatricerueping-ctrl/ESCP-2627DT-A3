/* Shelf Life service worker: keeps the app's own HTML, CSS and JavaScript on the
   device so staff can reopen the app and log products without a connection.

   Paths are relative to this file, so the same worker runs at the site root
   (local server) and under the GitHub Pages repository path (/ESCP-2627DT-A3/).
   Product records and photos are NOT stored here; app.js keeps them in localStorage. */
const CACHE = 'shelf-life-app-v1';
const SCOPE = new URL('./', self.location).href;
// Every same-origin file index.html loads. tests/server.test.js checks this list against index.html.
const APP_FILES = [
  './',
  'index.html',
  'style.css',
  'leaflet.min.css',
  'geo.js',
  'camera.js',
  'discount-codes.js',
  'privacy.js',
  'app.js',
  'offline.js',
  'manifest.webmanifest',
  'icon.svg'
];
// How long an online request may take before the cached copy is used instead.
const NETWORK_TIMEOUT_MS = 4000;
// Third-party fonts and the map library are optional; fail them quickly on a poor connection.
const OPTIONAL_TIMEOUT_MS = 3000;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 'reload' bypasses the HTTP cache, so a new deployment is stored, not a stale copy.
    await cache.addAll(APP_FILES.map(file => new Request(new URL(file, SCOPE), { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('shelf-life-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(value => { clearTimeout(timer); resolve(value); }, error => { clearTimeout(timer); reject(error); });
  });
}

// Network first, so every online visit picks up the latest deployment and refreshes
// the stored copy; the stored copy is used when the network fails or is too slow.
async function appFile(request) {
  const cache = await caches.open(CACHE);
  const network = fetch(request, { cache: 'no-cache' }).then(response => {
    if (response.ok && response.type === 'basic') cache.put(request, response.clone()).catch(() => {});
    return response;
  });
  try {
    return await withTimeout(network, NETWORK_TIMEOUT_MS);
  } catch {
    const cached = await cache.match(request, { ignoreSearch: true })
      || (request.mode === 'navigate' ? await cache.match(new URL('./', SCOPE).href) : undefined);
    if (cached) return cached;
    return network; // Nothing stored yet: wait for the network after all.
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (url.href.startsWith(SCOPE) && !url.pathname.includes('/api/')) event.respondWith(appFile(request));
    return;
  }
  if (['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'].includes(url.hostname)) {
    event.respondWith(withTimeout(fetch(request), OPTIONAL_TIMEOUT_MS).catch(() => Response.error()));
  }
});
