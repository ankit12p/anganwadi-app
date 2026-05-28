const CACHE_NAME = 'anganwadi-v1';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        '/anganwadi-app/',
        '/anganwadi-app/index.html',
        '/anganwadi-app/app.html',
        '/anganwadi-app/manifest.json',
        '/anganwadi-app/version.json'
      ]);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((resp) => resp || fetch(e.request))
  );
});