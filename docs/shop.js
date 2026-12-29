// Einkaufen: was noch fehlt, als Kacheln oder Zeile für Zeile, darunter Gekauftes, was zuletzt verwendet wurde und die Regale zum Stöbern (wie Shopping.kt der App).
import { $, el, icon, field, amountField, toWrong } from './dom.js';
import { db, store, foods, parseAmount, namedLine, listed } from './core.js';
import { AISLES, knownAisle, findAisle, loadFood, foodReady, onlyPlace, shoppingThings, pastedThings, foundWhileTyping, written, buyKey, shopShelves, usualAmounts, openShelves, sameFood } from './understand.js';
import * as house from './home.js';
import { uses } from './features.js';
import { whenFree, holdable } from './pages.js';
import { foldable, bump } from './motion.js';
import { tapped as spot, sparks, fly, poof, spots, driveOff, greet, tabIcon, dropIn } from './play.js';
import { sign, foodSign, nothing } from './signs.js';
import { able as hasGoods, goodsOf, findGoods, goodShort, fold as folded, MOST as MOST_GOODS, GLANCE } from './goods.js';
import { t as T } from './i18n.js';

let page = null;
/** Was die Liste vom Rest der Seite braucht (forShopping in app.js). */
export const setup = (p) => { page = p; };
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

// ---------------------------------------------------------------- wo alles liegt

/** So lange bleibt, was angetippt wurde, an seinem Platz: So sieht man, was geschah, kann es zurücknehmen, und unter dem Finger verschiebt sich nichts. */
const STAYS = 700;
/** So viel von dem, was zuletzt verwendet wurde, steht am Anfang da, oder ein paar mehr, bis die letzte Reihe voll ist. Mehr als MOST gibt es nicht zur Auswahl. */
const FEW = 12, MOST = 60;
const AISLE_SIGNS = { FRESH: 'carrot', BREAD: 'bread', CHILLED: 'milk', MEAT: 'fish', DRY: 'pasta', FROZEN: 'snow', DRINKS: 'water', HOUSEHOLD: 'spray', OTHER: 'bag' };
/** Die Plätze: needed (noch zu kaufen), basket (gekauft, derselbe Text auch mehrmals) und past sind [{key, text}], stock die Schlüssel dessen, was im Vorrat ist. */
let board = null, tapped = false, boardTimer, aisleTimer;
/** Der Schlüssel dessen, was gerade eingetippt wurde: Es soll zu sehen sein, wo immer es liegt. */
let fresh = '';
let moreOfPast = false; const open = new Set(), whole = new Set();
/** Je Haushalt, was schon einmal gekauft war: Kommt es wieder von der Liste, war das kein Versehen, von dem nichts bleiben soll. */
const boughtBefore = new Map();
const wasBought = (entry) => !!boughtBefore.get(page.home())?.has(buyKey(entry));

/** Das Regal zu jedem Eintrag. Neues nachzuschlagen kann dauern: Was in kurzer Zeit nicht gefunden ist, kommt gleich danach an seinen Platz. */
function aislesOf(items) {
  const until = performance.now() + 150, late = [];
  const at = new Map(items.map(({ text }) => { const a = knownAisle(text) ?? (performance.now() < until ? findAisle(text) : null); if (!a) late.push(text); return [text, a ?? 'OTHER']; }));
  clearTimeout(aisleTimer);
  if (late.length) aisleTimer = setTimeout(() => loadFood().then(() => whenFree(() => { if (foodReady() && page.isOpen()) page.render(); })), 30);
  return at;
}
const RANK = new Map(AISLES.map(([k], i) => [k, i]));
/** Zwei Einträge für dieselbe Sache («Milch» und «2 l Milch») brauchen verschiedene Schlüssel. */
function lying(texts) { const n = {}; return texts.map((text) => { const k = buyKey(text), i = n[k] = (n[k] ?? 0) + 1; return { key: i > 1 ? `${k} ${i}` : k, text }; }); }

/** Was hier zuletzt gekauft oder aufgebraucht wurde. Was schon dasteht (shown), behält seinen Platz, und Neues kommt davor (wie MainViewModel.readPast). */
function readPast(shown) {
  const home = page.home(), out = new Map(), bought = new Map(), adds = (k, p) => !out.has(k) || (p.listed && (!bought.has(k) || (p.sure && bought.get(k) === false)));
  for (const p of store.past(home)) {
    // Gekauftes wird später aufgebraucht: Dann sagt der Vorrat, wann das war, und die Liste, wie viel man davon nimmt.
    if (!adds(buyKey(p.text), p)) continue;
    const text = namedLine(p.text), k = buyKey(text);
    // Was aus Versehen dort stand und wieder wegkam, ist kein Lebensmittel.
    if (!adds(k, p) || (!out.has(k) && (out.size === MOST || (!p.sure && findAisle(text) === 'OTHER')))) continue;
    out.set(k, text); if (p.listed) bought.set(k, p.sure);
  }
  const stays = shown.map(buyKey).filter((k) => out.has(k)), old = new Set(stays);
  boughtBefore.set(home, new Set([...(boughtBefore.get(home) ?? []), ...out.keys()]));
  return [...[...out.keys()].filter((k) => !old.has(k)), ...stays].map((k) => out.get(k));
}
function lay(d) {
  const home = page.home(), mine = board?.home === home, at = aislesOf(d.shopping), stock = new Set(d.pantry.map((i) => buyKey(i.name))), listedKeys = new Set(d.shopping.map((s) => buyKey(s.text)));
  const past = (foodReady() ? readPast(mine ? board.past.map((e) => e.text) : []) : []).filter((t) => !listedKeys.has(buyKey(t))), there = (t) => stock.has(buyKey(t));
  return { home, at, stock, needed: lying(d.shopping.filter((s) => !s.done).map((s) => s.text).sort((a, b) => RANK.get(at.get(a)) - RANK.get(at.get(b)))), basket: lying(d.shopping.filter((s) => s.done).map((s) => s.text)),
    // Was zu Hause ist, braucht man eher nicht: Es kommt zuletzt.
    past: lying([...past.filter((t) => !there(t)), ...past.filter(there)]) };
}
function places(d) {
  clearTimeout(boardTimer);
  if (board?.home !== page.home()) { tapped = false; moreOfPast = false; }
  if (!tapped) return board = lay(d);
  // Wer schon das Nächste antippt, bei dem beginnt die Zeit von vorne.
  const mine = boardTimer = setTimeout(() => whenFree(() => { if (mine !== boardTimer) return; tapped = false; if (page.isOpen()) page.render(); }), STAYS);
  return board;
}
/** Für die Nachricht an jemanden: Zeile für Zeile, sortiert wie der Laden. */
export function listText(d) { const at = aislesOf(d.shopping); return d.shopping.filter((s) => !s.done).sort((a, b) => RANK.get(at.get(a.text)) - RANK.get(at.get(b.text))).map((s) => '• ' + s.text + (s.pack ? ` – ${s.pack}` : '')).join('\n'); }

// ---------------------------------------------------------------- was ein Tipp tut

/** Welcher Eintrag gemeint ist: Dasselbe kann gekauft und noch zu kaufen dastehen. bought: was es war, als jemand es sah. Hat es seither die Seite gewechselt, ist es jetzt das andere. */
const entryOf = (d, text, bought) => { const all = d.shopping.filter((s) => s.text === text); return all.filter((s) => s.done === bought).at(-1) ?? all.at(-1); };
/** Gekauft oder doch noch nicht. */
function tick(text, bought) {
  const from = spot(), before = store.load(page.home()).shopping, s = entryOf({ shopping: before }, text, bought); tapped = true;
  page.change((d) => { const s = entryOf(d, text, bought); if (s) house.tick(d, text, !s.done); });
  if (!from || !s || s.done) return;
  const basket = $('main').querySelector('[data-key="x:basket"] h3'), on = basket && basket.getBoundingClientRect().bottom < $('tabs').getBoundingClientRect().top, left = store.load(page.home()).shopping;
  sparks(from); fly(text, from, on ? basket : tabIcon('shopping'), { landed: () => { if (on) bump(basket); else greet('shopping'); } });
  if (before.length > 1 && !left.some((x) => !x.done)) driveOff(left.map((x) => x.text));
}
/** Damit auf die Liste, oder wieder herunter, falls das ein Versehen war. */
function want(text) {
  const k = buyKey(text), there = store.load(page.home()).shopping.filter((s) => !s.done && buyKey(s.text) === k);
  tapped = true;
  if (!there.length) return page.change((d) => house.say(d, [parseAmount(text)]));
  // Was schon einmal gekauft war, liegt danach wieder, wo es lag. Von allem anderen bleibt keine Spur.
  const before = there.filter((s) => wasBought(s.text)), slips = there.filter((s) => !wasBought(s.text));
  page.change((d) => { if (before.length) house.unlist(d, before, true); if (slips.length) house.unlist(d, slips); });
  for (const s of slips) noTrace(s.text);
}
function noTrace(entry) { store.hidePast(page.home(), (t) => same(t, entry), true); page.soon(); }
/** Damit slipped weiss, was hier schon einmal gekauft war. Steht so etwas wieder auf der Liste, sagt der Eintrag das nicht mehr: Darum zu fragen, bevor sich dort etwas ändert. */
export const knowPast = () => { if (foodReady()) readPast([]); };
/** back nimmt zurück, was aus Versehen gesagt oder gescannt wurde. Was damit von der Liste geht, ist nichts, was dieser Haushalt braucht, ausser es war vorher schon bekannt (wie MainViewModel.slipped). */
export function slipped(back) {
  // Zuerst fragen: Beim Zeichnen danach gilt schon als verwendet, was eben von der Liste ging.
  const slips = boughtBefore.has(page.home()) ? store.load(page.home()).shopping.filter((s) => !s.done && !wasBought(s.text)).map((s) => s.text) : []; back();
  const d = store.load(page.home()), there = new Set(d.shopping.map((s) => s.text));
  const gone = slips.filter((t) => !there.has(t) && !d.pantry.some((i) => sameFood(i.name, parseAmount(t).name))); if (!gone.length) return;
  for (const t of gone) { boughtBefore.get(page.home()).delete(buyKey(t)); noTrace(t); }
  if (page.isOpen()) page.render();
}
/** Diese Einträge weg, ohne dass es gekauft ist. Ein zweiter Tipp in Eile findet nichts mehr davon. */
function drop(entries) { const at = spots([...$('main').querySelectorAll('[data-key^="n:"], [data-key^="b:"]')].filter((e) => entries.some((s) => (e.matches('.row') ? e.querySelector('.grow') : e).textContent.includes(s.text))).map((e) => e.dataset.key)), back = page.change((d) => house.unlist(d, entries)); if (back) at.forEach((r, i) => poof(r, i * 50)); if (back) page.gone('DELETED', entries.map((s) => s.text), back); }
/** Setzt Getipptes auf die Liste. Von mehreren kommt das erste im Laden in Sicht. */
function put(entries, others, pack = '') {
  if (!entries.length) return;
  const at = aislesOf(entries.map((text) => ({ text }))); fresh = buyKey([...entries].sort((a, b) => RANK.get(at.get(a)) - RANK.get(at.get(b)))[0]); tapped = false;
  // Erst das Feld, dann die Liste: Sie zeichnet neu, was darunter liegt.
  type(others); page.change((d) => { house.say(d, entries.map(parseAmount)); if (pack) house.choose(d, parseAmount(entries[0]).name, pack); });
}
/** Ein Produkt kommt auf die Liste: als die Zutat, die es ist, mit dem Produkt daneben, sonst unter seinem eigenen Namen. much: dazu getippt. */
function pick(good, much, others) { tapped = false; type(others); page.change((d) => { fresh = buyKey(house.wantGood(d, good, much)); }); }
/** Schreibt einen Eintrag anders. Sein alter Name ist nichts, was gekauft wurde. */
function changeListed(entry, name, amount, pack = entry.pack) {
  const now = listed(name, amount), old = now !== entry.text && !wasBought(entry.text); if (now === entry.text && pack === entry.pack) return;
  page.change((d) => { if (now !== entry.text) house.rewrite(d, entry, now); if (pack !== entry.pack) house.choose(d, parseAmount(now).name, pack); }); if (old) { noTrace(entry.text); page.render(); }
}

// ---------------------------------------------------------------- Kacheln

/** Drei nebeneinander auf einem Handy, fünf und mehr auf einem grossen Bildschirm, mit grosser Schrift weniger und höhere. */
let across = 3, room = 100, letters = 17;
function measure() {
  const m = $('main'), look = getComputedStyle(m), wide = m.clientWidth - parseFloat(look.paddingLeft) - parseFloat(look.paddingRight), was = `${across} ${Math.round(room)} ${letters}`;
  letters = parseFloat(getComputedStyle(document.documentElement).fontSize) || 17; const big = letters / 17;
  across = Math.min(7, Math.max(big > 1.2 ? 2 : 3, Math.floor((wide + 8) / (103 * Math.max(1, big) + 8)))); room = (wide - 8 * (across - 1)) / across - 14;
  m.style.setProperty('--n', String(across));
  return was !== `${across} ${Math.round(room)} ${letters}`;
}
addEventListener('resize', () => { if (page?.isOpen()) whenFree(() => { if (page.isOpen() && measure()) page.render(); }); });
let pen = null;
/** Der Name einer Kachel, höchstens zwei Zeilen. Ein langes Wort macht die Buchstaben kleiner, statt getrennt zu werden; nur die allerlängsten werden es doch. */
function tileName(name) {
  const e = el('span', {}, name), words = name.split(' ');
  if (words.every((w) => w.length <= 11) && name.length <= 20) return e;
  pen ??= document.createElement('canvas').getContext('2d'); const px = 0.765 * letters; pen.font = `500 ${px}px system-ui, -apple-system, sans-serif`;
  const wide = words.map((w) => pen.measureText(w).width), gap = pen.measureText(' ').width;
  const lines = (w) => { let n = 1, x = 0; for (const l of wide) { if (x && x + gap + l > w) { n++; x = l; } else x += (x ? gap : 0) + l; } return n; };
  let k = 1; while (k > 0.7 && !(Math.max(...wide) * k <= room && lines(room / k) <= 2)) k -= 0.05;
  if (k < 1) e.style.fontSize = `${(0.765 * Math.max(0.7, k)).toFixed(3)}rem`;
  return e;
}
/**
 * Ein Lebensmittel als Kachel. pack: das Produkt, das jemand gewählt hat; es steht hinter der Menge. on: Es wird gebraucht und hat die starke Farbe. ticked: Es wurde bis eben gebraucht. note steht an der Stelle der Menge.
 * state sagt Vorlesehilfen, was los ist. Länger drücken fragt, wie viel davon.
 */
export function tile(entry, { key, on, ticked, note = '', pack = '', state, hold, tap }) {
  const { name, amount } = parseAmount(entry), small = [note || amount, goodShort(pack)].filter(Boolean).join(' · ');
  const b = el(on ? 'button.tile.on' : 'button.tile', { 'data-key': key, role: 'checkbox', 'aria-checked': String(ticked ?? on), 'aria-label': [entry, note, pack, state].filter(Boolean).join(', '), onclick: tap },
    ticked ? el('i.sign', { 'aria-hidden': 'true' }, icon('check')) : foodSign(entry, name), tileName(name.slice(0, 80)), small && el('small', {}, small));
  return holdable(b, hold);
}
const held = () => db.set('holds', TELL);
/** So oft steht da, dass man etwas halten kann, bis es jemand einmal getan hat. */
const TELL = 8;

// ---------------------------------------------------------------- die Seite

const listedNow = (d) => new Set(d.shopping.filter((s) => !s.done).map((s) => buyKey(s.text)));
/** Kacheln für Dinge, die auf die Liste könnten: was zuletzt verwendet wurde und was in den Regalen liegt. */
function offers(names, name, d, stock, hold) {
  const on = listedNow(d), seen = {};
  return names.map((text) => { const k = buyKey(text), n = seen[k] = (seen[k] ?? 0) + 1, yes = on.has(k); return tile(text, { key: name + k + (n > 1 ? ' ' + n : ''), on: yes, note: !yes && stock.has(k) ? T`im Vorrat` : '', state: yes ? T`auf der Liste` : T`nicht auf der Liste`, hold: () => hold(text), tap: () => want(text) }); });
}
let told = 0;
export function view(d) {
  measure();
  const b = places(d), inside = d.shopping.filter((s) => s.done), tiles = !db.get('asList', false);
  /** Ist das inzwischen gekauft? */
  const ticked = (e) => !d.shopping.some((s) => !s.done && s.text === e.text);
  /** Liegt das i-te unter «Gekauft» noch dort? Vom selben können mehrere da liegen. */
  const isIn = (e, i) => b.basket.slice(0, i).filter((o) => o.text === e.text).length < inside.filter((s) => s.text === e.text).length;
  /** Das gewählte Produkt zu dem, was noch zu kaufen ist. */
  const packs = new Map(d.shopping.filter((s) => !s.done && s.pack).map((s) => [s.text, s.pack])), pack = (e) => packs.get(e.text) ?? '';
  const hold = (text) => entrySheet(text), stateOf = (x) => (x ? T`gekauft` : T`noch offen`);
  if (b.needed.length && !told) { told = 1; const n = db.get('holds', 0); if (n < TELL) { db.set('holds', n + 1); told = 2; } }
  const past = moreOfPast ? b.past : b.past.slice(0, Math.ceil(FEW / across) * across), shelves = foodReady() ? shopShelves(page.eats()) : [];
  setTimeout(openShelves, 1200); // bereit, wenn jemand zu tippen beginnt
  return [
    typing(d),
    el('.found', { 'aria-live': 'off' }),
    page.maybe(),
    el('.head.over', { 'data-key': 'x:head' }, el('h3', {}, !b.needed.length && !b.basket.length ? T`Einkaufsliste` : b.needed.length ? T`Auf der Liste` + ` (${b.needed.length})` : T`Alles gekauft`),
      (b.needed.length > 0 || uses('MINIMUM')) && el('button.icon', { 'aria-label': T`Mehr zur Einkaufsliste`, 'aria-haspopup': 'menu', onclick: (e) => page.menu(e.currentTarget, [
        uses('MINIMUM') && ['renew', T`Immer da haben` + (d.minimums.length ? ` (${d.minimums.length})` : ''), page.minimums],
        b.needed.length > 0 && [tiles ? 'list' : 'grid', tiles ? T`Als Liste zeigen` : T`Als Kacheln zeigen`, () => { db.set('asList', tiles); page.render(); }],
        b.needed.length > 0 && ['share', T`Liste verschicken`, () => page.share(listText(store.load(page.home())), T`Liste kopiert`)]]) }, icon('more'))),
    !b.needed.length && !b.basket.length && nothing('bag', [T`Nichts einzukaufen`, T`Tippe unten an, was du brauchst, oder schreib oder diktiere es oben.`]),
    ...(tiles ? [b.needed.length > 0 && el('.tiles', {}, b.needed.map((e) => { const x = ticked(e); return tile(e.text, { key: 'n:' + e.key, on: !x, ticked: x, pack: pack(e), state: stateOf(x), hold: () => hold(e.text), tap: () => tick(e.text, false) }); }))] : rows(d, b, ticked, hold, pack)),
    told === 2 && b.needed.length > 0 && el('p.soft.small', { 'data-key': 'x:hint' }, hasGoods() ? T`Tipp: Länger drücken für die Menge und passende Produkte.` : T`Tipp: Länger drücken, um die Menge zu ändern.`),
    b.basket.length > 0 && el('section.col', { 'data-key': 'x:basket' }, el('div', {}, el('h3', {}, T`Gekauft` + (inside.length ? ` (${inside.length})` : '')), !db.get('knowsBasket') && el('p.soft.small', {}, T`Zu Hause alles in den Vorrat legen.`)),
      el('.chips.inside', {}, b.basket.map((e, i) => { const x = isIn(e, i); return holdable(el('button', { 'data-key': 'b:' + e.key, 'aria-pressed': String(x), onclick: () => tick(e.text, true) }, x ? icon('check') : foodSign(e.text), el('span', {}, e.text)), () => hold(e.text)); })),
      el('.btns', {}, el('button.btn', { disabled: !inside.length, onclick: () => { db.set('knowsBasket', true); page.bought(inside); } }, icon('pantry'), T`In den Vorrat legen`), el('button.btn.text', { disabled: !inside.length, onclick: () => { db.set('knowsBasket', true); drop(inside); } }, T`Nur löschen`))),
    (uses('SCAN') || uses('RECEIPT')) && el('.chips.ways', { 'data-key': 'x:ways' }, uses('SCAN') && el('button', { onclick: page.scan }, icon('camera'), T`Einkauf scannen`), uses('RECEIPT') && el('button', { onclick: page.receipt }, icon('receipt'), T`Kassenzettel`)),
    b.past.length > 0 && fold('past', T`Zuletzt verwendet`, !db.get('pastShut', false), (on) => db.set('pastShut', !on), () => [el('.tiles', {}, offers(past.map((e) => e.text), 'p:', d, b.stock, hold)),
      b.past.length > past.length || moreOfPast ? el('button.btn.text', { onclick: () => { moreOfPast = !moreOfPast; page.render(); } }, moreOfPast ? T`Weniger zeigen` : T`Mehr zeigen`) : null]),
    shelves.length > 0 && el('section.col.shelves', { 'data-key': 'x:shelves' }, el('h3', {}, T`Stöbern`), shelves.map((r) => shelf(r, b.stock, hold))),
  ].filter(Boolean);
}
/** Zeile für Zeile, sortiert wie der Laden, damit niemand zweimal am selben Regal vorbei muss. Auf breitem Platz zwei Spalten, etwa gleich hoch. */
function rows(d, b, ticked, hold, pack) {
  const left = [], right = []; let n = 0;
  const row = (e) => { const x = ticked(e); return el('.row', { 'data-key': 'n:' + e.key, 'data-on': String(x) },
    holdable(el('button.grow', { role: 'checkbox', 'aria-checked': String(x), onclick: () => tick(e.text, false) }, el('i.box', {}, x ? icon('check') : null), el('span', {}, e.text, pack(e) && el('small.small.soft', {}, pack(e)))), () => hold(e.text)),
    el('button.icon', { 'aria-label': T`${e.text} löschen`, onclick: () => { const s = entryOf(store.load(page.home()), e.text, false); if (s) drop([s]); } }, icon('close'))); };
  // Gekauftes zählt mit, sonst würde ein Regal beim Einkaufen die Seite wechseln.
  const of = (l, k) => l.filter((e) => (b.at.get(e.text) ?? 'OTHER') === k), all = AISLES.map(([k, name]) => [k, name, of(b.needed, k), of(b.basket, k).length]).filter(([, , l, gone]) => l.length + gone);
  for (const [k, name, l, gone] of all) {
    if (l.length) (n * 2 < all.length + b.needed.length + b.basket.length ? left : right).push(el('section', { 'data-key': 'a:' + k }, el('h3.group.aisle', {}, sign(AISLE_SIGNS[k], name), name), el('.card', {}, l.map(row))));
    n += l.length + gone + 1;
  }
  return left.length || right.length ? [el('.both', {}, el('.col', {}, left), right.length > 0 && el('.col', {}, right))] : [];
}
/** Eine Überschrift, die auf- und zuklappt, was unter ihr steht. */
function fold(k, title, on, set, fill) {
  const body = el('.col'), e = el('details.fold', { 'data-key': 'x:' + k, open: on, ontoggle: () => { if (e.open && !body.firstChild) body.append(...fill().filter(Boolean)); } }, el('summary', {}, el('b', {}, title), el('span', {}, icon('down'))), body);
  if (on) body.append(...fill().filter(Boolean));
  e.querySelector('summary').addEventListener('click', () => set(!(e.open && !e.dataset.closing)), true);
  return foldable(e);
}
/** Ein Regal zum Stöbern: Das Übliche liegt sofort da, alles andere kommt mit «Mehr zeigen». */
function shelf({ id: a, name, sign: drawing, few, rest }, stock, hold) {
  const body = el('.tiles'), lay = (names) => offers(names, `s:${a} `, store.load(page.home()), stock, hold), fill = () => { if (!body.firstChild) body.append(...lay(whole.has(a) ? [...few, ...rest] : few)); };
  const more = el('button.btn.text', { hidden: !rest.length, onclick: () => {
    if (whole.has(a)) { whole.delete(a); [...body.children].slice(few.length).forEach((x) => x.remove()); more.scrollIntoView({ block: 'nearest' }); } else { whole.add(a); const late = lay(rest); body.append(...late); dropIn(late); }
    say();
  } }), say = () => more.replaceChildren(whole.has(a) ? T`Weniger zeigen` : T`Mehr zeigen` + ` (${rest.length})`); say();
  const e = el('details.shelf', { 'data-key': 's:' + a, open: open.has(a), ontoggle: () => { if (e.open) fill(); } }, el('summary', {}, sign(drawing, name), el('b', {}, name), el('span', {}, icon('down'))), el('.pad', {}, body, more));
  if (open.has(a)) fill();
  e.querySelector('summary').addEventListener('click', () => {
    if (e.open && !e.dataset.closing) return open.delete(a);
    open.add(a); fill(); dropIn(body.children);
    // Geht dort auf, wo man es sieht.
    setTimeout(() => { const r = e.getBoundingClientRect(), under = Math.min(r.height, 400) + r.top - ($('tabs').getBoundingClientRect().top - 8); if (under > 0) scrollBy({ top: Math.min(under, r.top - 130), behavior: 'smooth' }); }, 60);
  }, true);
  return foldable(e);
}
/** Kommt nach jedem Zeichnen: Was gerade eingetippt wurde, liegt irgendwo zwischen den anderen. */
export function drawn() {
  if (finding) showFound();
  if (!fresh || finding) return;
  const i = board?.needed.findIndex((e) => buyKey(e.text) === fresh), key = board?.needed[i]?.key; fresh = '';
  const e = key !== undefined && $('main').querySelector(`[data-key="${CSS.escape('n:' + key)}"]`); if (!e) return;
  const r = e.getBoundingClientRect(), over = ($('main').querySelector('.addbox')?.getBoundingClientRect().bottom ?? 0) + 8, low = Math.min($('tabs').getBoundingClientRect().top, visualViewport?.height ?? innerHeight) - 8;
  if (r.top < over || r.bottom > low) scrollBy({ top: r.top - over - (low - over) / 3, behavior: 'smooth' });
  bump(e);
}

// ---------------------------------------------------------------- tippen und diktieren

let finding = false, from = 0;
const input = () => $('main').querySelector('.addbox #add');
function type(text) { page.typed(text); const i = input(); if (i) i.value = text; if (finding) showFound(); }
function typing(d) {
  const text = page.typed(), i = el('input', { type: 'text', id: 'add', placeholder: T`Was brauchst du?`, maxLength: 4000, autocomplete: 'off', enterKeyHint: 'done', 'data-tab': 'shopping', 'aria-label': T`Was brauchst du?`, value: text, oninput: () => { page.typed(i.value); showFound(); },
    // Die Zeilen einer kopierten Liste stehen hintereinander in dem einen Feld, ohne die Punkte und Kästchen davor.
    onpaste: (e) => { const t = e.clipboardData?.getData('text') ?? ''; if (!/\n/.test(t.trim())) return; e.preventDefault(); i.setRangeText(pastedThings(t).join(', '), i.selectionStart, i.selectionEnd, 'end'); page.typed(i.value); showFound(); } });
  finding = finding && !!text.trim();
  if (!finding && text.trim()) queueMicrotask(showFound);
  return el('form.addbox.col.sticky', { onsubmit: (e) => { e.preventDefault(); take(i.value); } }, el('.add', {}, i,
    el('button.btn.square', { type: 'submit', 'aria-label': T`Hinzufügen`, onpointerdown: (e) => e.preventDefault() }, icon('plus')),
    uses('SCAN') && el('button.btn.square.onto-list', { 'aria-label': T`Auf die Liste scannen`, onclick: page.scanOnto }, icon('camera'))));
}
/** Die Eingabetaste: ein Satz («Wir brauchen noch Milch») wird verstanden, alles andere kommt so auf die Liste, wie es dasteht. */
function take(text) {
  const t = text.trim(); if (!t) return;
  // «Nein, in den Vorrat» nennt nur einen Ort und kommt nicht auf die Liste.
  const { told: sentence, things } = onlyPlace(t) && /\s/.test(t) ? { told: true, things: [] } : shoppingThings(t);
  if (sentence || !foodReady()) { type(''); tapped = false; if (things.length) fresh = buyKey(things[0]); page.said(t); } else put(things.map(written), '');
}
/** Was in Frage kommt, während jemand tippt, liegt über der Seite. Darunter bleibt sie, wie sie war: Niemand muss nach jedem Wort zurückrollen. */
function showFound() {
  const main = $('main'), box = main.querySelector('.found'), text = (input()?.value ?? page.typed()).trim(); if (!box) return;
  if (!!text !== finding) {
    if (text) from = scrollY;
    finding = !!text; main.toggleAttribute('data-finding', finding); box.replaceChildren(); products.replaceChildren(); typedAt = null; scrollTo(0, finding ? 0 : from);
  } else main.toggleAttribute('data-finding', finding);
  if (!finding) return;
  const d = store.load(page.home()), { told: sentence, things, whole } = shoppingThings(text), on = listedNow(d), stock = board?.stock ?? new Set();
  // Ein Satz ist fertig, wie er ist. Sonst wird am letzten Wort noch getippt.
  let hits = sentence || !foodReady() ? things.map((t, n) => [t, things.filter((_, m) => m !== n).join(', ')]) : foundWhileTyping(things, (board?.past ?? []).map((e) => e.text).concat(d.shopping.map((s) => s.text)), page.eats());
  if (whole) hits = [...hits.slice(0, things.length), [written(whole), things.filter((t) => !whole.includes(t)).join(', ')], ...hits.slice(things.length)];
  const seen = new Set();
  box.replaceChildren(el('.tiles', {}, hits.filter(([t]) => t.trim() && !seen.has(t.toLowerCase()) && seen.add(t.toLowerCase())).map(([entry, others]) => {
    const k = buyKey(entry), yes = on.has(k), b = tile(entry, { on: yes, note: !yes && !parseAmount(entry).amount && stock.has(k) ? T`im Vorrat` : '', state: yes ? T`auf der Liste` : T`nicht auf der Liste`, hold: () => entrySheet(entry, others), tap: () => { put([entry], others); input()?.focus({ preventScroll: true }); } });
    // Das Feld behält die Tastatur, damit gleich das Nächste kommen kann.
    b.addEventListener('mousedown', (e) => e.preventDefault()); return b;
  })), products);
  if (!text || !hasGoods()) return;
  // Alle Produkte zu lesen dauert länger als die Lebensmittel, und die warten nicht darauf. Bis dahin steht noch da, was zum letzten Wort passte.
  const last = parseAmount(things.at(-1) ?? ''), others = things.slice(0, -1).join(', '), mine = typedAt = {};
  setTimeout(async () => {
    if (mine !== typedAt) return;
    const goods = await findGoods(last.name, page.eats()); if (mine !== typedAt) return;
    const now = store.load(page.home()), there = listedNow(now), has = (g) => now.shopping.some((s) => !s.done && s.pack === g.title) || (!g.food && there.has(buyKey(g.name)));
    products.replaceChildren(...(goods.length ? [el('h3', {}, T`Produkte`), el('.card', {}, goods.map((g) => { const b = goodRow(g, has(g), true, () => { pick(g, last.amount, others); input()?.focus({ preventScroll: true }); }); b.addEventListener('mousedown', (e) => e.preventDefault()); return b; }))] : []));
  }, 120);
}
/** Die Produkte unter den Kacheln, und zu welchem Wort sie gehören. */
const products = el('section.col.goods'); let typedAt = null;
/** Ein Produkt in einer eigenen Zeile. under: Darunter steht, welche Zutat es ist, wo das nicht aus der Seite hervorgeht. */
const goodRow = (g, on, under, onclick) => el('button.good-row', { 'data-key': `g:${g.title}|${g.amount}|${g.food}`, 'aria-pressed': String(on), onclick }, el('span', {}, g.title, under && g.food && el('small.small.soft', {}, g.food)), g.amount && el('small.soft', {}, g.amount), on && icon('check'));

// ---------------------------------------------------------------- länger drücken

/** Wie viel und was genau: für etwas auf der Liste und für etwas, das gleich darauf kommt (others: was sonst noch im Feld stand). */
function entrySheet(entry, others = null) {
  held(); told = 1;
  const d = store.load(page.home()), item = entryOf(d, entry, false) ?? d.shopping.find((s) => !s.done && buyKey(s.text) === buyKey(entry)), text = item?.text ?? entry, was = parseAmount(text);
  const amount = el('input', { type: 'text', maxLength: 60, value: was.amount, enterKeyHint: 'done', oninput: () => show() }), name = el('input', { type: 'text', maxLength: 120, value: was.name, enterKeyHint: 'done' });
  const usual = el('.chips', { role: 'group', 'aria-label': T`Menge` }, usualAmounts(was.name).map((a) => el('button', { 'aria-pressed': 'false', 'data-amount': a, onclick: () => { amount.value = amount.value === a ? '' : a; show(); } }, a)));
  const show = () => { much.wrong(false); for (const b of usual.children) b.setAttribute('aria-pressed', String(b.dataset.amount === amount.value.trim())); };
  const much = amountField(T`Menge`, amount, { text: T`Hier gehört nur die Menge hin, alles andere unter «Was genau».` });
  const save = (e) => {
    e.preventDefault(); if (looking || !name.value.trim()) return;
    if (much.wrong(!foods.fits(amount.value, name.value))) return toWrong(amount);
    const n = foods.amountOf(amount.value.trim(), name.value), food = parseAmount(listed(name.value, n)).name;
    // Es wurde für diese Zutat gewählt und nicht für das, was jemand an ihre Stelle schrieb.
    const fits = pack && (goods.some((g) => g.title === pack && g.food && sameFood(g.food, food)) || sameFood(was.name, food)) ? pack : '';
    page.closeSheet(); if (item) changeListed(item, name.value, n, fits); else put([listed(name.value, n)], others ?? '', fits);
  };
  // Das Produkt, und wie viel darin ist, wenn die Menge oben daher kommt.
  let pack = item?.pack ?? '', packed = '', looking = false, goods = []; const row = el('.row.a-good', { hidden: !pack }), look = el('.col', { hidden: true }), needs = item ? house.listedFor(d, item) : [];
  const take = (g) => {
    // Wie viel ein Gericht braucht, bleibt, egal was in einer Packung ist.
    if (!amount.value.trim() || amount.value === packed) { packed = amount.value = g && foods.fits(g.amount, name.value) ? g.amount : ''; show(); }
    // Wer Käse will und einen Gouda nimmt, kauft Gouda. Was ein Gericht braucht, behält seinen Namen.
    if (!needs.length) name.value = g?.food || was.name;
    pack = g?.title ?? ''; browse(false);
  };
  const line = () => {
    row.hidden = !goods.length && !pack; const n = goods.length ? ` (${goods.length}${goods.length >= MOST_GOODS ? '+' : ''})` : '';
    row.replaceChildren(el('button.grow', { disabled: !goods.length, onclick: () => browse(true) }, el('span', {}, T`Produkte` + n, pack && el('small.chosen', {}, pack)), !pack && icon('next')), ...(pack ? [el('button.icon', { 'aria-label': T`Kein bestimmtes Produkt`, onclick: () => take(null) }, icon('close'))] : []));
  };
  const browse = (on) => {
    looking = on; form.hidden = on; look.hidden = !on; line(); if (!on) return row.querySelector('button').focus({ preventScroll: true });
    const list = el('.card'), mixed = goods.some((g) => g.food !== goods[0].food), fill = (q) => { const words = folded(q).split(' '); list.replaceChildren(...goods.filter((g) => { const n = ' ' + folded(`${g.title} ${g.food}`); return words.every((w) => n.includes(' ' + w)); }).map((g) => goodRow(g, g.title === pack, mixed, () => take(g.title === pack ? null : g)))); if (!list.firstChild) list.append(el('p.soft.pad', {}, T`Nichts gefunden.`)); };
    fill(''); look.replaceChildren(...[goods.length > GLANCE && el('input', { type: 'search', placeholder: T`Suchen`, 'aria-label': T`Suchen`, oninput: (e) => fill(e.target.value) }), el('.goods-list', {}, list), el('button.btn.line', { onclick: () => browse(false) }, icon('back'), T`Zurück`)].filter(Boolean)); $('sheet').scrollTop = 0;
  };
  show(); line();
  const form = el('form.col', { onsubmit: save }, usual, much.parts, field(T`Was genau`, name), el('.card', {}, row),
    needs.map((x) => el('.line-of', {}, el('span', {}, T`Für ${page.dish(x)}`, (x.day || x.often) && el('small.small.soft', {}, x.often ? T`Die nächsten 7 Tage` : page.day(x.day))), el('b', {}, x.amount))),
    el('button.btn', { type: 'submit' }, item ? T`Fertig` : T`Auf die Liste`),
    item ? el('button.btn.danger', { onclick: () => { page.closeSheet(); drop([item]); } }, T`Entfernen`)
      : board?.past.some((e) => e.text === entry) && el('button.btn.danger', { onclick: () => { page.closeSheet(); forget(entry); } }, T`Nicht mehr zeigen`));
  page.form(was.name, form, look);
  goodsOf(was.name, page.eats()).then((l) => { goods = l; if (form.isConnected && !looking) line(); });
  $('sheet').querySelector('.head').prepend(foodSign(text, was.name));
}
/** Das will hier niemand mehr unter «Zuletzt verwendet» sehen. */
function forget(text) {
  const k = buyKey(text); store.hidePast(page.home(), (t) => buyKey(namedLine(t)) === k); boughtBefore.get(page.home())?.delete(k); tapped = false; page.soon(); page.render();
}
