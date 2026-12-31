const V='crina261231090806',A=["./", "./curva.js?v=261231090806", "./cavalo.js?v=261231090806", "./mundo.js?v=261231090806", "./cenarios.js?v=261231090806", "./ambientes.js?v=261231090806", "./som.js?v=261231090806", "./sala.js?v=261231090806", "./perfil.js?v=261231090806", "./viagem.js?v=261231090806", "./telas.js?v=261231090806", "./jogo.js?v=261231090806", "./three.module.js?v=261231090806", "./modelo.json?v=261231090806", "./cenarios.json?v=261231090806"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('crina')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put('./',c))}return r}).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
