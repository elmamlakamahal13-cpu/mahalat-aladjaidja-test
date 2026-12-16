/* محلات العجائجة - Service Worker */
const CACHE_NAME = 'mahalat-aladjaidja-shell-v1';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './app-192.png', './app-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('mahalat-aladjaidja-') && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // لا نخزّن طلبات Firebase أو Cloudinary أو أي API؛ تبقى بيانات المحلات مباشرة وحديثة.
  if (url.pathname.includes('/__/') || url.hostname.includes('firebase') || url.hostname.includes('cloudinary')) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('./index.html', response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match('./index.html')) || (await caches.match('./'));
      }
    })());
    return;
  }

  if (['/app-192.png','/app-512.png','/apple-touch-icon.png','/app-96.png','/app-144.png'].some(p => url.pathname.endsWith(p))) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response && response.ok) (await caches.open(CACHE_NAME)).put(request, response.clone());
      return response;
    })());
  }
});
