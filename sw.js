// Keeps the game's files in the browser, so it opens fast and works offline.
// The build fills in FILES: every file and a fingerprint of its contents. Only
// files whose fingerprint changed are downloaded again after an update.
const FILES = {"index.html":"2d4e6d2bb2ad6153","art/background.webp":"1d4d312c279428a6","art/black-jacket-dodge.webp":"02afd7de96c375bc","art/black-jacket-fall.webp":"6549feacadce15b7","art/black-jacket-heavy.webp":"f205190584b74c4c","art/black-jacket-hurt.webp":"1e76630fb4974ba4","art/black-jacket-idle.webp":"7c6203ef1eb2b2b0","art/black-jacket-jump.webp":"388e77fa24bd437b","art/black-jacket-kick.webp":"e6499daadab2419f","art/black-jacket-land.webp":"2d5230196262de04","art/black-jacket-pound.webp":"f97211ac66b5364e","art/black-jacket-punch.webp":"a688932164aeb96e","art/black-jacket-run1.webp":"dfdf30b0cb33cbd8","art/black-jacket-run2.webp":"74bd446cd15216cd","art/black-jacket-run3.webp":"f06c10069072f929","art/black-jacket-run4.webp":"403cb356d916b3c9","art/black-jacket-sweep.webp":"f77741353566963b","art/black-jacket-uppercut.webp":"ca87f8de7a50cb24","art/black-jacket-wind-heavy.webp":"ab318fb7674da21a","art/black-jacket-wind-kick.webp":"7e38e7ccc04e4395","art/black-jacket-wind-punch.webp":"f4d28bb2cbe07f7b","art/black-jacket-wind-upper.webp":"5fda13f498ecf361","art/brown-jacket-dodge.webp":"46dc58d036233b2d","art/brown-jacket-fall.webp":"4cdbed8a2662bc21","art/brown-jacket-heavy.webp":"64cb49393d74ed4f","art/brown-jacket-hurt.webp":"729dfacfeadb73f7","art/brown-jacket-idle.webp":"eb46880b92be72e0","art/brown-jacket-jump.webp":"414fdc19c845ed2d","art/brown-jacket-kick.webp":"b496a361e557ee4d","art/brown-jacket-land.webp":"3ab227abc6052010","art/brown-jacket-pound.webp":"b19e6a351f589ba7","art/brown-jacket-punch.webp":"1868b8b73a2cd96c","art/brown-jacket-run1.webp":"c4fcf8112752f664","art/brown-jacket-run2.webp":"d3b381f77c19314c","art/brown-jacket-run3.webp":"ba28126df28fc8d8","art/brown-jacket-run4.webp":"a4754acbec69772d","art/brown-jacket-sweep.webp":"90f71ce155eddbfb","art/brown-jacket-uppercut.webp":"8761ad5f33e9bee4","art/brown-jacket-wind-heavy.webp":"3c82ce96510482dc","art/brown-jacket-wind-kick.webp":"148b19faf18c9045","art/brown-jacket-wind-punch.webp":"b3141bb250039793","art/brown-jacket-wind-upper.webp":"cb1077f69839a588","art/coach-dodge.webp":"914554f90a10ea84","art/coach-fall.webp":"c4104e9491cbb645","art/coach-heavy.webp":"df12b0d38ea7a2e4","art/coach-hurt.webp":"16cefe4514dc4757","art/coach-idle.webp":"9588f9cff70353e2","art/coach-jump.webp":"c9b75ee2025387cf","art/coach-kick.webp":"f35e112cf72329c0","art/coach-land.webp":"82442c669c0c447e","art/coach-pound.webp":"32e6b85990a0af1f","art/coach-punch.webp":"ab1e155ac8a53078","art/coach-run1.webp":"5dbc0e6be4f727d2","art/coach-run2.webp":"a002294605346b9f","art/coach-run3.webp":"c27567227cbe33d1","art/coach-run4.webp":"fa540831cdb3e50c","art/coach-sweep.webp":"9d055dae71c4a61a","art/coach-uppercut.webp":"f63c1622b64b8c44","art/coach-wind-heavy.webp":"c8c143b8a8609048","art/coach-wind-kick.webp":"4f98c49b0db78a06","art/coach-wind-punch.webp":"cfbeec014da68093","art/coach-wind-upper.webp":"a422c95e21d9ddf9","art/hero-dodge.webp":"9e403a99b5d7e36b","art/hero-fall.webp":"635a3e9551fb6163","art/hero-heavy.webp":"782a02723ba1722c","art/hero-hurt.webp":"d483a33f59a2e22e","art/hero-idle.webp":"5af9b4f6b03211e1","art/hero-idle2.webp":"e81ae2758920ac72","art/hero-jump.webp":"5ed894930844105d","art/hero-kick.webp":"a5c71671248a1301","art/hero-land.webp":"211bc55c82fd41d9","art/hero-pound.webp":"eca85a129f89472d","art/hero-punch.webp":"b99acc69d4ab511a","art/hero-run1.webp":"0ff9af29e9f07cc2","art/hero-run2.webp":"6aeb5cb760a9fd83","art/hero-run3.webp":"b265e31c281afcd1","art/hero-run4.webp":"0163d9a0d23f48df","art/hero-sweep.webp":"084c80a9c0f33602","art/hero-uppercut.webp":"b355fead1e3deb1e","art/hero-wind-heavy.webp":"5ecff2bbb4bb81cb","art/hero-wind-kick.webp":"806bd0b6947a9d2f","art/hero-wind-punch.webp":"1d029a24b4673304","art/hero-wind-upper.webp":"d6e3fd3eb58dee56","art/prop-black-jacket.webp":"6aa30b41719da1c9","art/prop-brown-jacket.webp":"6dcc4814df4faa51","art/prop-coach.webp":"0028fcab402b9225","art/prop-hero.webp":"403c936fce4904e4","art/prop-varsity.webp":"e40258544607330c","art/prop-zahmoula.webp":"5a450804e8740e18","art/stage-main.webp":"3b6be25548038503","art/stage-soft.webp":"4a13851d7072519b","art/varsity-dodge.webp":"8c4a015154f935b7","art/varsity-fall.webp":"23c60525128dfd78","art/varsity-heavy.webp":"34ca8608d49be365","art/varsity-hurt.webp":"94cdf0735bebcad8","art/varsity-idle.webp":"10fa0313de9d8d3a","art/varsity-jump.webp":"f85f3e4ad8d26dea","art/varsity-kick.webp":"1523840baaf6fd06","art/varsity-land.webp":"95629fb879b2f7ac","art/varsity-pound.webp":"6c8bfcfe3173aad0","art/varsity-punch.webp":"eb0912ee09650dab","art/varsity-run1.webp":"ae84635ef96e1065","art/varsity-run2.webp":"f214bb3bdc07fc94","art/varsity-run3.webp":"aea22221e41bed49","art/varsity-run4.webp":"aaa8887c212b3bd8","art/varsity-sweep.webp":"592bb2860bd34dcb","art/varsity-uppercut.webp":"e56d133c9a863473","art/varsity-wind-heavy.webp":"0874bd938eb5da03","art/varsity-wind-kick.webp":"6dfac575b5c51fe2","art/varsity-wind-punch.webp":"f3fc79260bdc18c9","art/varsity-wind-upper.webp":"d44c0b5c38935b1e","art/zahmoula-dodge.webp":"85d2e919f4f243ef","art/zahmoula-fall.webp":"83cc82004cd983bf","art/zahmoula-heavy.webp":"06b587a0786b9cea","art/zahmoula-hurt.webp":"09c634605e8fba1c","art/zahmoula-idle.webp":"ced559842fcc00d6","art/zahmoula-idle2.webp":"a8f2a406b3b89a2b","art/zahmoula-jump.webp":"09b157f7db239651","art/zahmoula-kick.webp":"e55340d7b4692ac2","art/zahmoula-land.webp":"c0e6a56d0d8c5251","art/zahmoula-pound.webp":"76f352364345de5c","art/zahmoula-punch.webp":"538c7f52093a3ccc","art/zahmoula-run1.webp":"9c3d25f5a6665d95","art/zahmoula-run2.webp":"f4c3e1771cc12138","art/zahmoula-run3.webp":"02c8b9f357ffc64c","art/zahmoula-run4.webp":"63e4b08d670eebc1","art/zahmoula-sweep.webp":"ed9ffb4cf4fb9bee","art/zahmoula-uppercut.webp":"8e8a6bbfd596fc85","art/zahmoula-wind-heavy.webp":"c1c9ca4b08205ad6","art/zahmoula-wind-kick.webp":"fe61d7f5bcbddf5d","art/zahmoula-wind-punch.webp":"278f2b38a2585640","art/zahmoula-wind-upper.webp":"049b2b1b3d77d2a9","assets/index-CTIZEK7j.js":"46922d93e43df635","sounds/airjump.mp3":"376009289e9c6c48","sounds/count.mp3":"1290b445c33ece39","sounds/dodge.mp3":"3cd55472ef9ce799","sounds/fight.mp3":"0d7762542b7c6a6b","sounds/heavy1.mp3":"484fe82dd9b63b0f","sounds/heavy2.mp3":"7a6886f4b84c393b","sounds/jump.mp3":"ec96f14b97459b6a","sounds/ko.mp3":"8454141ed56e37b4","sounds/land.mp3":"167fc20d8903513e","sounds/punch1.mp3":"d8bba14a5f5bbc7e","sounds/punch2.mp3":"a2f85feb7111404b","sounds/punch3.mp3":"7d8b448e04c33b78","sounds/respawn.mp3":"d630b905a97df77b","sounds/slam.mp3":"81157841dd26686e","sounds/step.mp3":"9bd3d85d04cc83ea","sounds/sword-grab.mp3":"3bdd4b2f7f066ebd","sounds/sword-hit.mp3":"12c2044f83b3c28e","sounds/sword-land.mp3":"034f84af231868cf","sounds/sword-swing.mp3":"800bdafd7cd7f29f","sounds/whoosh-heavy.mp3":"39fef4af43090e35","sounds/whoosh1.mp3":"cf041d4c346cb266","sounds/whoosh2.mp3":"2b06dcce1203acb8","sounds/win.mp3":"0bc207c3df28c0d9"};
const CACHE = 'm3ankech';
const SCOPE = self.registration.scope;
const keyOf = (path) => `${SCOPE}${path}?v=${FILES[path]}`;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // The page and its code go together, so they can never be from different versions.
  const shell = Object.keys(FILES).filter((path) => path === 'index.html' || path.startsWith('assets/'));
  event.waitUntil(Promise.all(shell.map(get)));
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
  else if (path in FILES) event.respondWith(get(path));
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

async function get(path) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(keyOf(path));
  if (saved) return saved;
  let response = await fetch(SCOPE + path);
  if (response.ok && !(await matches(response, path))) response = await fetch(keyOf(path), { cache: 'reload' });
  // Never keep an old or half-downloaded file.
  if (response.ok && (await matches(response, path))) await cache.put(keyOf(path), response.clone());
  return response;
}

async function matches(response, path) {
  const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
  const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  return hex.startsWith(FILES[path]);
}

async function saveAll() {
  const queue = Object.keys(FILES);
  const worker = async () => {
    for (let path = queue.shift(); path; path = queue.shift()) await get(path).catch(() => {});
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}
