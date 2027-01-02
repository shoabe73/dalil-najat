// Raise the version number with every release.
const V='trial-1',F=['./','index.html','manifest.webmanifest','icon2-180.png','icon2-192.png','icon2-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith('trial-')&&x!==V);
  await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
