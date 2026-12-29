const CACHE='sinuca-open-v13-hud-reference';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./table-emerald.png',...Array.from({length:16},(_,i)=>`./ball-${i}.png`),...Array.from({length:6},(_,i)=>`./cue-${i+1}.png`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sinuca-open-')&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{if(r.ok){let cp=r.clone();caches.open(CACHE).then(x=>x.put(e.request,cp))}return r}).catch(()=>caches.match('./index.html'))))});
