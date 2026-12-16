const CACHE="bilim-sari-v2-1";
const OLD_CACHES=["bilim-sari-v1","bilim-sari-v1-1","bilim-sari-v2"];
const CORE=["./","./index.html","./styles.css","./app.js","./advanced.js","./manifest.webmanifest","./icons/icon.svg","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const name of OLD_CACHES)await caches.delete(name);await self.clients.claim();})()));
self.addEventListener("fetch",event=>{if(event.request.method!=="GET")return;const url=new URL(event.request.url);if(url.origin!==self.location.origin)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(event.request);if(cached)return cached;try{const response=await fetch(event.request);if(response.ok)await cache.put(event.request,response.clone());return response;}catch(e){if(event.request.mode==="navigate")return(await cache.match("./index.html"))||Response.error();return Response.error();}})());});
