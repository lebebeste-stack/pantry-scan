// Welche Produkte es von einer Zutat gibt, für die Einkaufsliste. Nur die Schweizer Liste sagt das bisher.
import { country, rules, WORDS } from './understand.js';
import { lang } from './i18n.js';

export const able = () => country() === 'ch' && typeof Worker === 'function';
/** So viele stehen höchstens da. Wer etwas anderes sucht, tippt es. */
export const MOST = 300;
/** Mehr überblickt niemand: Dann gibt es ein Suchfeld. */
export const GLANCE = 12;
let worker = null, next = 0, idle; const waiting = new Map(), known = new Map();
/** Die Liste braucht viel Speicher: Fragt eine Weile niemand mehr, geht sie wieder. */
const IDLE = 120000;
function stop() { worker?.terminate(); worker = null; for (const done of waiting.values()) done([]); waiting.clear(); }
function ask(what, about, diet) {
  if (!able() || !about.trim()) return Promise.resolve([]);
  const key = `${what} ${diet} ${about.toLowerCase()}`; if (known.has(key)) return Promise.resolve(known.get(key));
  if (!worker) {
    try { worker = new Worker('goods-worker.js', { type: 'module' }); } catch (e) { console.warn('Produkte', e); return Promise.resolve([]); }
    worker.onmessage = ({ data: { id, goods, error } }) => { if (error) { console.warn('Produkte', error); return stop(); } waiting.get(id)?.(goods); waiting.delete(id); };
    // Ältere iPhones können das nicht: Dann ist alles wie ohne Produkte.
    worker.onerror = (e) => { e.preventDefault(); stop(); };
  }
  clearTimeout(idle); idle = setTimeout(stop, IDLE);
  return new Promise((ok) => {
    const id = ++next; waiting.set(id, ok); worker.postMessage({ id, words: [...WORDS, 'packs/kinds'], lang, what, about, diet });
  }).then((l) => { if (l.length) { if (known.size > 40) known.clear(); known.set(key, l); } return l; });
}
/** Alle von einer Zutat, was es hier am ehesten gibt zuerst: [{name, brand, amount, food, title}]. diet: für alle, die so essen. */
export const goodsOf = (food, diet) => ask('of', food, diet);
/** Die so heissen wie das Getippte. */
export const findGoods = (typed, diet) => ask('find', typed, diet);
/** Ein Produkt, wo kaum Platz ist: seine Marke. */
export const goodShort = (title) => (title && rules()?.goodShort(title)) || title || '';
export const fold = (text) => rules()?.goodsFold(text) ?? text.toLowerCase();
