const CACHE="vectorstudio-v1";
const CORE=["./","./index.html","./manifest.json"];
const WASM=["https://unpkg.com/@resvg/resvg-wasm@2.6.2/index_bg.js","https://unpkg.com/@resvg/resvg-wasm@2.6.2/index_bg.wasm"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).then(()=>Promise.allSettled(WASM.map(u=>c.add(u))))));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&e.request.method==="GET"){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return res;}).catch(()=>caches.match("./index.html"))));});