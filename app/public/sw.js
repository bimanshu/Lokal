// Saathi service worker: keeps the app shell, the guides' recordings and the
// job photos on the phone, so the app keeps talking on patchy data.
// v2: recordings are answered with just the bytes asked for (see rangeFrom), and
// the bump clears v1's cache.
const VERSION = 'saathi-v2'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(['/', '/illustrations/lakshmi.webp', '/illustrations/gopal.webp'])))
  self.skipWaiting()
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))),
  )
  self.clients.claim()
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return

  // Recordings, pictures and built assets never change under the same name: cache first.
  if (/^\/(audio|media|illustrations|assets|icons)\//.test(url.pathname)) {
    // The audio player asks for byte ranges, and Safari won't play a whole file
    // sent back to a range request. That made cached lines silent on iPhones.
    if (e.request.headers.has('range')) {
      e.respondWith(rangeFrom(e.request))
      return
    }
    e.respondWith(
      caches.match(e.request).then(
        (hit) =>
          hit ||
          fetch(e.request).then((res) => {
            // Only whole files are kept; a cache can't hold a partial answer.
            if (res.status === 200) {
              const copy = res.clone()
              caches.open(VERSION).then((c) => c.put(e.request, copy))
            }
            return res
          }),
      ),
    )
    return
  }

  // Pages: network first, so a new deploy shows up, with the cache as a fallback offline.
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone()
          caches.open(VERSION).then((c) => c.put('/', copy))
          return res
        })
        .catch(() => caches.match('/')),
    )
  }
})

/**
 * A range request: from the cached whole file, send just the bytes asked for
 * with a 206, as a server would. Not cached yet: straight to the network.
 */
async function rangeFrom(request) {
  const hit = await caches.match(request.url, { ignoreVary: true })
  if (!hit) return fetch(request)
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get('range') || '').trim())
  if (!m || (m[1] === '' && m[2] === '')) return fetch(request)
  const buf = await hit.arrayBuffer()
  const size = buf.byteLength
  let start, end
  if (m[1] === '') {
    start = Math.max(0, size - Number(m[2]))
    end = size - 1
  } else {
    start = Number(m[1])
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1)
  }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } })
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}
