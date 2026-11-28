const CACHE_NAME = 'last-shelter-v2';
const APP_FILES = [
  './',
  './index.html',
  './styles.css',
  './engine.js',
  './narrative_data.js',
  './app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './desain/segmen 1.png',
  './desain/segmen 2.png',
  './desain/segmen 3.png',
  './desain/segmen 4.png',
  './desain/segmen 5.png',
  './desain/segmen 6.png',
  './desain/segmen 7.png',
  './desain/segmen 8.png',
  './desain/segmen 9.png',
  './desain/segmen 10.png',
  './desain/karakter/daniel.png',
  './desain/karakter/samuel.png',
  './desain/karakter/marcus.png',
  './desain/karakter/ethan.png',
  './desain/karakter/maya.png',
  './desain/karakter/elena.png',
  './desain/karakter/victor.png',
  './desain/karakter/noah.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && new URL(event.request.url).origin === self.location.origin) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
