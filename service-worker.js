// Keeps the page itself, so that it opens without a network. Never a figure: those come from another address, and the page
// keeps the last of them itself and says how old they are. vite.config.js fills in the two names.
const NAME = `page-${"440bb4a7c608"}`
const FILES = ["./","assets/logo-mark-CsrDq1WK.png","assets/logo-on-light-D2DsXbGn.png","assets/logo-on-dark-CvHld9cu.png","assets/Roboto-Variable-B3covOPw.ttf","assets/logo-mark-on-light-DT6bUoBH.png","assets/Cairo-Variable-gF84A2Tc.ttf","assets/banner-BlqebZql.jpg","assets/banner-phone-Bq4QgAol.jpg","assets/index-Cyj4C1M8.css","assets/index-Dup4hv6Z.js","icon-192.png","icon-32.png","icon-512.png","manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(NAME)
      .then((kept) => kept.addAll(FILES))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  // The newest page if there is a network. Its files have their content in their names, so the kept ones are right.
  if (request.mode === 'navigate') event.respondWith(fetch(request).catch(() => caches.match('./')))
  else event.respondWith(caches.match(request).then((kept) => kept ?? fetch(request)))
})
