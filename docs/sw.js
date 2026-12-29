// Macht die Seite ohne Internet nutzbar. Bei jeder Änderung an den Dateien VERSION erhöhen.
const VERSION = 'pantry-1.18';
// Das Bildmodell liegt in einem eigenen Speicher (see.js) und überlebt Updates.
const FILES = ['./', 'app.css', 'app.js', 'dom.js', 'guide.js', 'pictures.js', 'core.js', 'i18n.js', 'texts.js', 'motion.js', 'play.js', 'look.js', 'homelook.js', 'early.js', 'pages.js', 'picking.js', 'home.js', 'features.js', 'shop.js', 'group.js', 'people.js', 'mealtime.js', 'wishes.js', 'money.js', 'purse.js', 'posts.js', 'faces.js', 'avatar.js', 'looks.js', 'goods.js', 'goods-worker.js', 'scan.js', 'quick.js', 'signs.js', 'stamp.js', 'cook.js', 'timers.js', 'beat.js', 'config.js', 'shelves.js', 'manifest.webmanifest', 'icons/180.png', 'icons/192.png', 'icons/512.png', 'understand.js', 'lists.js', 'see.js', 'see-worker.js', 'receipt.js', 'read-worker.js', 'data/looks.txt', 'data/avatar.txt', 'data/looks.bin', 'model/LICENSE.txt', 'food.js', 'data/packs/kinds.txt', 'data/lexicon.txt', 'data/everyday.txt', 'data/misheard.txt', 'data/spellings.txt', 'data/printed.txt', 'data/common.txt', 'data/cook/buy.txt', 'data/cook/facts.txt', 'data/cook/units.txt', 'data/cook/measures.txt', 'data/cook/quick.txt', 'data/cook/times.txt', 'data/cook/weights.txt', 'data/cook/swaps.txt', 'data/signs/OFL.txt', 'data/signs/amounts.txt', 'data/signs/dishes.txt', 'data/signs/recipes.txt', 'data/signs/served.txt', 'data/signs/colours.txt', 'data/signs/scenes.txt', 'data/signs/names.txt', 'data/signs/noto.txt', 'data/signs/own.txt', 'data/signs/shelves.txt', 'data/lang/names.txt', 'data/lang/words.txt', 'data/lang/speech.txt', 'data/lang/units.txt', 'data/recipes.txt', 'data/variants.txt', 'data/recipes_en.txt', 'data/vocab.txt', 'data/products_ch.tsv', 'vendor/zxing.js', 'vendor/zxing.wasm', 'vendor/zxing-LICENSE.txt', 'vendor/qrcode.js'];
// Die Rezepte in diesen Sprachen kommen erst dazu, wenn jemand sie braucht, und bleiben dann auch bei neuen Versionen.
const LATER = ['data/lang/recipes_fr.txt', 'data/lang/recipes_it.txt', 'data/lang/recipes_es.txt'];
const install = async () => {
  const used = (await Promise.all(LATER.map(async (f) => (await caches.match(f)) && f))).filter(Boolean);
  await (await caches.open(VERSION)).addAll([...FILES, ...used].map((f) => new Request(f, { cache: 'reload' }))); await self.skipWaiting();
};
const load = async (r) => { const a = await fetch(r); if (a.ok && LATER.some((f) => new URL(r.url).pathname.endsWith('/' + f))) await caches.open(VERSION).then((c) => c.put(r, a.clone())).catch(() => {}); return a; };
self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('pantry-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
/** Das Manifest in den Farben, die hier gerade gelten (look.js): theme_color ist der Streifen unter der unteren Leiste, background_color das Bild beim Öffnen. */
const manifest = async (r) => {
  const plain = (await caches.match(r, { ignoreSearch: true })) || (await fetch(r));
  try { const [bar, bg] = await (await (await caches.open('look')).match('bars')).json(); if (![bar, bg].every((c) => /^#[0-9a-f]{6}$/i.test(c))) return plain;
    return new Response(JSON.stringify({ ...await plain.clone().json(), theme_color: bar, background_color: bg }), { headers: { 'content-type': 'application/manifest+json' } }); } catch { return plain; }
};
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.endsWith('/manifest.webmanifest')) return e.respondWith(manifest(e.request));
  e.respondWith(caches.open(VERSION).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then((r) => r || caches.match(e.request)).then((r) => r || load(e.request)));
});
