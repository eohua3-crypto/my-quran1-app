/* يحفظ ملفات الكتاب على الجهاز ليفتح بلا إنترنت؛ الصوت يحتاج اتصالًا */
const C='qb-v8';
const CORE=['./','index.html','app.css','live.css','track.js','film.js','app.js','live.js','scenes.js','icons.js','pics.js','img/gallop.webp','timing.js','data.js','data30.js','book3d.js','manifest.webmanifest','icon-192.png','fonts/aq.woff2','fonts/am.woff2','fonts/amb.woff2','fonts/rx.woff2','img/scene.jpg','img/cover_tall.jpg','img/page.jpg','img/page_plain.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
