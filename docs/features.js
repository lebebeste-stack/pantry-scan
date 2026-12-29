// Was jemand nicht braucht, lässt sich in den Einstellungen ausschalten und verschwindet dann von der Seite (wie Features.kt).
// Was damit gespeichert wurde, bleibt und ist wieder da, sobald man es einschaltet. Es gilt für dieses Gerät, nicht für den Haushalt.
import { db } from './core.js';
import { t as T } from './i18n.js';

/**
 * [Kennung wie in der App, was es dazu braucht, Symbol, Name, wozu es gut ist]. Zwei Schalter der App fehlen: Ansagen kann man hier nur mit der Tastatur des Geräts,
 * und Haushalte braucht jede Webseite, weil sie dafür da ist, einen zu teilen.
 */
export const FEATURES = [
  ['COOK', '', 'cook', T`Kochen`, T`Rezepte, die zu deinem Vorrat passen, und Kochen Schritt für Schritt.`],
  ['OWN_RECIPES', 'COOK', 'book', T`Eigene Rezepte`, T`Selbst schreiben und mit dem ganzen Haushalt teilen.`],
  ['LEFTOVERS', 'COOK', 'box', T`Reste`, T`Festhalten, was vom Kochen übrig ist.`],
  ['WEEK', 'COOK', 'week', T`Wochenplan`, T`Planen, was es wann gibt.`],
  ['QUICK', '', 'bolt', T`Schnell gekocht`, T`Karten für Alltagsgerichte, ganz ohne Rezept.`],
  ['SHOPPING', '', 'cart', T`Einkaufsliste`, T`Aufschreiben, was fehlt, und im Laden abhaken.`],
  ['MINIMUM', 'SHOPPING', 'renew', T`Immer da haben`, T`Was nie ausgehen soll, kommt von selbst auf die Liste.`],
  ['RECEIPT', 'SHOPPING', 'receipt', T`Kassenzettel`, T`Ein Foto davon, und der ganze Einkauf ist im Vorrat.`],
  ['MONEY', 'SHOPPING', 'purse', T`Haushaltskasse`, T`Ausgaben sammeln, aufteilen und ausgleichen.`],
  ['SCAN', '', 'camera', T`Scannen`, T`Lebensmittel und Barcodes mit der Kamera erkennen.`],
  ['DATES', '', 'clock', T`Haltbarkeit`, T`Wie lange etwas hält, was angebrochen ist und was bald weg muss.`],
];
const NEEDS = Object.fromEntries(FEATURES.map(([k, needs]) => [k, needs]));

/** Was ausgeschaltet ist. Nur das ist gespeichert: Was mit einer neuen Version dazukommt, ist da. Was diese Version nicht kennt, zählt nicht. */
export const off = () => { const l = db.get('off', []); return Array.isArray(l) ? l.filter((k) => k in NEEDS) : []; };
const without = (list, k) => !list.includes(k) && (!NEEDS[k] || without(list, NEEDS[k]));
/** Ob es da ist. Ein Teil ist mit dem weg, was er braucht, behält aber, was für ihn gewählt war. */
export const uses = (k) => without(off(), k);
/** Eingeschaltet ist es wirklich da, zusammen mit dem, was es braucht. */
export function use(k, on) {
  const all = [k]; while (NEEDS[all.at(-1)]) all.push(NEEDS[all.at(-1)]);
  db.set('off', on ? off().filter((x) => !all.includes(x)) : [...new Set([...off(), k])]);
}
export const useAll = () => db.del('off');
/** Welche Schalter zu diesem gehören. */
export const partsOf = (k) => FEATURES.filter(([, needs]) => needs === k);
