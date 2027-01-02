// My MB Call — service worker: notificação de presença + cache versionado
// dos modelos MediaPipe (FaceMesh/segmentação) para funcionar offline
// depois da 1ª vez. Não cacheia a chamada.
const FX_CACHE = 'mb-fx-modelos-v933';
self.addEventListener('install', (event) => { self.skipWaiting(); });
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k.startsWith('mb-fx-modelos-') && k !== FX_CACHE).map((k) => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  const ehModelo = url.includes('cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619/') ||
                   url.includes('cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/');
  if (!ehModelo) return; // resto: rede normal, sem interceptar a chamada
  event.respondWith(caches.open(FX_CACHE).then(async (cache) => {
    const hit = await cache.match(event.request);
    if (hit) return hit;
    const resp = await fetch(event.request);
    if (resp && (resp.ok || resp.type === 'opaque')) cache.put(event.request, resp.clone());
    return resp;
  }));
});
self.addEventListener('push', (event) => {
  let data = { title: 'My MB Call 🤎', body: 'Alguém entrou na nossa sala.', url: './' };
  try { if (event.data) data = Object.assign(data, event.data.json()); } catch (e) {}
  event.waitUntil(self.registration.showNotification(data.title, {
    body: data.body, tag: 'my-mb-call-presenca', renotify: true,
    icon: 'icon-192.png', badge: 'icon-192.png', data: { url: data.url },
  }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
