// Rede primeiro (atualiza sozinho); sem rede, usa a cópia guardada
const CACHE='open-world-3.1.0';
const BASE=['./','index.html','firebase-config.js','nuvem.js','manifest.json','icon3-192.png','icon3-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
const CDN=['cdnjs.cloudflare.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('open-world-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&!CDN.includes(u.hostname)))return;
 e.respondWith(fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:{}).then(r=>{if(r.ok||r.type==='opaque'){const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
