// Sic Mundus offline engine. Change the version number below whenever you update your files.
const V="sic-mundus-v2";
const FILES=["./","./index.html","./manifest.json","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const r=e.request;
 if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.status===200){const copy=res.clone();caches.open(V).then(c=>c.put(r,copy)).catch(()=>{})}return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return net.then(res=>res||(r.mode==="navigate"?caches.match("./index.html"):Response.error()));
 }));
});
