const CACHE="atlas-treino-v10-imagens";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon.svg","./assets/abductor.webp","./assets/calf_stand.webp","./assets/chest_press.webp","./assets/curl.webp","./assets/extension.webp","./assets/facepull.webp","./assets/ham_curl.webp","./assets/hip_thrust.webp","./assets/incline_press.webp","./assets/kickback.webp","./assets/lateral.webp","./assets/legpress.webp","./assets/pulldown.webp","./assets/rdl.webp","./assets/reverse_fly.webp","./assets/row_chest.webp","./assets/row_low.webp","./assets/seated_calf.webp","./assets/shoulder_press.webp","./assets/stepup.webp","./assets/triceps_machine.webp","./assets/triceps_rope.webp","./assets/foto-flexao.webp","./assets/foto-externa.webp","./assets/foto-ponte.webp","./assets/foto-barra.webp","./assets/foto-australiana.webp","./assets/foto-prancha.webp","./assets/foto-afundo.webp","./assets/foto-crucifixo.webp","./assets/foto-abdominal.webp","./assets/foto-roscaapoio.webp","./assets/foto-martelo.webp","./assets/foto-abdominalsolo.webp"];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(request,{cache:"no-store"});
      if(response.ok){const cache=await caches.open(CACHE);await cache.put(request,response.clone());}
      return response;
    }catch{
      const cached=await caches.match(request);
      if(cached)return cached;
      return Response.error();
    }
  })());
});