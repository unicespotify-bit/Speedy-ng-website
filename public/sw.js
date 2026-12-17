/* Speedy.ng service worker: no private pages, account data or API responses are cached. */
self.addEventListener("install",function(){});
self.addEventListener("activate",function(event){event.waitUntil(self.clients.claim());});
self.addEventListener("message",function(event){if(event.data&&event.data.type==="SKIP_WAITING")self.skipWaiting();});
