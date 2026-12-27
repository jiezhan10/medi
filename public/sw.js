// Offline support for Fieldnote. Paths are relative to this file, so it works under any base path.
const CACHE = "nasma-v4"; // v4: new app icon. v3: route data is no longer served from the cache first (a stale copy made tab switches reload the page)
const MEDIA_CACHE = "nasma-media-v1"; // filled on demand by the "save offline" button and by plays
const SHELL = [
  "./",
  "./app/",
  "./meditate/",
  "./meditate/manifest/",
  "./meditate/timer/",
  "./meditate/calm/",
  "./meditate/body/",
  "./meditate/sleep/",
  "./meditate/focus/",
  "./meditate/pregnancy/",
  "./practice/",
  "./breathe/",
  "./sleep/",
  "./sleep/sounds/",
  "./field/",
  "./you/",
  "./progress/",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./img/hero-day.webp",
  "./img/hero-night.webp",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  // Cache each page on its own so one failure doesn't block the install.
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(SHELL.map((url) => cache.add(url).catch(() => {})))));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== MEDIA_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/** Media elements ask for byte ranges (Safari always does); answer them from a cached full file. */
async function rangeFromCache(req, cached) {
  const range = req.headers.get("range");
  if (!range) return cached;
  const buf = await cached.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const size = buf.byteLength;
  let start = m && m[1] ? Number(m[1]) : 0;
  let end = m && m[2] ? Number(m[2]) : size - 1;
  if (m && !m[1] && m[2]) {
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  }
  if (start >= size) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": cached.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  // Audio: serve saved files (offline), otherwise go to the network untouched so streaming and ranges work.
  if (url.pathname.includes("/audio/")) {
    event.respondWith(
      caches
        .open(MEDIA_CACHE)
        .then((c) => c.match(url.pathname, { ignoreSearch: true }).then((hit) => hit || c.match(req.url, { ignoreSearch: true })))
        .then((hit) => (hit ? rangeFromCache(req, hit) : fetch(req))),
    );
    return;
  }

  // Pages: network first so updates show up, cache as fallback when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("./app/"))),
    );
    return;
  }

  // Route data of the app router (the .txt files behind a tab switch) changes with every build: network first.
  // A copy left from an older build makes the router give up and reload the whole page, which flashes the unstyled,
  // untranslated exported page (Chinese, empty store) between two screens.
  if (url.pathname.endsWith(".txt") || url.searchParams.has("_rsc")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req)),
    );
    return;
  }

  // Hashed build assets, fonts, images and icons: cache first.
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
