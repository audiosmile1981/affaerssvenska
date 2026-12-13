const C="affsv-v5";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png","apple-touch-icon.png","fb.js"])))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
self.addEventListener("push",e=>{let j={};try{j=e.data?e.data.json():{}}catch(x){}
 const n=j.notification||{},d=j.data||{};
 e.waitUntil(self.registration.showNotification(n.title||d.title||"Affärssvenska",{body:n.body||d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:"daily"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus" in c)return c.focus()}return self.clients.openWindow("./")}))});
