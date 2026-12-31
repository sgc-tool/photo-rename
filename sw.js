// 電波があれば新しいものを使い、なければ保存してあるものを使う
const C='photo-rename',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
const big=e.request.url.endsWith('heic-1.6.7.js')&&caches.match(e.request);
e.respondWith(Promise.resolve(big).then(m=>m||(e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request))).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
