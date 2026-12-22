import { instagramLinks, previewCache, previewKey } from "./links.js";

const base = self.registration.scope;
const shareAction = new URL("share", base);

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  if (event.request.method === "POST" && event.request.url === shareAction.href) {
    event.respondWith(previewSharedLink(event.request));
  }
});

async function previewSharedLink(request) {
  try {
    const data = await request.formData();
    const urls = instagramLinks([data.get("url"), data.get("text"), data.get("title")]);
    const cache = await caches.open(previewCache(base));
    await cache.put(previewKey(base), Response.json({ urls, createdAt: Date.now() }));
    return Response.redirect(new URL("./?shared=1", base), 303);
  } catch {
    return Response.redirect(new URL("./?share-error=1", base), 303);
  }
}
