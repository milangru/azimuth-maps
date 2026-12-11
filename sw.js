const APP_CACHE = "azimuth-app-v3";
const TILE_CACHE = "azimuth-tiles-v3";

const CORE_ASSETS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./icon-192.png",
    "./icon-512.png",
    "./maps-azimuth-public.js",
    "./site-menu.js",
    "https://unpkg.com/leaflet/dist/leaflet.css",
    "https://unpkg.com/leaflet/dist/leaflet.js",
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(APP_CACHE).then((cache) => cache.addAll(CORE_ASSETS)),
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter(
                            (key) => key !== APP_CACHE && key !== TILE_CACHE,
                        )
                        .map((key) => caches.delete(key)),
                ),
            ),
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);
    const isMapTile =
        url.pathname.endsWith(".png") ||
        url.pathname.endsWith(".jpg") ||
        url.pathname.endsWith(".webp") ||
        url.hostname.includes("tile") ||
        url.hostname.includes("osm") ||
        url.hostname.includes("arcgis") ||
        url.hostname.includes("carto") ||
        url.hostname.includes("google");

    // Pločice mape: prvo iz keša, uz osvežavanje u pozadini kad ima mreže
    if (isMapTile) {
        event.respondWith(
            caches.open(TILE_CACHE).then(async (cache) => {
                const cached = await cache.match(event.request);
                const networkFetch = fetch(event.request)
                    .then((res) => {
                        if (res.ok || res.type === "opaque") {
                            cache.put(event.request, res.clone());
                        }
                        return res;
                    })
                    .catch(() => cached);
                return cached || networkFetch;
            }),
        );
        return;
    }

    // Fajlovi aplikacije i Leaflet zavisnosti: Cache First, pa mreža
    event.respondWith(
        caches.match(event.request).then((cached) => {
            return (
                cached ||
                fetch(event.request).then((res) => {
                    if (res.ok || res.type === "opaque") {
                        const copy = res.clone();
                        caches
                            .open(APP_CACHE)
                            .then((cache) => cache.put(event.request, copy));
                    }
                    return res;
                })
            );
        }),
    );
});
