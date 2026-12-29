// Liest die Barcode-Liste nach Zutaten geordnet und sucht darin (Goods.kt der App). Das braucht einen Moment und darf die Seite nicht anhalten.
import * as food from './food.js';

const text = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.text(); };
const ready = async (words, lang) => {
  const [list, ...texts] = await Promise.all(['data/products_ch.tsv', ...words.map((w) => `data/${w}.txt`)].map(text));
  words.forEach((w, i) => food.setResource(w, texts[i])); food.setLanguage(lang); while (!food.goodsRead('\n' + list, 5000));
};
let start = null;
onmessage = async ({ data: { id, words, lang, what, about, diet } }) => {
  try { await (start ??= ready(words, lang)); postMessage({ id, goods: what === 'of' ? food.goodsOf(about, diet) : food.goodsFind(about, diet) }); } catch (e) { postMessage({ id, error: String(e) }); }
};
