/* BON HOUSE PWA service worker. Cache the house page and assets requested by its app window. */
const CACHE="bon-house-pwa-v2";
const HOUSE_PATH=new URL("./house.html",self.registration.scope).pathname;

self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{await cache.add(new URL("./house.html?app=house",self.registration.scope))}catch(e){}
  await self.skipWaiting();
 })());
});

self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.indexOf("bon-house-pwa-")===0&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});

self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;

 const isHouseDocument=url.pathname===HOUSE_PATH;
 const isStaticAsset=/\.(?:css|js|mjs|json|webmanifest|png|webp|jpe?g|gif|svg|ico|woff2?|ttf|otf|mp3|ogg|wav|mp4|webm)$/i.test(url.pathname);
 if(!isHouseDocument&&!isStaticAsset)return;

 event.respondWith((async()=>{
  let fromHouse=isHouseDocument;
  if(!fromHouse&&event.clientId){
   try{
    const client=await self.clients.get(event.clientId);
    fromHouse=!!client&&new URL(client.url).pathname===HOUSE_PATH;
   }catch(e){}
  }
  if(!fromHouse)return fetch(request);

  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(request);
   if(response&&response.ok)await cache.put(request,response.clone());
   return response;
  }catch(error){
   const cached=await cache.match(request,{ignoreSearch:true});
   if(cached)return cached;
   if(request.mode==="navigate"){
    const home=await cache.match(new URL("./house.html?app=house",self.registration.scope));
    if(home)return home;
   }
   return Response.error();
  }
 })());
});
