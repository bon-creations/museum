/* BON HOUSE PWA service worker. Caches the house app and its same-origin assets. */
const CACHE="bon-house-pwa-v1";
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{const c=await caches.open(CACHE);try{await c.add(new URL("./house.html?app=house",self.registration.scope))}catch(e){}await self.skipWaiting()})());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.indexOf("bon-house-pwa-")===0&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})());
});
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET")return;
 const u=new URL(req.url);if(u.origin!==self.location.origin)return;
 const isHouse=u.pathname.endsWith("/house.html")||u.pathname.includes("/icons/house-niko-")||/\/(houseonly|bonhouse_[^/]+|bonroom_life|bonlight|ohmenu|ohalbum|ohreform|koneta|stamp|museum|bgm|a11y)\.(js|css)$/.test(u.pathname)||/\.(png|webp|jpg)$/.test(u.pathname);
 if(!isHouse)return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(req);if(res&&res.ok)c.put(req,res.clone());return res}catch(e){const hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;if(req.mode==="navigate")return (await c.match(new URL("./house.html?app=house",self.registration.scope)))||Response.error();return Response.error()}})());
});
