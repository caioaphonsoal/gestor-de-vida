const C="gestor-v1";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const net=new Promise((res,rej)=>{const t=setTimeout(()=>rej("timeout"),4000);
  fetch(e.request).then(r=>{clearTimeout(t);if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}res(r)},err=>{clearTimeout(t);rej(err)})});
 e.respondWith(net.catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
