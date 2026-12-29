/* Offline: zuerst das Netz, sonst die letzte Kopie */
const C='saldo-1',F=['./','index.html','stil.css','inhalt.js','saldo.js','spiele.js','app.js','fonts/fredoka.woff2','fonts/nunito.woff2','lib/pdf.min.js','lib/pdf.worker.min.js','lib/mammoth.browser.min.js','lib/jszip.min.js','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('saldo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
