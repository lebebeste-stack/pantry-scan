// Versteht getippte und diktierte Sätze und kennt Barcodes. Die Regeln stecken in food.js,
// das aus dem Kotlin-Code der Android-App übersetzt ist.
import { db, store, foods, alike, parseAmount, daysLeft, isoDay } from './core.js';
import { t as T, lang, german } from './i18n.js';
import * as lists from './lists.js';

const text = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.text(); };
/** Namen und Wörter; die anderen Sprachen braucht es auch auf Deutsch, weil in einem Haushalt jemand «jambon» schreiben kann. */
const WORDS = ['lexicon', 'everyday', 'common', 'misheard', 'spellings', 'printed', 'vocab', 'cook/buy', 'cook/units', 'cook/measures', 'cook/weights', 'cook/quick', 'lang/names', 'lang/words', 'lang/speech', 'lang/units', 'signs/names', 'signs/dishes', 'signs/shelves', 'signs/amounts'];
let food = null, loading = null, book = null;
/** Lädt das Wörterbuch; bis dahin (oder wenn es nicht klappt) gelten die Wörter so, wie sie dastehen. */
export function loadFood() {
  return loading ||= Promise.all([import('./food.js'), ...WORDS.map((n) => text(`data/${n}.txt`))]).then(([f, ...words]) => {
    WORDS.forEach((n, i) => f.setResource(n, words[i])); f.setLanguage(lang); f.understand('Milch'); food = f;
    store.tidy = f.tidy;
    // Jede Ansicht fragt nach jedem Namen und jeder Menge, darum gemerkt. Eine Panne beim Nachschlagen ändert nichts am Eintrag.
    const remembered = (what) => { const known = new Map(); return (t, name = '') => { const key = `${t}\n${name}`; let r = known.get(key); if (r === undefined) { r = ask(what, t, t, name); if (known.size > 5000) known.clear(); known.set(key, r); } return r; }; };
    const proper = remembered('properName'), amount = remembered('saidAmount'), amountOf = remembered('amountOf');
    Object.assign(foods, {
      ready: true, proper: (name) => proper(name), same: (a, b) => ask('sameName', false, a, b), amount: (t) => (t ? amount(t) : ''), amountOf: (t, name) => (t ? amountOf(t, name) : ''), fits: (t, name) => ask('fitsAmount', true, t, name),
      line: (name, amount) => ask('lineOf', `${amount} ${name}`.trim(), name, amount),
      // Was Routinen an den Einträgen des Vorrats notieren (Routines.kt).
      eaten: (all) => ask('routineFoods', [], all), kin: (a, b) => ask('kin', false, a, b), settle: (all, now, after) => ask('settle', null, all, now, after),
      diary(old, amount, time, counted, used) { try { return f.diary(old, amount, time, counted, !!old.auto || used()); } catch (e) { console.warn('Tagebuch', e); return old.auto; } },
    });
  }).catch((e) => { loading = null; console.warn('Wörterbuch fehlt', e); });
}
/** Die Regeln der App, sobald sie geladen sind, sonst null (home.js und quick.js rechnen damit). */
export const rules = () => food;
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
/** «Die Eier» sind im Vorrat «Eier». */
const ARTICLE = { DE: /^(?:die|der|das|den|unsere?n?|meine?n?)\s+/i, FR: /^(?:les?|la|des|mes|nos)\s+/i, IT: /^(?:il|lo|la|i|gli|le)\s+/i, ES: /^(?:el|la|los|las)\s+/i }[lang] ?? /^(?:the|our|my)\s+/i;
const AND = { DE: 'und|sowie', FR: 'et', IT: 'e|ed', ES: 'y|e' }[lang] ?? 'and';
const BETWEEN = new RegExp(`,(?!\\d)|;|\\n|\\.\\s|\\s(?:${AND})\\s`, 'i');
const item = (l) => { const [name, amount = ''] = l.split('|'); return { name, amount }; };
/** Ein Satz, der sagt, wohin etwas soll («Milch in den Vorrat», «zwei Zwiebeln auf die Einkaufsliste»), so, wie ihn understand kennt: {text, off: was von der Einkaufsliste weg soll, home: was in den Vorrat soll}.
 *  shopping: Er steht auf der Einkaufsseite. Nur dort gibt es home, sonst sagt das der Satz. */
export function aimed(t, shopping = false) {
  const [text, ...more] = ask('aimed', [t], t, shopping), of = (k) => more.filter((l) => l[0] === k).map((l) => l.slice(1));
  return { text, off: of('-'), home: of('+').map(item) };
}
/** Ob ein Satz sagt, dass etwas ausgegangen ist («die Milch ist leer»), und nicht nur, dass keines da ist («da hat es keine Nüsse drin»). */
export const ranOut = (t) => ask('ranOut', true, t);
/** Was laut einem Satz zu kaufen und nichts zu essen ist: «Wir brauchen WC-Papier», «Die Zahnpasta ist leer». */
const thingsIn = (t) => ask('thingsToBuy', [], t).map(item);
/**
 * {have, gone, buy, used} mit je {name, amount}; maybe sind unklare Wörter, die erst jemand bestätigen muss: [{kind, name, amount}]. bought: Was da ist, wurde eben gekauft. left: Es ist, was davon noch übrig ist.
 * whole: ein Satz, den remembered zusammengesetzt hat; null, wenn er nichts ergibt. Der zweite Teil davon war said.
 */
export function understand(input, whole = false, said = input) {
  const things = thingsIn(said), rest = things.length ? ask('withoutThings', input, input) : input, u = (rest.trim() ? meant(rest, whole) : null) ?? (whole && !things.length ? null : { have: [], gone: [], buy: [], used: [], maybe: [] });
  return u && { ...u, buy: [...u.buy, ...things], nothing: !!u.nothing && !things.length, bought: ask('saidBought', false, input), left: ask('saidLeft', false, input) };
}
function meant(input, whole) {
  // Zusammengesetztes bleibt Zeichen für Zeichen gleich, sonst übersetzt das Wörterbuch es ein zweites Mal.
  const t = whole ? input : input.trim().replace(/[.!?]+$/, '');
  const r = read(t), guesses = () => ask('guesses', [], t).map((l) => { const [kind, name, amount] = l.split('|'); return { kind, name, amount }; });
  if (whole) { const maybe = guesses(); return r.have.length + r.gone.length + r.buy.length + r.used.length + maybe.length ? { ...r, maybe } : null; }
  // Wer nur ein paar Wörter tippt, meint vielleicht genau die: «Wienerli im Teig» sind keine Wienerli.
  const asIs = (maybe) => (maybe.length && t.length <= 40 && t.split(/\s+/).length <= 4 && !ask('speaks', true, t) && !maybe.some((g) => g.name.toLowerCase() === t.toLowerCase()) ? [...maybe, { kind: 'have', ...parseAmount(t) }] : maybe);
  if (food && (isSpoken(t) || r.gone.length + r.buy.length + r.used.length)) {
    const maybe = guesses();
    if (r.have.length + r.gone.length + r.buy.length + r.used.length) return { ...r, maybe };
    if (maybe.length) return { ...r, maybe: asIs(maybe) };
  }
  // «Tom trinkt Milch» erwähnt Lebensmittel nur. Vielleicht war doch eines gemeint, das steht dann zum Antippen da.
  const talk = ask('talkAbout', [], t);
  if (talk.length) return { ...r, maybe: talk.map((name) => ({ kind: 'have', name, amount: '' })) };
  // «Ich brauche noch» oder «2» allein nennt nichts, was in den Vorrat gehört.
  if ((isSpoken(t) || ask('onlyAmount', false, t)) && ask('namesNothing', false, t)) return { ...r, maybe: [], nothing: true };
  // «Ich brauche ein Geschenk für Lena»: Das gehört nicht in den Vorrat, aber vielleicht auf die Liste.
  const wish = food && isSpoken(t) ? ask('forShopping', [], t).map((l) => ({ ...item(l.slice(l.indexOf('|') + 1)), kind: 'buy' })) : [];
  if (wish.length) return { ...r, maybe: asIs(wish) };
  // Eine Aufzählung: jeder Teil für sich, auch wenn ihn das Wörterbuch nicht kennt («Zahnpasta»).
  const parts = t.split(BETWEEN).map((p) => p.trim()).filter(Boolean), out = { have: [], gone: [], buy: [], used: [], maybe: [] };
  // «Rüebli und Tomaten, 2 und 3»: Die Mengen gehören zu den Zutaten davor.
  const alone = parts.map((p) => ask('onlyAmount', false, p));
  if (r.have.length > 1 && alone.includes(true) && parts.every((p, i) => alone[i] || read(p).have.length)) return { ...r, maybe: [] };
  for (const part of parts) {
    const known = read(part).have, plain = parseAmount(part);
    if (known.length === 1) plain.name = plain.name.replace(ARTICLE, '');
    if (known.length > 1 && part.split(/\s+/).length >= 4) out.have.push(...known);
    else out.have.push(known.length === 1 && known[0].amount && plain.amount && !/\d/.test(plain.amount) ? { name: plain.name, amount: known[0].amount } : { ...plain, name: foods.proper(plain.name) });
  }
  return out;
}
/** Was ein Satz mit den letzten zusammen heisst («Rüebli und Tomaten», dann «2 und 3»), sonst null: {text, undo: [Name], ask: [{kind, name, amount}]}. tells: Der Satz nannte auch ein Datum. */
export function remembered(text, tells) {
  const [first, ...more] = ask('remembered', ['alone|'], text, Date.now(), tells);
  if (!first.startsWith('joined|')) return null;
  const rows = more.map((l) => { const [kind, name, amount = ''] = l.split('|'); return { kind, name, amount }; });
  return { text: first.slice(7), undo: rows.filter((x) => x.kind === 'undo').map((x) => x.name), ask: rows.filter((x) => x.kind !== 'undo') };
}
/** Ab hier beginnt ein neues Gespräch, zum Beispiel in einem anderen Haushalt. */
export const forget = () => { ask('forget'); };
/** Auf der Einkaufsliste gilt jedes Lebensmittel als «brauche ich», auch ohne dass es jemand dazusagt. */
export function understandShopping(input) {
  const u = understand(input);
  if (food && !u.gone.length && !u.used.length && (isSpoken(input) || thingsIn(input).length)) {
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
/** So viel von einem Namen, wie nachgeschlagen und gemerkt wird. Eintippen lassen sich höchstens 120 Zeichen; mit Hunderten von Namen zu Tausenden könnte jemand im Haushalt die Seite sonst bei jedem Start zwanzig Sekunden lang aufhalten. */
const brief = (name) => name.slice(0, 200);
/** Der übliche Ort einer Zutat und wie lange sie reicht: {place, lasts}. Gemerkt, weil das Nachschlagen beim Start dauert. */
const PLACES_VERSION = '3' + lang;
let usual = db.get('usual'), usualTimer;
if (usual?.v !== PLACES_VERSION) usual = { v: PLACES_VERSION, map: {} };
// Ohne Prototyp, sonst wäre eine Zutat namens «constructor» schon bekannt.
usual.map = Object.assign(Object.create(null), usual.map);
export function usualPlace(name) {
  const k = brief(name).trim().toLowerCase();
  if (!usual.map[k]) {
    const said = ask('usualPlace', '', brief(name));
    if (!said) return { place: 'CUPBOARD', lasts: 1 };
    usual.map[k] = said;
    clearTimeout(usualTimer); usualTimer = setTimeout(() => { try { db.set('usual', usual); } catch { /* voll: dann eben jedes Mal */ } }, 500);
  }
  const [place, lasts] = usual.map[k].split('|');
  return { place, lasts: +lasts };
}
/** Ob zwei Namen dieselbe Zutat meinen («Vollmilch» und «Milch»). */
export const sameFood = (a, b) => alike(a, b) || ask('sameKind', false, a, b);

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
export const weighed = (c) => (c.length === 13 && ['21', '22', '24', '27', '28', '29'].includes(c.slice(0, 2)) && c[7] === '0') || c.length === 7;
/** Der Teil, der auf jeder Packung eines Produkts gleich ist. Amerikanische Codes haben eine Stelle weniger. */
export const productCode = (code) => { const c = code.length === 12 ? '0' + code : code; return weighed(c) ? c.slice(0, 7) : c; };
/** {name, product, amount} zu einem Barcode oder null. Selbst benannte gehen vor, dann kommt das eigene Land, dann alle anderen (wie ProductLibrary in Packaging.kt). */
export async function findProduct(code) {
  const c = productCode(code), mine = db.get('products', {}), own = mine[c] ?? mine[code];
  if (own) return own;
  const [, , there] = await Promise.all([loadProducts(), loadFood(), moved().then(lists.have).catch((e) => { console.warn(e); return []; })]);
  const swiss = () => { const at = products.indexOf(`\n${c}\t`), end = products.indexOf('\n', at + 1); return at < 0 ? null : products.slice(at + 1, end < 0 ? undefined : end); };
  const abroad = (file) => lists.find(file, c).catch((e) => { console.warn(e); return null; });
  const here = db.get('country')?.file; let row = here ? there.includes(here) && await abroad(here) : swiss();
  // Die Nummer von Abgewogenem vergibt jedes Land selbst, im nächsten ist es etwas anderes.
  if (!row && !weighed(c)) {
    const foreign = (f) => (TONGUE[f.split('-')[0]] ?? 'en') !== lang.slice(0, 2).toLowerCase(), more = (everywhere() ? there : []).filter((f) => f !== here).sort((a, b) => foreign(a) - foreign(b));
    // Manche Listen kennen nur den Namen des Produkts, andere sagen auch, was es ist.
    const all = [...await Promise.all(more.map(abroad)), here ? swiss() : null].filter(Boolean); row = all.find((r) => r.split('\t')[1]) ?? all[0];
  }
  if (!row) return null;
  const [, key, product, amount = ''] = row.split('\t'), name = key ? ask('foodName', key, key) : product;
  return { name: name.slice(0, 120), product: product === name ? '' : product, amount: foods.amount(neat(amount)) };
}
const UNIT = [[/^gr?(?:s|am(?:m(?:es?|i)?|s)?)?$/, 'g'], [/^(?:kg|kilos?)$/, 'kg'], [/^ml$/, 'ml'], [/^cl$/, 'cl'], [/^dl$/, 'dl'], [/^(?:lt?|lit(?:res?|ers?|ro|ri))$/, 'l'], [/^(?:p(?:c|ce|ie|iè)(?:c?es?)?s?|st(?:k|ück)?|unknown)$/, '']];
/** In den Listen steht «1L», «180g», «500 g ℮», «6pcs» oder «6 x 330ml». So schreibt es, wer es einträgt: «1 l», «180 g», «500 g», «6», «6 x 330 ml». */
export function neat(amount) {
  const m = /^(\d+(?:[.,]\d+)?)\s*(\p{L}+)\.?(?:\s*(?:℮|e))?$/u.exec(amount.trim()), unit = m && UNIT.find(([re]) => re.test(m[2].toLowerCase()));
  // «1.000 g» ist ein Kilo und keine Kommazahl.
  return unit ? `${/[.,]\d{3}$/.test(m[1]) ? m[1] : decimal(m[1].replace(',', '.'))} ${unit[1]}`.trim() : amount.trim().replace(/(\d)(?=(?:k?g|[cdm]?l|stk)\b)/gi, '$1 ');
}
export function saveProduct(code, p) { db.set('products', { ...db.get('products', {}), [productCode(code)]: p }); }

// Barcodes anderer Länder: einmal geladen, danach auch ohne Internet da. Die Schweiz ist immer dabei.
export const COUNTRIES = [['ch', T`Schweiz`], ['de', T`Deutschland`], ['at', T`Österreich`], ['fr', T`Frankreich`], ['it', T`Italien`], ['es', T`Spanien`], ['nl', T`Niederlande`], ['be', T`Belgien`], ['gb', T`Grossbritannien und Irland`], ['us', T`USA`], ['ca', T`Kanada`], ['au', T`Australien und Neuseeland`]];
const TONGUE = { de: 'de', at: 'de', fr: 'fr', be: 'fr', it: 'it', es: 'es', nl: 'nl' };
export const country = () => db.get('country')?.key ?? 'ch';
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
let moving = null;
/** Einmal je Start: Was niemand mehr braucht, kommt weg, falls das Löschen einmal unterbrochen wurde. Und bis 1.10 lag die Liste des Landes an einem Stück im Cache: umräumen. */
const moved = () => (moving ||= (async () => {
  const c = db.get('country'), there = await lists.have();
  if (!everywhere() && there.some((f) => f !== c?.file)) await lists.keep([c?.file]);
  if (!c || there.includes(c.file)) return;
  const old = await caches.open('lists-1'), r = await old.match('products/' + c.file);
  if (!r) { db.del('country'); return; }
  await lists.put(c.file, await r.arrayBuffer()); await old.delete('products/' + c.file);
})().catch((e) => { moving = null; throw e; }));
/** Was es im Netz gibt: [{key, file, products, bytes, sha256}], nur mit Internet. */
async function published() {
  const { files } = await (await fetch('products/index.json', { cache: 'no-cache' })).json();
  return Object.entries(files).map(([file, f]) => ({ key: file.split('-')[0], file, ...f }));
}
const megabytes = (l) => Math.ceil(l.reduce((n, f) => n + f.bytes, 0) / 1e6);
/** {file, mb, products} zu einem Land, nur mit Internet. */
export async function countryInfo(key) {
  const f = (await published()).find((x) => x.key === key); if (!f) throw new Error('Keine Liste für ' + key);
  return { ...f, mb: megabytes([f]) };
}
/** Listen auspacken kann Safari ab iOS 16.4. */
export const canUnpack = () => !!window.CompressionStream;
async function fetchList(f, progress) {
  if (!canUnpack()) throw new Error('OLD');
  const r = await fetch('products/' + f.file); if (!r.ok) throw new Error('HTTP ' + r.status);
  const data = new Uint8Array(f.bytes); let got = 0;
  for (const reader = r.body.getReader(); ;) {
    const { done, value } = await reader.read(); if (done) break;
    if (got + value.length > f.bytes) throw new Error('Zu gross: ' + f.file);
    data.set(value, got); got += value.length; progress(got);
  }
  if (hex(await crypto.subtle.digest('SHA-256', data)) !== f.sha256) throw new Error('Beschädigt: ' + f.file);
  await lists.put(f.file, data);
}
/** Wählt ein Land und lädt seine Liste. Die des vorherigen Landes wird gelöscht, ausser alle sollen da sein. */
export async function chooseCountry(key, progress = () => {}) {
  await moved().catch(() => {});
  const there = await lists.have().catch(() => []);
  if (key === 'ch') { db.del('country'); if (!everywhere()) await lists.keep([]).catch(() => {}); return; }
  const f = there.find((x) => x.startsWith(key + '-')) ?? await (async () => { const i = await countryInfo(key); await fetchList(i, (got) => progress(got / i.bytes)); return i.file; })();
  db.set('country', { key, file: f });
  if (!everywhere()) await lists.keep([f]);
}

// Alle Länder auf einmal, für Reisen und importierte Produkte.
export const everywhere = () => db.get('everywhere', false);
let loadingAll = null;
/** Der laufende Download aller Länder oder null: {part (0 bis 1), told, end}. told wird bei jedem Fortschritt aufgerufen. */
export const allLoading = () => loadingAll;
/** {ready, missing, mb}: wie viele Länder samt der Schweiz da sind, wie viele fehlen und wie gross die sind. Nur mit Internet, ohne sind missing und mb null. */
export async function allState() {
  await moved().catch(() => {});
  const there = await lists.have().catch(() => []), ready = there.length + 1;
  try { const rest = (await published()).filter((f) => !there.includes(f.file)); return { ready, missing: rest.length, mb: megabytes(rest) }; } catch { return { ready, missing: null, mb: null }; }
}
/** Lädt, was noch fehlt, die kleinen zuerst. Jede Liste gilt, sobald sie da ist; nach einem Abbruch geht es mit den übrigen weiter. */
export function loadEverywhere() {
  if (loadingAll) return loadingAll.end;
  if (!canUnpack()) return Promise.reject(new Error('OLD'));
  const now = loadingAll = { part: 0, told: () => {}, end: null };
  db.set('everywhere', true);
  now.end = (async () => {
    await moved().catch(() => {});
    const there = await lists.have(), rest = (await published()).filter((f) => !there.includes(f.file)).sort((a, b) => a.bytes - b.bytes), all = rest.reduce((n, f) => n + f.bytes, 0); let before = 0;
    for (const f of rest) {
      if (!everywhere()) break; // inzwischen ausgeschaltet
      await fetchList(f, (got) => { now.part = (before + got) / all; now.told(now.part); }); before += f.bytes;
    }
    if (!everywhere()) await lists.keep([db.get('country')?.file]);
  })().finally(() => { loadingAll = null; });
  return now.end;
}
/** Gilt sofort; gelöscht wird nebenher. */
export function onlyHere() { db.del('everywhere'); return lists.keep([db.get('country')?.file]).catch((e) => console.warn(e)); }

// ---------------------------------------------------------------- Rezepte

/** Name, Beschreibung und Schritte der Rezepte, wenn sie nicht deutsch sein sollen. */
let foreign = null;
/** Französisch, italienisch und spanisch sind sie ganz übersetzt und stehen in einer eigenen Datei. Wer sie noch nie geladen hat und jetzt kein Internet, liest sie englisch. */
let tongue = { FR: 'fr', IT: 'it', ES: 'es' }[lang];
const abroad = () => (tongue ? text(`data/lang/recipes_${tongue}.txt`).catch(() => { tongue = undefined; return abroad(); }) : text('data/recipes_en.txt'));
/** Die englischen Texte zu jeder Kennung. Bei einer veganen oder vegetarischen Art heisst «=», dass es wie im Original ist. */
function readEnglish(lines) {
  const all = new Map();
  for (const l of lines) if (l) {
    const [key, desc, steps, name] = l.split('\t'), [of, kind] = key.split('#'), o = all.get('b:' + of), old = o?.steps ?? [];
    all.set('b:' + key, { name: food.english(!kind ? key : name !== '=' ? name : `${of} (${kind})`, false), desc: kind && desc === '=' ? o.desc : food.english(desc, false),
      steps: steps.split('/').map((s) => s.trim()).map((s) => (kind && s.startsWith('=') ? old[s.slice(1) - 1] : s)) });
  }
  return all;
}
/** Alle Rezepte und danach ihre veganen und vegetarischen Arten, [{id, of, n, name, desc, minutes, diet, cuisine, tools}]. of ist die Kennung des Gerichts, n die Stelle in der Liste. */
export function loadBook() {
  return book ||= Promise.all([loadFood(), text('data/recipes.txt'), text('data/variants.txt'), german ? '' : abroad()]).then(([, recipes, variants, other]) => {
    if (!food) throw new Error('Wörterbuch fehlt');
    if (tongue) food.setResource('lang/recipes_' + tongue, other);
    food.setResource('recipes', recipes); food.setResource('variants', variants);
    const list = food.bookList().map((l) => l.split('|'));
    foreign = german ? null : tongue ? new Map(list.map(([id]) => { const [name, desc, ...steps] = food.recipeHere(id); return [id, { name, desc, steps }]; })) : readEnglish(other.split('\n'));
    return list.map(([id, name, desc, minutes, diet, cuisine, tools], n) => { if (foreign) ({ name, desc } = foreign.get(id)); return { id, of: id.split('#')[0], n, name, desc, minutes: +minutes, diet, cuisine, tools: tools ? tools.split(',') : [] }; });
  }).catch((e) => { book = null; throw e; });
}
/** Die Kennung, unter der ein Rezept hier steht; '' heisst, es gibt es nicht. Eine unbekannte Art eines Gerichts ist das Original. */
export const bookId = (id) => food.bookId(id);
/** Wie streng eine Ernährung ist: Mit Fleisch 0, vegan 3. */
export const strict = (diet) => ['MEAT', 'FISH', 'VEGETARIAN', 'VEGAN'].indexOf(diet);
/** Jedes Gericht einmal, für jemanden, der diese Arten isst: das Original, sonst die Fassung, die ihm am nächsten kommt. */
export function dishes(all, kinds) {
  const best = new Map();
  for (const r of all) if (kinds.includes(r.diet)) { const b = best.get(r.of); if (!b || (b.id !== b.of && strict(r.diet) < strict(b.diet))) best.set(r.of, r); }
  return [...best.values()];
}
/** Welche Fassungen eines Gerichts zur Auswahl stehen, das Original zuerst. Die gezeigte r ist immer dabei. */
export const versions = (r, all, kinds) => (r.own ? [] : all.filter((x) => x.of === r.of && (x === r || kinds.includes(x.diet))).sort((a, b) => (b.id === b.of) - (a.id === a.of) || strict(a.diet) - strict(b.diet)));
const inBook = [];
/** Die Namen der Zutaten dieser Rezepte in Kleinbuchstaben, zum Suchen, je an der Stelle n des Rezepts. */
export function bookFoods(list) {
  const open = list.filter((r) => inBook[r.n] === undefined).map((r) => r.n);
  if (open.length) food.bookFoods(open).forEach((l, i) => { inBook[open[i]] = l.toLowerCase(); });
  return inBook;
}
export const allTools = () => food.applianceNames();
const names = (pantry) => pantry.map((i) => brief(i.name));
/** Für jedes dieser Rezepte, was im Vorrat ist und wie viele Hauptzutaten fehlen: [{missing, used: [Vorrat]}]. */
export const checkBook = (pantry, list) => food.bookCheck(names(pantry), list.map((r) => r.n)).map((l) => { const [missing, used] = l.split('|'); return { missing: +missing, used: used ? used.split(',').map((i) => pantry[i]) : [] }; });
export const recipeSteps = (id) => foreign?.get(id)?.steps.map((s) => (tongue ? s : food.english(s, true))) ?? food.bookSteps(id);
/** Wie ein mitgeliefertes Rezept in der gewählten Sprache heisst; '' ohne Rezeptbuch. Deutsche Namen weiss food.js selbst. */
export const bookName = (id) => foreign?.get(id)?.name ?? '';
/**
 * Zutatenliste für servings Personen: [{kind, name, food (wie sie ohne Menge heisst), amount, optional, spare, wish, state, have, there, short, buy, de, whole}].
 * optional: Danach fragt niemand beim Aussuchen, weil es die meisten zu Hause haben (Butter, Mehl) oder weil es auch ohne geht; spare: nur das zweite; wish: «nach Wunsch» gehört daneben.
 * have ist der Eintrag im Vorrat, there, wie viel da ist, wenn es mehrere sind, alles zusammen, short, wie viel davon fehlt. buy ist, was man davon einkauft ({name, text, need}), de der deutsche Name, whole der von dem, wovon es ein Teil ist.
 */
export const recipeLines = (id, pantry, servings) => food.bookLines(id, names(pantry), pantry.map((i) => i.amount), servings).map(({ at, ...l }) => ({ ...l, have: pantry[at] ?? null }));
/** Wovon diese Rezepte für people Personen zu wenig finden (0: für so viele, wie im Rezept stehen), je Rezept ['3 Eier']. Das dauert, darum nur für solche fragen, die man fast kochen kann. */
export const bookShort = (pantry, list, people) => (list.length ? food.bookShort(names(pantry), pantry.map((i) => i.amount), list.map((r) => r.n), people) : []);
/** Was von einer Menge übrig bleibt: '' heisst nichts, '?' heisst, dass niemand weiss, wie viel, null, dass es sich nicht vergleichen lässt. */
export const amountLeft = (name, have, used) => ask('amountLeft', null, name, have, used) ?? null;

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
  const rows = food.ownLines(r.ingredients, r.servings > 0 ? servings / r.servings : 1, names(pantry), pantry.map((i) => i.amount));
  return rows.map(({ at, ...l }) => ({ kind: 'M', food: l.name, optional: false, spare: false, wish: false, de: '', whole: '', ...l, have: pantry[at] ?? null }));
}
/** Wie viele Tage Reste eines Rezepts im Kühlschrank halten: mit Reis weniger. */
export const leftoverDays = (r) => ask('leftoverDays', 1, r.id, r.own ? [...r.own.ingredients.map((l) => parseAmount(l).name), r.name] : []);

// ---------------------------------------------------------------- Einkaufen

/** Was man für eine Zeile wie «2 EL Butter» einkauft: {name, text, need}. Eine Menge steht im Text nur, wenn man sie so kaufen kann; need ist, wie viel es davon braucht. */
export const buyLine = (line) => ask('buyLine', null, line) ?? { name: line, text: line, need: '' };
/** Eine Zahl mit Punkt oder Komma, wie es die Sprache schreibt. Nur für Mengen, die ausgerechnet sind. */
export const decimal = (number) => ask('decimal', number, number);
/** «1 Zwiebel», aber «2 Zwiebeln»: ein Name, wie er nach einer Menge heisst. */
export const namedFor = (name, amount) => ask('namedFor', name, name, amount);
/** Ob ein Eintrag auf der Liste diese Zutat ist, auch «Zwiebeln» für «Zwiebel». */
export const sameBuy = (a, b) => alike(a, b) || ask('sameBuy', false, a, b);
/** Wasser aus dem Hahn kauft niemand. */
export const fromTheTap = (name) => ask('fromTheTap', false, name);
/** Die Regale im Laden, in der Reihenfolge, in der man daran vorbeikommt (wie Aisles.kt): [Kennung, Name]. */
export const AISLES = [['FRESH', T`Obst & Gemüse`], ['BREAD', T`Brot & Backwaren`], ['CHILLED', T`Milch, Eier & Kühlregal`], ['MEAT', T`Fleisch & Fisch`], ['DRY', T`Haltbares`], ['FROZEN', T`Tiefgekühltes`], ['DRINKS', T`Getränke`], ['HOUSEHOLD', T`Haushalt & Drogerie`], ['OTHER', T`Anderes`]];
/** Gemerkt auf diesem Gerät: Ein unbekanntes Wort nachzuschlagen dauert bis zu einer halben Sekunde. */
const AISLES_VERSION = '2' + lang, MOST_AISLES = 600;
let shelved = db.get('aisles'), shelvedTimer;
if (shelved?.v !== AISLES_VERSION) shelved = { v: AISLES_VERSION, map: {} };
shelved.map = Object.assign(Object.create(null), shelved.map);
const aisleKey = (entry) => brief(entry).trim().toLowerCase();
/** Das Regal eines Eintrags, wenn es schon einmal gesucht wurde, sonst null. */
export const knownAisle = (entry) => shelved.map[aisleKey(entry)] ?? null;
/** Sucht das Regal. Ohne Wörterbuch gibt es noch keine Antwort. */
export function findAisle(entry) {
  if (!food) return null;
  const k = aisleKey(entry), found = AISLES.some(([a]) => a === shelved.map[k]) ? shelved.map[k] : ask('aisle', 'OTHER', brief(entry));
  if (shelved.map[k] === found) return found;
  if (Object.keys(shelved.map).length >= MOST_AISLES) shelved.map = Object.create(null);
  shelved.map[k] = found;
  clearTimeout(shelvedTimer); shelvedTimer = setTimeout(() => { try { db.set('aisles', shelved); } catch { /* voll: dann eben jedes Mal */ } }, 500);
  return found;
}

/** Gleich für jede Schreibweise derselben Sache: «2 l Milch» und «Milch». */
export const buyKey = (entry) => ask('buyKey', parseAmount(entry).name.toLowerCase(), brief(entry));
/** Die Zeichnung (signs.js) zu einem Eintrag, '' für keine, und die zu einem fertigen Gericht, wie immer jemand es nennt. */
export const signOf = (entry) => ask('signOf', '', brief(entry));
export const dishSign = (name) => ask('dishSign', 'plate', brief(name));
/** Alle Zeichnungen für Gerichte, in der Reihenfolge zum Auswählen. */
export const dishSigns = () => ask('dishSigns', ['plate']);
/** Was die Regale im Laden haben und zu dieser Ernährung passt, zum Stöbern: [[Kennung des Regals, Name, …], …]. */
export const shopShelves = (eats) => ask('shopShelves', [], eats);
/** Womit man im Laden rechnet, zum Antippen: ein oder zwei Kilo Mehl, sechs oder zehn Eier. */
export const usualAmounts = (name) => ask('usualAmounts', ['1', '2', '3', '4'], brief(name));
/** «milch» heisst «Milch» und «creme fraiche» «Crème fraîche», «iPad-Hülle» bleibt. */
export const written = (t) => ask('writtenRight', t, t);
export const openShelves = () => { ask('openShelves'); };
const ALSO = new RegExp(`\\s(?:${AND})\\s`, 'i');
/** Was so beginnt oder so etwas enthält, ist gesagt und nicht nur aufgezählt. «Thunfisch im eigenen Saft» ist es nicht. */
const TOLD = /(^|[\s,.])(ich|wir|mir|hab|habe|haben|hat|händ|ist|sind|isch|noch|leer|fehlt|fehlen|brauche|brauchen|bruche|kaufen|kein|keine|keinen|es gibt)(?=$|[\s,.])/i;
const TOLD_ENGLISH = /(^|[\s,.])(i|we|have|has|is|are|there|still|need|needs|buy|gone|missing|finished|used|bought|want)(?=$|[\s,.])/i;
const isTold = (t) => (german ? TOLD.test(t) : TOLD_ENGLISH.test(ask('spoken', t, t))) || ask('speaks', false, t);
/** «Ein paar Äpfel» sind nicht einer. */
const VAGUE = /^\S+\s(?:paar|bisschen|bisserl|bitz\S*|wenig|chli|peu|paire|po|po['’]|poco|paio|par|poquito|pizca)\s/i;
/** Mengen in Worten, wie sie die Tastatur beim Diktieren schreibt: «Zwei Liter Milch» ist «2 l Milch». Der Name bleibt, wie er dasteht. */
function inDigits(thing) {
  const words = thing.split(/\s+/); if (words.length < 2 || /\d/.test(thing) || VAGUE.test(thing)) return thing;
  let k = 0, amount = '';
  for (let i = 1; i < words.length; i++) { const a = ask('inDigits', '', words.slice(0, i).join(' ')); if (a && a !== amount) { amount = a; k = i; } }
  // Andere Sprachen kennen Packungen nur in der Mehrzahl. Dort bleibt stehen, was jemand schrieb, und nur die Zahl wird eine.
  if (!german && !/^[\d.,]+(?: (?:g|kg|ml|cl|dl|l))?$/.test(amount)) { amount = ask('inDigits', '', words[0]); k = 1; }
  return /\d/.test(amount) ? `${amount} ${words.slice(k).join(' ')}` : thing;
}
/** Der Punkt am Ende eines diktierten Satzes, aber nicht der von «2 Pck.». */
const ended = (t) => (/(^|\s)(stk|st|pck|pkg|pk|fl|ds|btl|bd|gr|kg|g|ml|cl|dl|l|ca)\.$/i.test(t) ? t : t.replace(/[\s.!?…]+$/, ''));
/** Was im Feld der Einkaufsliste steht, Sache um Sache: {things: ['2 l Milch', …], told, whole}. told: Es ist ein Satz wie «Wir brauchen noch Milch». whole: «Mac und Cheese» am Stück, falls es doch eines ist. */
export function shoppingThings(text) {
  const t = ended(text.trim());
  if (!food) return { told: false, things: t.split(BETWEEN).map((p) => p.trim()).filter(Boolean), whole: '' };
  const to = aimed(t, true);
  if (to.text !== t || to.off.length || to.home.length || isTold(t)) return { told: true, things: (to.text.trim() ? understandShopping(to.text).buy : []).map(({ name, amount }) => `${amount} ${name}`.trim()), whole: '' };
  const known = (p) => ask('aisle', 'OTHER', p) !== 'OTHER', things = []; let whole = '';
  for (const one of ask('severalThings', [t], t)) {
    const parts = one.split(ALSO).map((p) => p.trim()).filter(Boolean), last = parts.at(-1);
    if (parts.length > 1 && parts.slice(0, -1).every(known) && (known(last) || ask('foundWhileTyping', [], last, [], 'MEAT').length > 1)) { things.push(...parts); whole = one; } else things.push(one);
  }
  return { told: false, things: things.map(inDigits), whole };
}
/** Eine kopierte Liste, Zeile für Zeile. Sie ist auch unter «Einkaufsliste:» kein Satz, und was niemand kennt, bleibt darauf stehen. */
export const pastedThings = (text) => (food ? ask('severalThings', [text], text) : [text]).flatMap((line) => {
  const { told, things } = shoppingThings(line);
  return things.length || !told ? things : aimed(line, true).text.trim() ? [line] : [];
});
/** Was in Frage kommt, während jemand tippt: [[Eintrag, was sonst noch im Feld stand], …], zuerst das Getippte selbst. past: was hier zuletzt gekauft wurde, das Neuste zuerst. */
export const foundWhileTyping = (things, past, eats) => ask('foundWhileTyping', things.map((t, i) => [t, things.filter((_, n) => n !== i).join(', ')]), ask('oneAfterAnother', things.join(', '), things), past, eats);

// ---------------------------------------------------------------- Kochmodus

let cookFiles = null;
/** Die Tabellen für Garzeiten und Ersatz. */
const loadCook = () => (cookFiles ||= Promise.all([loadFood(), ...['times', 'swaps'].map((n) => text(`data/cook/${n}.txt`))]).then(([, ...files]) => {
  ['times', 'swaps'].forEach((n, i) => food.setResource('cook/' + n, files[i]));
}).catch((e) => { cookFiles = null; throw e; }));
/** Ein iPhone vor iOS 16.4 kennt die Muster dafür nicht. Dann fehlen diese Werkzeuge, alles andere geht. */
const helped = async (what, ...about) => { try { await loadCook(); return food[what](...about).map((l) => l.split('|')); } catch (e) { console.warn(what, e); return []; } };
/** Garzeiten für eine Ernährung: [{kind (E, V, G, M oder F), from, to, name}]. Bei M und F sind es Grad, sonst Minuten. */
export const cookTimes = async (diet) => (await helped('cookTimes', diet)).map(([kind, from, to, name]) => ({ kind, from: +from, to: +to, name }));
/** Was Löffel und Deziliter wiegen, in Gramm: [{tsp, tbsp, dl, name}]. */
export const cookWeights = async () => (await helped('cookWeights')).map(([tsp, tbsp, dl, name]) => ({ tsp: +tsp, tbsp: +tbsp, dl: +dl, name }));
/** Zutaten, für die es Ersatz gibt: [{de, name}]. */
export const swapNames = async () => (await helped('swapNames')).map(([de, name]) => ({ de, name }));
/** Der Ersatz für eine Zutat, zuerst was da ist: [{have, text}]. */
export const swapsFor = async (de, diet, pantry) => (await helped('swapsFor', de, diet, names(pantry))).map(([have, text]) => ({ have: have === '1', text }));
const plans = new Map();
/**
 * Was der Kochmodus zu einem Rezept wissen muss, für servings Personen (wie CookPlan):
 * {steps: [{text, written (die Mengen darin sind nicht umgerechnet), minutes (übliche Dauer), times: [{seconds, said, reminders: [{after, last, said}]}], foods: [{name, amount, shared}]}], oven: {step, celsius, written} oder null, waits: [{step, seconds, night}]}.
 */
export function cookPlan(r, steps, servings) {
  const own = r.own ? r.own.servings : 2, factor = own > 0 ? servings / own : 1, key = JSON.stringify([r.id, factor, steps, r.own?.ingredients]);
  if (plans.has(key)) return plans.get(key);
  const plan = { steps: [], oven: null, waits: [] };
  let rows;
  try { rows = food.cookPlan(r.id, steps, r.own?.ingredients ?? [], factor); } catch (e) {
    // iOS vor 16.4: die Schritte, wie sie im Rezept stehen.
    console.warn('Kochplan', e); rows = steps.map((s) => ['S', s, factor !== 1 && /\d/.test(s) ? 1 : 0, ''].join('\u0001'));
  }
  for (const row of rows) {
    const [kind, a, b, c] = row.split('\u0001'), step = plan.steps.at(-1);
    if (kind === 'S') plan.steps.push({ text: a, written: b === '1', minutes: c ? +c : null, times: [], foods: [] });
    else if (kind === 'T') step.times.push({ seconds: +a, said: b, reminders: [] });
    else if (kind === 'R') step.times.at(-1).reminders.push({ after: +a, said: b, last: +c });
    else if (kind === 'F') step.foods.push({ name: a, amount: b, shared: c === '1' });
    else if (kind === 'O') plan.oven = { step: +a, celsius: +b, written: c === '1' };
    else if (kind === 'W') plan.waits.push({ step: +a, seconds: b ? +b : null, night: c === '1' });
  }
  if (plans.size > 20) plans.clear();
  plans.set(key, plan);
  return plan;
}
/** Eine Menge, wie man sie zum Umrechnen tippt («1 1/2», «1½», «1,5»), sonst null. */
export const helpAmount = (t) => ask('helpAmount', null, t) ?? null;
/** So viele Löffel, wie man sie misst: in Teilen, und bei vielen nur ganze. */
export const helpSpoons = (n) => ask('helpSpoons', String(Math.round(n)), n);
/** Ein Text zum Vorlesen: «2 EL» heisst «2 Esslöffel». */
export const aloud = (t, language) => ask('aloud', t, t, language);
/** Was auf dem Kassenzettel steht, aus den Textstücken eines Fotos: {items: [{name, amount, food}], days: an diesen Tagen kann es gewesen sein, wie «2026-12-25»}. reading sagt, aus welcher Lesung ein Stück kommt. */
export function readReceipt(pieces) {
  const rows = food.receiptRows(pieces.map((p) => p.text), pieces.flatMap((p) => [p.x, p.y, p.height, p.angle, p.width]), pieces.map((p) => p.reading || 0));
  return { items: food.readReceiptLines(rows).map((l) => { const [name, amount, known, bare] = l.split('|'); return { name, amount, food: known === '1', bare: bare === '1' }; }), days: food.receiptDays(rows) };
}
