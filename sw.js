const CACHE_NAME = "autoslot-shell-v9";
const SHELL_ASSETS = ["/manifest.json", "/i18n.js", "/isz-logo.png", "/isz-workshop.webp", "/icon-192.png", "/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = event.request.url;

  // Never intercept Firestore cloud or local emulator traffic
  if (
    url.includes("firestore.googleapis.com") ||
    url.includes("identitytoolkit.googleapis.com") ||
    url.includes(":8080") ||
    url.includes(":9099") ||
    event.request.method !== "GET"
  ) {
    return;
  }

  // Bypass the browser HTTP cache for HTML so edits are not hidden by stale responses.
  if (event.request.mode === "navigate" || url.endsWith(".html")) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-first for static assets (manifest, icons)
  event.respondWith(
    caches.match(event.request).then(
      (cached) => cached || fetch(event.request).catch(() => Response.error())
    )
  );
});
