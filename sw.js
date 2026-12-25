// The Treehouse offline cache. Version changes whenever the app changes.
const V='th-8dc57df13a',FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  for(const f of FILES){const r=await fetch(f,{cache:'reload'});if(!r.ok||r.redirected)throw new Error('bad '+f);await c.put(f,r);}
  self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(V);
    if(q.mode==='navigate')return (await c.match('index.html'))||fetch(q);
    return (await c.match(q,{ignoreSearch:true}))||fetch(q);})());});
