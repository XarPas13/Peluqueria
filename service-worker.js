self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',()=>console.log('SW activo'));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request)));