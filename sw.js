// Документация керна — офлайн-кэш. Версия меняется при каждой сборке.
const V='kern-f8cd90a149';
const FILES=['./', 'index.html', 'xlsx-style.bundle.js', 'fonts.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/133bced69bb5.woff2', 'fonts/3cfec04e56ab.woff2', 'fonts/b3908b518ee9.woff2', 'fonts/4f52d6254755.woff2', 'fonts/82b5af4b0690.woff2', 'fonts/8739727e3c0b.woff2', 'fonts/47704459e462.woff2', 'fonts/79f19b4dfb82.woff2', 'fonts/93cdc0746f75.woff2', 'fonts/b576192ef398.woff2', 'fonts/aaa351bc6479.woff2', 'fonts/f60870fcb2a3.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 // страница: сеть, если есть (свежая версия), иначе кэш; остальное: кэш, иначе сеть
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
