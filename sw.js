// Offline cache for the installed app: serve from cache, refresh in the background.
const CACHE = 'solano-heat-v1';
const CORE = [
  './', 'index.html', 'style.css', 'dist/game.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  "models/men_Beach.glb",
  "models/men_Casual.glb",
  "models/men_Casual2.glb",
  "models/men_Punk.glb",
  "models/men_Suit.glb",
  "models/men_Swat.glb",
  "models/men_Worker.glb",
  "models/survival_Pistol_1.glb",
  "models/survival_Revolver_1.glb",
  "models/survival_Shotgun_1.glb",
  "models/women_Adventurer.glb",
  "models/women_Casual.glb",
  "models/women_Formal.glb",
  "models/women_Punk.glb",
  "models/women_Suit.glb",
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req);
    const net = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
