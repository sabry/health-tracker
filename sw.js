// Health Tracker service worker — makes the app installable and usable
// offline. Same network-first strategy as the other personal apps in this
// workspace: online visitors always get what's actually live; the cache is
// purely an offline fallback, never a trap that can outlive a version bump.
// The one exception is the exercise photos, which are served from the cache
// first (see the fetch handler).
//
// Bump CACHE_VERSION whenever any cached file changes (html/css/js/icons/
// photos) so returning visitors get the update instead of a stale cache.
const CACHE_VERSION = "v18";
const CACHE_NAME = `health-tracker-${CACHE_VERSION}`;

const APP_SHELL = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./js/storage.js",
  "./js/util.js",
  "./js/ui.js",
  "./js/charts.js",
  "./js/profile.js",
  "./js/dashboard.js",
  "./js/weight.js",
  "./js/vitals.js",
  "./js/activity.js",
  "./js/exercises.js",
  "./js/schedule.js",
  "./js/exercisePhotos.js",
  "./js/heartrate.js",
  "./js/screenings.js",
  "./js/meals.js",
  "./js/foodDatabase.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
];

// One photo per exercise (ids from js/exercises.js).
const PHOTOS = [
  "pushups", "situps", "chair-stand", "one-foot-balance", "plank",
  "wall-sit", "calf-raises", "glute-bridge", "bird-dog", "side-leg-raises",
  "step-test-2min", "tandem-stance", "hamstring-stretch", "calf-stretch",
  "hip-flexor-stretch", "shoulder-stretch", "lower-back-stretch",
  "towel-row", "triceps-dips", "shoulder-press", "trunk-rotation",
  "superman", "step-ups", "cat-cow", "neck-stretch",
].map((id) => `./images/exercises/${id}.webp`);

const fresh = (url) => new Request(url, { cache: "reload" });

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache
          .addAll(APP_SHELL.map(fresh))
          // Photos are cached one by one, so a missing file can't block the
          // whole update the way it would inside addAll.
          .then(() => Promise.allSettled(PHOTOS.map((url) => cache.add(fresh(url)))))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function fetchAndCache(request) {
  return fetch(new Request(request, { cache: "reload" })).then((response) => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
    }
    return response;
  });
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  // Exercise photos only change with a version bump, so use the cached copy
  // when there is one: they show instantly and aren't downloaded again
  // every time the Exercises tab opens.
  if (new URL(event.request.url).pathname.includes("/images/exercises/")) {
    event.respondWith(caches.match(event.request).then((hit) => hit || fetchAndCache(event.request)));
    return;
  }

  // Everything else: network-first, falling back to cache only when the
  // network is unavailable.
  event.respondWith(fetchAndCache(event.request).catch(() => caches.match(event.request)));
});
