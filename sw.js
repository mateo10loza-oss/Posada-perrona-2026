self.addEventListener('install', e => self.skipWaiting());

self.addEventListener('activate', e => 
  e.waitUntil(self.clients.claim())
);

self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => new Response(
        '<h1>Posada Perrona</h1><p>Sin conexión. Vuelve a intentarlo.</p>',
        {headers: {'Content-Type': 'text/html;charset=utf-8'}}
      ))
    );
  }
});
