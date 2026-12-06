const SHELL='gc-shell-v29', AUDIO='gc-audio-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','katex/katex.min.css','katex/katex.min.js','katex/auto-render.min.js','d/keys.json','d/audio.bin','d/words.a1.bin','d/words.a2.bin','d/words.b1.bin','d/words.b2.bin','d/words.zh.bin','d/words.ru.bin','d/words.es.bin','d/words.de.bin','d/words.fr.bin','d/words.ar.bin','d/words.fa.bin','d/words.ja.bin','d/math.az.bin','d/math.en.bin','d/math.ru.bin','d/olymp.az.bin','d/olymp.en.bin','d/olymp.ru.bin','oyun/','oyun/index.html','oyun/bank.js','oyun/catalog.js','oyun/game.js','oyun/img/guce.webp','oyun/img/qirat.webp','oyun/img/durat.webp','seher/','seher/index.html','seher/game.js','seher/lessons.js','seher/three.module.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-store'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin) return;
  if(url.pathname.includes('/app/a/')){ e.respondWith(caches.open(AUDIO).then(c=>c.match(url.pathname)).then(hit=>hit||fetch(e.request))); return; }
  if(e.request.mode==='navigate'||url.pathname.includes('/app/d/')){
    e.respondWith(fetch(e.request.mode==='navigate'?url.href:e.request.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(SHELL).then(c=>c.put(url.pathname===location.pathname?e.request:url.pathname,cp))}return r}).catch(()=>caches.match(url.pathname).then(r=>r||caches.match(e.request)).then(r=>r||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
