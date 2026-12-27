const CACHE_NAME = 'financeiro-2027-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Deixa o Firebase e o site sempre buscarem os dados mais recentes da rede
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
