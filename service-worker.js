// Keeps the page itself, so that it opens without a network. Never a figure: those come from another address, and the page
// keeps the last of them itself and says how old they are. vite.config.js fills in the two names.
const NAME = `page-${"a37933166dcb"}`
const FILES = ["./","assets/Roboto-Variable-B3covOPw.ttf","assets/Cairo-Variable-gF84A2Tc.ttf","assets/logo-on-dark-CvHld9cu.png","assets/logo-mark-CsrDq1WK.png","assets/banner-BlqebZql.jpg","assets/logo-mark-on-light-DT6bUoBH.png","assets/logo-on-light-D2DsXbGn.png","assets/index-D7Adt9km.css","assets/index-Dk991YDi.js","icon-192.png","icon-32.png","icon-512.png","manifest.webmanifest"]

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
