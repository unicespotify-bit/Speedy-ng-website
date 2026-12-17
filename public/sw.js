/* Speedy.ng PWA service worker. Deliberately does not cache private or API data. */
self.addEventListener("install", event => { self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(self.clients.claim()); });
