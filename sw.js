// Service worker mínimo: permite instalar o app; as páginas sempre vêm da rede (nada de versão velha em cache).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(function () { return new Response('<p style="font-family:sans-serif;padding:24px">Sem internet. Conecte-se e abra o app de novo.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }));
});
