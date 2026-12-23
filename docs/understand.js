// Versteht getippte und diktierte Sätze und kennt Barcodes. Die Regeln stecken in food.js,
// das aus dem Kotlin-Code der Android-App übersetzt ist.
import { db, store, parseAmount, daysLeft, isoDay } from './core.js';
import { t as T, lang, german } from './i18n.js';

const text = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.text(); };
/** Namen und Wörter; die anderen Sprachen braucht es auch auf Deutsch, weil in einem Haushalt jemand «jambon» schreiben kann. */
const WORDS = ['lexicon', 'everyday', 'misheard', 'vocab', 'lang/names', 'lang/words', 'lang/speech', 'lang/units'];
let food = null, loading = null, book = null;
/** Lädt das Wörterbuch; bis dahin (oder wenn es nicht klappt) gelten die Wörter so, wie sie dastehen. */
export function loadFood() {
  return loading ||= Promise.all([import('./food.js'), ...WORDS.map((n) => text(`data/${n}.txt`))]).then(([f, ...words]) => {
    WORDS.forEach((n, i) => f.setResource(n, words[i])); f.setLanguage(lang); f.understand('Milch'); food = f;
    store.tidy = f.tidy;
  }).catch((e) => { loading = null; console.warn('Wörterbuch fehlt', e); });
}
/** Fragt das Wörterbuch. Fehlt es oder scheitert es an einem Wort, gilt other: Daran darf keine Ansicht hängen bleiben. */
function ask(what, other, ...about) {
  try { return food?.[what](...about) ?? other; } catch (e) { console.warn(what, e); return other; }
}
function read(t) {
  const r = { have: [], gone: [], buy: [], used: [] };
  for (const line of ask('understand', [], t)) {
    const [kind, name, amount] = line.split('|');
    r[kind].push({ name, amount: amount ?? '' });
  }
  return r;
}
/** Wörter, die nur in gesprochenen Sätzen stehen, nicht in «500 g Mehl». */
const SPOKEN = /(^|[\s,.])(ich|wir|mir|hab|habe|haben|hat|händ|ha|ist|sind|isch|noch|no|leer|fehlt|fehlen|brauche|brauchen|bruche|kaufen|kein|keine|keinen|da|es gibt|im)(?=$|[\s,.])/i;
/** Dasselbe für andere Sprachen: Das Wörterbuch macht aus ihren Sätzen zuerst Englisch. */
const SPOKEN_ENGLISH = /(^|[\s,.])(i|we|have|has|is|are|there|still|more|no|empty|out|need|needs|buy|gone|missing|finished|used|bought|want|in)(?=$|[\s,.])/i;
const isSpoken = (t) => (german ? SPOKEN.test(t) : SPOKEN_ENGLISH.test(ask('spoken', t, t)));
const AND = { DE: 'und|sowie', FR: 'et', IT: 'e|ed', ES: 'y|e' }[lang] ?? 'and';
const BETWEEN = new RegExp(`,(?!\\d)|;|\\n|\\.\\s|\\s(?:${AND})\\s`, 'i');
/** {have, gone, buy, used} mit je {name, amount}; maybe sind unklare Wörter, die erst jemand bestätigen muss: [{kind, name, amount}]. */
export function understand(input) {
  const t = input.trim().replace(/[.!?]+$/, '');
  const r = read(t);
  if (food && (isSpoken(t) || r.gone.length + r.buy.length + r.used.length)) {
    const maybe = ask('guesses', [], t).map((l) => { const [kind, name, amount] = l.split('|'); return { kind, name, amount }; });
    if (r.have.length + r.gone.length + r.buy.length + r.used.length + maybe.length) return { ...r, maybe };
  }
  // Eine Aufzählung: jeder Teil für sich, auch wenn ihn das Wörterbuch nicht kennt («Zahnpasta»).
  const out = { have: [], gone: [], buy: [], used: [], maybe: [] };
  for (const part of t.split(BETWEEN).map((p) => p.trim()).filter(Boolean)) {
    const known = read(part).have, plain = parseAmount(part);
    if (known.length > 1 && part.split(/\s+/).length >= 4) out.have.push(...known);
    else out.have.push(known.length === 1 && known[0].amount && plain.amount && !/\d/.test(plain.amount) ? { name: plain.name, amount: known[0].amount } : plain);
  }
  return out;
}
/** Auf der Einkaufsliste gilt jedes Lebensmittel als «brauche ich», auch ohne dass es jemand dazusagt. */
export function understandShopping(input) {
  const u = understand(input);
  if (food && !u.gone.length && !u.used.length && isSpoken(input)) {
    const l = ask('forShopping', [], input).map((x) => { const [kind, name, amount] = x.split('|'); return { kind, name, amount }; });
    if (l.length) return { have: [], gone: [], used: [], buy: l.filter((x) => x.kind === 'sure'), maybe: l.filter((x) => x.kind === 'maybe').map((x) => ({ ...x, kind: 'buy' })) };
  }
  return { ...u, have: [], buy: [...u.have, ...u.buy], maybe: u.maybe.map((g) => (g.kind === 'have' ? { ...g, kind: 'buy' } : g)) };
}
/** Trennt Haltbarkeiten ab, damit «läuft am 24. ab» keine Menge wird: {text, dates: [{date, names}]}. */
export function splitDates(input) {
  try {
    const [text, ...dates] = food.saidDates(input);
    if (dates.length) return { text, dates: dates.map((l) => { const [date, names] = l.split('|'); return { date, names: names ? names.split(';') : [] }; }) };
  } catch { /* Wörterbuch noch nicht da oder iOS vor 16.4, das diese Muster nicht kennt */ }
  return { text: input, dates: [] };
}
/** Sammelbegriffe, unter denen Verschiedenes liegt (wie ClipDetector.MIXED). */
const MIXED = new Set(['fruit', 'berries', 'nuts', 'spices', 'herbs', 'vegmix', 'rootveg', 'pasta', 'cheese', 'beans', 'cabbage', 'mushroom', 'pickles', 'lemon', 'baking']);
/** Der übliche Ort einer Zutat und wie lange sie reicht: {place, lasts}. Gemerkt, weil das Nachschlagen beim Start dauert. */
const PLACES_VERSION = '2' + lang;
let usual = db.get('usual'), usualTimer;
if (usual?.v !== PLACES_VERSION) usual = { v: PLACES_VERSION, map: {} };
export function usualPlace(name) {
  const k = name.trim().toLowerCase();
  if (!usual.map[k]) {
    const said = ask('usualPlace', '', name);
    if (!said) return { place: 'CUPBOARD', lasts: 1 };
    usual.map[k] = said;
    clearTimeout(usualTimer); usualTimer = setTimeout(() => { try { db.set('usual', usual); } catch { /* voll: dann eben jedes Mal */ } }, 500);
  }
  const [place, lasts] = usual.map[k].split('|');
  return { place, lasts: +lasts };
}
/** Ob zwei Namen dieselbe Zutat meinen («Vollmilch» und «Milch»). */
export function sameFood(a, b) {
  if (a.trim().toLowerCase() === b.trim().toLowerCase()) return true;
  const k = ask('foodKey', '', a); return !!k && !MIXED.has(k) && k === ask('foodKey', '', b);
}

export const foodReady = () => !!food;
const capital = (s) => s[0].toUpperCase() + s.slice(1);
/** Der Name aus shelves.js («Rüebli|Karotten|Karotten|carrots», bei Regalen nur Deutsch und Englisch) in der gewählten Sprache. */
export function shelfName(names) { const all = names.split('|'); return german ? all[0] : capital(ask('foodFrom', all.at(-1), all.at(-1))); }
/** Ein deutscher Zutatenname in der gewählten Sprache. */
export const nameHere = (name) => (german ? name : ask('foodName', name, name));

// ---------------------------------------------------------------- Barcodes

let products = null, loadingProducts = null;
/** Nummer, Zutat (leer: der Produktname sagt es selbst), Name und Menge. Bleibt ein Text, das braucht am wenigsten Speicher. */
export const loadProducts = () => (loadingProducts ||= text('data/products_ch.tsv').then((t) => { products = '\n' + t; }).catch((e) => { loadingProducts = null; throw e; }));

/** Käse, Fleisch und anderes Abgewogenes: Die Ziffern 8 bis 12 sind der Preis, jede Packung hat also eine andere Nummer (wie Barcodes in Packaging.kt). */
const weighed = (c) => (c.length === 13 && ['21', '22', '24', '27', '28', '29'].includes(c.slice(0, 2)) && c[7] === '0') || c.length === 7;
/** Der Teil, der auf jeder Packung eines Produkts gleich ist. Amerikanische Codes haben eine Stelle weniger. */
export const productCode = (code) => { const c = code.length === 12 ? '0' + code : code; return weighed(c) ? c.slice(0, 7) : c; };
/** {name, product, amount} zu einem Barcode oder null. Selbst benannte gehen vor. */
export async function findProduct(code) {
  const c = productCode(code), mine = db.get('products', {}), own = mine[c] ?? mine[code];
  if (own) return own;
  await Promise.all([loadProducts(), loadFood(), loadList().catch((e) => console.warn(e))]);
  const abroad = list && lookUp(list, c);
  const at = products.indexOf(`\n${c}\t`); if (at < 0 && !abroad) return null;
  const end = products.indexOf('\n', at + 1), [, key, product, amount] = (abroad ?? products.slice(at + 1, end < 0 ? undefined : end)).split('\t');
  const name = key ? ask('foodName', key, key) : product;
  return { name: name.slice(0, 120), product: product === name ? '' : product, amount };
}
export function saveProduct(code, p) { db.set('products', { ...db.get('products', {}), [productCode(code)]: p }); }

// Barcodes anderer Länder: einmal geladen, danach auch ohne Internet da. Die Schweiz ist immer dabei.
export const COUNTRIES = [['ch', T`Schweiz`], ['de', T`Deutschland`], ['at', T`Österreich`], ['fr', T`Frankreich`], ['it', T`Italien`], ['es', T`Spanien`], ['nl', T`Niederlande`], ['be', T`Belgien`], ['gb', T`Grossbritannien und Irland`], ['us', T`USA`], ['ca', T`Kanada`], ['au', T`Australien und Neuseeland`]];
const LISTS = 'lists-1';
let list = null, loadingList = null;
export const country = () => db.get('country')?.key ?? 'ch';
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
/** Die Liste des gewählten Landes als Bytes; Text bräuchte doppelt so viel Speicher. */
function loadList() {
  const c = db.get('country');
  if (!c) return Promise.resolve();
  return loadingList ||= (async () => {
    const r = await (await caches.open(LISTS)).match('products/' + c.file);
    if (!r) { db.del('country'); throw new Error('Liste fehlt: ' + c.file); }
    list = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  })().catch((e) => { loadingList = null; throw e; });
}
/** Die Zeile zu einem Barcode; die Liste ist nach Barcode sortiert. */
function lookUp(b, code) {
  const line = (from) => { let end = b.indexOf(10, from); if (end < 0) end = b.length; return new TextDecoder().decode(b.subarray(from, end)); };
  let lo = 0, hi = b.length;
  while (lo < hi) {
    let at = (lo + hi) >> 1; while (at > lo && b[at - 1] !== 10) at--;
    const row = line(at), k = row.slice(0, row.indexOf('\t'));
    if (k === code) return row;
    if (k < code) { const end = b.indexOf(10, at); lo = end < 0 ? hi : end + 1; } else hi = at;
  }
  return null;
}
/** {file, mb, products} zu einem Land, nur mit Internet. */
export async function countryInfo(key) {
  const { files } = await (await fetch('products/index.json', { cache: 'no-cache' })).json();
  const file = Object.keys(files).find((f) => f.startsWith(key + '-'));
  if (!file) throw new Error('Keine Liste für ' + key);
  return { file, mb: Math.ceil(files[file].bytes / 1e6), ...files[file] };
}
/** Nur einzelne Einträge löschen: Ein gelöschter und gleich neu geöffneter Cache verliert in Safari seinen Inhalt. */
async function keepList(file) {
  const c = await caches.open(LISTS);
  for (const k of await c.keys()) if (!file || !k.url.endsWith('/' + file)) await c.delete(k);
}
/** Wählt ein Land und lädt seine Liste; die des vorherigen Landes wird gelöscht. */
export async function chooseCountry(key, progress = () => {}) {
  if (key === 'ch') { await keepList(); db.del('country'); list = loadingList = null; return; }
  if (!window.DecompressionStream) throw new Error('OLD');
  const info = await countryInfo(key), r = await fetch('products/' + info.file);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const parts = []; let got = 0;
  for (const reader = r.body.getReader(); ;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; progress(got / info.bytes); }
  const data = await new Blob(parts).arrayBuffer();
  if (hex(await crypto.subtle.digest('SHA-256', data)) !== info.sha256) throw new Error('Beschädigt: ' + info.file);
  await (await caches.open(LISTS)).put('products/' + info.file, new Response(data));
  db.set('country', { key, file: info.file }); list = loadingList = null;
  await keepList(info.file);
  await loadList();
}

// ---------------------------------------------------------------- Rezepte

/** Name, Beschreibung und Schritte der Rezepte, wenn sie nicht deutsch sein sollen. */
let foreign = null;
/** Alle Rezepte, [{id, name, desc, minutes, diet, cuisine, tools}]. */
export function loadBook() {
  return book ||= Promise.all([loadFood(), text('data/recipes.txt'), german ? '' : text('data/recipes_en.txt')]).then(([, recipes, english]) => {
    if (!food) throw new Error('Wörterbuch fehlt');
    food.setResource('recipes', recipes);
    foreign = german ? null : new Map(english.split('\n').filter(Boolean).map((l) => { const [name, desc, steps] = l.split('\t'); return ['b:' + name, { name: food.english(name, false), desc: food.english(desc, false), steps }]; }));
    return food.bookList().map((l) => { let [id, name, desc, minutes, diet, cuisine, tools] = l.split('|'); if (foreign) ({ name, desc } = foreign.get(id)); return { id, name, desc, minutes: +minutes, diet, cuisine, tools: tools ? tools.split(',') : [] }; });
  }).catch((e) => { book = null; throw e; });
}
export const allTools = () => food.applianceNames();
const names = (pantry) => pantry.map((i) => i.name);
/** Für jedes Rezept, was im Vorrat ist und wie viele Hauptzutaten fehlen: [{missing, used: [Vorrat]}]. */
export const checkBook = (pantry) => food.bookCheck(names(pantry)).map((l) => { const [missing, used] = l.split('|'); return { missing: +missing, used: used ? used.split(',').map((i) => pantry[i]) : [] }; });
export const recipeSteps = (id) => foreign?.get(id)?.steps.split('/').map((s) => food.english(s.trim(), true)) ?? food.bookSteps(id);
/** Zutatenliste für servings Personen: [{kind, name, amount, optional, state, have, short}]. */
export const recipeLines = (id, pantry, servings) => food.bookLines(id, names(pantry), pantry.map((i) => i.amount), servings).map((l) => {
  const [kind, name, amount, optional, state, have, short] = l.split('|'); return { kind, name, amount, optional: optional === '1', state, have: pantry[have] ?? null, short };
});
/** Was von einer Menge übrig bleibt: '' heisst nichts, null heisst nicht vergleichbar. */
export const amountLeft = (have, used) => food.amountLeft(have, used) ?? null;

// ---------------------------------------------------------------- Frische, Ernährung, eigene Rezepte, Kassenzettel

/** Was bald weg muss, das Dringendste zuerst: [{item, left, guess, life}]. */
export function useSoon(pantry) {
  const due = ask('useSoon', null, names(pantry), ...['expires', 'place', 'opened', 'since', 'good'].map((k) => pantry.map((i) => i[k] ?? '')));
  if (due) return due.map((l) => { const [n, left, guess, life] = l.split('|'); return { item: pantry[n], left: +left, guess: guess === '1', life: +life }; });
  return pantry.map((item) => ({ item, left: daysLeft(item.expires) ?? 99, guess: false, life: 0 })).filter((x) => x.left <= 3).sort((a, b) => a.left - b.left);
}
export const stillGood = (i) => ask('stillGood', isoDay(), i.name, i.place ?? '');
/** Offen, aber das ändert nichts an der Haltbarkeit (Reis, Gewürze). */
export const NO_LIMIT = '9999-12-31';
export const openUntil = (name) => ask('openUntil', NO_LIMIT, name);
export const openedIn = (t) => ask('openedIn', [], t);
/** Ob eine Zutat zu einer Ernährung passt. */
export const fits = (name, diet) => ask('fitsDiet', true, name, diet);
/** Ein eigenes Rezept so, wie die Liste der mitgelieferten Rezepte aussieht. */
export function ownRecipe(r) { return { id: 'm:' + r.id, name: r.name, desc: '', minutes: r.minutes, diet: ask('dietOf', 'MEAT', [...r.ingredients, r.name]), cuisine: '', tools: [], own: r }; }
export function ownLines(r, pantry, servings) {
  const parsed = r.ingredients.map(parseAmount);
  const rows = food.ownLines(parsed.map((i) => i.name), parsed.map((i) => i.amount), r.servings > 0 ? servings / r.servings : 1, names(pantry), pantry.map((i) => i.amount));
  return rows.map((l, i) => { const [amount, state, have, short] = l.split('|'); return { kind: 'M', name: parsed[i].name, amount, optional: false, state, have: pantry[have] ?? null, short }; });
}
/** Wie viele Tage Reste eines Rezepts im Kühlschrank halten: mit Reis weniger. */
export const leftoverDays = (r) => ask('leftoverDays', 1, r.id, r.own ? [...r.own.ingredients.map((l) => parseAmount(l).name), r.name] : []);
/** Was für mehrere Gerichte ([{id, servings}]) zusammen fehlt: [{name, amount}]. */
export const weekNeeds = (dishes, pantry) => food.weekNeeds(dishes.map((x) => x.id), dishes.map((x) => x.servings), names(pantry), pantry.map((i) => i.amount)).map((l) => { const [name, amount] = l.split('|'); return { name, amount }; });
/** Was auf dem Kassenzettel steht, aus Textstücken eines Fotos: [{name, amount, food}]. */
export const receiptItems = (pieces) => food.readReceipt(pieces.map((p) => p.text), pieces.flatMap((p) => [p.x, p.y, p.height, p.angle])).map((l) => { const [name, amount, known] = l.split('|'); return { name, amount, food: known === '1' }; });
