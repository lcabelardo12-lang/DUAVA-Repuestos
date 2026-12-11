var CACHE='dr-v2';
var ASSETS=['./','./index.html','./manifest.json','./logo.jpg','./portada.jpg'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS)}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var url=e.request.url;
  if(url.indexOf('docs.google.com')>=0||url.indexOf('googleusercontent.com')>=0||url.indexOf('googleapis.com')>=0){
    e.respondWith(fetch(e.request));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(resp){var cl=resp.clone();caches.open(CACHE).then(function(c){c.put(e.request,cl)});return resp})}));
});