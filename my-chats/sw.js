const V='chats-210dd00c0b',A=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(A.map(a=>fetch(a+'?'+V,{cache:'reload'}).then(r=>{if(!r.ok)throw r.status;return c.put(a,r)})))))}); // always a fresh copy, never one the browser kept
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('chats-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
