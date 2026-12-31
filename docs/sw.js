// Macht die Seite ohne Internet nutzbar. Bei jeder Änderung an den Dateien VERSION erhöhen.
const VERSION = 'pantry-1.19.1';
// Das Bildmodell liegt in einem eigenen Speicher (see.js) und überlebt Updates.
const FILES = ['./', 'app.css', 'app.js', 'dom.js', 'guide.js', 'pictures.js', 'core.js', 'i18n.js', 'texts.js', 'motion.js', 'play.js', 'look.js', 'homelook.js', 'early.js', 'pages.js', 'picking.js', 'home.js', 'features.js', 'shop.js', 'group.js', 'people.js', 'bell.js', 'icons/bell.png', 'mealtime.js', 'wishes.js', 'money.js', 'purse.js', 'posts.js', 'faces.js', 'avatar.js', 'looks.js', 'goods.js', 'goods-worker.js', 'scan.js', 'quick.js', 'signs.js', 'stamp.js', 'cook.js', 'timers.js', 'beat.js', 'config.js', 'shelves.js', 'manifest.webmanifest', 'icons/180.png', 'icons/192.png', 'icons/512.png', 'understand.js', 'lists.js', 'see.js', 'see-worker.js', 'receipt.js', 'read-worker.js', 'data/looks.txt', 'data/avatar.txt', 'data/looks.bin', 'model/LICENSE.txt', 'food.js', 'data/packs/kinds.txt', 'data/lexicon.txt', 'data/everyday.txt', 'data/misheard.txt', 'data/spellings.txt', 'data/printed.txt', 'data/common.txt', 'data/cook/buy.txt', 'data/cook/facts.txt', 'data/cook/units.txt', 'data/cook/measures.txt', 'data/cook/quick.txt', 'data/cook/times.txt', 'data/cook/weights.txt', 'data/cook/swaps.txt', 'data/signs/OFL.txt', 'data/signs/amounts.txt', 'data/signs/dishes.txt', 'data/signs/recipes.txt', 'data/signs/served.txt', 'data/signs/colours.txt', 'data/signs/scenes.txt', 'data/signs/names.txt', 'data/signs/noto.txt', 'data/signs/own.txt', 'data/signs/shelves.txt', 'data/lang/names.txt', 'data/lang/words.txt', 'data/lang/speech.txt', 'data/lang/units.txt', 'data/recipes.txt', 'data/variants.txt', 'data/recipes_en.txt', 'data/vocab.txt', 'data/products_ch.tsv', 'vendor/zxing.js', 'vendor/zxing.wasm', 'vendor/zxing-LICENSE.txt', 'vendor/qrcode.js'];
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

// ---------------------------------------------------------------- Benachrichtigungen (bell.js)

/** Was die Seite hier bereitlegt: wo die Haushalte liegen, die Schlüssel dazu und die Texte in der gewählten Sprache. null: Niemand will etwas hören. */
const book = () => new Promise((yes) => {
  const open = indexedDB.open('bell', 1); open.onupgradeneeded = () => open.result.createObjectStore('book'); open.onerror = () => yes(null);
  open.onsuccess = () => { const d = open.result, done = (v) => { d.close(); yes(v ?? null); }; try { const r = d.transaction('book').objectStore('book').get('now'); r.onsuccess = () => done(r.result); r.onerror = () => done(null); } catch { done(null); } };
});
const bytes = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
const plainText = (v) => (typeof v === 'string' ? v : ''), nameIn = (v) => plainText(v).trim().replace(/\s+/g, ' ').slice(0, 40).trim();
const localDay = (plus = 0) => { const d = new Date(); d.setDate(d.getDate() + plus); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/** Holt Einträge eines Haushalts und liest sie. Was fehlt oder nicht von dort stammt, ist null. */
async function entries(b, home, places) {
  const wait = AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined;
  const t = await (await fetch(`${b.config.token}/v1/token?key=${b.config.apiKey}`, { method: 'POST', signal: wait, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: b.refresh }) })).json();
  const key = await crypto.subtle.importKey('raw', bytes(home.key), 'AES-GCM', false, ['decrypt']);
  return Promise.all(places.map(async (p) => {
    try {
      const r = await fetch(`${b.config.firestore}/v1/projects/${b.config.project}/databases/(default)/documents/households/${home.remote}/entries/${p}`, { signal: wait, cache: 'no-store', headers: { Authorization: 'Bearer ' + t.id_token } }), c = bytes((await r.json()).fields.c.stringValue);
      return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: c.slice(0, 12), additionalData: new TextEncoder().encode(`${home.remote}/${p}`) }, key, c.slice(12))));
    } catch { return null; }
  }));
}
/** Was ein Eintrag für dieses Gerät heisst: {title, body, kind, ask, day, meal}, oder null, wenn er niemanden hier (mehr) etwas angeht. */
function meaning(b, home, [o, ...more]) {
  if (!o || o.type !== 'home') return null;
  const s = b.says, key = plainText(o.key), put = (text, ...v) => text.replace(/\{(\d)\}/g, (m, i) => v[i]), who = (n) => nameIn(n) || s.someone, with_ = more.filter(Boolean);
  const day = plainText(o.day), meal = plainText(o.meal), date = () => (day === localDay() ? s.today : day === localDay(1) ? s.tomorrow : new Date(day + 'T12:00').toLocaleDateString(b.locale, { weekday: 'long', day: 'numeric', month: 'long' }));
  const isMeal = /^\d{4}-\d\d-\d\d$/.test(day) && day >= localDay() && ['breakfast', 'lunch', 'dinner'].includes(meal), dishes = with_.filter((x) => x.type === 'plan' && x.day === day && (x.meal || 'dinner') === meal).map((x) => plainText(x.name)).filter(Boolean).join(', ').slice(0, 200);
  const lines = (...l) => l.filter(Boolean).join('\n'), what = () => [`${date()}, ${s[meal]}`, dishes].filter(Boolean).join(': '), at = { day, meal };
  if (key.startsWith('ask|')) return o.deleted || !Array.isArray(o.to) || !o.to.includes(b.uid) || !(o.until > Date.now()) ? null : { kind: 'ask', title: put(s.come, who(o.who), nameIn(o.home)), body: plainText(o.note).trim() && `«${plainText(o.note).trim().slice(0, 120)}»` };
  if (!isMeal) return null;
  if (key.startsWith('meal|')) {
    const to = plainText(o.to).split(' ').filter(Boolean), mine = !to.length || to.includes(home.me);
    if (o.by === home.me) return null;
    if (o.deleted || !mine) return { kind: 'off', ...at, title: s.off, body: lines(what(), put(s.by, who(o.who))) };
    return { kind: 'eat', ask: true, ...at, title: b.several ? put(s.eatIn, who(o.who), home.name) : put(s.eat, who(o.who)), body: lines(what(), plainText(o.note).trim() && `«${plainText(o.note).trim().slice(0, 120)}»`, s.ask) };
  }
  if (o.deleted) return null;
  if (key.startsWith('answer|')) return o.uid === home.me || !with_.some((x) => plainText(x.key).startsWith('meal|') && x.by === home.me) ? null : { kind: 'said', ...at, title: put(o.answer === 'yes' ? s.comes : s.stays, who(o.who)), body: what() };
  if (key.startsWith('cook|')) return o.uid !== home.me || o.by === home.me ? null : { kind: 'cook', ...at, title: put(s.cook, who(with_.find((x) => plainText(x.key).startsWith('person|') && x.id === o.by)?.who)), body: what() };
  return null;
}
/** Der Text der Nachricht zählt nicht: Wer den Haushalt verlassen hat, könnte sie noch schreiben. Etwas gezeigt wird immer, sonst nimmt Safari die Erlaubnis zurück. */
async function rings(data) {
  const b = await book().catch(() => null); let is = null, home = null, tag = 'news';
  try {
    const { h, e } = data.json(); home = b.homes.find((x) => x.remote === h);
    if (home && Array.isArray(e) && e.length <= 8 && e.every((p) => /^[0-9a-f]{32}$/.test(p))) { tag = `${h}|${e[0]}`; is = meaning(b, home, await entries(b, home, e)); }
  } catch { /* dann eben ohne Einzelheiten */ }
  const hour = new Date().getHours(), night = hour < 7 || hour >= 22;
  await self.registration.showNotification(is?.title ?? b?.says.app ?? 'Virtuelle Küche', {
    body: is ? is.body || '' : b?.says.news ?? 'Es gibt etwas Neues.', tag: is ? tag : 'news', renotify: !night, silent: night, icon: 'icons/192.png', badge: 'icons/bell.png', lang: b?.locale,
    data: { home: home?.remote ?? '', kind: is?.kind ?? '', day: is?.day ?? '', meal: is?.meal ?? '' }, ...(is?.ask && { actions: [{ action: 'yes', title: b.says.yes }, { action: 'no', title: b.says.no }] }),
  });
}
self.addEventListener('push', (e) => e.waitUntil(rings(e.data)));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const bell = { ...e.notification.data, answer: ['yes', 'no'].includes(e.action) ? e.action : '' };
  e.waitUntil((async () => {
    const [c] = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter((x) => x.url.startsWith(self.registration.scope));
    if (c) { await c.focus().catch(() => {}); return c.postMessage({ bell }); }
    return self.clients.openWindow('./#bell=' + new URLSearchParams(bell));
  })());
});
