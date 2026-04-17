/* Arbel PWA service worker — generated */
var CACHE = "arbel-1776429475672";
var PRECACHE = ["./", "index.html", "css/style.css", "js/cinema.js", "js/main.js", "manifest.webmanifest"];
self.addEventListener("install", function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(PRECACHE).catch(function(){}); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  // Never cache cross-origin third-party requests (CDN libs, analytics) — let network handle
  if (url.origin !== location.origin) return;
  var isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").indexOf("text/html") >= 0;
  if (isHTML) {
    // Network-first for HTML — get freshest content
    e.respondWith(fetch(req).then(function(r){ var c = r.clone(); caches.open(CACHE).then(function(cc){ cc.put(req, c).catch(function(){}); }); return r; }).catch(function(){ return caches.match(req).then(function(m){ return m || caches.match("index.html"); }); }));
  } else {
    // Cache-first for static assets
    e.respondWith(caches.match(req).then(function(m){ return m || fetch(req).then(function(r){ if (r && r.status === 200 && r.type === "basic") { var c = r.clone(); caches.open(CACHE).then(function(cc){ cc.put(req, c).catch(function(){}); }); } return r; }); }));
  }
});
