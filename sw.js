const C='rabi-candy-v3';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','privacy.html','fonts/lalezar.woff','fonts/cairo.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
/* الصفحة نفسها: من النت الأول عشان التحديثات توصل على طول، ولو مفيش نت من الكاش */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const save=res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res};
 if(e.request.mode==='navigate'||e.request.url.endsWith('index.html')){e.respondWith(fetch(e.request).then(save).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(save).catch(()=>caches.match('index.html'))))});
