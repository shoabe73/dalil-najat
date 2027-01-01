// Raise the version number with every release.
const V='show-me-the-way-1',F=['./','index.html','leaflet.js','leaflet.css','font.css','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('show-me-the-way-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Map tiles are cross-origin and must not be stored here (OpenStreetMap tile policy).
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
