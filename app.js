const V='crina261231074107',A=["./", "./curva.js?v=261231074107", "./cavalo.js?v=261231074107", "./mundo.js?v=261231074107", "./ambientes.js?v=261231074107", "./som.js?v=261231074107", "./sala.js?v=261231074107", "./perfil.js?v=261231074107", "./telas.js?v=261231074107", "./jogo.js?v=261231074107", "./three.module.js?v=261231074107", "./modelo.json?v=261231074107"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('crina')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put('./',c))}return r}).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
