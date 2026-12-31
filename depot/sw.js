const CACHE = 'tf-depot-shell-v5';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith('tf-depot-shell-') && k !== CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (
    url.hostname === 'api.github.com' ||
    event.request.method !== 'GET' ||
    event.request.headers.has('range') ||
    /\.(mp4|mov|webm|mkv|mp3|wav|m4a)$/i.test(url.pathname)
  ) {
    return;
  }
  event.respondWith(
    fetch(event.request, { cache: 'no-store' }).then(resp => {
      if (resp && resp.status === 200 && url.origin === self.location.origin) {
        const clone = resp.clone();
        caches.open(CACHE).then(c => c.put(event.request, clone)).catch(() => {});
      }
      return resp;
    }).catch(() => caches.match(event.request))
  );
});
