self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
 const n=d.notification||d;e.waitUntil(self.registration.showNotification(n.title||'زتونة',{body:n.body||'',icon:'assets/app-512.png',badge:'assets/favicon-64.png',dir:'rtl',lang:'ar',tag:n.tag||'zatuna',renotify:true,data:{url:n.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus'in c)return c.focus()}return self.clients.openWindow(e.notification.data&&e.notification.data.url||'./')}))});
