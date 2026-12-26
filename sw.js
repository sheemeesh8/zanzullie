// Opens without a connection, and brings the app forward when a notification is tapped.
const C='zanzullie-122',F=['./','index.html','web.js','library.js','brain.js','events.js','google-sans-he.woff2','involve.woff2','playfair-it.woff2','frank-he.woff2','words.js','hero.webp','buddy.webp','pot.webp','bush.webp','bush-dry.webp','bush-full.webp','dirt.webp','tile.webp','tile-red.webp','disc.webp','hedge.webp','fire.webp','nunito-800.woff2','qrgen.js','jsqr.js','manifest.webmanifest','icon-192.png','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zanzullie-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('.apk'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}))))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus():clients.openWindow('./')))});
