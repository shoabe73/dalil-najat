// Raise the version number with every release.
const V='show-me-the-way-5',F=['./','index.html','leaflet.js','protomaps-leaflet.js','pmtiles.js','leaflet.css','font.css','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Pages from before version 3 cannot refresh themselves, so this reloads them once.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith('show-me-the-way-')&&x!==V);
  await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
  if(old.some(x=>+x.slice(16)<3))for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
// Map tiles are cross-origin and must not be stored here (OpenStreetMap tile policy).
// Downloaded area maps live in their own offmap-* caches, which the page manages.
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
