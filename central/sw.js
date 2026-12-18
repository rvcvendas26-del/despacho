const C='central-v14';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-180.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('central-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* sempre busca a versão nova; sem internet (ou lenta), abre a última guardada */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');const rede=fetch(nav?u.pathname+'?v='+Date.now():e.request,{cache:'no-store'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
 e.respondWith(Promise.race([rede,new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||rede)))});
