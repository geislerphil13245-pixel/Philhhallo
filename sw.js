const C='schocken-10',F=['./', 'alegreya-sans-latin-500-normal.woff2', 'alegreya-sans-latin-800-normal.woff2', 'grenze-gotisch-latin-700-normal.woff2', 'icon-180.png', 'icon-512.png', 'index.html', 'manifest.webmanifest', 'three.min.js'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
