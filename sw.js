// The Treehouse offline cache. The version changes whenever the app changes.
const V='th-8b33a2b1fb',SIZE=19233570,FILES=['manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
const post=async m=>{for(const c of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))c.postMessage(m);};
async function page(){const r=await fetch('index.html',{cache:'reload'});if(!r.ok||r.redirected)throw new Error('bad index');
  const rd=r.body.getReader(),parts=[];let got=0,last=0;post({t:'progress',p:0});
  for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;const p=Math.min(.99,got/SIZE);if(p-last>=.02){last=p;post({t:'progress',p});}}
  return new Response(new Blob(parts,{type:'text/html'}),{headers:{'Content-Type':'text/html; charset=utf-8'}});}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.put('index.html',await page());
  for(const f of FILES){const r=await fetch(f,{cache:'reload'});if(!r.ok||r.redirected)throw new Error('bad '+f);await c.put(f,r);}
  await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim();post({t:'ready',v:V});})());});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(V);
    if(q.mode==='navigate')return (await c.match('index.html'))||fetch(q);
    return (await c.match(q,{ignoreSearch:true}))||fetch(q);})());});
