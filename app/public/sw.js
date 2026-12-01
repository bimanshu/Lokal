// Saathi's service worker is retired (1 Dec 2026). Its offline cache made Safari
// hang while loading, or stay silent, after an update. This last version removes
// itself and every cache it made, then reloads any open page so it loads
// straight from the network. Recordings are still cached by the browser: Vercel
// serves them as immutable for a year (vercel.json).
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((k) => caches.delete(k)))
      await self.registration.unregister()
      const pages = await self.clients.matchAll({ type: 'window' })
      for (const page of pages) page.navigate(page.url)
    })(),
  )
})
