const name='forma-dd19a79e68fa35a0',paths=['./','./index.html','./icon.png','./app.webmanifest','./data.bin']
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(paths.map(s=>new Request(s,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(ns=>Promise.all(ns.filter(n=>n.startsWith('forma-')&&n!==name).map(n=>caches.delete(n)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&paths.some(p=>new URL(p,self.registration.scope).href===e.request.url))e.respondWith(caches.open(name).then(async c=>(await c.match(e.request))||fetch(e.request)))}
