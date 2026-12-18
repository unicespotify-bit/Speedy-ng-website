/* Speedy.ng PWA service worker. Network-only: never stores private pages or API data. */
self.addEventListener("install",function(event){
  // Leave the new worker waiting until the user chooses Update.
});
self.addEventListener("activate",function(event){event.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(event){
  var request=event.request;
  if(request.method!=="GET") return;
  var url=new URL(request.url);
  if(url.origin!==self.location.origin) return;
  // Pass requests straight to the network. No account, dashboard, wallet or API data is cached.
  event.respondWith(fetch(request));
});
self.addEventListener("message",function(event){if(event.data&&event.data.type==="SKIP_WAITING") self.skipWaiting();});