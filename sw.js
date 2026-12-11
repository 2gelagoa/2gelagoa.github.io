// Service worker do app: permite instalar, mostra as notificações e abre o app na tela certa.
// As páginas sempre vêm da rede (nada de versão velha em cache).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(function () { return new Response('<p style="font-family:sans-serif;padding:24px">Sem internet. Conecte-se e abra o app de novo.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }));
});

// Notificação enviada pelo app (Firebase Cloud Messaging): {data: {titulo, corpo, aba, tag}}
self.addEventListener('push', function (e) {
  var d = {};
  try { var j = e.data ? e.data.json() : {}; d = j.data || j.notification || j; } catch (x) { d = { corpo: e.data ? e.data.text() : '' }; }
  var op = { body: d.corpo || d.body || '', icon: 'icone-192.png', data: { aba: d.aba || '' } };
  if (d.tag) op.tag = d.tag;
  e.waitUntil(self.registration.showNotification(d.titulo || d.title || '2º GE Lagoa', op));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var aba = (e.notification.data || {}).aba || '';
  var url = self.registration.scope + (aba ? '?aba=' + encodeURIComponent(aba) : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) {
      if ('focus' in lista[i]) { lista[i].postMessage({ tipo: 'abrir', aba: aba }); return lista[i].focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
