import { $, el, icon, field, tight } from './dom.js';
import { db, store, sync, locked, kitchen, foods, alike, namedLine, mergeInto, MEALS, MOST, parseCode, showCode, parseAmount, addAmounts, daysLeft, isoDay, plusDays, LONGEST, forField, limited, isPage, CloudError } from './core.js';
import SHELVES, { KINDS } from './shelves.js';
import { understand, understandShopping, remembered, forget, splitDates, sameFood, usualPlace, COUNTRIES, country, countryInfo, chooseCountry, everywhere, allLoading, allState, loadEverywhere, onlyHere, canUnpack, loadFood, loadProducts, findProduct, saveProduct, loadBook, bookId, dishes, versions, strict, bookFoods, allTools, checkBook, recipeSteps, recipeLines, amountLeft, useSoon, stillGood, NO_LIMIT, openUntil, openedIn, fits, ownRecipe, ownLines, weekNeeds, leftoverDays, receiptItems, shelfName, nameHere, foodReady, AISLES, knownAisle, findAisle, sameBuy, fromTheTap, cookPlan } from './understand.js';
import { t as T, german, locale, LANGUAGES, chosen, choose } from './i18n.js';
import * as sight from './see.js';
import * as receipt from './receipt.js';
import { due, openGuide, guideOpen, guideAside } from './guide.js';
import { sidePages, swiping, whenFree, glideMark } from './pages.js';
import { pickable, pickBar, showPicked, keepPicked, clearPicked } from './picking.js';
import { SHADES, TINTS, CONTRASTS, look, isDark, setLook, colours } from './look.js';
import { SPEEDS, speed, setSpeed, isCalm, move, bump, pop, slide, glide, foldable } from './motion.js';
import * as stove from './cook.js';

// So heisst die Seite im Browser und das Symbol auf dem Home-Bildschirm.
document.title = document.querySelector('meta[name=apple-mobile-web-app-title]').content = T`Virtuelle Küche`;

// ---------------------------------------------------------------- kleine Helfer

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
/** Lange Texte würde der Server ablehnen. */
const MAX = 120;

const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const toastBox = $('toast');
let toastTimer, undoHome = null, lately = null;
/** Ein offener Dialog verdeckt alles andere: Die Meldung gehört in den obersten. */
const inFront = () => [$('sheet'), $('cook')].find((d) => d.open) ?? document.body;
/** undo gilt nur für den Haushalt, in dem es passiert ist; wird ein anderer gezeigt, geht die Meldung weg. label: Der Knopf tut etwas anderes. */
function toast(text, undo, label = '') {
  undoHome = undo && !label ? homeId() : null; lately = null;
  toastBox.replaceChildren(el('span', {}, text), ...(undo ? [el('button', { onclick: () => { toastBox.hidden = true; undo(); } }, label || T`Rückgängig`)] : []));
  const shown = !toastBox.hidden; delete toastBox.dataset.alarm;
  if (toastBox.parentNode !== inFront()) inFront().append(toastBox);
  toastBox.hidden = false;
  if (!shown) slide(toastBox, 0, 24, 200);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastBox.hidden = true; }, undo ? 10000 : 4000);
}

const GONE = {
  DELETED: (n, one) => (n === 1 ? T`«${one}» gelöscht` : T`${n} Einträge gelöscht`),
  UNPLANNED: (n, one) => (n === 1 ? T`«${one}» aus dem Plan genommen` : T`${n} Gerichte aus dem Plan genommen`),
  BOUGHT: (n, one) => (n === 1 ? T`«${one}» in den Vorrat gelegt` : T`${n} Einträge in den Vorrat gelegt`),
  EATEN: (n, one) => (n === 1 ? T`«${one}» ist aufgegessen` : T`${n} Gerichte sind aufgegessen`),
};
/** Was ein Tipp weggenommen hat, holt «Rückgängig» zurück: back(d) macht es im Haushalt ungeschehen.
 *  Mehreres von derselben Art hintereinander, solange die Meldung noch dasteht, kommt zusammen zurück (wie MainViewModel.gone). */
function gone(how, names, back) {
  const before = lately?.how === how && lately.home === homeId() && !toastBox.hidden ? lately : null, all = [...(before?.names ?? []), ...names];
  const now = { how, home: homeId(), names: all, back: (d) => { back(d); before?.back(d); } };
  toast(GONE[how](all.length, all[0]), () => change(now.back)); lately = now;
}

// ---------------------------------------------------------------- Zustand

let tab = 'pantry', query = '';
const status = {};
let limitUntil = 0;
const homeId = () => { const all = store.all(), id = db.get('current'); return (all.find((h) => h.id === id) || all[0])?.id; };
const statusText = (id) => {
  if (!sync.isShared(id)) return T`Nur auf diesem Gerät`;
  return { OK: T`Geteilt · auf dem neuesten Stand`, OFFLINE: T`Geteilt · offline, wird nachgeholt`, LIMIT: T`Geteilt · Tageslimit erreicht, geht später weiter`, GONE: T`Zugang abgelaufen, tippe für mehr`, DENIED: T`Kein Zugriff mehr, tippe für mehr` }[status[id]] || T`Geteilt`;
};
const stopped = (id) => status[id] === 'GONE' || status[id] === 'DENIED';

/** Ändert den gezeigten Haushalt, speichert sofort und schickt es kurz darauf. */
function change(f) {
  const id = homeId(), d = store.load(id);
  const r = f(d), me = sync.me(id);
  if (me) kitchen.noteEats(d, me, db.get('myName', ''), stricter(d));
  kitchen.restock(d, (food) => fits(food, homeDiet(d)[0]));
  try { store.save(id, d); } catch { toast(T`Der Speicher dieses Browsers ist voll. Die Änderung wurde nicht gespeichert.`); }
  render(); soon(id);
  return r;
}
let soonTimer;
function soon(id) { clearTimeout(soonTimer); soonTimer = setTimeout(() => syncHome(id), 800); }

async function syncHome(id) {
  if (!sync.isShared(id) || stopped(id) || Date.now() < limitUntil) return;
  let result = 'OK', changed = false;
  const ate = store.load(id).diet;
  try { changed = await locked(() => sync.sync(id)); } catch (e) {
    result = ['DENIED', 'GONE', 'LIMIT'].includes(e.kind) ? e.kind : 'OFFLINE';
    if (result === 'LIMIT') limitUntil = Date.now() + 15 * 60000;
    if (!(e instanceof CloudError)) console.error(e);
  }
  if (!sync.isShared(id)) return;
  const before = status[id];
  status[id] = result;
  const me = sync.me(id);
  if (result === 'OK' && id === homeId() && (store.load(id).eats.find((e) => e.uid === me)?.diet ?? null) !== stricter(store.load(id))) change(() => {});
  if (changed && id === homeId() && store.load(id).diet !== ate) toast(T`In «${store.one(id).name}» gilt jetzt: ${homeDiet()[1]}`);
  if (changed) whenFree(render); else if (before !== result) whenFree(renderTop);
}
let round = 0;
function tick() {
  if (document.visibilityState !== 'visible') return;
  // Bleibt die Seite über Nacht offen, stünde am Morgen noch «noch 1 Tag» von gestern da.
  if (homeId() && drawnOn !== isoDay()) whenFree(() => { render(); stove.tidy(); });
  const now = homeId();
  for (const h of store.all()) if (h.id === now || round % 15 === 0) syncHome(h.id);
  round++;
}

// ---------------------------------------------------------------- Vorrat und Einkauf: was passiert

/** Der Ort, den jemand hier für eine Zutat gewählt hat; er gilt auch, wenn sie wieder gekauft wird. */
const chosenPlace = (name) => new Map(Object.entries(db.get('places', {}))).get(name.trim().toLowerCase()) ?? '';
/** said: Den Namen hat jemand selbst gesagt oder getippt. Steht es als «Möhren» da, heisst es danach so wie gesagt. */
function addPantry(d, item, said = false) {
  const name = foods.proper(item.name.trim()), amount = foods.amount(item.amount ?? ''), i = d.pantry.find((x) => same(x.name, name)) ?? d.pantry.find((x) => alike(x.name, name));
  if (i && said) i.name = name;
  if (i) { if (amount) i.amount = amount; return i; }
  d.pantry.push({ name, amount, expires: item.expires || '', opened: item.opened || '', since: item.since || isoDay(), good: item.good || '', place: item.place ?? chosenPlace(name), more: item.more });
  return d.pantry.at(-1);
}
function addShopping(d, raw) {
  const whole = store.repaired(raw), text = namedLine(whole ? `${whole.amount} ${whole.name}`.trim() : raw), i = d.shopping.find((x) => same(x.text, text)), food = parseAmount(text);
  if (i) { i.done = false; return; }
  // «Milch» und «2 l Milch» sind ein Eintrag, nämlich der mit der Menge.
  const like = d.shopping.find((x) => { const o = parseAmount(x.text); return alike(o.name, food.name) && (!o.amount || !food.amount); });
  if (!like) d.shopping.push({ text, done: false });
  else { if (food.amount || like.done) like.text = text; like.done = false; }
}
/** Gesagtes auf die Einkaufsliste. Was schon draufsteht, bleibt ein Eintrag und übernimmt eine neue Menge (wie Kitchen.addSpoken). */
function addSpoken(d, { name, amount }) {
  const text = namedLine(`${amount} ${name}`.trim()), food = parseAmount(text).name, old = d.shopping.find((x) => same(x.text, text) || alike(parseAmount(x.text).name, food));
  if (!old) d.shopping.push({ text, done: false });
  else if (old.done || (amount && !same(old.text, text))) { old.text = text; old.done = false; }
}
/** Unklare Wörter vom letzten Satz, zum Antippen. */
let maybe = [], askedAt = 0;
function maybeCard() {
  if (!maybe.length) return null;
  const take = (g) => { maybe = maybe.filter((x) => x !== g); change((d) => (g.kind === 'have' ? addPantry(d, g, true) : addSpoken(d, g))); };
  return el('.card.pad.col', { role: 'status' }, el('p', {}, T`Meintest du das?`), el('.chips', {},
    maybe.map((g) => el('button', { onclick: () => take(g) }, `${g.amount} ${g.name}`.trim() + (g.kind === 'have' ? '' : T` (einkaufen)`))),
    el('button', { 'aria-pressed': 'false', onclick: () => { maybe = []; render(); } }, T`Nichts davon`)));
}
/** Zuletzt Genanntes oder Gescanntes: «haltbar bis Freitag» meint meistens das. */
let recent = null;
const showDate = (iso) => new Date(iso + 'T12:00').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
/** Was zuletzt gesagt und dadurch neu eingetragen wurde («p:Mehl» im Vorrat, «s:Mehl» auf der Liste, mit der Zeit): Nur das nimmt ein nächster Satz wieder zurück. */
let talk = { home: '', new: new Map() };
/** Getippt oder diktiert: was da ist, kommt in den Vorrat, Leeres und Fehlendes auf die Einkaufsliste. */
function said(input, toShopping = false) {
  const { text: heard, dates } = toShopping ? { text: input, dates: [] } : splitDates(input), now = Date.now();
  if (talk.home !== homeId() || toShopping) { forget(); talk = { home: homeId(), new: new Map() }; }
  // Was zum Satz davor gehört, wird mit ihm zusammen verstanden.
  let more = !toShopping && heard.trim() ? remembered(heard, dates.length > 0) : null;
  if (more && !more.text) {
    maybe = more.ask; askedAt = now; render();
    if (!maybe.length) toast(T`Das passt nicht zu den letzten Zutaten. Schreib zum Beispiel «3 Rüebli».`);
    return;
  }
  const whole = more && understand(more.text, true); if (!whole) more = null;
  const text = more?.text ?? heard, u = whole ?? (!text.trim() ? { have: [], gone: [], buy: [], used: [], maybe: [] } : toShopping ? understandShopping(text) : understand(text));
  if (u.nothing && !dates.length) { render(); toast(T`Welche Zutat? Schreib zum Beispiel «3 Rüebli».`); return; }
  const before = store.load(homeId()), inStock = (n) => before.pantry.find((p) => alike(p.name, n));
  const less = [], unclear = [], empty = [];
  for (const g of u.used) {
    const p = inStock(g.name), left = p?.amount ? amountLeft(p.amount, g.amount) : null;
    if (left) less.push({ name: p.name, amount: left }); else if (left === '') empty.push({ name: p.name, amount: '' }); else unclear.push(p?.name ?? g.name);
  }
  // «… ist leer» kann nur etwas meinen, das da ist.
  const gone = [...u.gone, ...empty, ...u.maybe.filter((g) => g.kind === 'gone' && inStock(g.name))];
  const asked = maybe; maybe = u.maybe.filter((g) => g.kind === 'buy' || (g.kind === 'have' && !inStock(g.name))); if (maybe.length) askedAt = now;
  const cut = (l) => l.map((i) => ({ ...i, name: i.name.slice(0, MAX) }));
  const have = cut(u.have), out = cut([...gone, ...u.buy]);
  // Wer weiterschreibt, hatte noch keine Zeit für die Frage davor: Sie bleibt stehen, solange sie offen ist.
  const settled = (g) => [...have, ...out].some((x) => alike(x.name, g.name)) || (g.kind === 'buy' ? before.shopping.some((s) => alike(parseAmount(s.text).name, g.name)) : inStock(g.name));
  maybe = [...maybe, ...asked.filter((g) => !settled(g))].filter((g, i, all) => all.findIndex((x) => same(x.name, g.name)) === i).slice(0, 6);
  if (have.length) recent = have.length === 1 ? { name: have[0].name, at: Date.now(), home: homeId() } : null;
  const until = [], lost = [];
  for (const { date, names } of dates) {
    const which = names.length ? names : recent?.home === homeId() && Date.now() - recent.at < 5 * 60000 ? [recent.name] : [];
    const there = which.map((n) => [...have, ...before.pantry].find((p) => alike(p.name, n)) ?? [...have, ...before.pantry].find((p) => sameFood(p.name, n))).filter(Boolean);
    if (there.length) there.forEach((p) => until.push({ name: p.name, date })); else lost.push(date);
  }
  const open = toShopping ? [] : openedIn(text).map((n) => [...have, ...before.pantry].find((p) => alike(p.name, n)) ?? before.pantry.find((p) => sameFood(p.name, n))).filter((p) => p && !p.opened);
  // «Mehl», dann «brauche ich noch»: Das Mehl war gar nicht da.
  const fresh = (kind, n) => now - (talk.new.get(kind + n.toLowerCase()) ?? -1e9) < 60000, wrong = (more?.undo ?? []).filter((n) => fresh('p:', n) || fresh('s:', n));
  const names = [...have, ...out, ...less, ...until, ...open].map((i) => i.name).concat(wrong), listedAs = (s) => parseAmount(s.text).name;
  if (names.length || maybe.length) change((d) => {
    for (const n of wrong) {
      if (fresh('p:', n)) d.pantry = d.pantry.filter((p) => !alike(p.name, n)); if (fresh('s:', n)) d.shopping = d.shopping.filter((s) => !alike(listedAs(s), n));
      talk.new.delete('p:' + n.toLowerCase()); talk.new.delete('s:' + n.toLowerCase());
    }
    for (const i of have) addPantry(d, i, true);
    for (const i of less) { const p = d.pantry.find((x) => alike(x.name, i.name)); if (p) p.amount = i.amount; }
    for (const i of until) { const p = d.pantry.find((x) => alike(x.name, i.name)); if (p) p.expires = i.date; }
    for (const i of open) { const p = d.pantry.find((x) => alike(x.name, i.name)); if (p) p.opened = openUntil(p.name); }
    for (const i of out) addSpoken(d, i);
    d.pantry = d.pantry.filter((p) => !gone.some((g) => alike(g.name, p.name)));
  }); else render();
  for (const i of have) if (!inStock(i.name)) talk.new.set('p:' + i.name.toLowerCase(), now);
  for (const i of out) if (!before.shopping.some((s) => alike(listedAs(s), i.name))) talk.new.set('s:' + i.name.toLowerCase(), now);
  const list = (l) => l.map((i) => `${i.amount} ${i.name}`.trim()).join(', ');
  const plain = names.length < 2 && !more && !gone.length && !less.length && !until.length && !open.length && (toShopping || !out.length);
  const parts = [!plain && have.length && T`Im Vorrat: ${list(have)}`, !plain && out.length && T`Einkaufsliste: ${list(out)}`, less.length && T`Noch übrig: ${list(less)}`,
    ...until.map((i) => T`${i.name}: haltbar bis ${showDate(i.date)}`),
    open.length && T`Angebrochen: ${open.map((i) => i.name).join(', ')}`,
    lost.length && T`Haltbar bis ${showDate(lost[0])}, aber welche Zutat? Schreib zum Beispiel «Milch haltbar bis …».`,
    unclear.length && T`${unclear.join(', ')}: Im Vorrat steht keine passende Menge, es bleibt alles, wie es ist.`].filter(Boolean);
  if (!parts.length) return;
  toast(parts.join('. '), names.length ? () => change((d) => {
    forget(); talk.new.clear();
    const mine = (n) => names.some((x) => alike(x, n)), listed = (s) => mine(s.text) || mine(parseAmount(s.text).name);
    d.pantry = [...d.pantry.filter((p) => !mine(p.name)), ...before.pantry.filter((p) => mine(p.name))];
    d.shopping = [...d.shopping.filter((p) => !listed(p)), ...before.shopping.filter(listed)];
  }) : undefined);
}
/** Frisch gekauft: kommt zu dem dazu, was noch da ist, und zählt ab heute. */
function stockUp(d, item) {
  const there = d.pantry.find((x) => alike(x.name, item.name));
  if (there) kitchen.boughtAgain(there);
  addPantry(d, { ...item, amount: (there && addAmounts(there.amount, item.amount)) ?? item.amount });
}
/** Legt etwas in den Vorrat, was gerade gekauft wurde. put(d) macht es; zurückholen lässt es sich, ausser was seither jemand geändert hat. off sagt, wie die Einkaufsliste danach zurückkommt. */
function putAway(names, put) {
  const before = store.load(homeId()).pantry; let off;
  change((d) => { off = put(d); });
  const after = store.load(homeId()).pantry, plain = (p) => JSON.stringify([p.name, p.amount, p.expires, p.place, p.opened, p.since, p.good]);
  gone('BOUGHT', names, (d) => {
    for (const new_ of after) {
      const old = before.find((p) => same(p.name, new_.name)), i = d.pantry.findIndex((p) => same(p.name, new_.name));
      if (i < 0 || (old && plain(old) === plain(new_)) || plain(d.pantry[i]) !== plain(new_)) continue;
      if (old) d.pantry[i] = old; else d.pantry.splice(i, 1);
    }
    off?.(d);
  });
}
const bought = (items) => putAway(items.map((s) => parseAmount(s.text).name), (d) => { const off = kitchen.unlist(d, items); for (const s of items) stockUp(d, parseAmount(s.text)); return off; });

/** Wo etwas zu Hause steht, in dieser Reihenfolge (wie Places.kt). */
const PLACES = [['FRIDGE', T`Kühlschrank`], ['FREEZER', T`Tiefkühler`], ['CUPBOARD', T`Vorratsschrank`], ['SPICES', T`Gewürze, Öl & Saucen`], ['COUNTER', T`Obst & Brot`]];
const placeOf = (i) => (PLACES.some(([k]) => k === i.place) ? i.place : usualPlace(i.name).place);
/** Je Produkt zuerst der Name in der gewählten Sprache, dann alle anderen. */
let products = null;
const allProducts = () => (products?.ready ? products : (products = Object.assign(SHELVES.flatMap(([, items]) => items.map(([n]) => [shelfName(n), ...n.split('|')])), { ready: foodReady() })));
function suggestions(text) {
  const { name, amount } = parseAmount(text), q = name.toLowerCase();
  if (q.length < 2) return [];
  const all = allProducts(), starts = all.filter((p) => p.some((n) => n.toLowerCase().startsWith(q)));
  const inside = all.filter((p) => !starts.includes(p) && p[0].toLowerCase().includes(q));
  return [...starts, ...inside].slice(0, 5).map((p) => (amount ? amount + ' ' : '') + p[0]).filter((s) => !same(s, text));
}

// ---------------------------------------------------------------- Ansichten

let drawn = '', drawnOn = '';
/** Zeigt alles neu. Was jemand anderes in den Haushalt schreibt, darf die Seite nie leer lassen: Der Knopf oben, um ihn zu wechseln oder zu verlassen, muss bleiben. */
function render() {
  try { drawAll(); } catch (e) {
    console.error(e); drawn = '';
    $('main').replaceChildren(el('p.soft', { role: 'alert' }, T`Das hat nicht geklappt. Versuch es nochmals.`), el('button.btn.tint', { onclick: render }, T`Nochmals versuchen`));
  }
}
function drawAll() {
  if (swiping(render)) return;
  const id = homeId(); drawnOn = isoDay();
  $('tabs').hidden = !id;
  if (undoHome && undoHome !== id) { toastBox.hidden = true; undoHome = null; }
  if (!id) { $('top').replaceChildren(); $('main').replaceChildren(...welcome()); clearPicked(); return; }
  // Während jemand tippt, bleibt das Eingabefeld samt Tastatur stehen.
  const typing = document.activeElement?.id === 'add' && document.activeElement.dataset.tab === tab ? document.activeElement : null;
  renderTop(); renderTabs();
  const d = store.load(id);
  // Beim Wechsel gleitet die Seite herein, sonst nur, was sich geändert hat.
  const at = pageName(), page = id + '|' + at, [oldHome, old = ''] = drawn.split('|'), order = ['pantry', ...COOK.map(([k]) => 'cook ' + k), 'shopping', 'week'];
  if (oldHome && oldHome !== id) { tops = {}; query = ''; maybe = []; }
  keepPicked(tab === 'pantry' && oldHome === id ? [...d.pantry.map((i) => 'p:' + i.name.toLowerCase()), ...d.leftovers.map((l) => 'l:' + l.id)] : []);
  if (drawn === page) glide($('main'), () => draw(d, typing));
  else {
    draw(d, typing);
    // Zwischen den Seiten von «Kochen» bewegt sich nur, was unter den Reitern steht. Wer gewischt hat, ist schon da.
    const side = oldHome === id && tab === 'cook' && old.startsWith('cook ') && $('main').querySelector('.side');
    if (side && !swiped) glideMark($('main').querySelector('.sides'), order.indexOf(old) - 1);
    if (drawn && !swiped) slide(side || $('main'), oldHome === id ? 24 * Math.sign(order.indexOf(at) - order.indexOf(old)) : 0, 0);
  }
  drawn = page; redraw?.();
}
function draw(d, typing) {
  const parts = { pantry: pantryView, cook: cookView, shopping: shoppingView, week: weekView }[tab](d);
  if (typing) {
    const keep = typing.closest('.addbox');
    while (keep.previousSibling) keep.previousSibling.remove();
    while (keep.nextSibling) keep.nextSibling.remove();
    const at = parts.findIndex((p) => p.classList.contains('addbox'));
    keep.before(...parts.slice(0, at)); keep.after(...parts.slice(at + 1));
  } else {
    // Auch ein Suchfeld behält Fokus und Schreibmarke, wenn im Hintergrund etwas dazukommt.
    const old = document.activeElement?.type === 'search' && $('main').contains(document.activeElement) ? document.activeElement : null, at = old?.selectionStart;
    $('main').replaceChildren(...parts);
    if (old) { const now = [...$('main').querySelectorAll('input[type=search]')].find((i) => i.placeholder === old.placeholder); now?.focus(); now?.setSelectionRange(at, at); }
  }
  showPicked();
}
function renderTop() {
  const h = store.one(homeId());
  if (!h) return;
  $('top').replaceChildren(el('button.home', { onclick: homesSheet, 'aria-label': T`Haushalt ${h.name}, wechseln oder teilen` },
    el('b', {}, el('span', {}, h.name), icon('down')), el(stopped(h.id) ? 'span.small.red' : 'span.small.soft', {}, statusText(h.id))));
}
/** Wo jede Seite zuletzt stand und was in ihrem Feld halb geschrieben ist: Ein Blick auf eine andere kostet nichts davon. */
let tops = {}, typed = {};
/** Die offene Seite. Kochen hat drei. */
const pageName = () => (tab === 'cook' ? 'cook ' + cookPage : tab);
/** Zu einem Bereich. Wer den offenen nochmals antippt, kommt nach oben. */
function goTo(k) {
  tops[pageName()] = k === tab ? 0 : scrollY;
  // Eine offene Frage wartet eine Weile, aber nicht ewig.
  if (Date.now() - askedAt > 300000) maybe = [];
  tab = k; render(); scrollTo(0, tops[pageName()] ?? 0);
  if (k === 'week') whoIsThere();
}
let counted = {};
function renderTabs() {
  const d = store.load(homeId()), open = d.shopping.filter((s) => !s.done).length, asked = kitchen.open(d, sync.me(homeId())).length;
  const badge = (k) => (k === 'shopping' ? open : k === 'week' ? asked : 0);
  const one = (k, ic, name) => el('button', { 'aria-current': tab === k ? 'page' : null, onclick: () => goTo(k) },
    el('i', {}, icon(ic), badge(k) ? el('span.badge', {}, String(badge(k))) : null), name);
  $('tabs').replaceChildren(one('pantry', 'pantry', T`Vorrat`), one('cook', 'cook', T`Kochen`), one('shopping', 'cart', T`Einkaufen`), one('week', 'week', T`Woche`));
  // Was von einer anderen Seite aus dazukam, macht sich am Symbol bemerkbar.
  const now = { home: homeId(), pantry: d.pantry.length, shopping: open }, icons = $('tabs').querySelectorAll('i');
  if (counted.home === now.home) {
    if (now.pantry > counted.pantry && (tab !== 'pantry' || $('sheet').open)) bump(icons[0]);
    if (now.shopping > counted.shopping) bump(tab === 'shopping' ? icons[2].querySelector('.badge') : icons[2]);
  }
  counted = now;
}

function addBox(placeholder, onAdd, extra) {
  const chips = el('.chips');
  const at = tab, input = el('input', { type: 'text', id: 'add', placeholder, maxLength: 500, autocomplete: 'off', enterKeyHint: 'done', 'data-tab': at, 'aria-label': placeholder, value: typed[at] ?? '', oninput: () => { typed[at] = input.value; hints(); } });
  const hints = () => chips.replaceChildren(...suggestions(input.value).map((s) => el('button', { onpointerdown: (e) => e.preventDefault(), onclick: () => add(s) }, s)));
  const add = (text) => { const t = text.trim(); if (!t) return; input.value = typed[at] = ''; hints(); onAdd(t); };
  if (input.value) hints();
  return el('form.addbox.col', { onsubmit: (e) => { e.preventDefault(); add(input.value); } },
    el('.add', {}, input, el('button.btn.square', { type: 'submit', 'aria-label': T`Hinzufügen`, onpointerdown: (e) => e.preventDefault() }, icon('plus')), extra), chips);
}

/** Alle bekannten Zutaten nach Regal. Was die Ernährung ausschliesst, steht nur in der Suche. */
function browseSheet() {
  // Aus Versehen weggetippt: Der nächste Tipp bringt es zurück, wie es war.
  let kind = ''; const list = el('.col'), out = new Map();
  const search = el('input', { type: 'search', placeholder: T`Zutat suchen`, 'aria-label': T`Zutat suchen`, oninput: () => fill() });
  const mine = homeDiet()[2], eats = (needs) => !needs || mine.includes(needs);
  const fill = () => {
    const q = search.value.trim().toLowerCase(), have = new Set(store.load(homeId()).pantry.map((i) => i.name.toLowerCase()));
    const shelves = SHELVES.map(([shelf, items]) => [shelf, items.filter(([names, k, needs]) => (!kind || k === kind) && (q ? (names + '|' + shelfName(names)).toLowerCase().includes(q) : eats(needs)))]).filter(([, items]) => items.length);
    // Ohne Suche zugeklappt, sonst wären es mehrere hundert Knöpfe auf einmal.
    list.replaceChildren(...shelves.map(([shelf, items]) => {
      const box = el('.chips.pad'), show = () => { if (!box.firstChild) box.append(...items.map(([names]) => {
        const name = shelfName(names), b = el('button', { 'aria-pressed': String(have.has(name.toLowerCase())), onclick: () => {
          if (b.getAttribute('aria-pressed') === 'true') return out.set(name, takeOut([name]));
          const back = out.get(name); out.delete(name);
          if (lately?.names.length === 1 && same(lately.names[0], name)) toastBox.hidden = true;
          change((d) => { if (back) back(d); else addPantry(d, { name, amount: '' }, true); });
        }, 'data-name': name }, name); return b; })); };
      const section = el('details.card', { ontoggle: () => { if (section.open) show(); } }, el('summary', {}, shelfName(shelf), el('span.soft.small', {}, String(items.length), icon('down'))), box);
      if (q) { show(); section.open = true; }
      return foldable(section);
    }));
    if (!shelves.length) list.append(el('.empty.soft', {}, T`Nichts gefunden. Du kannst jede Zutat auch einfach eintippen.`));
  };
  const kinds = el('.chips', { role: 'group', 'aria-label': T`Art` }, [['', 'Alle'], ...KINDS].map(([k, name]) => el('button', { 'aria-pressed': String(k === kind), onclick: (e) => {
    kind = k; for (const b of kinds.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); fill();
  } }, T(name))));
  fill();
  sheet(T`Zutaten`, el('p.soft', {}, T`Tippe an, was du zu Hause hast.`), search, kinds, list, el('button.btn', { onclick: closeSheet }, T`Fertig`));
  redraw = () => { const have = new Set(store.load(homeId()).pantry.map((i) => i.name.toLowerCase())); for (const b of list.querySelectorAll('[data-name]')) b.setAttribute('aria-pressed', String(have.has(b.dataset.name.toLowerCase()))); };
}

/** Was zuerst gegessen werden sollte. Geschätztes sagt, dass es geschätzt ist. */
function soonCard(due) {
  const line = ({ item: i, left, guess, life }) => {
    if (!guess) return [i.opened && T`angebrochen`, left < 0 ? T`abgelaufen` : left === 0 ? T`läuft heute ab` : left === 1 ? T`noch 1 Tag` : T`noch ${left} Tage`].filter(Boolean).join(' · ');
    const age = -daysLeft(i.since);
    return T`${age === 1 ? T`seit gestern da` : T`seit ${age} Tagen da`}, hält meist ${life === 1 ? T`nur 1 Tag` : T`etwa ${life} Tage`}`;
  };
  return el('.card', {}, due.map((x) => { const i = x.item; return pickable(el(x.left <= 0 ? '.row.soon.now' : '.row.soon', { 'data-key': 'p:' + i.name.toLowerCase() },
    el('button.grow', { onclick: () => editSheet(i) }, el('span', {}, i.name, el('small.small', {}, line(x))), i.amount && el('span.amount', {}, i.amount)),
    x.guess && el('button.btn.text.good', { 'aria-label': T`${i.name} ist noch gut`, onclick: () => change((d) => { const p = d.pantry.find((y) => same(y.name, i.name)); if (p) p.good = stillGood(p); }) }, T`Noch gut`),
    el('button.icon', { 'aria-label': T`${i.name} ist leer, auf die Einkaufsliste`, onclick: () => usedUp(i) }, icon('cart')))); }),
  el('button.btn.text', { onclick: () => { tops['cook fit'] = 0; tops.pantry = scrollY; cookPage = 'fit'; goTo('cook'); } }, icon('cook'), T`Rezepte dafür`));
}
function pantryCard(items) {
  return el('.card', {}, items.map((i) => {
    const until = [i.expires, i.opened].filter((x) => x && x !== NO_LIMIT).sort()[0], days = until ? daysLeft(until) : null;
    const over = days === null ? null : days < 0 ? T`abgelaufen` : days === 0 ? T`läuft heute ab` : days === 1 ? T`noch 1 Tag` : T`noch ${days} Tage`, left = [i.opened && T`angebrochen`, over].filter(Boolean).join(' · ');
    return pickable(el('.row', { 'data-key': 'p:' + i.name.toLowerCase() },
      el('button.grow', { onclick: () => editSheet(i) }, el('span', {}, i.name, left && el('small.soft.small', {}, left)), i.amount && el('span.amount', {}, i.amount)),
      el('button.icon', { 'aria-label': T`${i.name} ist leer, auf die Einkaufsliste`, onclick: () => usedUp(i) }, icon('cart'))));
  }));
}
/** Löscht Einträge (Namen und Kennungen von Resten). Zurückholen lässt sich alles, auch was deswegen auf die Einkaufsliste kam: mit der Meldung oder dem, was zurückkommt. */
function takeOut(names, ids = []) {
  const was = store.load(homeId()), items = was.pantry.filter((p) => names.some((n) => same(n, p.name))), left = was.leftovers.filter((l) => ids.includes(l.id)), n = items.length + left.length;
  if (!n) return;
  change((d) => { d.pantry = d.pantry.filter((p) => !names.some((x) => same(x, p.name))); d.leftovers = d.leftovers.filter((l) => !ids.includes(l.id)); });
  // Was der Mindestvorrat dabei auf die Liste setzte oder wieder offen machte.
  const open = store.load(homeId()).shopping.filter((s) => !s.done).map((s) => s.text).filter((t) => !was.shopping.some((s) => s.text === t && !s.done)), ticked = open.filter((t) => was.shopping.some((s) => s.text === t)), listed = open.filter((t) => !ticked.includes(t));
  const back = (d) => {
    // Was inzwischen jemand neu eingetragen hat, bleibt so.
    const there = d.pantry.map((p) => p.name);
    d.pantry.push(...items.filter((i) => !there.some((x) => same(x, i.name)))); for (const l of left) kitchen.putLeft(d, l);
    d.shopping = d.shopping.filter((s) => s.done || !listed.includes(s.text)); for (const s of d.shopping) if (ticked.includes(s.text)) s.done = true;
  };
  gone('DELETED', [...items.map((i) => i.name), ...left.map(leftName)], back);
  return back;
}
/** Leer: aus dem Vorrat und auf die Einkaufsliste. Zurückholen lässt sich beides mit der Meldung; undone: was sonst noch zurückgeht. */
function ranOut(names, text, undone = () => {}) {
  const was = store.load(homeId()), items = was.pantry.filter((p) => names.some((n) => same(n, p.name)));
  change((d) => { for (const n of names) addShopping(d, n); d.pantry = d.pantry.filter((p) => !names.some((n) => same(n, p.name))); });
  const now = store.load(homeId()).shopping, among = (list, s) => list.some((x) => same(x.text, s.text) && x.done === s.done);
  toast(text, () => {
    change((d) => {
      // Was inzwischen jemand neu eingetragen hat, bleibt so.
      const there = d.pantry.map((p) => p.name); d.pantry.push(...items.filter((i) => !there.some((n) => same(n, i.name))));
      const rest = d.shopping.filter((s) => among(was.shopping, s) || !among(now, s)); d.shopping = [...rest, ...was.shopping.filter((s) => !among(now, s) && !rest.some((x) => same(x.text, s.text)))];
    });
    undone();
  });
}
const usedUp = (i) => ranOut([i.name], T`${i.name} auf der Einkaufsliste`);

// Reste gekochter Gerichte: im Vorrat, aber getrennt von den Zutaten.

/** Was auf diesem Gerät zuletzt gekocht wurde, bis jemand sagt, was übrig ist: Das weiss man oft erst nach dem Essen. */
const justCooked = () => { const c = db.get('cooked'); return c?.home === homeId() && c.day >= inDays(-1) ? c : null; };
const newLeft = (c) => ({ id: crypto.randomUUID().replaceAll('-', '').slice(0, 12), dish: c.dish, recipe: c.recipe, portions: c.portions, place: 'FRIDGE', cooked: c.day, until: kitchen.leftUntil('FRIDGE', c.days, c.day) });
const leftName = (l) => dishName({ recipe: l.recipe, name: l.dish });
/** Reste stehen im Tiefkühler oder im Kühlschrank; einen Ort, den nur eine neuere Version kennt, lassen wir stehen. */
const leftPlace = (l) => (l.place === 'FREEZER' ? 'FREEZER' : 'FRIDGE');
/** Portionen, Ort und bis wann. until(place) sagt, wie lange es an einem anderen Ort gut ist. */
function leftForm(l, until) {
  const best = el('div'), show = () => best.replaceChildren(bestBy(l.until, (day) => { l.until = day; }));
  const places = el('.chips', { role: 'group', 'aria-label': T`Ort` }, PLACES.filter(([k]) => k === 'FRIDGE' || k === 'FREEZER').map(([k, n]) => el('button', { 'aria-pressed': String(k === leftPlace(l)), onclick: (e) => {
    if (k === leftPlace(l)) return;
    l.place = k; l.until = until(k); for (const b of places.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); show();
  } }, n)));
  show();
  return [counter(T`Portionen`, l.portions, 1, (n) => { l.portions = n; }), places, best];
}
function leftQuestion() {
  const c = justCooked(); if (!c) return null;
  const save = () => { const l = newLeft(c); formSheet(leftName(l), leftForm(l, (p) => kitchen.leftUntil(p, c.days, c.day)), el('button.btn', { onclick: () => { closeSheet(); db.del('cooked'); change((d) => kitchen.putLeft(d, l)); toast(T`Reste sind im Vorrat`); } }, T`Speichern`)); };
  return el('.card.pad.col.invite', { 'data-key': 'q:' + c.recipe }, el('b', {}, T`Ist etwas übrig von «${leftName(c)}»?`),
    el('.btns', {}, el('button.btn', { onclick: save }, T`Reste speichern`), el('button.btn.line', { onclick: () => { db.del('cooked'); render(); } }, T`Nichts übrig`)));
}
function leftSheet(l) {
  const now = { ...l, until: daysLeft(l.until) === null ? isoDay() : l.until }, name = leftName(l);
  formSheet(name, leftForm(now, (p) => (p === leftPlace(l) ? l.until : kitchen.leftMoved(p))),
    el('button.btn', { onclick: () => {
      closeSheet();
      // Nur was hier geändert wurde: Vielleicht hat inzwischen jemand eine Portion gegessen.
      const diff = Object.fromEntries(Object.entries(now).filter(([k, v]) => v !== l[k]));
      if (Object.keys(diff).length) change((d) => kitchen.putLeft(d, { ...(d.leftovers.find((x) => x.id === l.id) ?? l), ...diff }));
    } }, T`Speichern`),
    el('button.btn.danger', { onclick: () => {
      closeSheet(); takeOut([], [l.id]);
    } }, T`Aus dem Vorrat löschen`));
}
function leftCard(items) {
  const when = (l, n) => (n === null ? '' : n > 14 ? T`bis ${showDate(l.until)}` : n < 0 ? T`über der empfohlenen Zeit` : n === 0 ? T`am besten heute essen` : n === 1 ? T`noch 1 Tag` : T`noch ${n} Tage`);
  const eat = (l) => { const last = change((d) => kitchen.eatLeft(d, l.id)); if (last) gone('EATEN', [leftName(l)], (d) => kitchen.putLeft(d, last)); };
  return el('section', {}, el('h3.group', {}, T`Reste`), el('.card', {}, items.map((l) => {
    const n = daysLeft(l.until), text = [l.portions === 1 ? T`1 Portion` : T`${l.portions} Portionen`, PLACES.find(([k]) => k === leftPlace(l))[1], when(l, n)].filter(Boolean);
    return pickable(el(n === null || n > 3 ? '.row' : n > 0 ? '.row.soon' : '.row.soon.now', { 'data-key': 'l:' + l.id },
      el('button.grow', { onclick: () => leftSheet(l) }, el('span', {}, leftName(l), el(n === null || n > 3 ? 'small.small.soft' : 'small.small', {}, text.flatMap((t, i) => [el('span.part', {}, i < text.length - 1 ? t + ' ·' : t), ' '])))),
      el('button.btn.text.good', { 'aria-label': l.portions === 1 ? T`${leftName(l)}: gegessen` : T`${leftName(l)}: 1 Portion gegessen`, onclick: () => eat(l) }, l.portions === 1 ? T`Gegessen` : T`1 gegessen`)));
  })));
}

function pantryView(d) {
  const by = (a, b) => a.name.localeCompare(b.name, locale);
  const due = useSoon(d.pantry), urgent = due.map((x) => x.item);
  const list = el('.col'), rest = el('div');
  const fill = () => {
    const q = query.trim().toLowerCase(), folded = db.get('folded', ['SPICES']);
    const items = d.pantry.filter((x) => !urgent.includes(x) && x.name.toLowerCase().includes(q)).sort((a, b) => (a.expires || '9999').localeCompare(b.expires || '9999') || by(a, b)).map((i) => [placeOf(i), i]);
    list.replaceChildren(...PLACES.map(([k, name]) => [k, name, items.filter(([p]) => p === k).map(([, i]) => i)]).filter(([, , l]) => l.length).map(([k, name, l]) => {
      const box = el('details.place', { 'data-key': 'o:' + k, open: !!q || !folded.includes(k) }, el('summary', {}, name, el('span.soft.small', {}, String(l.length), icon('down'))), pantryCard(l));
      // Gewürze sind am Anfang zugeklappt: Sie sind immer da und werden selten gesucht.
      if (!q) box.querySelector('summary').addEventListener('click', () => { const open = box.open && !box.dataset.closing, now = db.get('folded', ['SPICES']).filter((x) => x !== k); db.set('folded', open ? [...now, k] : now); });
      return foldable(box);
    }));
    const left = d.leftovers.filter((l) => leftName(l).toLowerCase().includes(q));
    rest.hidden = !left.length; rest.replaceChildren(...(left.length ? [leftCard(left)] : []));
    if (q && !items.length && !left.length) list.append(el('.empty.soft', {}, T`Das ist nicht im Vorrat.`));
  };
  fill();
  // Was nur im Tiefkühler liegt, eilt nicht und kommt weiter unten.
  const first = d.leftovers.some((l) => l.place !== 'FREEZER');
  return [
    ...invitations(d),
    leftQuestion(),
    addBox(T`z. B. 500 g Mehl, Reis`, said, el('button.btn.tint.square', { 'aria-label': T`Mit der Kamera erfassen`, onclick: () => scanSheet() }, icon('camera'))),
    maybeCard(),
    el('button.btn.text', { onclick: () => browseSheet() }, icon('filter'), T`Zutaten durchblättern`),
    d.pantry.length > 12 && el('input', { type: 'search', placeholder: T`Im Vorrat suchen`, 'aria-label': T`Im Vorrat suchen`, value: query, oninput: (e) => { query = e.target.value; fill(); showPicked(); } }),
    first && rest,
    due.length && el('section', {}, el('h3.group', {}, T`Bald aufbrauchen`), soonCard(due)),
    !first && rest,
    list,
    !d.pantry.length && el('.empty.soft', {}, T`Noch nichts im Vorrat. Tippe oder diktiere oben, was du zu Hause hast, zum Beispiel «drei Tomaten, ein Liter Milch und Reis», oder scanne Barcodes.`),
  ].filter(Boolean);
}

/** Wo ein Eintrag gerade liegt, true heisst unten im Korb. Was eben abgehakt wurde, bleibt kurz an seinem Platz: So sieht man das Häkchen, und unter dem Finger verschiebt sich nichts. */
let basket = { home: '', at: new Map() }, basketTimer, aisleTimer;
const TICKED = 700;
const AISLE_ICONS = { FRESH: 'leaf', BREAD: 'bread', CHILLED: 'fridge', MEAT: 'meat', DRY: 'stock', FROZEN: 'frozen', DRINKS: 'drink', HOUSEHOLD: 'clean', OTHER: 'dots' };
/** Das Regal zu jedem Eintrag. Neues nachzuschlagen kann dauern: Was in kurzer Zeit nicht gefunden ist, kommt gleich danach an seinen Platz. */
function aislesOf(items) {
  const until = performance.now() + 150, open = [];
  const at = new Map(items.map(({ text }) => { const a = knownAisle(text) ?? (performance.now() < until ? findAisle(text) : null); if (!a) open.push(text); return [text, a ?? 'OTHER']; }));
  clearTimeout(aisleTimer);
  if (open.length) aisleTimer = setTimeout(() => loadFood().then(() => whenFree(() => { if (foodReady() && tab === 'shopping') render(); })), 30);
  return at;
}
const listText = (d) => { const at = aislesOf(d.shopping), rank = (s) => AISLES.findIndex(([k]) => k === at.get(s.text)); return d.shopping.filter((s) => !s.done).sort((a, b) => rank(a) - rank(b)).map((s) => '• ' + s.text).join('\n'); };
async function shareText(text, copied) {
  if (navigator.share) return navigator.share({ text }).catch(() => {});
  try { await navigator.clipboard.writeText(text); toast(copied); } catch { toast(T`Das hat nicht geklappt. Versuch es nochmals.`); }
}
/** Sortiert wie der Laden, damit niemand zweimal am selben Regal vorbei muss (wie ShoppingList in der App). */
function shoppingView(d) {
  const done = d.shopping.filter((s) => s.done), at = aislesOf(d.shopping);
  if (basket.home !== homeId()) basket = { home: homeId(), at: new Map() };
  for (const t of basket.at.keys()) if (!d.shopping.some((s) => s.text === t)) basket.at.delete(t);
  for (const s of d.shopping) if (!basket.at.has(s.text)) basket.at.set(s.text, s.done);
  clearTimeout(basketTimer);
  if (d.shopping.some((s) => basket.at.get(s.text) !== s.done)) {
    // Wer schon das Nächste abhakt, bei dem beginnt die Zeit von vorne.
    const mine = basketTimer = setTimeout(() => whenFree(() => { if (mine !== basketTimer) return; for (const s of store.load(homeId()).shopping) basket.at.set(s.text, s.done); if (tab === 'shopping') render(); }), TICKED);
  }
  const drop = (items) => gone('DELETED', items.map((s) => s.text), change((x) => kitchen.unlist(x, items)));
  const row = (s) => el('.row', { 'data-key': 's:' + s.text.toLowerCase(), 'data-on': String(s.done) },
    el('button.grow', { role: 'checkbox', 'aria-checked': String(s.done), onclick: () => change((x) => { const i = x.shopping.find((y) => y.text === s.text); if (i) i.done = !s.done; }) },
      el('i.box', {}, s.done ? icon('check') : null), el('span', {}, s.text)),
    el('button.icon', { 'aria-label': T`${s.text} löschen`, onclick: () => drop([s]) }, icon('close')));
  const inside = d.shopping.filter((s) => basket.at.get(s.text)), left = [], right = [];
  // Auf breitem Platz zwei Spalten, etwa gleich hoch. Abgehaktes zählt mit, sonst würde ein Regal beim Einkaufen die Seite wechseln.
  const all = AISLES.map(([k, name]) => [k, name, d.shopping.filter((s) => at.get(s.text) === k)]).filter(([, , l]) => l.length); let n = 0;
  for (const [k, name, l] of all) {
    const open = l.filter((s) => !basket.at.get(s.text)), side = n * 2 < all.length + d.shopping.length ? left : right;
    if (open.length) side.push(el('section', { 'data-key': 'a:' + k }, el('h3.group.aisle', {}, icon(AISLE_ICONS[k]), name), el('.card', {}, open.map(row))));
    n += l.length + 1;
  }
  return [
    addBox(T`z. B. 500 g Tomaten`, (t) => said(t, true)),
    maybeCard(),
    el('.two', {}, el('button.btn.tint', { onclick: () => scanSheet(true) }, icon('camera'), T`Ganzen Einkauf scannen`), el('button.btn.tint', { onclick: receiptSheet }, icon('receipt'), T`Kassenzettel scannen`)),
    !d.shopping.length && el('.empty.soft', {}, el('b', {}, T`Nichts einzukaufen`), el('p', {}, T`Schreib oder sag, was du brauchst. In jedem Rezept setzt der Einkaufswagen neben einer Zutat sie hierher.`)),
    left.length + right.length > 0 && el('.both', {}, el('.col', {}, left), right.length > 0 && el('.col', {}, right)),
    inside.length > 0 && el('section', { 'data-key': 'a:basket' }, el('h3.group.aisle', {}, icon('basket'), T`Im Korb` + (done.length ? ` (${done.length})` : '')),
      // Die Knöpfe stehen über dem Korb: So sind sie nahe, egal wie viel schon drin liegt.
      el('.btns', {}, el('button.btn', { disabled: !done.length, onclick: () => bought(done) }, icon('pantry'), T`In den Vorrat legen`), el('button.btn.text', { disabled: !done.length, onclick: () => drop(done) }, T`Nur löschen`)),
      el('.card', {}, inside.map(row))),
    el('.btns.ends', {}, el('button.btn.text', { onclick: minimumsSheet }, icon('renew'), T`Immer da haben` + (d.minimums.length ? ` (${d.minimums.length})` : '')),
      d.shopping.length > done.length && el('button.btn.text', { onclick: () => shareText(listText(store.load(homeId())), T`Liste kopiert`) }, icon('share'), T`Liste teilen`)),
  ].filter(Boolean);
}

const inDays = (n) => { const t = new Date(); t.setHours(12); t.setDate(t.getDate() + n); return isoDay(t); };
const dayName = (day) => (day === inDays(0) ? T`Heute` : day === inDays(1) ? T`Morgen` : new Date(day + 'T12:00').toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }));
const mealName = (m) => MEALS.find(([k]) => k === m)[1];
/** Wer noch im Haushalt ist, damit Antworten von früher nicht mitzählen. Höchstens alle zehn Minuten gefragt. */
const askedWho = {};
function whoIsThere() {
  const id = homeId();
  if (!sync.isShared(id) || stopped(id) || Date.now() - (askedWho[id] ?? 0) < 600000) return;
  askedWho[id] = Date.now();
  locked(() => sync.members(id)).then(() => whenFree(() => { if (tab === 'week' && !$('sheet').open) render(); }), () => { askedWho[id] = 0; });
}
const whoSays = (a) => (a.uid === sync.me(homeId()) ? T`du` : a.who || '?');

/** Ein geplantes oder gekochtes Gericht in der eigenen Sprache, sobald das Rezeptbuch da ist. */
const dishName = (p) => (p.recipe.startsWith('b:') && !german && book && recipeOf(p.recipe)?.name) || p.name || p.recipe.replace(/^n:/, '');

function weekView(d) {
  const here = sync.known(homeId()), me = sync.me(homeId());
  const days = [...new Set([0, 1, 2, 3, 4, 5, 6].map(inDays).concat(d.plan.map((p) => p.day)))].sort();
  // Ob ein Gericht jemandem nicht passt, weiss erst das Rezeptbuch.
  if (!book && !bookFailed && (d.eats.length || stricter(d) || !german) && d.plan.some((p) => p.recipe.startsWith('b:'))) openBook();
  const people = (day, meal) => {
    const i = kitchen.invite(d, day, meal); if (!i) return me ? T`Einladen` : T`Für wie viele?`;
    const n = kitchen.eaters(d, day, meal, here), told = kitchen.answers(d, day, meal, here).filter((a) => a.uid !== i.by), yes = told.filter((a) => a.yes).map(whoSays), no = told.filter((a) => !a.yes).map(whoSays);
    return [n === 1 ? T`1 Person` : T`${n} Personen`, i.guests > 0 && (i.guests === 1 ? T`davon 1 Gast` : T`davon ${i.guests} Gäste`), yes.length && T`dabei: ${yes.join(', ')}`, no.length && T`nicht dabei: ${no.join(', ')}`].filter(Boolean).join(' · ');
  };
  const dish = (p) => {
    const not = misfits(d, p, here);
    const text = el('span', {}, dishName(p), not.length > 0 && el('small.small.red', {}, T`Passt nicht für ` + not.map((e) => `${e.uid === me ? T`dich` : e.who || '?'} (${dietName(e.diet).toLowerCase()})`).join(', ')));
    return el('.row.dish', { 'data-key': `w:${p.day} ${p.meal} ${p.recipe}` }, /^[bm]:/.test(p.recipe) ? el('button.grow', { onclick: () => recipeSheet(p.recipe, kitchen.eaters(d, p.day, p.meal, here)) }, text) : el('.grow', {}, text),
      el('button.icon', { 'aria-label': T`${p.name} entfernen`, onclick: () => { const back = change((x) => kitchen.unplan(x, p)); gone('UNPLANNED', [dishName(p)], back); } }, icon('close')));
  };
  return [...invitations(d), ...days.map((day) => el('section', { 'data-key': 'd:' + day }, el('h3.group', {}, dayName(day)),
    el('.card', {}, MEALS.filter(([k]) => k !== 'breakfast' || d.breakfast || d.plan.some((p) => p.day === day && p.meal === k)).map(([k, name]) => {
      const dishes = d.plan.filter((p) => p.day === day && p.meal === k);
      return [el('.row.meal', {}, el('button.grow', { 'aria-label': T`${name} planen, ${dayName(day)}`, onclick: () => mealSheet(day, k) }, el('span.soft', {}, name), icon('plus'))), dishes.map(dish),
        dishes.length > 0 && el('button.eaters', { onclick: () => eatersSheet(day, k), 'aria-label': `${name}, ${dayName(day)}: ${people(day, k)}` }, icon('group'), people(day, k))];
    })))),
    d.plan.length > 0 && el('button.btn', { onclick: shopForWeek }, icon('cart'), T`Was für die Woche fehlt, auf die Einkaufsliste`),
    el('.card', {}, el('.row', {}, el('button.grow', { role: 'checkbox', 'aria-checked': String(d.breakfast), onclick: () => change((x) => { x.breakfast = !d.breakfast; }) }, el('i.box', {}, d.breakfast ? icon('check') : null), el('span.plain', {}, T`Morgenessen auch planen`)))),
    d.cooked.length > 0 && el('section', {}, el('h3.group', {}, T`Zuletzt gekocht`), el('.card', {}, d.cooked.slice(0, 10).map((c) => el('.row', { 'data-key': 'h:' + c.recipe }, /^[bm]:/.test(c.recipe) ? el('button.grow', { onclick: () => recipeSheet(c.recipe) }, el('span', {}, dishName(c), el('small.small.soft', {}, showDate(c.date)))) : el('.grow', {}, el('span', {}, c.name, el('small.small.soft', {}, showDate(c.date)))),
      el('button.icon', { 'aria-label': T`${c.name} wieder planen`, onclick: () => planSheet({ id: c.recipe, name: c.name }) }, icon('week'))))))].filter(Boolean);
}
/** Mahlzeiten, die andere geplant haben, mit den zwei Antworten. */
function invitations(d) {
  return kitchen.open(d, sync.me(homeId())).map((i) => {
    const dishes = d.plan.filter((p) => p.day === i.day && p.meal === i.meal).map((p) => p.name).join(', ');
    return el('.card.pad.col.invite', { 'data-key': `v:${i.day} ${i.meal}` }, el('b', {}, T`${i.who || T`Jemand`} lädt dich ein`), el('p', {}, `${dayName(i.day)}, ${mealName(i.meal)}` + (dishes ? `: ${dishes}` : '')), replies(d, i));
  });
}
function replies(d, i, then = () => {}) {
  const me = sync.me(homeId()), mine = kitchen.answers(d, i.day, i.meal).find((a) => a.uid === me);
  const say = (yes) => () => { change((x) => kitchen.answer(x, i.day, i.meal, me, db.get('myName', ''), yes)); then(); };
  return el('.btns', {}, mine?.yes !== true && el('button.btn', { onclick: say(true) }, icon('check'), T`Ich bin dabei`), mine?.yes !== false && el('button.btn.line', { onclick: say(false) }, T`Ich kann nicht`));
}
function counter(label, value, least, set) {
  const out = el('b', { role: 'status' }, String(value)), less = el('button.icon', { 'aria-label': T`${label}: weniger` }, icon('minus')), more = el('button.icon', { 'aria-label': T`${label}: mehr` }, icon('plus'));
  const step = (n) => () => { value = Math.min(MOST, Math.max(least, value + n)); out.textContent = String(value); less.disabled = value <= least; more.disabled = value >= MOST; set(value); };
  less.disabled = value <= least; less.addEventListener('click', step(-1)); more.addEventListener('click', step(1));
  return el('.count', {}, el('span', {}, label), less, out, more);
}
/** «Am besten bis …» mit einem Tag weniger oder mehr. */
function bestBy(day, set) {
  const text = el('span', { role: 'status' }), show = () => { text.textContent = T`Am besten bis ${showDate(day)}`; };
  const step = (n) => () => { day = plusDays(day, n); show(); set(day); };
  show();
  return el('.count', {}, text, el('button.icon', { 'aria-label': T`Ein Tag weniger`, onclick: step(-1) }, icon('minus')), el('button.icon', { 'aria-label': T`Ein Tag mehr`, onclick: step(1) }, icon('plus')));
}
/** Für wie viele eine Mahlzeit ist, wer zu- und abgesagt hat, und die eigene Antwort. */
function eatersSheet(day, meal) {
  const id = homeId(), d = store.load(id), there = kitchen.invite(d, day, meal), me = sync.me(id), here = sync.known(id);
  let people = there?.people ?? (d.size || Math.max(2, here?.length ?? 0)), guests = there?.guests ?? 0;
  const save = el('button.btn', { onclick: () => { closeSheet(); change((x) => kitchen.ask(x, day, meal, people, guests, me, db.get('myName', ''))); } }, !there && me ? T`Einladen` : T`Speichern`);
  const check = () => { save.disabled = people + guests < 1; };
  formSheet(`${dayName(day)}, ${mealName(meal)}`,
    counter(T`Haushalt`, people, 0, (n) => { people = n; check(); }), counter(T`Gäste`, guests, 0, (n) => { guests = n; check(); }),
    el('p.soft.small', {}, me ? T`Die anderen im Haushalt sehen die Einladung in ihrer App und können zu- oder absagen. Die Mengen im Rezept richten sich danach.` : T`Die Mengen im Rezept richten sich danach. Wenn du den Haushalt teilst, können die anderen hier zu- oder absagen.`),
    there && el('ul.told', {}, kitchen.answers(d, day, meal, here).map((a) => el('li', {}, a.uid === me ? (a.yes ? T`Du bist dabei` : T`Du bist nicht dabei`) : a.yes ? T`${a.who || '?'} ist dabei` : T`${a.who || '?'} ist nicht dabei`))),
    there && me && replies(d, there, () => eatersSheet(day, meal)), save,
    there && el('button.btn.danger', { onclick: () => { closeSheet(); change((x) => kitchen.withdraw(x, day, meal)); } }, me ? T`Einladung zurückziehen` : T`Löschen`));
}
/** Wer ein geplantes Gericht nicht essen würde. */
function misfits(d, p, here) {
  const me = sync.me(homeId()), own = stricter(d), picky = me ? kitchen.picky(d, p.day, p.meal, here) : own ? [{ uid: '', who: '', diet: own }] : [];
  const kind = picky.length && recipeOf(p.recipe)?.diet;
  return kind ? picky.filter((e) => !DIETS.find(([k]) => k === e.diet)[2].includes(kind)) : [];
}
/** Setzt alles davon auf die Einkaufsliste und sagt, wie viel neu dazukam. */
function addToShopping(texts) {
  const before = store.load(homeId()).shopping, open = (l) => l.filter((s) => !s.done).length;
  change((d) => { for (const t of texts) addShopping(d, t); });
  const now = store.load(homeId()).shopping, n = open(now) - open(before), was = (s) => before.find((b) => same(b.text, s.text));
  const mine = now.filter((s) => !s.done && was(s)?.done !== false).map((s) => s.text);
  toast(n > 0 ? T`${n} auf die Einkaufsliste gesetzt` : T`Steht schon auf der Einkaufsliste`, n > 0 ? () => change((d) => {
    // Nur was dadurch neu dazukam oder wieder galt. Was seither abgehakt wurde, ist gekauft.
    d.shopping = d.shopping.filter((s) => s.done || !mine.includes(s.text) || was(s)); for (const s of d.shopping) if (mine.includes(s.text) && was(s)) s.done = true;
    for (const b of before) if (!d.shopping.some((s) => same(s.text, b.text)) && !now.some((s) => same(s.text, b.text))) d.shopping.push(b);
  }) : undefined);
}
async function shopForWeek() {
  if (!await needBook()) return;
  const d = store.load(homeId()), here = sync.known(homeId()), eats = d.pantry.filter((p) => fits(p.name, homeDiet(d)[0]));
  const dishes = d.plan.map((p) => ({ id: p.recipe, servings: kitchen.eaters(d, p.day, p.meal, here) ?? 0 }));
  const need = weekNeeds(dishes.filter((x) => x.id.startsWith('b:')), eats).map((l) => l.text);
  for (const x of dishes) { const r = x.id.startsWith('m:') && recipeOf(x.id)?.own; if (r) need.push(...ownLines(r, eats, x.servings || r.servings).filter((l) => l.state !== 'HAVE').map((l) => l.buy.text)); }
  if (!need.length) return toast(T`Für die Woche ist alles da`);
  addToShopping([...new Set(need)]);
}

// ---------------------------------------------------------------- Rezepte

let book = null, bookFailed = false;
/** Wie viele Rezepte jede Seite gerade zeigt. */
const shown = { fit: 30, book: 30, mine: 30 };
const find = { text: '', fit: '', cuisine: '', best: '', quick: false };
/** Was jemand isst, jeweils mit den Rezepten, die dazugehören. */
const DIETS = [['VEGAN', T`Vegan`, ['VEGAN']], ['VEGETARIAN', T`Vegetarisch`, ['VEGAN', 'VEGETARIAN']], ['MEAT', T`Mit Fleisch und Fisch`, ['VEGAN', 'VEGETARIAN', 'FISH', 'MEAT']], ['FISH', T`Mit Fisch`, ['VEGAN', 'VEGETARIAN', 'FISH']]];
const dietName = (k) => DIETS.find((d) => d[0] === k)[1];
/** Gilt für den ganzen Haushalt; solange dort niemand gewählt hat, zählt die letzte Wahl auf diesem Gerät. */
const homeDiet = (d = homeId() && store.load(homeId())) => DIETS.find(([k]) => k === ((d && d.diet) || db.get('diet', 'VEGETARIAN'))) ?? DIETS[1];
/** Wie jemand selbst isst, wenn es strenger ist als der Haushalt, sonst null. Gilt in jedem Haushalt. */
function stricter(d) { const own = db.get('ownDiet', ''); return own && strict(own) > strict(homeDiet(d)[0]) ? own : null; }
/** Gerade für alle kochen, nicht nur für sich. */
let forAll = false;
/** Wonach sich die Rezepte richten. */
const diet = () => { const own = stricter(); return own && !forAll ? DIETS.find(([k]) => k === own) : homeDiet(); };
/** «Mit Fisch» gibt es nur noch, wo es früher gewählt wurde. */
const diets = () => DIETS.filter(([k]) => k !== 'FISH' || k === homeDiet()[0]);
const setDiet = (k) => { db.set('diet', k); forAll = false; change((d) => { d.diet = k; }); };
/** Die anderen in allen geteilten Haushalten erfahren es. */
function setOwnDiet(k) {
  db.set('ownDiet', k); forAll = false; change(() => {});
  for (const h of store.all()) if (h.id !== homeId() && sync.me(h.id)) { const d = store.load(h.id); kitchen.noteEats(d, sync.me(h.id), db.get('myName', ''), stricter(d)); store.save(h.id, d); syncHome(h.id); }
}
/** Auswahl über den Rezepten: [Wert, Angebot, was beim Wählen passiert]. In einem geteilten Haushalt geht es dort nur um einen selbst. */
function dietChoice() {
  const own = stricter(), home = homeDiet()[0];
  if (own) return [forAll ? 'all' : 'me', [['me', T`Für mich: ${dietName(own)}`], ['all', T`Für alle: ${dietName(home)}`]], (v) => { forAll = v === 'all'; render(); }];
  if (sync.me(homeId())) return [home, diets().filter(([k]) => strict(k) >= strict(home)).map(([k, n]) => [k, n]), (k) => setOwnDiet(k === home ? '' : k)];
  return [home, diets().map(([k, n]) => [k, n]), setDiet];
}
const needBook = async () => { try { book ??= await loadBook(); return true; } catch { toast(T`Die Rezepte konnten nicht geladen werden.`); return false; } };
/** Mitgelieferte und eigene Rezepte des Haushalts. */
const ownRecipes = () => store.recipes(homeId()).map(ownRecipe);
const recipeOf = (id) => { if (id.startsWith('m:')) return ownRecipes().find((r) => r.id === id); if (!book || !id.startsWith('b:')) return undefined; const key = bookId(id); return key && book.find((r) => r.id === key); };
const linesOf = (r, pantry, servings) => (r.own ? ownLines(r.own, pantry, servings) : recipeLines(r.id, pantry, servings));
const missingTools = () => db.get('noTools', []);

function openBook() {
  bookFailed = false;
  loadBook().then((b) => { book = b; }, (e) => { console.warn(e); bookFailed = true; }).then(() => whenFree(() => { if (tab !== 'cook' && tab !== 'week') return; const y = scrollY; render(); if (tab === 'cook' && !y) scrollTo(0, tops[pageName()] ?? 0); }));
}
const missingText = (n) => (n === 0 ? T`Alles da` : n === 1 ? T`1 Zutat fehlt` : T`${n} Zutaten fehlen`);

// Kochen hat drei Seiten nebeneinander, wie die App.
const COOK = [['fit', T`Passt zum Vorrat`], ['book', T`Rezeptbuch`], ['mine', T`Meine Rezepte`]];
let cookPage = 'fit', swiped = false;
function openCook(page, bySwipe = false) {
  const keys = document.activeElement?.getAttribute('role') === 'tab';
  // Jede Seite steht nachher wieder dort, wo man sie verlassen hat.
  tops[pageName()] = scrollY; cookPage = page;
  swiped = bySwipe; render(); swiped = false;
  if (tab !== 'cook') return;
  scrollTo(0, tops[pageName()] ?? 0);
  if (keys) $('main').querySelector('[role=tab][aria-selected=true]')?.focus({ preventScroll: true });
}
let rated = {};
/** Jedes Gericht in der Fassung, die zur Ernährung passt, mit dem, was dafür da ist oder fehlt. Wird nur neu gerechnet, wenn sich Ernährung, Vorrat oder eigene Rezepte ändern. */
function rateRecipes(d) {
  const mine = ownRecipes(), kinds = diet()[2], key = JSON.stringify([kinds, d.pantry, mine]);
  if (rated.key === key) return rated;
  const soon = new Set(useSoon(d.pantry).map((x) => x.item)), rate = (r, c) => ({ ...r, ...c, soon: c.used.filter((x) => soon.has(x)).length }), own = dishes(book, kinds), checks = checkBook(d.pantry, own);
  return rated = { key, kinds, some: d.pantry.length > 0, book: own.map((r, i) => rate(r, checks[i])),
    mine: mine.map((r) => { const l = ownLines(r.own, d.pantry, r.own.servings); return rate(r, { missing: l.filter((x) => x.state === 'MISSING').length, used: l.map((x) => x.have).filter(Boolean) }); }) };
}
/** Dasselbe für eine Liste, die schon offen ist: Nach dem Wählen einer anderen Ernährung sind es andere Fassungen. */
const nowRated = () => (rated.kinds === diet()[2] ? rated : rateRecipes(store.load(homeId())));
function cookView(d) {
  if (!book) {
    if (bookFailed) return [el('p.soft', {}, T`Die Rezepte konnten nicht geladen werden.`), el('button.btn.tint', { onclick: () => { openBook(); render(); } }, T`Nochmals versuchen`)];
    openBook();
    return [el('p.soft', { role: 'status' }, T`Rezepte werden geladen …`)];
  }
  return sidePages(T`Kochen`, COOK, cookPage, { view: (k) => ({ fit: fitPage, book: bookPage, mine: minePage })[k](rateRecipes(d)), top: (k) => tops['cook ' + k] ?? 0, go: openCook });
}
/** Ob ein Rezept zu Ernährung, Dauer und Küchengeräten passt. */
const allowed = () => { const kinds = diet()[2], no = missingTools(); return (r) => kinds.includes(r.diet) && (!find.quick || (r.minutes > 0 && r.minutes <= 30)) && !r.tools.some((t) => no.includes(t)); };
const byName = (a, b) => a.name.localeCompare(b.name, locale);
/** Zuerst, was am wenigsten Einkauf braucht und was bald weg muss. */
const byNeed = (a, b) => a.missing - b.missing || b.soon - a.soon || b.used.length - a.used.length || byName(a, b);
const recipeRow = (page, r, need, n = stove.starsOf(r)) => el('.row', { 'data-key': page + ' ' + r.id }, el('button.grow', { onclick: () => recipeSheet(r.id) }, el('span', {}, r.name,
  n > 0 && el('small.small.rated', { role: 'img', 'aria-label': stove.starText(n) }, '★'.repeat(n) + '☆'.repeat(5 - n)),
  el('small.small.soft', {}, [r.own && page !== 'mine' && T`Eigenes Rezept`, r.minutes > 0 && T`${r.minutes} Min.`, r.diet === 'VEGAN' && T`vegan`, r.diet === 'FISH' && T`mit Fisch`, r.diet === 'MEAT' && T`mit Fleisch`, need && missingText(r.missing), r.soon && T`braucht Ablaufendes auf`].filter(Boolean).join(' · ')))));
/** Die Auswahlen über einer Liste. Nach dem Wählen füllt fill sie neu. */
function pickers(page, list, fill, more = []) {
  const pick = (label, value, options, set) => el('select', { 'aria-label': label, onchange: (e) => { set(e.target.value); shown[page] = 30; glide(list, fill); } }, options.map(([v, t]) => el('option', { value: v, selected: v === value }, t)));
  return el('.picks', {}, pick(T`Ernährung`, ...dietChoice()), more.map((m) => pick(...m)), pick(T`Dauer`, find.quick ? '30' : '', [['', T`Jede Dauer`], ['30', T`Bis 30 Minuten`]], (v) => { find.quick = !!v; }));
}
const moreButton = (page, n, fill) => n > shown[page] && el('button.btn.line', { onclick: () => { shown[page] += 50; fill(); } }, T`Mehr zeigen`);
/** Nichts passt: sagt warum und bietet gleich den Ausweg an. */
function noRecipe(page) {
  const inBook = page === 'book', text = inBook && find.text.trim(), best = inBook && find.best, picky = find.quick || best || (inBook && (find.fit || find.cuisine));
  const way = (name, f) => el('button.btn.tint', { onclick: () => { f(); shown[page] = 30; render(); } }, name);
  return el('.empty.soft', {}, el('b', {}, text ? T`Nichts gefunden` : T`Keine Rezepte`),
    el('p', {}, best && !text ? T`Mit «Favoriten» siehst du Rezepte, denen du mindestens 4 Sterne gegeben hast.` : picky ? T`Ohne die Filter gibt es mehr Auswahl.` : text ? T`Versuch es mit einem anderen Wort oder einer Zutat.` : T`Vielleicht hilft eine andere Ernährung, oder dir fehlt ein Küchengerät.`),
    picky ? way(T`Filter zurücksetzen`, () => Object.assign(find, { quick: false }, inBook && { fit: '', cuisine: '', best: '' })) : text && way(T`Suche leeren`, () => { find.text = ''; }));
}

function fitPage({ some }) {
  if (!some) return [el('.card.pad.col', {}, el('p', {}, T`Erfasse zuerst, was du im Vorrat hast. Dann siehst du hier, was du damit kochen kannst.`),
    el('.btns', {}, el('button.btn', { onclick: () => goTo('pantry') }, icon('pantry'), T`Vorrat`), el('button.btn.line', { onclick: () => openCook('book') }, icon('book'), T`Rezeptbuch`)))];
  const list = el('.col'), fill = () => {
    const { mine, book: all } = nowRated(), hits = [...mine, ...all].filter(allowed()).sort(byNeed), groups = [];
    for (const r of hits.slice(0, shown.fit)) if (groups.at(-1)?.[0].missing === r.missing) groups.at(-1).push(r); else groups.push([r]);
    list.replaceChildren(...[hits.length ? groups.map((g) => el('section', {}, el('h3.group', {}, missingText(g[0].missing)), el('.card', {}, g.map((r) => recipeRow('fit', r, false))))) : noRecipe('fit'), moreButton('fit', hits.length, fill)].flat().filter(Boolean));
  };
  fill();
  return [pickers('fit', list, fill), list];
}

/** Favoriten haben mindestens so viele Sterne. */
const BEST = 4;
function bookPage({ some, mine, book: all }) {
  const stars = stove.allStars(), list = el('.col'), count = el('p.soft.small', { role: 'status' });
  const fill = () => {
    const { mine, book: all } = nowRated();
    const words = find.text.toLowerCase().split(/\s+/).filter(Boolean), named = (r) => words.every((w) => r.name.toLowerCase().includes(w));
    // Die Suche findet auch Zutaten und eigene Rezepte; was so heisst, kommt zuerst.
    const foods = words.length ? bookFoods(all) : [], text = (r) => `${r.name}|${r.desc}|${r.own ? r.own.ingredients.join('|') : foods[r.n]}`.toLowerCase();
    const pool = words.length ? [...all, ...mine].filter((r) => { const t = text(r); return words.every((w) => t.includes(w)); }) : all;
    const stars = stove.allStars(), hits = pool.filter(allowed()).filter((r) => (!find.cuisine || r.cuisine === find.cuisine) && (!some || !find.fit || r.missing <= +find.fit) && (!find.best || stars(r) >= BEST));
    // Was so heisst wie das Gesuchte, dann, was am wenigsten Einkauf braucht oder dir am besten schmeckte.
    hits.sort((a, b) => (words.length ? named(b) - named(a) : 0) || (some && find.fit ? byNeed(a, b) : stars(b) - stars(a) || byName(a, b)));
    count.textContent = hits.length === 1 ? T`1 Rezept` : T`${hits.length} Rezepte`;
    list.replaceChildren(...[hits.length ? el('.card', {}, hits.slice(0, shown.book).map((r) => recipeRow('book', r, some))) : noRecipe('book'), moreButton('book', hits.length, fill)].filter(Boolean));
  };
  fill();
  return [
    el('.add', {}, el('input', { type: 'search', placeholder: T`Rezept oder Zutat suchen`, 'aria-label': T`Rezept oder Zutat suchen`, value: find.text, oninput: (e) => { find.text = e.target.value; shown.book = 30; fill(); } }),
      el('button.btn.tint.square', { 'aria-label': T`Geräte wählen`, onclick: toolsSheet }, icon('filter'))),
    pickers('book', list, fill, [
      ...(some ? [[T`Passend zum Vorrat`, find.fit, [['', T`Egal, was fehlt`], ['0', T`Alles da`], ['1', T`Höchstens 1 fehlt`], ['3', T`Höchstens 3 fehlen`]], (v) => { find.fit = v; }]] : []),
      ...(find.best || [...all, ...mine].some((r) => stars(r) >= BEST) ? [[T`Deine Bewertung`, find.best, [['', T`Alle Rezepte`], ['1', T`Favoriten`]], (v) => { find.best = v; }]] : []),
      [T`Küche`, find.cuisine, [['', T`Alle Küchen`], ...[...new Set(book.map((r) => r.cuisine))].map((c) => [c, T(c)]).sort((a, b) => a[1].localeCompare(b[1], locale))], (v) => { find.cuisine = v; }]]),
    count, list];
}

/** Die eigenen Rezepte des Haushalts, alle, auch was gerade nicht zur Ernährung passt. */
function minePage({ some, mine }) {
  const list = el('.col'), fill = () => { list.replaceChildren(...[mine.length ? el('.card', {}, [...mine].sort(byName).slice(0, shown.mine).map((r) => recipeRow('mine', r, some))) : el('.empty.soft', {}, T`Noch keine eigenen Rezepte. Schreib auf, was ihr gern kocht, dann hat es der ganze Haushalt.`), moreButton('mine', mine.length, fill)].filter(Boolean)); };
  fill();
  return [el('button.btn.tint', { onclick: () => ownSheet() }, icon('plus'), T`Neues Rezept`), list];
}

function toolsSheet() {
  if (!book) return;
  const no = new Set(missingTools());
  sheet(T`Was hast du in der Küche?`, el('p.soft', {}, T`Rezepte, für die dir etwas fehlt, werden ausgeblendet.`),
    el('.card', {}, allTools().map((tool) => el('.row', {}, el('button.grow', { role: 'checkbox', 'aria-checked': String(!no.has(tool)), onclick: () => {
      if (no.has(tool)) no.delete(tool); else no.add(tool);
      db.set('noTools', [...no]); toolsSheet(); render();
    } }, el('i.box', {}, no.has(tool) ? null : icon('check')), el('span', {}, T(tool)))))),
    el('button.btn', { onclick: closeSheet }, T`Fertig`));
}

const stepsOf = (r) => r.own?.steps ?? recipeSteps(r.id);
/** Der offene Eintrag auf der Einkaufsliste für etwas, das man so nennt. */
const listedAs = (d, name) => d.shopping.find((s) => !s.done && sameBuy(parseAmount(s.text).name, name));
/** Ein Rezept mit Zutaten, Abgleich und Schritten. */
async function recipeSheet(id, servings) {
  if (!await needBook()) return;
  const r = recipeOf(id), steps = r && stepsOf(r), no = missingTools();
  if (!r) return toast(id.startsWith('m:') ? T`Dieses eigene Rezept ist nicht mehr im Haushalt.` : T`Dieses Rezept gibt es nur in der Android-App. Vielleicht fehlt hier noch ein Update.`);
  servings ||= store.load(homeId()).size || r.own?.servings || 2;
  const people = el('span', { role: 'status' }), box = el('.col');
  const fill = () => {
    const d = store.load(homeId()), lines = linesOf(r, d.pantry, servings), listed = (l) => listedAs(d, l.buy.name);
    people.textContent = servings === 1 ? T`1 Portion` : T`${servings} Portionen`;
    const buy = lines.filter((l) => l.kind !== 'B' && (l.state === 'SHORT' || (l.state === 'MISSING' && !l.optional))), extra = lines.filter((l) => l.kind !== 'B' && l.state === 'MISSING' && l.optional);
    const send = (ls) => { addToShopping(ls.map((l) => l.buy.text)); fill(); };
    const toggle = (l) => { const on = listed(l); change((x) => { if (on) x.shopping = x.shopping.filter((y) => y.text !== on.text); else addShopping(x, l.buy.text); }); fill(); const now = [...box.querySelectorAll('.tocart')].find((b) => b.dataset.name === l.name); bump(now); now?.focus(); };
    const open = (ls) => ls.filter((l) => !listed(l) && !fromTheTap(l.buy.name)), basics = lines.filter((l) => l.kind === 'B');
    const cart = (l) => { const on = !!listed(l); return el('button.icon.tocart', { 'data-name': l.name, 'aria-pressed': String(on), 'aria-label': on ? T`${l.buy.name} von der Einkaufsliste nehmen` : T`${l.buy.name} auf die Einkaufsliste`, onclick: () => toggle(l) }, icon(on ? 'check' : 'addcart')); };
    const says = (l) => [l.spare && l.amount !== T`nach Wunsch` && T`nach Wunsch`, l.state === 'HAVE' && el('span.there', {}, T`im Vorrat`), l.state === 'SHORT' && T`es fehlen noch ${l.short}`].filter(Boolean).flatMap((x, i) => (i ? [', ', x] : [x]));
    box.replaceChildren(...[
      el('.card', {}, [...lines.filter((l) => l.kind !== 'B' && !extra.includes(l)), ...extra].map((l) => el('.row.line', {}, el('.grow', {}, el('span', {}, l.name, el('small.small.soft', {}, says(l))), el('span.amount', {}, tight(l.amount))), !fromTheTap(l.buy.name) && cart(l)))),
      el('p.soft.small', {}, (basics.length ? T`Dazu: ` + basics.map((l) => l.name).join(', ') + '. ' : '') + T`Mengen sind Richtwerte.`),
      open(buy).length > 0 && el('button.btn.tint', { onclick: () => send(open(buy)) }, icon('addcart'), T`Fehlendes auf die Einkaufsliste (${open(buy).length})`),
      open(extra).length > 0 && el('button.btn.text', { onclick: () => send(open(extra)) }, T`Weitere Zutaten auch auf die Einkaufsliste (${open(extra).length})`)].filter(Boolean));
  };
  const step = (n) => () => { servings = Math.min(2 * MOST, Math.max(1, servings + n)); fill(); };
  fill();
  const kinds = versions(r, book, diet()[2]), fact = (sym, text, wrong) => el(wrong ? 'span.red' : 'span', {}, icon(sym), text);
  sheet(r.name,
    kinds.length > 1 && el('.chips.kinds', { role: 'group', 'aria-label': T`Fassung` }, kinds.map((v) => el('button', { 'aria-pressed': String(v === r), onclick: async () => { if (v === r) return; await recipeSheet(v.id, servings); $('sheet').querySelector('.kinds [aria-pressed=true]')?.focus({ preventScroll: true }); } }, v.id === v.of ? T`Original` : dietName(v.diet)))),
    el('.facts.soft.small', {}, r.minutes > 0 && fact('clock', T`${r.minutes} Min.`), r.tools.map((x) => (no.includes(x) ? fact('warn', T(x) + T` (hast du nicht)`, true) : fact('blender', T(x)))),
      el('span', {}, [r.own && T`Eigenes Rezept`, T(r.cuisine), r.diet === 'VEGAN' ? T`vegan` : r.diet === 'VEGETARIAN' ? T`vegetarisch` : r.diet === 'FISH' ? T`mit Fisch` : T`mit Fleisch`].filter(Boolean).join(' · '))),
    stove.starRow(r, () => render(), T`Deine Bewertung`),
    r.desc && el('p', {}, r.desc),
    isPage(r.own?.source ?? '') && el('a.small', { href: r.own.source, target: '_blank', rel: 'noopener' }, host(r.own.source)),
    // Jetzt oder an einem anderen Tag.
    el('.btns.now', {}, steps.length > 0 && el('button.btn', { onclick: () => { closeSheet(); stove.cook(r, servings); } }, icon('cook'), T`Kochen starten`), el('button.btn.line', { onclick: () => planSheet(r) }, icon('week'), T`Planen`)),
    el('.head', {}, el('b.eaten', {}, icon('group'), people), el('.btns', {}, el('button.icon', { 'aria-label': T`Weniger Portionen`, onclick: step(-1) }, icon('minus')), el('button.icon', { 'aria-label': T`Mehr Portionen`, onclick: step(1) }, icon('plus')))),
    box, steps.length > 0 && el('h3', {}, T`Zubereitung`), steps.length > 0 && el('ol.steps', {}, steps.map((x) => el('li', {}, x))),
    el('button.btn.text', { onclick: () => { closeSheet(); stove.cook(r, servings, true); } }, icon('done'), T`Schon gekocht`),
    r.own && el('.btns', {}, el('button.btn.line', { onclick: () => ownSheet(r.own) }, T`Bearbeiten`), el('button.btn.danger', { onclick: () => { closeSheet(); dropRecipe(r.own); } }, T`Löschen`)));
  // Was der Kochmodus braucht, wird in Ruhe vorbereitet, dann öffnet er sofort.
  setTimeout(() => { if (box.isConnected && steps.length) cookPlan(r, steps, servings); }, 400);
}
/** Nach dem Kochen ist das leer. dish: Angetippt wurde es schon damals (dish.at). Was seither jemand eingetragen oder geändert hat, ist wieder da. */
function markEmpty(names, undone, dish) {
  if (dish) { const back = store.pantrySince(homeId(), dish.at); names = names.filter((n) => !back.some((x) => alike(x, n))); }
  if (names.length) ranOut(names, (dish ? dish.name + ': ' : '') + T`${names.length} auf der Einkaufsliste`, undone);
}
/** Geschätzt: Alle zu Hause hatten eine Portion. */
const asCooked = (r, people) => { const { size } = store.load(homeId()); return { home: homeId(), recipe: r.id, dish: r.name, day: isoDay(), portions: size > 0 && size < people ? people - size : 1, days: leftoverDays(r) }; };
/** Ein Rezept, auch ein eigenes aus einem anderen Haushalt: Es steht vielleicht schon auf dem Herd. */
const anyRecipe = (id) => recipeOf(id) ?? store.all().flatMap((h) => store.recipes(h.id)).map(ownRecipe).find((r) => r.id === id);
/** Was der Kochmodus (cook.js) vom Rest der App braucht. */
const forCooking = {
  recipe: anyRecipe, steps: stepsOf, lines: linesOf, book: needBook, home: () => store.load(homeId()), diet: () => diet()[0], listed: listedAs, toast, sheet: (...a) => sheet(...a), closeSheet: () => closeSheet(),
  empty: markEmpty, asCooked, newLeft: (c) => newLeft(c), leftForm: (l, c) => leftForm(l, (p) => kitchen.leftUntil(p, c.days, c.day)), keepLeft: (l) => { db.del('cooked'); change((d) => kitchen.putLeft(d, l)); },
  /** Es ist gekocht: Das steht unter «Zuletzt gekocht», war es geplant, ist es das nicht mehr, und bis jemand antwortet, fragt der Vorrat nach Resten. */
  cooked: (r, people) => { db.set('cooked', asCooked(r, people)); change((d) => {
    d.cooked = [{ recipe: r.id, name: r.name, date: isoDay() }, ...d.cooked.filter((c) => c.recipe !== r.id)].slice(0, 30);
    const planned = d.plan.find((p) => p.recipe === r.id && p.day <= isoDay()); if (planned) kitchen.unplan(d, planned);
  }); },
  use: (less, all) => change((d) => { for (const [n, amount] of less) { const i = d.pantry.find((p) => same(p.name, n)); if (i) i.amount = amount; } d.pantry = d.pantry.filter((p) => !all.some((n) => same(n, p.name))); }),
  /** Ein Timer klingelt, und der Kochmodus ist gerade nicht zu sehen. */
  alarm: (text, still, ok) => { toast(`${T`Zeit ist um!`} ${text}`, ok, 'OK'); clearTimeout(toastTimer); const look = () => { if (toastBox.dataset.alarm !== text || toastBox.hidden) return; if (still()) toastTimer = setTimeout(look, 500); else toastBox.hidden = true; }; toastBox.dataset.alarm = text; look(); },
  closed: () => { if (toastBox.parentNode === $('cook')) inFront().append(toastBox); render(); },
};
const host = (link) => { try { return new URL(link).hostname.replace(/^www\./, ''); } catch { return link.slice(0, 60); } };
/** Löscht ein eigenes Rezept für alle im Haushalt. Zurückholen lässt es sich, solange die Meldung dasteht. */
function dropRecipe(r) {
  const id = homeId();
  store.deleteRecipe(id, r.id); render(); soon(id);
  // Hat es inzwischen jemand anders geändert, ist es schon wieder da, und zwar in seiner Fassung.
  gone('DELETED', [r.name], () => { if (!store.recipes(id).some((x) => x.id === r.id)) store.putRecipe(id, r); });
}

/** Ein eigenes Rezept schreiben oder ändern. Es gehört dem Haushalt, alle darin sehen es. */
function ownSheet(r) {
  const text = (value, rows, placeholder) => el('textarea', { value, rows, placeholder, oninput: (e) => { const t = forField(e.target.value, LONGEST); if (t !== e.target.value) e.target.value = t; } }), num = (value) => el('input', { type: 'text', inputMode: 'numeric', maxLength: 4, value });
  const name = el('input', { type: 'text', maxLength: 200, value: r?.name ?? '' }), minutes = num(r?.minutes || ''), servings = num(r?.servings || store.load(homeId()).size || 2);
  const what = text(r?.ingredients.join('\n') ?? '', 6, T`400 g Kichererbsen\n1 Zwiebel`), how = text(r?.steps.join('\n') ?? '', 6, T`Zwiebel schneiden und andünsten.`), error = el('p.red', { role: 'alert', hidden: true });
  const lines = (t, strip = /^\s+|\s+$/g) => t.value.split('\n').map((l) => l.replace(strip, '').trim()).filter(Boolean);
  const save = (e) => {
    e?.preventDefault();
    if (!name.value.trim() || !lines(what).length) { error.textContent = T`Es braucht einen Namen und mindestens eine Zutat.`; error.hidden = false; stay(); return; }
    const whole = (i, d) => parseInt(i.value, 10) || d, now = limited({ source: '', ...r, id: r?.id ?? crypto.randomUUID(), name: name.value.trim(), minutes: whole(minutes, 0), servings: Math.max(1, whole(servings, 2)), ingredients: lines(what, /^[\s•*-]+/), steps: lines(how) });
    now.vegan = ownRecipe(now).diet === 'VEGAN';
    try { store.putRecipe(homeId(), now); } catch { stay(); return toast(T`Der Speicher dieses Browsers ist voll.`); }
    render(); soon(homeId()); recipeSheet('m:' + now.id);
  };
  const form = el('form.col', { onsubmit: save }, field(T`Name`, name), el('.two', {}, field(T`Minuten`, minutes), field(T`Portionen`, servings)), field(T`Zutaten, eine pro Zeile`, what), field(T`Zubereitung, ein Schritt pro Zeile`, how), error, el('button.btn', { type: 'submit' }, T`Speichern`));
  // Wer mit Ungespeichertem hinauswill, wird gefragt.
  const ask = el('.col', { hidden: true, role: 'alert' }, el('b', {}, r ? T`Änderungen speichern?` : T`Rezept speichern?`),
    el('button.btn', { onclick: save }, T`Speichern`), el('button.btn.line', { onclick: () => stay() }, T`Weiter schreiben`), el('button.btn.danger', { onclick: closeSheet }, T`Verwerfen`));
  const stay = () => { ask.hidden = true; form.hidden = false; };
  const all = [name, minutes, servings, what, how], old = draftOf(r)?.values ?? []; all.forEach((x, i) => { if (typeof old[i] === 'string') x.value = old[i]; });
  form.addEventListener('input', () => { try { db.set('draft', { home: homeId(), recipe: r, values: all.map((x) => x.value) }); } catch { /* Speicher voll: Es steht ja noch da */ } });
  sheet(r ? T`Rezept bearbeiten` : T`Neues Rezept`, form, ask);
  askFirst = () => { form.hidden = true; ask.hidden = false; $('sheet').scrollTop = 0; ask.querySelector('button').focus(); };
  // Gespeichert oder verworfen: Dann ist der Entwurf erledigt.
  onClose = () => db.del('draft'); changed = old.length > 0;
}
/** Was jemand an einem Rezept schrieb, als die Seite zuging: Das iPhone räumt sie weg, sobald man für eine Weile etwas anderes öffnet. r: nur an diesem, undefined: an einem neuen. */
function draftOf(r) { const d = db.get('draft'); return d?.home === homeId() && d.recipe?.id === r?.id && Array.isArray(d.values) ? d : null; }

function planSheet(r) {
  let meal = 'dinner';
  const kinds = el('.chips', { role: 'group', 'aria-label': T`Mahlzeit` }, kitchen.meals(store.load(homeId())).map(([k, n]) => el('button', { 'aria-pressed': String(k === meal), onclick: (e) => { meal = k; for (const b of kinds.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, n)));
  const days = el('.col'), fill = () => days.replaceChildren(...[0, 1, 2, 3, 4, 5, 6].map(inDays).map((day) => el('button.btn.tint', { onclick: () => {
    closeSheet(); change((d) => kitchen.plan(d, day, meal, r.id, r.name)); toast(T`Im Wochenplan`);
  } }, dayName(day))));
  // Nach Mitternacht wäre «Heute» sonst gestern.
  fill(); sheet(T`Für welchen Tag?`, el('p', {}, r.name), kinds, days); redraw = fill;
}

// ---------------------------------------------------------------- Dialoge

/** changed: In einem Formular steht etwas, das noch nicht gespeichert ist. askFirst: was dann beim Schliessen zuerst gefragt wird. */
let onClose = null, changed = false, askFirst = null;
/** Was im offenen Dialog den Vorrat zeigt und nach einer Änderung nachgeführt wird. */
let redraw = null;
function sheet(title, ...kids) {
  onClose?.(); onClose = askFirst = redraw = null; changed = false;
  const s = $('sheet');
  if (s.contains(toastBox)) { toastBox.hidden = true; document.body.append(toastBox); }
  s.setAttribute('aria-label', title);
  s.replaceChildren(el('.col', {}, el('.head', {}, el('h2', {}, title), el('button.icon', { 'aria-label': T`Schliessen`, onclick: leaveSheet }, icon('close'))), kids));
  if (!s.open) { s.showModal(); slide(s, 0, 48, 250); }
  s.scrollTop = 0;
}
const closeSheet = () => $('sheet').close();
/** Das Kreuz: schliesst, ausser es gäbe etwas zu fragen. */
const leaveSheet = () => { if (changed && askFirst) askFirst(); else closeSheet(); };
$('sheet').addEventListener('close', () => { onClose?.(); onClose = askFirst = redraw = null; changed = false; if (toastBox.parentNode === $('sheet')) inFront().append(toastBox); });
/** Wer daneben tippt, soll nicht verlieren, was er geschrieben hat: Mit Ungespeichertem schliesst nur das Kreuz. */
const aside = () => { if (busy) return; if (!changed) closeSheet(); else if (askFirst) askFirst(); else bump($('sheet').querySelector('[type=submit], .btn:not(.line, .text, .danger, .tint)')); };
const inForm = (e) => e.target.closest?.('form.col, [data-form]') && e.target.type !== 'search';
$('sheet').addEventListener('click', (e) => { if (e.target === $('sheet')) aside(); else if (inForm(e) && e.target.closest('[aria-pressed], .count button')) changed = true; });
for (const k of ['input', 'change']) $('sheet').addEventListener(k, (e) => { if (inForm(e)) changed = true; });
$('sheet').addEventListener('cancel', (e) => { if (e.target === $('sheet') && (busy || changed)) { e.preventDefault(); aside(); } });
/** Ein Dialog, in dem man etwas einstellt und dann speichert. */
function formSheet(title, ...kids) { sheet(title, ...kids); $('sheet').firstChild.dataset.form = ''; }
function confirmSheet(title, text, action, yes) {
  sheet(title, el('p', {}, text), el('button.btn.danger', { onclick: yes }, action), el('button.btn.line', { onclick: closeSheet }, T`Abbrechen`));
}

function editSheet(item) {
  const name = el('input', { type: 'text', value: item.name, maxLength: MAX }), amount = el('input', { type: 'text', value: item.amount, maxLength: 60, placeholder: T`z. B. 500 g` }), date = el('input', { type: 'date', value: item.expires });
  const usually = PLACES.find(([k]) => k === usualPlace(item.name).place)[1], place = el('select', {}, el('option', { value: '', selected: !item.place }, T`Wie üblich (${usually})`), PLACES.map(([k, n]) => el('option', { value: k, selected: k === item.place }, n)));
  let opened = item.opened;
  const least = kitchen.minimum(store.load(homeId()), item.name), min = el('input', { type: 'text', value: least?.least ?? '', maxLength: 60, placeholder: T`z. B. 2 l` });
  const toggle = (label, on, set) => { const b = el('button', { type: 'button', 'aria-pressed': String(on), onclick: () => { on = !on; b.setAttribute('aria-pressed', String(on)); set(on); } }, label); return b; };
  const until = el('div', { hidden: true }), enough = el('.col', { hidden: !least }, field(T`Mindestens (freiwillig)`, min), el('p.soft.small', {}, T`Geht es aus oder ist weniger da, kommt es von selbst auf die Einkaufsliste.`));
  const showOpen = () => { until.hidden = !opened || opened === NO_LIMIT; if (!until.hidden) until.replaceChildren(bestBy(opened, (day) => { opened = day; })); };
  let keep = !!least; showOpen();
  const save = (e) => {
    e.preventDefault();
    if (!name.value.trim()) return;
    const now = { opened, name: name.value.trim() === item.name ? item.name : foods.proper(name.value.trim()), amount: amount.value.trim(), expires: date.value, place: place.value };
    // Nur was hier geändert wurde: Andere haben vielleicht gerade etwas anderes daran geändert.
    const diff = Object.fromEntries(Object.entries(now).filter(([k, v]) => v !== item[k]));
    closeSheet();
    // Der gewählte Ort gilt auch, wenn es wieder gekauft wird.
    if ('place' in diff) { const { [now.name.toLowerCase()]: _, ...rest } = db.get('places', {}); db.set('places', now.place ? { ...rest, [now.name.toLowerCase()]: now.place } : rest); }
    if (Object.keys(diff).length || keep !== !!least || (keep && min.value.trim() !== least.least)) change((d) => {
      if (!same(now.name, item.name)) kitchen.setMinimum(d, item.name, null);
      kitchen.setMinimum(d, now.name, keep ? min.value : null);
      const i = d.pantry.find((x) => same(x.name, item.name)) ?? d.pantry.find((x) => alike(x.name, item.name));
      if (!i) { addPantry(d, now); return; }
      Object.assign(i, diff);
      // So umbenannt, wie schon etwas heisst: ein Eintrag mit beiden Mengen und dem früheren Datum.
      const twin = d.pantry.find((x) => x !== i && same(x.name, i.name));
      if (twin) { mergeInto(i, twin); d.pantry = d.pantry.filter((x) => x !== twin); }
    });
  };
  sheet(T`Zutat bearbeiten`, el('form.col', { onsubmit: save }, field(T`Name`, name), field(T`Menge`, amount), field(T`Haltbar bis`, date), el('.chips', {}, toggle(T`Angebrochen`, !!opened, (on) => { opened = on ? openUntil(name.value) : ''; showOpen(); }), toggle(T`Immer da haben`, keep, (on) => { keep = on; enough.hidden = !on; })), until, enough, field(T`Ort`, place),
    el('button.btn', { type: 'submit' }, T`Speichern`),
    el('button.btn.danger', { onclick: () => {
      closeSheet(); takeOut([item.name]);
    } }, T`Aus dem Vorrat löschen`)));
}

/** Ein Gericht für eine Mahlzeit: zuerst, was zum Vorrat passt, sonst jedes Rezept nach Namen oder einfach Text. */
function mealSheet(day, meal) {
  const name = el('input', { type: 'text', maxLength: MAX, placeholder: T`Rezept suchen oder eintippen`, 'aria-label': T`Was gibt es?`, oninput: () => fill() }), list = el('.col');
  const put = (id, n) => { closeSheet(); change((d) => kitchen.plan(d, day, meal, id, n)); };
  let best = null;
  const fill = () => {
    if (!book || !list.isConnected && best) return;
    const q = name.value.trim().toLowerCase(), no = missingTools(), ok = (r, kinds) => kinds.includes(r.diet) && !r.tools.some((t) => no.includes(t));
    if (!best) { const { pantry } = store.load(homeId()), mine = diet()[2], all = dishes(book, mine), c = checkBook(pantry, all); best = [...ownRecipes().slice(0, 5), ...all.map((r, i) => ({ r, c: c[i] })).filter((x) => ok(x.r, mine)).sort((a, b) => a.c.missing - b.c.missing || b.c.used.length - a.c.used.length).slice(0, 15).map((x) => x.r)]; }
    // Beim Suchen zählt, was der Haushalt isst: Am Tisch sitzt nicht nur, wer plant.
    const ours = homeDiet()[2], hits = q ? [...ownRecipes(), ...dishes(book, ours)].filter((r) => ok(r, ours) && r.name.toLowerCase().includes(q)).slice(0, 40) : best;
    list.replaceChildren(...(hits.length ? [el('.card', {}, hits.map((r) => el('.row', {}, el('button.grow', { onclick: () => put(r.id, r.name) }, el('span', {}, r.name), r.minutes > 0 && el('span.amount.small', {}, T`${r.minutes} Min.`)))))] : []));
  };
  sheet(`${dayName(day)}, ${mealName(meal)}`, el('form.add', { onsubmit: (e) => { e.preventDefault(); const n = name.value.trim(); if (n) put('n:' + n, n); } }, name, el('button.btn', { type: 'submit' }, T`Eintragen`)), list);
  name.focus(); fill();
  if (!book) loadBook().then((b) => { book = b; fill(); }, () => {});
}

/** Was immer da sein soll, ob es gerade da ist oder nicht. */
function minimumsSheet() {
  const input = el('input', { type: 'text', maxLength: MAX, placeholder: T`z. B. 2 l Milch`, 'aria-label': T`Immer da haben` }), list = el('div');
  const fill = () => { const all = [...store.load(homeId()).minimums].sort((a, b) => a.food.localeCompare(b.food, locale)); list.replaceChildren(...(all.length ? [el('.card', {}, all.map((m) => el('.row', {}, el('.grow', {}, el('span', {}, m.food), m.least && el('span.amount', {}, m.least)), el('button.icon', { 'aria-label': T`${m.food} nicht mehr`, onclick: () => { change((d) => kitchen.setMinimum(d, m.food, null)); fill(); } }, icon('close')))))] : [])); };
  const add = () => { const m = parseAmount(input.value); if (!m.name) return; input.value = ''; changed = false; change((d) => kitchen.setMinimum(d, m.name, m.amount)); fill(); };
  fill();
  sheet(T`Immer da haben`, el('p.soft', {}, T`Geht davon etwas aus oder ist weniger da, kommt es von selbst auf die Einkaufsliste.`),
    el('form.add', { 'data-form': '', onsubmit: (e) => { e.preventDefault(); add(); } }, input, el('button.btn.square', { type: 'submit', 'aria-label': T`Hinzufügen` }, icon('plus'))),
    list, el('button.btn', { onclick: () => { add(); closeSheet(); } }, T`Fertig`));
}

/** Kassenzettel: Fotos lesen, kurz prüfen, dann in den Vorrat. */
async function receiptSheet() {
  let rows = [], working = false;
  const box = el('.col'), hint = el('p.soft', { role: 'status' }), file = el('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, 'aria-label': T`Foto vom Kassenzettel`, onchange: () => { const l = [...file.files]; file.value = ''; if (l.length) read(l); } });
  const shoot = el('button.btn', { onclick: () => file.click() }, icon('camera'), T`Foto aufnehmen oder auswählen`);
  const read = async (photos) => {
    if (working) return; working = true; shoot.disabled = true;
    let found = 0, failed = 0;
    for (const [n, photo] of photos.entries()) {
      hint.textContent = photos.length > 1 ? T`Foto ${n + 1} von ${photos.length} wird gelesen …` : T`Der Zettel wird gelesen. Das dauert ein paar Sekunden …`;
      try {
        await loadFood();
        const items = receiptItems(await receipt.readPhoto(photo)); if (!box.isConnected) return;
        // Fotos eines langen Zettels überschneiden sich: Gleiches mit gleicher Menge zählt einmal.
        const fresh = items.filter((i) => !rows.some((r) => same(r.name, i.name) && r.amount === i.amount)); found += items.length;
        rows.push(...fresh.map((i) => ({ ...i, name: i.name.slice(0, MAX), on: i.food }))); if (rows.length) changed = true;
      } catch (e) { console.warn(e); failed++; if (!box.isConnected) return; }
    }
    working = false; shoot.disabled = false;
    hint.textContent = found ? T`Prüfe kurz, ob alles stimmt.` : failed ? T`Das hat nicht geklappt. Versuch es nochmals.` : T`Darauf war nichts zu erkennen. Geh näher heran oder sorge für mehr Licht.`;
    fill();
  };
  const fill = () => {
    const n = rows.filter((r) => r.on).length;
    shoot.replaceChildren(icon('camera'), rows.length ? T`Noch ein Foto` : T`Foto aufnehmen oder auswählen`); shoot.classList.toggle('line', rows.length > 0);
    box.replaceChildren(...(rows.length ? [el('.card', {}, rows.map((r) => {
      const name = el('input', { type: 'text', maxLength: MAX, value: r.name, 'aria-label': T`Name`, onchange: () => { r.name = name.value.trim() || r.name; r.on = true; r.food = true; fill(); } }), amount = el('input', { type: 'text', maxLength: 60, value: r.amount, placeholder: T`Menge`, 'aria-label': T`${r.name}, Menge`, onchange: () => { r.amount = amount.value.trim(); } });
      return el('.bill', {}, el('button.icon', { role: 'checkbox', 'aria-checked': String(r.on), 'aria-label': r.name, onclick: () => { r.on = !r.on; fill(); } }, el('i.box', {}, r.on ? icon('check') : null)), name, amount, !r.food && el('small.small.soft', {}, T`Kein bekanntes Lebensmittel`));
    })), el('button.btn', { disabled: !n, onclick: () => {
      const items = rows.filter((r) => r.on); closeSheet();
      putAway(items.map((i) => i.name), (d) => { const off = kitchen.unlist(d, d.shopping.filter((s) => items.some((i) => sameFood(parseAmount(s.text).name, i.name)))); for (const i of items) stockUp(d, { name: i.name, amount: i.amount }); return off; });
    } }, icon('pantry'), T`In den Vorrat (${n})`)] : []));
  };
  const start = () => { hint.textContent = T`Leg den Zettel flach hin und geh nah heran. Einen langen Zettel nimmst du in mehreren Fotos auf.`; sheet(T`Kassenzettel`, hint, shoot, file, box, el('p.soft.small', {}, T`Die Fotos werden auf deinem Gerät gelesen und nicht gespeichert.`)); onClose = receipt.close; };
  if (!receipt.able()) return sheet(T`Kassenzettel`, el('p', {}, T`Dafür braucht es iOS 16.4 oder neuer.`));
  if (await receipt.isReady()) return start();
  sheet(T`Kassenzettel`, downloadCard(T`Um Kassenzettel zu lesen, lädt die App einmalig rund 30 MB, am besten im WLAN. Danach geht es auch ohne Internet, und die Fotos bleiben auf deinem Gerät.`, receipt.download, start));
}
/** Fragt vor einem grossen Download und zeigt den Fortschritt. */
function downloadCard(why, download, done) {
  const bar = el('progress', { max: 1, value: 0, hidden: true, 'aria-label': T`Fortschritt` }), text = el('p', {}, why);
  const go = el('button.btn.tint', { onclick: async () => {
    go.disabled = true; bar.hidden = false; text.textContent = T`Wird geladen. Lass die App so lange offen.`;
    try { await download((p) => { bar.value = p; }); if (card.isConnected) done(); }
    catch (e) { console.warn(e); go.disabled = false; bar.hidden = true; text.textContent = e?.name === 'QuotaExceededError' ? T`Dafür ist auf diesem Gerät zu wenig Platz.` : T`Das Laden hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.`; }
  } }, T`Laden`);
  const card = el('.card.pad.col.offer', {}, text, bar, go); return card;
}

/** Führt etwas online aus, zeigt es an und sagt, wenn es nicht geklappt hat. */
let busy = false;
async function online(f, onError = toast) {
  if (busy) return;
  busy = true;
  const bar = el('.busy', { role: 'progressbar', 'aria-label': T`Bitte warten` });
  $('sheet').querySelector('.col')?.prepend(bar);
  const buttons = [...$('sheet').querySelectorAll('button')].filter((b) => !b.disabled);
  buttons.forEach((b) => { b.disabled = true; });
  const done = () => { busy = false; bar.remove(); buttons.forEach((b) => { b.disabled = false; }); };
  try { const r = await locked(f); done(); return { ok: r }; } catch (e) {
    done();
    if (!(e instanceof CloudError)) console.error(e);
    onError({ OFFLINE: T`Keine Verbindung. Versuch es nochmals, sobald du online bist.`, LIMIT: T`Das Tageslimit für den Abgleich ist erreicht. Morgen geht es weiter.`, GONE: T`Dein Zugang ist abgelaufen. Lass dir einen neuen Code geben.`, DENIED: T`Dafür fehlt dir der Zugriff.` }[e.kind] || T`Das hat nicht geklappt. Versuch es nochmals.`);
    return null;
  }
}
const myName = () => el('input', { type: 'text', value: db.get('myName', ''), maxLength: 40, autocomplete: 'given-name', placeholder: T`So sehen dich die anderen` });

function joinForm(start = '') {
  const code = el('input', { type: 'text', value: start, placeholder: 'ABCD-EFGH-JKLM-NPQR', autocomplete: 'off', autocapitalize: 'characters', spellcheck: false });
  const name = myName(), error = el('p.red', { role: 'alert', hidden: true });
  const fail = (t) => { error.textContent = t; error.hidden = false; };
  const place = el('.col');
  const scan = el('button.btn.tint', { onclick: () => scanQr(place, scan, (c) => { code.value = showCode(c); }, fail) }, icon('camera'), T`QR-Code scannen`);
  return el('form.col', { onsubmit: async (e) => {
    e.preventDefault(); error.hidden = true;
    const c = parseCode(code.value);
    if (!c) return fail(T`Der Code hat 16 Zeichen, zum Beispiel ABCD-EFGH-JKLM-NPQR.`);
    if (!name.value.trim()) return fail(T`Gib noch deinen Namen ein.`);
    db.set('myName', name.value.trim());
    const button = e.submitter; if (button) button.textContent = T`Einen Moment …`;
    const first = newcomer(), r = await online(() => sync.join(c, name.value.trim()), fail);
    if (button) button.textContent = T`Beitreten`;
    if (!r) return;
    if (!r.ok) return fail(T`Dieser Code ist nicht gültig oder wurde schon benutzt. Lass dir einen neuen geben.`);
    navigator.storage?.persist?.();
    db.set('usedCode', c); if (location.hash) history.replaceState(null, '', location.pathname);
    delete status[r.ok.id]; db.set('current', r.ok.id); tab = 'pantry';
    if ($('sheet').open) closeSheet();
    render(); if (first) firstGuide('joined');
    await syncHome(r.ok.id); whenFree(render);
  } }, scan, place, field(T`Oder Code eingeben`, code), field(T`Dein Name`, name), el('p.soft.small', {}, T`Alle in diesem Haushalt sehen dann deinen Namen und wie du isst. Deine anderen Haushalte sehen sie nicht. Tritt nur bei, wenn du die Leute kennst.`), error, el('button.btn', { type: 'submit' }, T`Beitreten`));
}

const loadScript = (src) => new Promise((ok, no) => document.head.append(el('script', { src, onload: ok, onerror: no })));
let reader = null;
const loadReader = () => reader ||= loadScript('vendor/zxing.js').then(() => window.ZXingWASM.prepareZXingModule({ overrides: { locateFile: () => 'vendor/zxing.wasm' }, fireImmediately: true })).catch((e) => { reader = null; throw e; });

/** Kamerabild in place; found bekommt jeden gelesenen Code und gibt true zurück, wenn es genug ist. Liefert eine Funktion zum Schliessen. */
async function camera(place, formats, found, fail, closed = () => {}) {
  let stream, on = true;
  const stop = () => { if (!on) return; on = false; stream?.getTracks().forEach((t) => t.stop()); place.replaceChildren(); document.removeEventListener('visibilitychange', hidden); if (onClose === stop) onClose = null; closed(); };
  // Im Hintergrund braucht niemand die Kamera, und das iPhone hält das Bild dort ohnehin an.
  const hidden = () => { if (document.visibilityState !== 'visible') stop(); };
  document.addEventListener('visibilitychange', hidden);
  if ($('sheet').open) onClose = stop;
  try {
    await Promise.all([navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } }).then((s) => { stream = s; }), loadReader()]);
  } catch (e) {
    stop(); return fail(e?.name === 'NotAllowedError' ? T`Die Kamera ist für diese Seite nicht erlaubt.` : T`Die Kamera lässt sich nicht öffnen.`);
  }
  if (!on || !place.isConnected) { stream.getTracks().forEach((t) => t.stop()); return stop(); }
  const video = el('video', { playsInline: true, muted: true, 'aria-label': T`Kamerabild` });
  video.setAttribute('playsinline', '');
  video.srcObject = stream;
  place.replaceChildren(video, el('button.btn.line', { onclick: stop }, T`Kamera schliessen`));
  video.play().catch(() => {});
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d', { willReadFrequently: true });
  while (on) {
    if (!place.isConnected) return stop();
    if (video.videoWidth) {
      const f = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
      canvas.width = video.videoWidth * f; canvas.height = video.videoHeight * f;
      g.drawImage(video, 0, 0, canvas.width, canvas.height);
      const codes = await window.ZXingWASM.readBarcodes(g.getImageData(0, 0, canvas.width, canvas.height), { formats, tryInvert: false, maxNumberOfSymbols: 4 }).catch(() => []);
      for (const c of codes) if (on && c.isValid && found(c.text)) return stop();
    }
    await new Promise((r) => setTimeout(r, 120));
  }
}
function scanQr(place, button, found, fail) {
  button.hidden = true;
  camera(place, ['QRCode'], (t) => { const c = parseCode(t.split('#').pop()); if (c) found(c); return !!c; }, (t) => fail(t + T` Gib den Code unten ein.`), () => { button.hidden = false; });
}

/** Was gerade gescannt wurde, das Neueste zuerst: {name, product, what, was, line}. Im Vorrat steht es schon. Nach einer längeren Pause beginnt es neu, und in einem anderen Haushalt auch: «rückgängig» nähme dort etwas weg, das niemand gescannt hat. */
let session = [], sessionAt = 0, sessionHome = '';
function anew() { if (sessionHome !== homeId() || Date.now() - sessionAt > 30 * 60000) session = []; sessionHome = homeId(); }
const WHAT = { NEW: T`Neu im Vorrat`, CHANGED: T`Menge angepasst`, THERE: T`War schon da` };
function note(e) {
  anew(); sessionAt = Date.now();
  const old = session.find((x) => same(x.name, e.name));
  if (old) { e.was = old.was; e.line ??= old.line; if (old.what === 'NEW' || e.what === 'THERE') e.what = old.what; }
  session = [e, ...session.filter((x) => x !== old)];
}

/** Barcodes liest die Kamera laufend, jedes Produkt kommt sofort in den Vorrat. Loses erkennt sie auf Knopfdruck. */
function scanSheet(shop = false) {
  anew();
  const place = el('.col'), list = el('.col'), error = el('p.red', { role: 'alert', hidden: true }), seen = new Map();
  const hint = el('p.soft', { role: 'status' }, T`Halte einen Barcode vor die Kamera. Für Loses wie Gemüse tippe auf «Ohne Barcode erkennen».`);
  const again = el('button.btn.tint', { hidden: true, onclick: () => open() }, icon('camera'), T`Weiter scannen`);
  const overview = el('.col'), rest = el('p.soft', { role: 'status', hidden: !shop });
  const fill = () => {
    const d = store.load(homeId()), open = d.shopping.filter((x) => !x.done), ticked = session.filter((e) => e.line).length;
    rest.textContent = (ticked ? T`${ticked} von der Liste abgehakt. ` : '') + (open.length ? T`Noch auf der Liste: ${open.map((x) => x.text).join(', ')}` : T`Alles von der Liste ist da.`);
    overview.replaceChildren(...(session.length ? [
      el('.head', {}, el('h3', {}, T`Gerade gescannt (${session.length})`), el('button.btn.text', { onclick: () => { session = []; fill(); } }, T`Neu beginnen`)),
      el('.card', {}, session.map((e) => {
        const p = d.pantry.find((x) => same(x.name, e.name));
        return el('.row.scanned', {}, el('.grow', {}, el('span', {}, e.name, el('small.soft.small', {}, [e.product, p ? WHAT[e.what] + (e.line ? T`, von der Liste abgehakt` : '') : T`Nicht mehr im Vorrat`].filter(Boolean).join(' · '))), p?.amount && el('span.amount', {}, p.amount),
          p && el('label.until', {}, T`Haltbar bis`, el('input', { type: 'date', value: p.expires, 'aria-label': T`${e.name}, haltbar bis`, onchange: (ev) => { const v = ev.target.value; change((x) => { const i = x.pantry.find((y) => same(y.name, e.name)); if (i) i.expires = v; }); } }))),
          p && e.what !== 'THERE' && el('button.icon', { 'aria-label': T`${e.name}: rückgängig`, onclick: () => {
            change((x) => { x.pantry = x.pantry.filter((y) => !same(y.name, e.name)); if (e.was) x.pantry.push(e.was); if (e.line && !x.shopping.some((y) => same(y.text, e.line.text))) x.shopping.push(e.line); });
            session = session.filter((x) => x !== e); hint.textContent = T`${e.name}: rückgängig gemacht.`; fill();
          } }, icon('close')));
      })), el('p.soft.small', {}, T`Alles ist schon gespeichert.`)] : []));
  };
  const add = (row, item) => {
    let name = item.name;
    change((d) => {
      const p = d.pantry.find((x) => same(x.name, name)) ?? d.pantry.find((x) => alike(x.name, name)), was = p && { ...p }, amount = (p && addAmounts(p.amount, item.amount)) ?? item.amount;
      if (shop && p) kitchen.boughtAgain(p);
      // Steht es schon unter einem anderen Namen da («Möhren»), bleibt der.
      name = addPantry(d, { ...item, amount }).name;
      const line = shop ? d.shopping.find((x) => !x.done && sameFood(parseAmount(x.text).name, item.name)) : undefined;
      if (line) d.shopping = d.shopping.filter((x) => x !== line);
      note({ name, product: item.product, what: !p ? 'NEW' : amount && amount !== was.amount ? 'CHANGED' : 'THERE', was, line });
    });
    recent = { name, at: Date.now(), home: homeId() };
    hint.textContent = T`${name} ist im Vorrat. Das nächste bitte.`;
    row.remove(); fill();
    pop(overview.querySelector('.scanned')); bump(overview.querySelector('h3'));
    move(place.querySelector('video'), [{ boxShadow: '0 0 0 5px #2e9e6b' }, { boxShadow: '0 0 0 5px #2e9e6b00' }], 600);
  };
  const ask = (row, code) => {
    const name = el('input', { type: 'text', maxLength: MAX, placeholder: T`z. B. 500 g Mehl` });
    hint.textContent = T`Dieses Produkt kenne ich noch nicht.`;
    row.replaceChildren(el('form.pad.col', { onsubmit: (e) => {
      e.preventDefault(); if (!name.value.trim()) return;
      const p = { ...parseAmount(name.value), product: '' };
      saveProduct(code, p); add(row, p);
    } }, field(T`Unbekanntes Produkt. Was ist das?`, name), el('button.btn.tint', { type: 'submit' }, T`In den Vorrat`)));
  };
  const look = el('button.btn', { hidden: true, onclick: async () => {
    if (!await sight.isReady()) return offer();
    const video = place.querySelector('video'); if (!video?.videoWidth) return;
    const shot = el('canvas.shot'); shot.width = 320; shot.height = 320;
    const side = Math.min(video.videoWidth, video.videoHeight), whole = document.createElement('canvas');
    whole.width = whole.height = side;
    whole.getContext('2d').drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, side, side);
    shot.getContext('2d').drawImage(whole, 0, 0, 320, 320);
    look.disabled = true; hint.textContent = T`Ich schaue es mir an …`;
    let names = [];
    try { names = await sight.look(whole, side, side); } catch (e) { console.warn(e); if (place.isConnected) hint.textContent = T`Das hat nicht geklappt. Versuch es nochmals.`; return; } finally { look.disabled = false; }
    if (!place.isConnected) return;
    if (!names.length) { hint.textContent = T`Ich sehe keine Zutat. Geh näher heran, sodass sie in der Mitte ist.`; return; }
    hint.textContent = T`Was ist es?`;
    const row = el('.card'), other = el('input', { type: 'text', maxLength: MAX, placeholder: T`z. B. 3 Pastinaken` });
    row.append(el('form.pad.col', { onsubmit: (e) => { e.preventDefault(); if (other.value.trim()) add(row, parseAmount(other.value)); } },
      el('.look', {}, shot, el('.chips', { role: 'group', 'aria-label': T`Vorschläge` }, names.map(nameHere).map((n) => el('button', { type: 'button', onclick: () => add(row, { name: n, amount: '' }) }, n)))),
      field(T`Etwas anderes`, other),
      el('.btns', {}, el('button.btn.tint', { type: 'submit' }, T`In den Vorrat`), el('button.btn.text', { type: 'button', onclick: () => { row.remove(); hint.textContent = T`Weiter geht’s.`; } }, T`Verwerfen`))));
    list.prepend(row);
  } }, icon('camera'), T`Ohne Barcode erkennen`);
  /** Vor dem ersten Mal: das Modell ist gross, also zuerst fragen. */
  const offer = () => {
    if (!sight.able()) { hint.textContent = T`Dafür braucht es iOS 16.4 oder neuer.`; return; }
    if (list.querySelector('.offer')) return;
    const card = downloadCard(T`Um Loses zu erkennen, lädt die App einmalig rund 70 MB, am besten im WLAN. Danach geht es auch ohne Internet, und die Bilder bleiben auf deinem Gerät.`, sight.download, () => { card.remove(); hint.textContent = T`Bereit. Halte die Zutat in die Mitte und tippe auf «Ohne Barcode erkennen».`; });
    list.prepend(card);
  };
  const found = (code) => {
    // Bücher, Zeitschriften und Gutscheine tragen auch solche Codes, gehören aber nicht in den Vorrat (wie Barcodes.noFood).
    if (code.length === 13 && /^(97[789]|98|99)/.test(code)) return false;
    // Dasselbe Produkt zählt erst wieder, wenn es kurz weg war.
    const last = seen.get(code); seen.set(code, Date.now());
    if (last && Date.now() - last < 3000) return false;
    if (last && list.querySelector(`[data-code="${CSS.escape(code)}"] form`)) return false;
    const row = el('.card', { 'data-code': code }); list.prepend(row);
    findProduct(code).then((p) => (p ? add(row, p) : ask(row, code)), () => { row.remove(); seen.delete(code); hint.textContent = T`Die Produktliste konnte nicht geladen werden. Bist du online?`; });
    return false;
  };
  const open = () => { again.hidden = true; look.hidden = false; error.hidden = true; camera(place, ['EAN-13', 'EAN-8', 'UPC-A'], found, (t) => { error.textContent = t + T` Prüfe die Erlaubnis in den iPhone-Einstellungen oder tippe die Zutaten ein.`; error.hidden = false; }, () => { again.hidden = false; look.hidden = true; sight.close(); }); };
  fill();
  sheet(shop ? T`Ganzen Einkauf scannen` : T`Mit der Kamera erfassen`, rest, place, look, hint, error, again, list, overview, el('p.soft.small', {}, T`Die Bilder bleiben auf deinem Gerät. Produktdaten: `, el('a', { href: 'https://world.openfoodfacts.org', target: '_blank', rel: 'noopener' }, 'Open Food Facts'), ' (ODbL).'));
  loadProducts().catch(() => {}); loadFood();
  open();
}

/** Der Code aus der Adresse (…/#ABCD-EFGH-JKLM-NPQR). Der Teil nach # geht nie an den Server. */
function linkedCode() {
  const c = location.hash.length > 1 ? parseCode(location.hash.slice(1)) : null;
  return c && c !== db.get('usedCode') ? c : null;
}

let inBrowser = false;
function welcome() {
  const code = linkedCode();
  const intro = [el('h1', {}, T`Virtuelle Küche`), el('p.soft', {}, T`Vorrat, Einkaufsliste und Wochenplan, gemeinsam mit allen in deinem Haushalt.`)];
  if (isApple && !standalone && !inBrowser) return [...intro,
    el('.card.pad.col', {}, el('h2', {}, T`Zuerst auf den Home-Bildschirm`),
      el('ol', {}, el('li', {}, T`Tippe in Safari auf Teilen `, icon('share'), T`. Je nach iOS-Version steckt es hinter den drei Punkten.`), el('li', {}, T`Wähle «Zum Home-Bildschirm» und dann «Hinzufügen».`), el('li', {}, T`Öffne die App über das neue Symbol und tritt dort dem Haushalt bei.`)),
      el('p.soft.small', {}, T`Die Reihenfolge ist wichtig: Das Symbol und Safari speichern getrennt, und ein Code gilt nur einmal.`),
      code && el('button.btn.tint', { onclick: async () => { try { await navigator.clipboard.writeText(showCode(code)); toast(T`Code kopiert`); } catch { toast(showCode(code)); } } }, T`Code kopieren`)),
    el('button.btn.text', { onclick: () => { inBrowser = true; render(); } }, T`Lieber hier im Browser benutzen`)];
  return [...intro,
    el('.card.pad.col', {}, el('h2', {}, T`Haushalt beitreten`), el('p.soft.small', {}, T`Den Code bekommst du von der Person, die den Haushalt in der Android-App oder hier verwaltet: Haushalte öffnen, teilen, dann «Jemanden einladen».`), joinForm(code ? showCode(code) : '')),
    el('button.btn.text', { onclick: newHomeSheet }, T`Neuen Haushalt anlegen`),
    privacy()];
}
const privacy = () => el('p.soft.small', {}, T`Nur geteilte Haushalte gehen online: Vorrat, Einkaufsliste, Wochenplan mit Einladungen und Antworten, zuletzt gekochte Gerichte, Reste, eigene Rezepte, Personenzahl, die Ernährung des Haushalts und deine eigene sowie die Namen. Alles wird auf deinem Gerät verschlüsselt und dann bei Google Firebase gespeichert. Lesen können es nur die Personen im Haushalt. Google sieht zufällige Kennungen, Zeitpunkte und deine IP-Adresse.`);
const licences = () => el('p.soft.small', {}, T`Enthält `, el('a', { href: 'vendor/zxing-LICENSE.txt', target: '_blank' }, 'zxing-wasm (MIT)'), T` mit ZXing-C++ (Apache 2.0), `, el('a', { href: 'model/LICENSE.txt', target: '_blank' }, T`SigLIP 2, PP-OCRv5 (Apache 2.0) und ONNX Runtime (MIT)`), T`, qrcode-generator (MIT, © Kazuhiko Arase) und Daten von Open Food Facts (ODbL).`);

function newHomeSheet() {
  const home = el('input', { type: 'text', value: T`Zuhause`, maxLength: 40 }), name = myName(), error = el('p.red', { role: 'alert', hidden: true });
  sheet(T`Neuer Haushalt`, el('form.col', { onsubmit: async (e) => {
    e.preventDefault();
    if (!home.value.trim() || !name.value.trim()) { error.textContent = T`Gib beide Namen ein.`; error.hidden = false; return; }
    db.set('myName', name.value.trim());
    const first = newcomer(), r = await online(async () => {
      const h = store.create(home.value), own = db.get('diet');
      if (own) store.save(h.id, { ...store.load(h.id), diet: own });
      // Bricht es erst nach dem Anlegen ab, ist der Haushalt da und der Rest wird nachgeholt.
      try { await sync.share(h.id, name.value.trim()); } catch (x) { if (!sync.isShared(h.id)) { store.remove(h.id); throw x; } }
      return h;
    }, (t) => { error.textContent = t; error.hidden = false; });
    if (!r) return;
    navigator.storage?.persist?.();
    db.set('current', r.ok.id); closeSheet(); render(); syncHome(r.ok.id);
    if (first) firstGuide('made'); else peopleSheet(r.ok.id);
  } }, field(T`Name des Haushalts`, home), field(T`Dein Name`, name), error, el('button.btn', { type: 'submit' }, T`Anlegen`)));
}

function homesSheet() {
  const now = homeId();
  sheet(T`Haushalte`,
    store.all().map((h) => el(h.id === now ? '.card.home-on' : '.card', {}, el('.row', {},
      el('button.grow', { 'aria-current': h.id === now ? 'true' : null, onclick: () => { db.set('current', h.id); closeSheet(); render(); syncHome(h.id); } }, el('span', {}, el('b', {}, h.name), el('small.small', {}, statusText(h.id)))),
      el('button.icon', { 'aria-label': T`${h.name}: Personen und Einladung`, onclick: () => peopleSheet(h.id) }, icon('more'))))),
    el('button.btn.tint', { onclick: () => peopleSheet(now) }, T`Personen und Einladung`),
    el('button.btn.tint', { onclick: () => settingsSheet() }, T`Einstellungen`),
    el('button.btn.line', { onclick: () => sheet(T`Haushalt beitreten`, joinForm()) }, T`Einem anderen beitreten`),
    el('button.btn.text', { onclick: newHomeSheet }, T`Neuer Haushalt`),
    isApple && !standalone && el('p.soft.small', {}, T`Du benutzt die App in Safari. Safari kann gespeicherte Daten löschen, wenn du die Seite länger nicht öffnest. Dann brauchst du einen neuen Code.`),
    privacy(), licences());
}

const choice = (label, value, options, set) => field(label, el('select', { onchange: (e) => set(e.target.value, e.target) }, options.map(([v, t]) => el('option', { value: v, selected: v === value }, t))));
const languageChoice = () => choice(T`Sprache`, chosen(), [['', T`Wie das Gerät`], ...LANGUAGES.map(([k, n]) => [k, n])], (k) => {
  // Ein Haushalt, den niemand benannt hat, heisst in der neuen Sprache «Zuhause».
  const all = store.all(); if (all.length === 1 && !sync.me(all[0].id) && all[0].name === T`Zuhause`) db.set('unnamed', all[0].id);
  choose(k); location.reload();
});
/** Was beim Laden schiefging, in Worten. */
const whyNot = (e) => (e?.message === 'OLD' ? T`Dafür braucht es iOS 16.4 oder neuer.` : e?.name === 'QuotaExceededError' ? T`Dafür ist auf diesem Gerät zu wenig Platz.` : T`Das Laden hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.`);
/** Aus welchem Land die Barcodes kommen; andere Länder als die Schweiz werden dafür geladen. all bietet auch alle auf einmal an. */
function landChoice(all = false) {
  const box = el('.col'), note = (t) => box.replaceChildren(el('p.soft.small', { role: 'status' }, t));
  const land = async (key, select) => {
    if (key === country()) return box.replaceChildren();
    const back = () => { select.value = country(); };
    const fail = (e) => { console.warn(e); back(); note(whyNot(e)); };
    if (key === 'ch') { await chooseCountry('ch'); return note(T`Es gelten die Barcodes der Schweiz.`); }
    try {
      note(T`Einen Moment …`);
      const { mb, products } = await countryInfo(key); if (select.value !== key) return;
      const bar = el('progress', { max: 1, value: 0, hidden: true, 'aria-label': T`Fortschritt` });
      const go = el('button.btn.tint', { onclick: async () => {
        go.disabled = select.disabled = true; bar.hidden = false;
        try { await chooseCountry(key, (p) => { bar.value = p; }); note(T`Die Barcodes sind bereit, auch ohne Internet.`); } catch (e) { fail(e); } finally { select.disabled = false; }
      } }, T`Laden`);
      box.replaceChildren(el('.card.pad.col', {}, el('p', {}, T`${products.toLocaleString(locale)} Produkte, einmalig rund ${mb} MB. Die Schweizer Barcodes bleiben dabei.`), bar, go));
    } catch (e) { fail(e); }
  };
  return [choice(T`Barcodes aus`, country(), COUNTRIES, land), box, all && everywhereChoice()];
}
/** «Barcodes aller Länder»: ein Häkchen, darunter der Download. Der läuft weiter, wenn jemand die Einstellungen schliesst. */
function everywhereChoice() {
  const note = el('small.small.soft', { role: 'status' }, T`Für Reisen und importierte Produkte.`), mark = el('i.box'), box = el('.col');
  const offer = (text, mb) => box.replaceChildren(el('.card.pad.col', {}, text && el('p', { role: 'status' }, text), el('button.btn.tint', { onclick: load }, mb ? T`Alle Länder laden (${mb} MB)` : T`Nochmals versuchen`)));
  const show = async (e) => {
    const on = everywhere(); row.setAttribute('aria-checked', String(on)); mark.replaceChildren(...(on ? [icon('check')] : []));
    if (allLoading()) {
      const bar = el('progress', { max: 1, value: allLoading().part, 'aria-label': T`Fortschritt` }); allLoading().told = (p) => { bar.value = p; };
      return box.replaceChildren(el('.card.pad.col', {}, el('p', {}, T`Wird geladen. Lass die App so lange offen.`), bar));
    }
    if (!on) { note.textContent = T`Für Reisen und importierte Produkte.`; return box.replaceChildren(...(e ? [el('p.soft.small', { role: 'alert' }, whyNot(e))] : [])); }
    const { ready, missing, mb } = await allState(); if (!row.isConnected || allLoading() || !everywhere()) return;
    note.textContent = ready > 1 ? T`Produkte aus ${ready} Ländern bereit` : T`Für Reisen und importierte Produkte.`;
    // Ohne Internet weiss die App nicht, was noch fehlt, wohl aber, dass das Laden eben nicht geklappt hat.
    if (missing || (missing === null && e)) offer(e && whyNot(e), mb); else box.replaceChildren();
  };
  const load = () => { const end = loadEverywhere(); show(); end.then(() => show(), (e) => { console.warn(e); show(e); }); };
  const row = el('button.grow', { role: 'checkbox', onclick: async () => {
    if (everywhere()) { onlyHere(); return show(); }
    if (box.querySelector('.card')) return box.replaceChildren();
    if (!canUnpack()) return show(new Error('OLD'));
    const { missing, mb } = await allState(); if (missing === null) return show(new Error('OFFLINE'));
    if (missing) offer(T`Einmal laden, am besten im WLAN. Danach geht es auch ohne Internet.`, mb); else load();
  } }, mark, el('span.plain', {}, T`Barcodes aller Länder`, note));
  show(); if (allLoading()) allLoading().end.then(() => show(), show);
  return [el('.card', {}, el('.row', {}, row)), box];
}
/** Reihenfolge wie in der Android-App: Land, Ernährung, Geräte, dann das Technische. */
function settingsSheet(page = 'home') {
  if (!homeId()) page = 'app';
  const tabs = el('.tabs', { role: 'group', 'aria-label': T`Bereich` }, [['home', T`Haushalt`], ['app', T`App`]].map(([k, n]) => el('button', { 'aria-pressed': String(k === page), onclick: () => settingsSheet(k) }, n)));
  const id = homeId(), d = id && store.load(id), me = id && sync.me(id), own = db.get('ownDiet', '');
  const stricterOnes = id ? diets().filter(([k]) => strict(k) > strict(homeDiet(d)[0])).map(([k, n]) => [k, n]) : [];
  if (page === 'home') sheet(T`Einstellungen`, tabs, el('h3', {}, store.one(id).name),
    counter(T`Personen im Haushalt`, d.size || Math.max(1, sync.known(id)?.length ?? 2), 1, (n) => change((x) => { x.size = n; })),
    el('p.soft.small', {}, T`Für so viele rechnen die Rezepte, wenn im Wochenplan nichts anderes steht.`),
    choice(T`Ernährung im Haushalt`, homeDiet(d)[0], diets().map(([k, n]) => [k, n]), (k) => { setDiet(k); settingsSheet('home'); }),
    stricterOnes.length > 0 && choice(T`Du selbst`, stricter(d) ?? '', [['', T`Wie der Haushalt`], ...stricterOnes], (k) => setOwnDiet(k)),
    stricterOnes.length > 0 && el('p.soft.small', {}, T`Isst du strenger, zeigen die Rezepte «Für mich» und «Für alle».` + (me ? T` Die anderen sehen im Wochenplan, was dir nicht passt.` : '')),
    el('button.btn.tint', { onclick: async () => { if (await needBook()) toolsSheet(); } }, T`Küchengeräte wählen`),
    el('button.btn.tint', { onclick: () => peopleSheet(id) }, icon('group'), T`Personen und Einladung`),
    el('button.btn.text', { onclick: homesSheet }, T`Alle Haushalte`));
  else sheet(T`Einstellungen`, tabs, languageChoice(),
    ['fr', 'it', 'es'].includes(locale.slice(0, 2)) && el('p.soft.small', {}, T`Die Rezepte gibt es auf Französisch, Italienisch und Spanisch noch nicht, sie sind dort vorerst englisch.`),
    landChoice(true),
    el('button.btn.line', { onclick: lookSheet }, icon('palette'), T`Darstellung`),
    el('button.btn.line', { onclick: () => { closeSheet(); openGuide('AGAIN', { closed: () => settingsSheet('app') }); } }, icon('book'), T`Anleitung ansehen`), privacy(), licences());
}
/** Eines von wenigen, nebeneinander. */
const segments = (label, options, value, set) => el('.tabs.few', { role: 'group', 'aria-label': label }, options.map(([k, n]) => el('button', { 'aria-pressed': String(k === value), onclick: (e) => { for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); set(k); } }, n)));
/** Hell oder dunkel, Farbe, Kontrast und Animationen. Alles gilt sofort und nur auf diesem Gerät. */
function lookSheet() {
  const now = look(), name = el('h3', { role: 'status' }), sample = sampleText();
  // Beim stärksten Kontrast sind alle Farben fast schwarz oder weiss: Hier bleiben sie, wie sie heissen.
  const dots = el('.swatches', { role: 'group', 'aria-label': T`Farbe` }, TINTS.map(([k, n]) => el('button', { 'aria-label': n, 'data-tint': k, onclick: () => { setLook({ tint: k }); fill(); } }, icon('check'))));
  const fill = () => {
    const { tint } = look(); name.textContent = T`Farbe: ${TINTS.find(([k]) => k === tint)[1]}`;
    for (const b of dots.children) { const c = colours(isDark(), b.dataset.tint); b.style.backgroundColor = c['--main']; b.style.color = c['--on-main']; b.setAttribute('aria-pressed', String(b.dataset.tint === tint)); }
  };
  fill();
  sheet(T`Darstellung`, segments(T`Hell oder dunkel`, SHADES, now.shade, (k) => { setLook({ shade: k }); fill(); }), name, dots,
    el('h3', {}, T`Kontrast`), segments(T`Kontrast`, CONTRASTS, now.contrast, (k) => { setLook({ contrast: k }); fill(); }),
    el('p.soft.small', {}, T`Mit mehr Kontrast haben alle Knöpfe einen deutlichen Rand, und Schrift und Farben sind kräftiger.`),
    // Nur zum Anschauen, wie Knöpfe jetzt aussehen.
    el('.card.example', { 'aria-hidden': 'true', inert: true }, el('button.btn', { tabIndex: -1 }, T`Kochen`), el('button.btn.tint', { tabIndex: -1 }, T`Planen`), el('button.btn.text', { tabIndex: -1 }, T`Teilen`), el('button.icon', { tabIndex: -1 }, icon('cart'))),
    choice(T`Animationen`, speed()[0], SPEEDS.map(([k, n]) => [k, n]), (k) => { setSpeed(k); slide(sample, 0, 16, 250); }), el('.card.pad', {}, sample),
    el('button.btn', { onclick: () => settingsSheet('app') }, T`Fertig`));
}
const sampleText = () => el('p.sample.soft.small', {}, isCalm() ? T`Auf diesem Gerät ist «Bewegung reduzieren» eingeschaltet, deshalb sind die Animationen aus, bis du hier etwas wählst.` : T`Aussehen und Tempo gelten nur für dieses Gerät.`);

// ---------------------------------------------------------------- Anleitung

/** Ob jemand hier noch keinen Haushalt hatte und die Anleitung nicht kennt. */
const newcomer = () => !homeId() && !db.get('guide');
/** Beim allerersten Start. Wer den Haushalt angelegt hat, wählt auch, wie dort gegessen wird, und lädt danach die anderen ein. */
function firstGuide(how = db.get('first')) {
  db.set('first', how); const id = homeId(), made = how === 'made';
  openGuide('FIRST', { without: made ? [] : ['you'], extra: { welcome: () => [languageChoice(), landChoice()], you: eatingChoices, load: loadCards }, closed: (skipped) => {
    if (made && !store.load(id).diet) change((d) => { d.diet = homeDiet(d)[0]; });
    if (waitingCode()) return; if (made) return peopleSheet(id);
    if (skipped) toast(T`Die Anleitung findest du jederzeit in den Einstellungen unter «App».`);
  } });
}
function eatingChoices() {
  const d = store.load(homeId()), tools = el('.chips', { role: 'group', 'aria-label': T`Küchengeräte` });
  const toggle = (name, on, set) => { const b = el('button', { 'aria-pressed': String(on), onclick: () => { on = !on; b.setAttribute('aria-pressed', String(on)); set(on); } }, name); return b; };
  const eats = el('.chips', { role: 'group', 'aria-label': T`Ernährung` }, diets().map(([k, n]) => el('button', { 'aria-pressed': String(k === homeDiet(d)[0]), onclick: (e) => { setDiet(k); for (const b of eats.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, n)));
  // Ohne Wörterbuch kennt die Seite keine Geräte; dann fehlt nur dieser Teil.
  const kit = el('.col', { hidden: true }, el('b', {}, T`Küchengeräte`), el('p.soft.small', {}, T`Tippe weg, was ihr nicht habt. Rezepte dafür blendet die App aus.`), tools);
  loadFood().then(() => {
    if (!foodReady()) return;
    tools.replaceChildren(...allTools().map((t) => toggle(T(t), !missingTools().includes(t), (on) => { db.set('noTools', [...missingTools().filter((x) => x !== t), ...(on ? [] : [t])]); render(); }))); kit.hidden = false;
  });
  return [counter(T`Personen`, d.size || 2, 1, (n) => change((x) => { x.size = n; })), el('b', {}, T`Ernährung`), eats, kit];
}
/** Die zwei grossen Downloads, ein Tipp genügt. Sie laufen weiter, während jemand blättert. */
const loadCards = () => [[T`Kassenzettel`, T`Liest vom Foto, was du gekauft hast. Rund 30 MB.`, receipt], [T`Ohne Barcode erkennen`, T`Erkennt Gemüse, Früchte, Fleisch und mehr am Aussehen. Rund 70 MB, am besten im WLAN.`, sight]].map(([name, why, m]) => {
  if (!m.able()) return el('.card.pad.col', {}, el('b', {}, name), el('p', {}, T`Dafür braucht es iOS 16.4 oder neuer.`));
  const box = el('.card.pad.col', {}, el('b', {}, name)), ready = () => { card.remove(); box.append(el('p.row-ok', { role: 'status' }, icon('done'), T`Bereit, auch ohne Internet.`)); }, card = downloadCard(why, m.download, ready);
  card.className = 'col'; box.append(card); m.isReady().then((yes) => { if (yes) ready(); }, () => {});
  return box;
});

async function peopleSheet(id) {
  const h = store.one(id);
  const removeHere = () => { store.remove(id); delete status[id]; closeSheet(); render(); };
  if (!sync.isShared(id) || stopped(id)) {
    const gone = status[id] === 'GONE', owned = sync.wasOwner(id);
    const again = async () => {
      if (!db.get('myName')) db.set('myName', T`Ich`);
      const r = await online(async () => { await sync.forget(id); await sync.share(id, db.get('myName')); return true; });
      if (r) { delete status[id]; render(); syncHome(id); peopleSheet(id); }
    };
    return sheet(h.name,
      el('p', {}, !sync.isShared(id) ? T`Dieser Haushalt ist nur auf diesem Gerät.` : gone ? T`Dein Zugang ist abgelaufen, deshalb wird dieser Haushalt nicht mehr abgeglichen. Was auf diesem Gerät ist, bleibt erhalten.` : T`Du hast keinen Zugriff mehr auf diesen Haushalt. Er wurde online gelöscht, oder du wurdest entfernt. Was auf diesem Gerät ist, bleibt dir.`),
      (!sync.isShared(id) || (gone && owned)) && el('button.btn', { onclick: again }, sync.isShared(id) ? T`Neu teilen` : T`Teilen`),
      sync.isShared(id) && el('button.btn.tint', { onclick: () => sheet(T`Wieder beitreten`, joinForm()) }, T`Mit neuem Code wieder beitreten`),
      sync.isShared(id) && !gone && el('button.btn.text', { onclick: () => { delete status[id]; closeSheet(); render(); syncHome(id); } }, T`Nochmals versuchen`),
      el('button.btn.danger', { onclick: () => confirmSheet(T`«${h.name}» löschen?`, T`Die Kopie auf diesem Gerät wird gelöscht.`, T`Löschen`, async () => { if (await online(() => sync.forget(id))) removeHere(); }) }, T`Von diesem Gerät löschen`));
  }
  sheet(h.name);
  const r = await online(() => sync.members(id), (t) => { sheet(h.name, el('p', {}, t), el('button.btn.tint', { onclick: () => peopleSheet(id) }, T`Nochmals versuchen`)); });
  if (!r || !$('sheet').open) return;
  const members = r.ok, owner = members.some((m) => m.me && m.owner);
  const slot = el('.col');
  const rename = el('input', { type: 'text', value: h.name, maxLength: 40 });
  sheet(h.name, slot, el('h3', {}, T`Im Haushalt`),
    el('.card', {}, members.map((m) => el('.row', {}, el('.grow', {}, el('span', {}, m.name + (m.me ? T` (du)` : ''), m.owner && el('small.small.soft', {}, T`Verwaltet den Haushalt`))),
      owner && !m.me && el('button.btn.danger', { onclick: () => confirmSheet(T`${m.name} entfernen?`, T`${m.name} bekommt keine neuen Änderungen mehr. Was schon auf dem Gerät dieser Person ist, bleibt dort.`, T`Entfernen`, async () => { if (await online(() => sync.removeMember(id, m.uid))) peopleSheet(id); }) }, T`Entfernen`)))),
    el('form.col', { onsubmit: (e) => { e.preventDefault(); if (!rename.value.trim()) return; if (rename.value.trim() !== h.name) store.rename(id, rename.value); closeSheet(); render(); syncHome(id); } },
      field(T`Name des Haushalts`, rename), el('button.btn.line', { type: 'submit' }, T`Umbenennen`)),
    el('button.btn.danger', { onclick: () => confirmSheet(T`Haushalt verlassen?`,
      members.length < 2 ? T`Du bist die letzte Person. Alles, was online ist, wird gelöscht, auch von diesem Gerät.` : T`Der Haushalt wird von diesem Gerät gelöscht.${owner ? T` Eine andere Person verwaltet ihn weiter.` : T` Die anderen behalten alles.`}`,
      T`Verlassen`, async () => { if (await online(async () => { await sync.leave(id); return true; })) removeHere(); }) }, T`Haushalt verlassen`));
  const inviteButton = el('button.btn', { onclick: async () => {
    const c = await online(() => sync.invite(id));
    if (c) slot.replaceChildren(...await inviteCard(h.name, c.ok));
  } }, T`Jemanden einladen`);
  slot.append(...(owner ? [inviteButton] : [el('p.soft', {}, T`Einladen kann nur ${members.find((m) => m.owner)?.name ?? T`die Person, die den Haushalt verwaltet`}.`)]));
}

async function inviteCard(name, code) {
  if (!window.qrcode) await loadScript('vendor/qrcode.js').catch(() => {});
  const link = location.origin + location.pathname + '#' + showCode(code);
  const text = T`Komm in meinen Haushalt «${name}» in der App «Virtuelle Küche». iPhone oder Browser: ${link}\nAndroid-App: Haushalte öffnen, dann Beitreten, mit dem Code ${showCode(code)}`;
  let img = null;
  if (window.qrcode) {
    // Dieselbe Adresse wie in der Android-App, damit beide den Code lesen können.
    const q = window.qrcode(0, 'M'); q.addData('pantryscan://join/' + code); q.make();
    img = el('img.qr', { src: q.createDataURL(8, 24), alt: T`QR-Code mit der Einladung` });
  }
  return [img, el('p.code', {}, showCode(code)),
    el('p.small.soft', {}, T`Der Code gilt 24 Stunden für eine Person. Gib ihn nur jemandem, dem du vertraust.`),
    el('button.btn.tint', { onclick: async () => {
      if (navigator.share) return navigator.share({ text }).catch(() => {});
      try { await navigator.clipboard.writeText(text); toast(T`Einladung kopiert`); } catch { toast(showCode(code)); }
    } }, icon('share'), T`Einladung senden`)].filter(Boolean);
}

// ---------------------------------------------------------------- Start

/** Merkt sich etwas, bis die Seite geschlossen wird; manche Browser verbieten das. */
const keep = { getItem: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, setItem: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* dann eben nicht */ } }, removeItem: (k) => { try { sessionStorage.removeItem(k); } catch { /* dann eben nicht */ } } };
let touched = false; for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { touched = true; }, { once: true, capture: true });
// Als Erstes: Auch wenn beim Zeichnen etwas schiefgeht, kommt so die nächste Version an.
if ('serviceWorker' in navigator) {
  const had = navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Neue Version: neu laden, sobald gerade nichts offen ist.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!had) return;
    const reload = () => { if ($('sheet').open || guideOpen() || stove.isBusy() || busy || allLoading() || $('add')?.value) return void setTimeout(reload, 3000); if (touched) keep.setItem('later', '1'); location.reload(); };
    reload();
  });
}
$('tabs').setAttribute('aria-label', T`Bereiche`);
// Die Reiter von «Kochen» bleiben unter dem Kopf stehen. Nimmt der bei grosser Schrift oder quer gehalten zu viel Platz weg, rollen sie mit.
new ResizeObserver(() => { const h = $('top').offsetHeight; document.documentElement.style.setProperty('--top', h + 'px'); document.documentElement.toggleAttribute('data-crowded', h > innerHeight * 0.14); }).observe($('top'));
pickBar(takeOut);
// Darüber liegt, was gerade auf dem Herd steht; Meldungen und das Ende der Seite rücken entsprechend hinauf.
new ResizeObserver(() => { const s = document.documentElement.style; s.setProperty('--tabs', $('tabs').offsetHeight + 'px'); s.setProperty('--stove', $('stove').offsetHeight + 'px'); }).observe($('stove'));
new ResizeObserver(() => document.documentElement.style.setProperty('--tabs', $('tabs').offsetHeight + 'px')).observe($('tabs'));
if (db.get('unnamed', '')) { if (store.all().some((h) => h.id === db.get('unnamed'))) store.rename(db.get('unnamed'), T`Zuhause`); db.set('unnamed', ''); }
// Es geht dort weiter, wo jemand eben war: nach einer neuen Version, und wenn das iPhone die Seite im Hintergrund weggeräumt hat, zum Beispiel mitten im Einkauf.
try { const [t, c, y, words, f] = JSON.parse(keep.getItem('place')) ?? []; if (t) db.set('place', { at: Date.now(), home: homeId(), tab: t, page: c, tops: y, typed: words, find: f }); } catch { /* So merkte es sich 1.13 beim Wechsel zu dieser Version. */ }
keep.removeItem('place');
try { const p = db.get('place'), ago = Date.now() - p.at; if (ago >= 0 && ago < 3600000 && p.home === homeId() && ['pantry', 'cook', 'shopping', 'week'].includes(p.tab) && COOK.some(([k]) => k === p.page)) { tab = p.tab; cookPage = p.page; tops = p.tops ?? {}; typed = p.typed ?? {}; Object.assign(find, p.find); } } catch { /* nichts gemerkt */ }
// Ginge beim Zeichnen etwas schief, soll der nächste Start woanders beginnen.
db.del('place');
const rememberPlace = () => { if (homeId() && drawn) try { db.set('place', { at: Date.now(), home: homeId(), tab, page: cookPage, tops: { ...tops, [pageName()]: scrollY }, typed, find }); } catch { /* dann eben nicht */ } };
addEventListener('pagehide', rememberPlace);
// Die Stelle merkt sich die App selbst. Der Browser stellte sonst eine her, die zu einer anderen Seite gehört.
history.scrollRestoration = 'manual';
render(); scrollTo(0, tops[pageName()] ?? 0); if (tab === 'week') whoIsThere(); stove.setup(forCooking);
// Danach noch einmal zeichnen: Erst mit dem Wörterbuch lassen sich alte, kaputte Einträge lesen.
setTimeout(() => loadFood().then(() => { whenFree(() => { if (homeId() && !$('sheet').open) render(); }); catchUp(); }), 600);
/** Was jemand beim Kochen als leer antippte, bevor die Seite zuging. Zuerst kommt, was die anderen inzwischen geändert haben: Vielleicht ist es längst wieder da. */
async function catchUp() { if (stove.owes() && homeId()) await syncHome(homeId()); if (homeId()) whenFree(stove.catchUp); }
/** Eine Einladung geht vor: Die Anleitung kommt dann beim nächsten Start. */
function waitingCode() { const c = homeId() && linkedCode(); if (c) sheet(T`Haushalt beitreten`, joinForm(showCode(c))); return !!c; }
// Wer gerade etwas tat, als eine neue Version kam, bekommt die Anleitung erst beim nächsten Start.
const later = keep.getItem('later'); keep.removeItem('later');
if (homeId() && due() === 'FIRST') firstGuide();
else if (!waitingCode() && homeId()) {
  const draft = db.get('draft');
  if (due() && !later) openGuide('UPDATE'); else if (draft && draftOf(draft.recipe)) ownSheet(draft.recipe);
}
tick();
setInterval(tick, 20000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') { if (homeId() && !$('sheet').open) render(); stove.tidy(); tick(); } else if (homeId()) { rememberPlace(); clearTimeout(soonTimer); syncHome(homeId()); }
});
addEventListener('online', tick);
addEventListener('hashchange', () => { const c = linkedCode(); if (!c) return; if (!homeId()) return render(); if (due() === 'FIRST' && guideOpen()) return; guideAside(); waitingCode(); });
// Ein zweiter Tab hat etwas geändert. Was nur er sich merkt, geht diesen nichts an.
addEventListener('storage', (e) => { if (!/\.(place|draft)$/.test(e.key ?? '')) whenFree(render); });
