const APP='gpxvtt-app-v1',TILES='gpxvtt-tuiles';
const SHELL=['./','index.html','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const isTile=u=>/tile\.openstreetmap\.org|tile\.opentopomap\.org|data\.geopf\.fr\/wmts/.test(u);
self.addEventListener('fetch',e=>{
  const u=e.request.url;if(e.request.method!=='GET')return;
  if(isTile(u)){e.respondWith(caches.open(TILES).then(c=>c.match(u)).then(r=>r||fetch(e.request)));return;}
  if(u.startsWith(self.location.origin)||u.includes('cdnjs.cloudflare.com/ajax/libs/leaflet')){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(APP).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  }
});
