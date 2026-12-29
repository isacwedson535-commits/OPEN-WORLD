self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate')
    e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8">Sem internet. Conecte-se e tente de novo.', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
