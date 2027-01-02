// O endereco antigo so encaminha: tira o guardado velho dele e se desliga. O guardado do endereco novo fica.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('crina')){const c=await caches.open(n);for(const q of await c.keys())if(q.url.startsWith(self.registration.scope))await c.delete(q)}await self.registration.unregister()})()));
