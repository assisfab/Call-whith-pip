// My MB Call — service worker mínimo só para notificação de presença.
// Não cacheia a chamada; clique na notificação abre/foca a sala.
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
