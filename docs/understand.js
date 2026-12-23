// Versteht getippte und diktierte Sätze und kennt Barcodes. Die Regeln stecken in food.js,
// das aus dem Kotlin-Code der Android-App übersetzt ist.
import { db, parseAmount } from './core.js';

const text = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.text(); };
let food = null, loading = null;
/** Lädt das Wörterbuch; bis dahin (oder wenn es nicht klappt) gelten die Wörter so, wie sie dastehen. */
export function loadFood() {
  return loading ||= Promise.all([import('./food.js'), text('data/lexicon.txt'), text('data/everyday.txt')]).then(([f, lexicon, everyday]) => {
    f.setResource('lexicon', lexicon); f.setResource('everyday', everyday); f.understand('Milch'); food = f;
  }).catch((e) => { loading = null; console.warn('Wörterbuch fehlt', e); });
}
function read(t) {
  const r = { have: [], gone: [], buy: [] };
  if (food) for (const line of food.understand(t)) {
    const [kind, name, amount] = line.split('|');
    r[kind].push(kind === 'have' ? { name, amount } : { name, amount: '' });
  }
  return r;
}
/** Wörter, die nur in gesprochenen Sätzen stehen, nicht in «500 g Mehl». */
const SPOKEN = /(^|[\s,.])(ich|wir|mir|hab|habe|haben|hat|händ|ha|ist|sind|isch|noch|no|leer|fehlt|fehlen|brauche|brauchen|bruche|kaufen|kein|keine|keinen|da|es gibt|im)(?=$|[\s,.])/i;
/** {have, gone, buy} mit je {name, amount}. */
export function understand(input) {
  const t = input.trim().replace(/[.!?]+$/, '');
  if (food && SPOKEN.test(t)) {
    const r = read(t);
    if (r.have.length + r.gone.length + r.buy.length) return r;
  }
  // Eine Aufzählung: jeder Teil für sich, auch wenn ihn das Wörterbuch nicht kennt («Zahnpasta»).
  const out = { have: [], gone: [], buy: [] };
  for (const part of t.split(/,(?!\d)|;|\n|\.\s|\s(?:und|sowie)\s/i).map((p) => p.trim()).filter(Boolean)) {
    const known = read(part).have, plain = parseAmount(part);
    if (known.length > 1 && part.split(/\s+/).length >= 4) out.have.push(...known);
    else out.have.push(known.length === 1 && known[0].amount && plain.amount && !/\d/.test(plain.amount) ? { name: plain.name, amount: known[0].amount } : plain);
  }
  return out;
}

// ---------------------------------------------------------------- Barcodes

let products = null;
export async function loadProducts() {
  if (products) return products;
  const map = new Map();
  for (const line of (await text('data/products_ch.tsv')).split('\n')) { const [code, key, name, amount] = line.split('\t'); if (amount !== undefined) map.set(code, { key, name, amount }); }
  return products = map;
}
/** 13 Stellen, wie sie in der Liste stehen; amerikanische Codes haben eine weniger. */
const full = (code) => (code.length === 12 ? '0' + code : code);
/** {name, product, amount} zu einem Barcode oder null. Selbst benannte gehen vor. */
export async function findProduct(code) {
  const c = full(code), own = db.get('products', {})[c];
  if (own) return own;
  const [list] = await Promise.all([loadProducts(), loadFood()]), p = list.get(c);
  return p ? { name: food ? food.foodLabel(p.key) : p.name, product: p.name, amount: p.amount } : null;
}
export function saveProduct(code, p) { db.set('products', { ...db.get('products', {}), [full(code)]: p }); }
