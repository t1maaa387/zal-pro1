const CACHE='zal-v7', assets=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys()) if(/^zal-v[1-6]$/.test(key)) await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 if(r.mode==='navigate'){
 try{
 const res=await fetch(r,{cache:'no-store'});
 if(res.ok){await c.put('./index.html',res.clone()).catch(()=>{});return res}
 return await c.match('./index.html')||res;
 }catch{return await c.match('./index.html')||Response.error()}
 }
 return await c.match(r)||fetch(r);
 })());
});
