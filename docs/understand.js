// Versteht getippte und diktierte Sätze und kennt Barcodes. Die Regeln stecken in food.js,
// das aus dem Kotlin-Code der Android-App übersetzt ist.
import { db, store, parseAmount } from './core.js';

const text = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.text(); };
let food = null, loading = null, book = null;
/** Lädt das Wörterbuch; bis dahin (oder wenn es nicht klappt) gelten die Wörter so, wie sie dastehen. */
export function loadFood() {
  return loading ||= Promise.all([import('./food.js'), text('data/lexicon.txt'), text('data/everyday.txt'), text('data/misheard.txt')]).then(([f, lexicon, everyday, misheard]) => {
    f.setResource('lexicon', lexicon); f.setResource('everyday', everyday); f.setResource('misheard', misheard); f.understand('Milch'); food = f;
    store.tidy = f.tidy;
  }).catch((e) => { loading = null; console.warn('Wörterbuch fehlt', e); });
}
function read(t) {
  const r = { have: [], gone: [], buy: [], used: [] };
  if (food) for (const line of food.understand(t)) {
    const [kind, name, amount] = line.split('|');
    r[kind].push({ name, amount: amount ?? '' });
  }
  return r;
}
/** Wörter, die nur in gesprochenen Sätzen stehen, nicht in «500 g Mehl». */
const SPOKEN = /(^|[\s,.])(ich|wir|mir|hab|habe|haben|hat|händ|ha|ist|sind|isch|noch|no|leer|fehlt|fehlen|brauche|brauchen|bruche|kaufen|kein|keine|keinen|da|es gibt|im)(?=$|[\s,.])/i;
/** {have, gone, buy, used} mit je {name, amount}; maybe sind unklare Wörter, die erst jemand bestätigen muss: [{kind, name, amount}]. */
export function understand(input) {
  const t = input.trim().replace(/[.!?]+$/, '');
  const r = read(t);
  if (food && (SPOKEN.test(t) || r.gone.length + r.buy.length + r.used.length)) {
    const maybe = food.guesses(t).map((l) => { const [kind, name, amount] = l.split('|'); return { kind, name, amount }; });
    if (r.have.length + r.gone.length + r.buy.length + r.used.length + maybe.length) return { ...r, maybe };
  }
  // Eine Aufzählung: jeder Teil für sich, auch wenn ihn das Wörterbuch nicht kennt («Zahnpasta»).
  const out = { have: [], gone: [], buy: [], used: [], maybe: [] };
  for (const part of t.split(/,(?!\d)|;|\n|\.\s|\s(?:und|sowie)\s/i).map((p) => p.trim()).filter(Boolean)) {
    const known = read(part).have, plain = parseAmount(part);
    if (known.length > 1 && part.split(/\s+/).length >= 4) out.have.push(...known);
    else out.have.push(known.length === 1 && known[0].amount && plain.amount && !/\d/.test(plain.amount) ? { name: plain.name, amount: known[0].amount } : plain);
  }
  return out;
}
const FILLER = /^(ich|wir|mir|brauche|brauchen|bruche|bruuche|müssen|muss|noch|no|auch|kaufen|chaufe|bitte|ein|eine|einen)$/i;
/** Auf der Einkaufsliste gilt jedes Lebensmittel als «brauche ich», auch ohne dass es jemand dazusagt. */
export function understandShopping(input) {
  const u = understand(input);
  if (food && !u.gone.length && !u.used.length && SPOKEN.test(input)) {
    const l = food.forShopping(input).map((x) => { const [kind, name, amount] = x.split('|'); return { kind, name, amount }; });
    // Was kein Lebensmittel ist, sonst aber verloren ginge («Zucchetti und Haushaltspapier»), wird so angeboten, wie es dasteht.
    for (const part of input.split(/,(?!\d)|;|\s(?:und|sowie)\s/i)) {
      const words = part.trim().replace(/[.!?]+$/, '').split(/\s+/).filter((w) => !FILLER.test(w)), name = words.join(' ');
      if (words.length < 4 && name.length > 2 && !food.forShopping('Ich brauche ' + name).some((x) => x.startsWith('sure')) && !l.some((x) => x.name.toLowerCase() === name.toLowerCase())) l.push({ kind: 'maybe', name: name[0].toUpperCase() + name.slice(1), amount: '' });
    }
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
/** Ob zwei Namen dieselbe Zutat meinen («Vollmilch» und «Milch»). */
export function sameFood(a, b) {
  if (a.trim().toLowerCase() === b.trim().toLowerCase()) return true;
  const k = food?.foodKey(a); return !!k && !MIXED.has(k) && k === food.foodKey(b);
}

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
  await Promise.all([loadProducts(), loadFood()]);
  const at = products.indexOf(`\n${c}\t`); if (at < 0) return null;
  const end = products.indexOf('\n', at + 1), [, key, product, amount] = products.slice(at + 1, end < 0 ? undefined : end).split('\t');
  const name = key ? food?.foodName(key) ?? key : product;
  return { name: name.slice(0, 120), product: product === name ? '' : product, amount };
}
export function saveProduct(code, p) { db.set('products', { ...db.get('products', {}), [productCode(code)]: p }); }

// ---------------------------------------------------------------- Rezepte

/** Alle Rezepte, [{id, name, desc, minutes, diet, cuisine, tools}]. */
export function loadBook() {
  return book ||= Promise.all([loadFood(), text('data/recipes.txt'), text('data/vocab.txt')]).then(([, recipes, vocab]) => {
    if (!food) throw new Error('Wörterbuch fehlt');
    food.setResource('recipes', recipes); food.setResource('vocab', vocab);
    return food.bookList().map((l) => { const [id, name, desc, minutes, diet, cuisine, tools] = l.split('|'); return { id, name, desc, minutes: +minutes, diet, cuisine, tools: tools ? tools.split(',') : [] }; });
  }).catch((e) => { book = null; throw e; });
}
export const allTools = () => food.applianceNames();
const names = (pantry) => pantry.map((i) => i.name);
/** Für jedes Rezept, was im Vorrat ist und wie viele Hauptzutaten fehlen: [{missing, used: [Vorrat]}]. */
export const checkBook = (pantry) => food.bookCheck(names(pantry)).map((l) => { const [missing, used] = l.split('|'); return { missing: +missing, used: used ? used.split(',').map((i) => pantry[i]) : [] }; });
export const recipeSteps = (id) => food.bookSteps(id);
/** Zutatenliste für servings Personen: [{kind, name, amount, optional, state, have, short}]. */
export const recipeLines = (id, pantry, servings) => food.bookLines(id, names(pantry), pantry.map((i) => i.amount), servings).map((l) => {
  const [kind, name, amount, optional, state, have, short] = l.split('|'); return { kind, name, amount, optional: optional === '1', state, have: pantry[have] ?? null, short };
});
/** Was von einer Menge übrig bleibt: '' heisst nichts, null heisst nicht vergleichbar. */
export const amountLeft = (have, used) => food.amountLeft(have, used) ?? null;
