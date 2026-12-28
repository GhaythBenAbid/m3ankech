// Keeps the game's files in the browser, so it opens fast and works offline.
// The build fills in FILES: every file and a fingerprint of its contents. Only
// files whose fingerprint changed are downloaded again after an update.
const FILES = {"index.html":"e19e66e7ae2d54dc","art/background.webp":"1d4d312c279428a6","art/logo.webp":"578f732c75699f59","art/menu.webp":"8052a5ee1ba03ecc","art/stage-main.webp":"3b6be25548038503","art/stage-soft.webp":"4a13851d7072519b","assets/index-D1EcjfsT.js":"06995921df22eae0","packs/black-jacket-6197042d.webp":"6197042daf87756f","packs/brown-jacket-34e17853.webp":"34e178531534c5f3","packs/coach-a2276853.webp":"a227685318e7670b","packs/hero-52ddb8f3.webp":"52ddb8f316e8284f","packs/map-crystal-753ad9a5.webp":"753ad9a512ed2f42","packs/map-frost-db320f50.webp":"db320f50c177582d","packs/map-jungle-b5c1f2b3.webp":"b5c1f2b31d99c555","packs/map-neon-150a7999.webp":"150a79993d0251f2","packs/map-pirate-512bd55c.webp":"512bd55c891a2f2a","packs/map-sky-ef49c4f8.webp":"ef49c4f8c9d27247","packs/map-volcano-ae86925f.webp":"ae86925f1d25b929","packs/menu-e091c9b3.webp":"e091c9b3189a97b2","packs/sounds-924fceb9.json":"924fceb9e2bb76d6","packs/varsity-41ffc2ec.webp":"41ffc2ec8c2507b5","packs/zahmoula-34ae11aa.webp":"34ae11aa4bba884b"};
const CACHE = 'm3ankech';
const SCOPE = self.registration.scope;
const keyOf = (path) => `${SCOPE}${path}?v=${FILES[path]}`;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // The page and its code go together, so they can never be from different versions.
  const shell = Object.keys(FILES).filter((path) => path === 'index.html' || path.startsWith('assets/'));
  event.waitUntil(Promise.all(shell.map(save)));
});

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const wanted = new Set(Object.keys(FILES).map(keyOf));
  for (const request of await cache.keys()) if (!wanted.has(request.url)) await cache.delete(request);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(SCOPE)) return;
  const path = decodeURIComponent(url.pathname.slice(new URL(SCOPE).pathname.length)) || 'index.html';
  if (path === 'index.html') event.respondWith(page(event.request));
  else if (path in FILES) event.respondWith(get(path, event));
});

// Once the game has loaded, it asks for everything that is not saved yet.
self.addEventListener('message', (event) => {
  if (event.data === 'save-all') event.waitUntil(saveAll());
});

/** The newest page if the network answers quickly, otherwise the saved one. */
async function page(request) {
  const saved = await (await caches.open(CACHE)).match(keyOf('index.html'));
  const fresh = fetch(request);
  if (!saved) return fresh;
  const late = new Promise((resolve) => setTimeout(resolve, 2500, saved));
  return Promise.race([fresh.then((r) => (r.ok ? r : saved)).catch(() => saved), late]);
}

async function get(path, event) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(keyOf(path));
  if (saved) return saved;
  const response = await fetch(SCOPE + path);
  // Hand it over straight away, so the game can show progress, and save a copy behind the scenes.
  if (response.ok) event.waitUntil(keep(cache, path, response.clone()));
  return response;
}

/** Saves a file, unless it is an old version or was cut off halfway. */
async function keep(cache, path, copy) {
  const data = await copy.arrayBuffer().catch(() => null);
  if (data && (await matches(data, path))) await cache.put(keyOf(path), new Response(data, { headers: copy.headers }));
}

/** Saves a file and waits until it is stored. */
async function save(path) {
  const cache = await caches.open(CACHE);
  if (await cache.match(keyOf(path))) return;
  let response = await fetch(SCOPE + path);
  await keep(cache, path, response.clone());
  if (await cache.match(keyOf(path))) return;
  response = await fetch(keyOf(path), { cache: 'reload' });
  await keep(cache, path, response);
  if (!(await cache.match(keyOf(path)))) throw new Error(`${path} could not be saved`);
}

async function matches(data, path) {
  const digest = await crypto.subtle.digest('SHA-256', data);
  const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  return hex.startsWith(FILES[path]);
}

async function saveAll() {
  const queue = Object.keys(FILES);
  const worker = async () => {
    for (let path = queue.shift(); path; path = queue.shift()) await save(path).catch(() => {});
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}
