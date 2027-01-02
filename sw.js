/* Service Worker für den Pogona-vitticeps-Feldführer.
   Precacht das App-Shell und stellt Seiten im Cache-First-Verfahren bereit,
   damit Futtercheck, Notfallkarte und Pflegeprotokoll auch offline funktionieren. */

const CACHE_NAME = "pogona-v1"
const SHELL_URLS = [
  "/pogona-vitticeps/",
  "/pogona-vitticeps/de/",
  "/pogona-vitticeps/de/ernaehrung/futtercheck/",
  "/pogona-vitticeps/de/gesundheit/notfallkarte/",
  "/pogona-vitticeps/de/meine-tiere/pflegeprotokoll/",
  "/pogona-vitticeps/favicon.svg",
  "/pogona-vitticeps/manifest.json",
]

// Runtime-Cache für nachgeladene Kapitel und Bilder (wird beim Surfen befüllt)
const RUNTIME_CACHE = "pogona-runtime-v1"
const MAX_RUNTIME_ENTRIES = 50

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting())
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME && key !== RUNTIME_CACHE).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  )
})

function isApiOrNonGet(request) {
  return request.method !== "GET" || request.url.startsWith("chrome-extension://")
}

function normPath(url) {
  try { return new URL(url).pathname } catch { return url }
}

self.addEventListener("fetch", (event) => {
  const { request } = event
  if (isApiOrNonGet(request)) return

  const url = normPath(request.url)

  // Shell-Seiten: Netzwerk zuerst, dann Cache (aktualisiert im Hintergrund)
  if (SHELL_URLS.includes(url) || url === "/pogona-vitticeps/" || url.endsWith("/index.html")) {
    event.respondWith(
      fetch(request).then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          const copy = networkResponse.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {})
        }
        return networkResponse
      }).catch(() =>
        caches.match(request).then((cached) => cached || caches.match("/pogona-vitticeps/de/"))
      )
    )
    return
  }

  // Alle anderen Anfragen (Kapitel, Bilder, Assets): Cache zuerst, dann Netzwerk
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached
      return fetch(request).then((response) => {
        if (!response || !response.ok || response.type === "opaque") return response
        const copy = response.clone()
        caches.open(RUNTIME_CACHE).then((cache) => {
          cache.put(request, copy).then(() => pruneRuntimeCache(cache))
        }).catch(() => {})
        return response
      }).catch(() => {
        // Offline-Fallback: zeigen wir zumindest die Startseite
        return caches.match("/pogona-vitticeps/de/")
      })
    })
  )
})

async function pruneRuntimeCache(cache) {
  const keys = await cache.keys()
  if (keys.length > MAX_RUNTIME_ENTRIES) {
    await cache.delete(keys[0])
  }
}

// Hintergrund-Sync für Favoriten (wird beim Wiederaufkommen synchronisiert)
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting()
})
