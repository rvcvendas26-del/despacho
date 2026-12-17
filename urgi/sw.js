// o app mudou para app.urgi.com.br: este ajudante antigo se apaga sozinho
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('urgi-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
