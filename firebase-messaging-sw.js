importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyA4Fb960YV5mMvs_0G6I1uNmigfkRhUGZQ",authDomain:"akla-81132.firebaseapp.com",projectId:"akla-81132",storageBucket:"akla-81132.firebasestorage.app",messagingSenderId:"862915881168",appId:"1:862915881168:web:636ce15e7f13ba1eb716d5"});
var mg=firebase.messaging();
mg.onBackgroundMessage(function(p){
  var n=(p&&p.notification)||{}, d=(p&&p.data)||{};
  var title=n.title||d.title||'زتونة', body=n.body||d.body||'';
  return self.registration.showNotification(title,{body:body,icon:'assets/app-512.png',badge:'assets/favicon-64.png',dir:'rtl',lang:'ar',tag:d.tag||'zatuna',renotify:true,silent:false,vibrate:[180,80,180],data:{url:d.url||'./?n=courier'}});
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var url=(e.notification.data&&e.notification.data.url)||'./?n=courier';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){var c=l[i];if(c.url&&c.url.indexOf('/akla')>=0){c.focus();if(c.postMessage)try{c.postMessage({n:'courier'})}catch(x){};return}}
    return self.clients.openWindow(url);
  }));
});
