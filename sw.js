// Offline cache. Bump VERSION when you change any file so phones pick up the update.
var VERSION='gre-flash-v5';
var SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(SHELL).catch(function(){});}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==VERSION;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin===location.origin){
    // App files: network first so updates always arrive, cache as the offline fallback.
    e.respondWith(fetch(req,{cache:'no-cache'}).then(function(res){
      if(res&&res.ok){var copy=res.clone();caches.open(VERSION).then(function(c){c.put(req,copy);});}
      return res;
    }).catch(function(){
      return caches.match(req,{ignoreSearch:true}).then(function(hit){
        if(hit)return hit;
        if(req.mode==='navigate')return caches.match('index.html');
        return Response.error();
      });
    }));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    // Fonts: cache after first load, so the look survives offline.
    e.respondWith(caches.open(VERSION).then(function(c){
      return c.match(req).then(function(hit){
        return hit||fetch(req).then(function(res){c.put(req,res.clone());return res;});
      });
    }));
  }
});
