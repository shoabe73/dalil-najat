// Raise the version number with every release.
const V='najat-32',F=['./','index.html','manifest.webmanifest','icon2-180.png','icon2-192.png','icon2-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Pages from before version 26 cannot refresh themselves, so this reloads them once.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith('najat-')&&x!==V);
  await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
  if(old.some(x=>+x.slice(6)<26))for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
