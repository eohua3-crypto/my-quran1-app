/* يحفظ ملفات الكتاب على الجهاز ليفتح بلا إنترنت؛ الصوت يحتاج اتصالًا */
const C='qb-v2';
const CORE=['./','index.html','app.css','app.js','data.js','manifest.webmanifest','icon-192.png','img/scene.jpg','img/cover_tall.jpg','img/page.jpg','img/page_plain.jpg','img/finger.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
