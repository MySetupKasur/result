const C='sa-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-app-compat.min.js','https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-auth-compat.min.js','https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/firebase-firestore-compat.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||u.pathname.endsWith('.apk')||(u.origin!==location.origin&&u.hostname!=='cdnjs.cloudflare.com'))return;
const key=r.mode==='navigate'?'./':r;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key);
const net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(key,x.clone());return x});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
