var C='europa-1',L=['./','data.bin','docs.bin','icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(L)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;var k=e.request.mode=='navigate'?'./':e.request;
e.respondWith(caches.open(C).then(function(c){return c.match(k,{ignoreSearch:true}).then(function(m){var n=fetch(e.request).then(function(r){if(r.ok)return c.put(k,r.clone()).then(function(){return r});return r});if(m){e.waitUntil(n.catch(function(){}));return m}return n})}))});