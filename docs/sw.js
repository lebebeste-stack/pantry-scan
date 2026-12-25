// Macht die Seite ohne Internet nutzbar. Bei jeder Änderung an den Dateien VERSION erhöhen.
const VERSION = 'pantry-1.13.1';
// Das Bildmodell liegt in einem eigenen Speicher (see.js) und überlebt Updates.
const FILES = ['./', 'app.css', 'app.js', 'dom.js', 'guide.js', 'pictures.js', 'core.js', 'i18n.js', 'texts.js', 'motion.js', 'look.js', 'early.js', 'pages.js', 'picking.js', 'cook.js', 'timers.js', 'beat.js', 'config.js', 'shelves.js', 'manifest.webmanifest', 'icons/180.png', 'icons/192.png', 'icons/512.png', 'understand.js', 'lists.js', 'see.js', 'see-worker.js', 'receipt.js', 'read-worker.js', 'data/looks.txt', 'data/looks.bin', 'model/LICENSE.txt', 'food.js', 'data/lexicon.txt', 'data/everyday.txt', 'data/misheard.txt', 'data/spellings.txt', 'data/printed.txt', 'data/common.txt', 'data/cook/buy.txt', 'data/cook/times.txt', 'data/cook/weights.txt', 'data/cook/swaps.txt', 'data/lang/names.txt', 'data/lang/words.txt', 'data/lang/speech.txt', 'data/lang/units.txt', 'data/recipes.txt', 'data/variants.txt', 'data/recipes_en.txt', 'data/vocab.txt', 'data/products_ch.tsv', 'vendor/zxing.js', 'vendor/zxing.wasm', 'vendor/zxing-LICENSE.txt', 'vendor/qrcode.js'];
self.addEventListener('install', (e) => e.waitUntil(
  caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('pantry-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then((r) => r || caches.match(e.request)).then((r) => r || fetch(e.request)));
});
