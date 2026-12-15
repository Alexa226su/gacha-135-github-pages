// Offline support: serve the app from cache when there's no connection.
const C='gacha135-v7-6-2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname==='api.trello.com'||/\.(mp4|webm|mov)$/i.test(u.pathname))return;
  // app files: network first so updates show up, cache as backup
  if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));return;}
  // fonts and icons: cache first
  if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.hostname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request,{cache:'no-store'}).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n;})));}
});
