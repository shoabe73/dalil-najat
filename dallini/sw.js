// The app moved to ../show-me-the-way/. This file drops the old offline copy and forwards to the new address.
const TO=new URL('../show-me-the-way/',self.registration.scope).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('dallini-'))await caches.delete(k);
  await self.clients.claim();
  // Not awaited: a navigation waits for this worker to finish activating.
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate(TO).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(Response.redirect(TO))});
