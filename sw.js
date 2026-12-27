// Offline app shell: cache-first, filled on first load. Bump CACHE when you redeploy.
const CACHE='lifeedit-v20';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const u=new URL(r.url),page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
const net=()=>fetch(r).then(n=>{const c=n.clone();caches.open(CACHE).then(x=>x.put(r,c));return n});
e.respondWith(page?net().catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))):caches.match(r).then(h=>h||net().catch(()=>caches.match('index.html'))))});
