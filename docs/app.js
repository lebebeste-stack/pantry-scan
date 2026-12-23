import { db, store, sync, locked, parseCode, showCode, parseAmount, addAmounts, daysLeft, isoDay, CloudError } from './core.js';
import SHELVES, { KINDS } from './shelves.js';
import { understand, understandShopping, splitDates, sameFood, usualPlace, COUNTRIES, country, countryInfo, chooseCountry, loadFood, loadProducts, findProduct, saveProduct, loadBook, allTools, checkBook, recipeSteps, recipeLines, amountLeft } from './understand.js';
import * as sight from './see.js';
import { SPEEDS, speed, setSpeed, isCalm, move, bump, pop, slide, glide, foldable, confetti } from './motion.js';

// ---------------------------------------------------------------- kleine Helfer

const $ = (id) => document.getElementById(id);
/** Baut ein Element. Texte landen immer als Text im Dokument, nie als HTML. */
function el(tag, props = {}, ...kids) {
  const [name, ...cls] = tag.split('.');
  const e = document.createElement(name || 'div');
  if (cls.length) e.className = cls.join(' ');
  if (name === 'button') e.type = 'button';
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k in e && !k.includes('-')) e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(9).filter((k) => k !== null && k !== undefined && k !== false));
  return e;
}
const ICONS = {
  pantry: 'M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 18H6v-9h12v9zm0-11H6V4h12v5zM8 5h2v3H8zm0 7h2v5H8z',
  cart: 'M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.2 14.8 8.1 13h7.4a2 2 0 0 0 1.8-1L21 5l-1.700-1-3.800 7H8.500L4.300 2H1v2h2l3.600 7.600L5.200 14A2 2 0 0 0 7 17h12v-2H7.400z',
  week: 'M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z', check: 'M9 16.200 4.800 12l-1.400 1.400L9 19 21 7l-1.400-1.400z',
  minus: 'M19 13H5v-2h14z',
  close: 'M19 6.400 17.600 5 12 10.600 6.400 5 5 6.400l5.600 5.600L5 17.600 6.400 19l5.600-5.600 5.600 5.600 1.400-1.400-5.600-5.600z',
  down: 'M7 10l5 5 5-5z', more: 'M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  share: 'M12 2 7.500 6.500l1.400 1.400L11 5.800V15h2V5.800l2.100 2.100 1.400-1.400zM5 10h3v2H7v8h10v-8h-1v-2h3v12H5z',
  cook: 'M8 2v2h2V2zm6 0v2h2V2zM4 7v2h16V7zM2 11v2h2v5a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5h2v-2zm4 0h12v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z', filter: 'M3 6h18v2H3zm3 5h12v2H6zm3 5h6v2H9z',
  camera: 'M9 2 7.200 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.200L15 2zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z',
};
function icon(n) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(s.namespaceURI, 'path'); p.setAttribute('d', ICONS[n]); s.append(p);
  return s;
}
const field = (label, input) => el('label', {}, label, input);
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
/** Lange Texte würde der Server ablehnen. */
const MAX = 120;

const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let toastTimer;
function toast(text, undo) {
  $('toast').replaceChildren(el('span', {}, text), ...(undo ? [el('button', { onclick: () => { $('toast').hidden = true; undo(); } }, 'Rückgängig')] : []));
  const shown = !$('toast').hidden;
  $('toast').hidden = false;
  if (!shown) slide($('toast'), 0, 24, 200);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, undo ? 7000 : 4000);
}

// ---------------------------------------------------------------- Zustand

let tab = 'pantry', query = '';
const status = {};
let limitUntil = 0;
const homeId = () => { const all = store.all(), id = db.get('current'); return (all.find((h) => h.id === id) || all[0])?.id; };
const statusText = (id) => {
  if (!sync.isShared(id)) return 'Nur auf diesem Gerät';
  return { OK: 'Geteilt · auf dem neuesten Stand', OFFLINE: 'Geteilt · offline, wird nachgeholt', LIMIT: 'Geteilt · Tageslimit erreicht, geht später weiter', GONE: 'Zugang abgelaufen, tippe für mehr', DENIED: 'Kein Zugriff mehr, tippe für mehr' }[status[id]] || 'Geteilt';
};
const stopped = (id) => status[id] === 'GONE' || status[id] === 'DENIED';

/** Ändert den gezeigten Haushalt, speichert sofort und schickt es kurz darauf. */
function change(f) {
  const id = homeId(), d = store.load(id);
  const r = f(d);
  try { store.save(id, d); } catch { toast('Der Speicher dieses Browsers ist voll. Die Änderung wurde nicht gespeichert.'); }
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
  if (changed && id === homeId() && store.load(id).diet !== ate) toast(`In «${store.one(id).name}» gilt jetzt: ${diet()[1]}`);
  if (changed) render(); else if (before !== result) renderTop();
}
let round = 0;
function tick() {
  if (document.visibilityState !== 'visible') return;
  const now = homeId();
  for (const h of store.all()) if (h.id === now || round % 15 === 0) syncHome(h.id);
  round++;
}

// ---------------------------------------------------------------- Vorrat und Einkauf: was passiert

function addPantry(d, item) {
  const i = d.pantry.find((x) => same(x.name, item.name));
  if (!i) d.pantry.push({ name: item.name, amount: item.amount, expires: item.expires || '', place: item.place ?? db.get('places', {})[item.name.trim().toLowerCase()] ?? '', more: item.more });
  else if (item.amount) i.amount = item.amount;
}
function addShopping(d, text) {
  const i = d.shopping.find((x) => same(x.text, text)), food = parseAmount(text);
  if (i) { i.done = false; return; }
  // «Milch» und «2 l Milch» sind ein Eintrag, nämlich der mit der Menge.
  const like = d.shopping.find((x) => { const o = parseAmount(x.text); return same(o.name, food.name) && (!o.amount || !food.amount); });
  if (!like) d.shopping.push({ text, done: false });
  else { if (food.amount || like.done) like.text = text; like.done = false; }
}
/** Gesagtes auf die Einkaufsliste. Was schon draufsteht, bleibt ein Eintrag und übernimmt eine neue Menge (wie Kitchen.addSpoken). */
function addSpoken(d, { name, amount }) {
  const text = `${amount} ${name}`.trim(), old = d.shopping.find((x) => same(x.text, text) || same(parseAmount(x.text).name, name));
  if (!old) d.shopping.push({ text, done: false });
  else if (old.done || (amount && !same(old.text, text))) { old.text = text; old.done = false; }
}
/** Unklare Wörter vom letzten Satz, zum Antippen. */
let maybe = [];
function maybeCard() {
  if (!maybe.length) return null;
  const take = (g) => { maybe = maybe.filter((x) => x !== g); change((d) => (g.kind === 'have' ? addPantry(d, g) : addSpoken(d, g))); };
  return el('.card.pad.col', { role: 'status' }, el('p', {}, 'Meintest du das?'), el('.chips', {},
    maybe.map((g) => el('button', { onclick: () => take(g) }, `${g.amount} ${g.name}`.trim() + (g.kind === 'have' ? '' : ' (einkaufen)'))),
    el('button', { 'aria-pressed': 'false', onclick: () => { maybe = []; render(); } }, 'Nichts davon')));
}
/** Zuletzt Genanntes oder Gescanntes: «haltbar bis Freitag» meint meistens das. */
let recent = null;
const showDate = (iso) => new Date(iso + 'T12:00').toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' });
/** Getippt oder diktiert: was da ist, kommt in den Vorrat, Leeres und Fehlendes auf die Einkaufsliste. */
function said(input, toShopping = false) {
  const { text, dates } = toShopping ? { text: input, dates: [] } : splitDates(input);
  const u = !text.trim() ? { have: [], gone: [], buy: [], used: [], maybe: [] } : toShopping ? understandShopping(text) : understand(text);
  const before = store.load(homeId()), inStock = (n) => before.pantry.find((p) => same(p.name, n));
  const less = [], unclear = [], empty = [];
  for (const g of u.used) {
    const p = inStock(g.name), left = p?.amount ? amountLeft(p.amount, g.amount) : null;
    if (left) less.push({ name: p.name, amount: left }); else if (left === '') empty.push({ name: p.name, amount: '' }); else unclear.push(p?.name ?? g.name);
  }
  // «… ist leer» kann nur etwas meinen, das da ist.
  const gone = [...u.gone, ...empty, ...u.maybe.filter((g) => g.kind === 'gone' && inStock(g.name))];
  maybe = u.maybe.filter((g) => g.kind === 'buy' || (g.kind === 'have' && !inStock(g.name)));
  const cut = (l) => l.map((i) => ({ ...i, name: i.name.slice(0, MAX) }));
  const have = cut(u.have), out = cut([...gone, ...u.buy]);
  if (have.length) recent = have.length === 1 ? { name: have[0].name, at: Date.now() } : null;
  const until = [], lost = [];
  for (const { date, names } of dates) {
    const which = names.length ? names : recent && Date.now() - recent.at < 5 * 60000 ? [recent.name] : [];
    const there = which.map((n) => [...have, ...before.pantry].find((p) => same(p.name, n)) ?? [...have, ...before.pantry].find((p) => sameFood(p.name, n))).filter(Boolean);
    if (there.length) there.forEach((p) => until.push({ name: p.name, date })); else lost.push(date);
  }
  const names = [...have, ...out, ...less, ...until].map((i) => i.name);
  if (names.length || maybe.length) change((d) => {
    for (const i of have) addPantry(d, i);
    for (const i of less) { const p = d.pantry.find((x) => same(x.name, i.name)); if (p) p.amount = i.amount; }
    for (const i of until) { const p = d.pantry.find((x) => same(x.name, i.name)); if (p) p.expires = i.date; }
    for (const i of out) addSpoken(d, i);
    d.pantry = d.pantry.filter((p) => !gone.some((g) => same(g.name, p.name)));
  }); else render();
  const list = (l) => l.map((i) => `${i.amount} ${i.name}`.trim()).join(', ');
  const plain = names.length < 2 && !gone.length && !less.length && !until.length && (toShopping || !out.length);
  const parts = [!plain && have.length && `Im Vorrat: ${list(have)}`, !plain && out.length && `Einkaufsliste: ${list(out)}`, less.length && `Noch übrig: ${list(less)}`,
    ...until.map((i) => `${i.name}: haltbar bis ${showDate(i.date)}`),
    lost.length && `Haltbar bis ${showDate(lost[0])}, aber welche Zutat? Schreib zum Beispiel «Milch haltbar bis …».`,
    unclear.length && `${unclear.join(', ')}: Im Vorrat steht keine passende Menge, es bleibt alles, wie es ist.`].filter(Boolean);
  if (!parts.length) return;
  toast(parts.join('. '), names.length ? () => change((d) => {
    const mine = (n) => names.some((x) => same(x, n)), listed = (s) => mine(s.text) || mine(parseAmount(s.text).name);
    d.pantry = [...d.pantry.filter((p) => !mine(p.name)), ...before.pantry.filter((p) => mine(p.name))];
    d.shopping = [...d.shopping.filter((p) => !listed(p)), ...before.shopping.filter(listed)];
  }) : undefined);
}
function bought(d) {
  const done = d.shopping.filter((s) => s.done);
  d.shopping = d.shopping.filter((s) => !s.done);
  for (const s of done) {
    const n = parseAmount(s.text), there = d.pantry.find((x) => same(x.name, n.name));
    addPantry(d, { ...n, amount: (there && addAmounts(there.amount, n.amount)) ?? n.amount });
  }
  return done.length;
}

/** Wo etwas zu Hause steht, in dieser Reihenfolge (wie Places.kt). */
const PLACES = [['FRIDGE', 'Kühlschrank'], ['FREEZER', 'Tiefkühler'], ['CUPBOARD', 'Vorratsschrank'], ['SPICES', 'Gewürze, Öl & Saucen'], ['COUNTER', 'Obst & Brot']];
const placeOf = (i) => (PLACES.some(([k]) => k === i.place) ? i.place : usualPlace(i.name).place);
const PRODUCTS = SHELVES.flatMap(([, items]) => items.map(([n]) => n.split('|')));
function suggestions(text) {
  const { name, amount } = parseAmount(text), q = name.toLowerCase();
  if (q.length < 2) return [];
  const starts = PRODUCTS.filter((p) => p.some((n) => n.toLowerCase().startsWith(q)));
  const inside = PRODUCTS.filter((p) => !starts.includes(p) && p[0].toLowerCase().includes(q));
  return [...starts, ...inside].slice(0, 5).map((p) => (amount ? amount + ' ' : '') + p[0]).filter((s) => !same(s, text));
}

// ---------------------------------------------------------------- Ansichten

let drawn = '';
function render() {
  const id = homeId();
  $('tabs').hidden = !id;
  if (!id) { $('top').replaceChildren(); $('main').replaceChildren(...welcome()); return; }
  // Während jemand tippt, bleibt das Eingabefeld samt Tastatur stehen.
  const typing = document.activeElement?.id === 'add' && document.activeElement.dataset.tab === tab ? document.activeElement : null;
  renderTop(); renderTabs();
  const d = store.load(id);
  // Beim Wechsel gleitet die Seite herein, sonst nur, was sich geändert hat.
  const page = id + '|' + tab, [oldHome, oldTab] = drawn.split('|'), order = ['pantry', 'cook', 'shopping', 'week'];
  if (drawn === page) glide($('main'), () => draw(d, typing));
  else { draw(d, typing); if (drawn) slide($('main'), oldHome === id ? 24 * Math.sign(order.indexOf(tab) - order.indexOf(oldTab)) : 0, 0); }
  drawn = page;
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
}
function renderTop() {
  const h = store.one(homeId());
  if (!h) return;
  $('top').replaceChildren(el('button.home', { onclick: homesSheet, 'aria-label': `Haushalt ${h.name}, wechseln oder teilen` },
    el('b', {}, el('span', {}, h.name), icon('down')), el(stopped(h.id) ? 'span.small.red' : 'span.small.soft', {}, statusText(h.id))));
}
let counted = {};
function renderTabs() {
  const d = store.load(homeId()), open = d.shopping.filter((s) => !s.done).length;
  const one = (k, ic, name) => el('button', { 'aria-current': tab === k ? 'page' : null, onclick: () => { tab = k; query = ''; maybe = []; render(); scrollTo(0, 0); } },
    el('i', {}, icon(ic), k === 'shopping' && open ? el('span.badge', {}, String(open)) : null), name);
  $('tabs').replaceChildren(one('pantry', 'pantry', 'Vorrat'), one('cook', 'cook', 'Kochen'), one('shopping', 'cart', 'Einkaufen'), one('week', 'week', 'Woche'));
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
  const input = el('input', { type: 'text', id: 'add', placeholder, maxLength: 500, autocomplete: 'off', enterKeyHint: 'done', 'data-tab': tab, 'aria-label': placeholder, oninput: () => hints() });
  const hints = () => chips.replaceChildren(...suggestions(input.value).map((s) => el('button', { onpointerdown: (e) => e.preventDefault(), onclick: () => add(s) }, s)));
  const add = (text) => { const t = text.trim(); if (!t) return; input.value = ''; hints(); onAdd(t); };
  return el('form.addbox.col', { onsubmit: (e) => { e.preventDefault(); add(input.value); } },
    el('.add', {}, input, el('button.btn.square', { type: 'submit', 'aria-label': 'Hinzufügen', onpointerdown: (e) => e.preventDefault() }, icon('plus')), extra), chips);
}

/** Alle bekannten Zutaten nach Regal. Was die Ernährung ausschliesst, steht nur in der Suche. */
function browseSheet() {
  let kind = ''; const list = el('.col');
  const search = el('input', { type: 'search', placeholder: 'Zutat suchen', 'aria-label': 'Zutat suchen', oninput: () => fill() });
  const mine = diet()[2], eats = (needs) => !needs || mine.includes(needs);
  const fill = () => {
    const q = search.value.trim().toLowerCase(), have = new Set(store.load(homeId()).pantry.map((i) => i.name.toLowerCase()));
    const shelves = SHELVES.map(([shelf, items]) => [shelf, items.filter(([names, k, needs]) => (!kind || k === kind) && (q ? names.toLowerCase().includes(q) : eats(needs)))]).filter(([, items]) => items.length);
    // Ohne Suche zugeklappt, sonst wären es mehrere hundert Knöpfe auf einmal.
    list.replaceChildren(...shelves.map(([shelf, items]) => {
      const box = el('.chips.pad'), show = () => { if (!box.firstChild) box.append(...items.map(([names]) => {
        const name = names.split('|')[0], b = el('button', { 'aria-pressed': String(have.has(name.toLowerCase())), onclick: () => {
          const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on));
          change((d) => { if (on) addPantry(d, { name, amount: '' }); else d.pantry = d.pantry.filter((p) => !same(p.name, name)); });
        } }, name); return b; })); };
      const section = el('details.card', { ontoggle: () => { if (section.open) show(); } }, el('summary', {}, shelf, el('span.soft.small', {}, String(items.length), icon('down'))), box);
      if (q) { show(); section.open = true; }
      return foldable(section);
    }));
    if (!shelves.length) list.append(el('.empty.soft', {}, 'Nichts gefunden. Du kannst jede Zutat auch einfach eintippen.'));
  };
  const kinds = el('.chips', { role: 'group', 'aria-label': 'Art' }, [['', 'Alle'], ...KINDS].map(([k, name]) => el('button', { 'aria-pressed': String(k === kind), onclick: (e) => {
    kind = k; for (const b of kinds.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); fill();
  } }, name)));
  fill();
  sheet('Zutaten', el('p.soft', {}, 'Tippe an, was du zu Hause hast.'), search, kinds, list, el('button.btn', { onclick: closeSheet }, 'Fertig'));
}

function pantryCard(items, urgent) {
  return el(urgent ? '.card.warn' : '.card', {}, items.map((i) => {
    const days = daysLeft(i.expires);
    const left = days === null ? null : days < 0 ? 'abgelaufen' : days === 0 ? 'läuft heute ab' : days === 1 ? 'noch 1 Tag' : `noch ${days} Tage`;
    return el('.row', { 'data-key': 'p:' + i.name.toLowerCase() },
      el('button.grow', { onclick: () => editSheet(i) }, el('span', {}, i.name, left && el('small.soft.small', {}, left)), i.amount && el('span.amount', {}, i.amount)),
      el('button.icon', { 'aria-label': `${i.name} ist leer, auf die Einkaufsliste`, onclick: () => usedUp(i) }, icon('cart')));
  }));
}
function usedUp(i) {
  let was = [];
  change((d) => { was = d.shopping.filter((s) => same(parseAmount(s.text).name, i.name)).map((s) => ({ ...s })); addShopping(d, i.name); d.pantry = d.pantry.filter((x) => !same(x.name, i.name)); });
  toast(`${i.name} auf der Einkaufsliste`, () => change((d) => {
    addPantry(d, i);
    d.shopping = [...d.shopping.filter((s) => !same(parseAmount(s.text).name, i.name)), ...was];
  }));
}

function pantryView(d) {
  const by = (a, b) => a.name.localeCompare(b.name, 'de');
  const urgent = d.pantry.filter((i) => (daysLeft(i.expires) ?? 99) <= 3).sort((a, b) => (a.expires < b.expires ? -1 : 1));
  const list = el('.col');
  const fill = () => {
    const q = query.trim().toLowerCase(), folded = db.get('folded', ['SPICES']);
    const items = d.pantry.filter((x) => !urgent.includes(x) && x.name.toLowerCase().includes(q)).sort((a, b) => (a.expires || '9999').localeCompare(b.expires || '9999') || by(a, b)).map((i) => [placeOf(i), i]);
    list.replaceChildren(...PLACES.map(([k, name]) => [k, name, items.filter(([p]) => p === k).map(([, i]) => i)]).filter(([, , l]) => l.length).map(([k, name, l]) => {
      const box = el('details.place', { 'data-key': 'o:' + k, open: !!q || !folded.includes(k) }, el('summary', {}, name, el('span.soft.small', {}, String(l.length), icon('down'))), pantryCard(l));
      // Gewürze sind am Anfang zugeklappt: Sie sind immer da und werden selten gesucht.
      if (!q) box.querySelector('summary').addEventListener('click', () => { const open = box.open && !box.dataset.closing, now = db.get('folded', ['SPICES']).filter((x) => x !== k); db.set('folded', open ? [...now, k] : now); });
      return foldable(box);
    }));
    if (q && !items.length) list.append(el('.empty.soft', {}, 'Das ist nicht im Vorrat.'));
  };
  fill();
  return [
    addBox('z. B. 500 g Mehl, Reis', said, el('button.btn.tint.square', { 'aria-label': 'Mit der Kamera erfassen', onclick: () => scanSheet() }, icon('camera'))),
    maybeCard(),
    el('button.btn.text', { onclick: () => browseSheet() }, icon('filter'), 'Zutaten durchblättern'),
    d.pantry.length > 12 && el('input', { type: 'search', placeholder: 'Im Vorrat suchen', 'aria-label': 'Im Vorrat suchen', value: query, oninput: (e) => { query = e.target.value; fill(); } }),
    urgent.length && el('section', {}, el('h3.group', {}, 'Bald aufbrauchen'), pantryCard(urgent, true)),
    list,
    !d.pantry.length && el('.empty.soft', {}, 'Noch nichts im Vorrat. Tippe oder diktiere oben, was du zu Hause hast, zum Beispiel «drei Tomaten, ein Liter Milch und Reis», oder scanne Barcodes.'),
  ].filter(Boolean);
}

function shoppingView(d) {
  const done = d.shopping.filter((s) => s.done);
  const row = (s) => el('.row', { 'data-key': 's:' + s.text.toLowerCase(), 'data-on': String(s.done) },
    el('button.grow', { role: 'checkbox', 'aria-checked': String(s.done), onclick: () => change((x) => { const i = x.shopping.find((y) => y.text === s.text); if (i) i.done = !s.done; }) },
      el('i.box', {}, s.done ? icon('check') : null), el('span', {}, s.text)),
    el('button.icon', { 'aria-label': `${s.text} löschen`, onclick: () => {
      change((x) => { x.shopping = x.shopping.filter((y) => y.text !== s.text); });
      toast(`${s.text} gelöscht`, () => change((x) => { addShopping(x, s.text); x.shopping.find((y) => same(y.text, s.text)).done = s.done; }));
    } }, icon('close')));
  return [
    addBox('z. B. 2 l Milch, Reis', (t) => said(t, true)),
    maybeCard(),
    d.shopping.length > done.length && el('button.btn.tint', { onclick: () => scanSheet(true) }, icon('camera'), 'Ganzen Einkauf scannen'),
    d.shopping.length ? el('.card', {}, [...d.shopping.filter((s) => !s.done), ...done].map(row)) : el('.empty.soft', {}, 'Die Einkaufsliste ist leer.'),
    done.length && el('button.btn', { onclick: () => { const n = change(bought); toast(n === 1 ? '1 Sache in den Vorrat gelegt' : `${n} Sachen in den Vorrat gelegt`); } }, icon('pantry'), `Gekauftes in den Vorrat (${done.length})`),
    done.length && el('button.btn.text', { onclick: () => {
      change((x) => { x.shopping = x.shopping.filter((s) => !s.done); });
      toast('Abgehakte gelöscht', () => change((x) => { for (const s of done) if (!x.shopping.some((y) => same(y.text, s.text))) x.shopping.push(s); }));
    } }, 'Abgehakte nur löschen'),
  ].filter(Boolean);
}

function weekView(d) {
  const days = Array.from({ length: 7 }, (_, n) => { const t = new Date(); t.setHours(12); t.setDate(t.getDate() + n); return t; });
  const last = isoDay(days[6]);
  const later = [...new Set(d.plan.map((p) => p.day).filter((x) => x > last))].sort().map((x) => new Date(x + 'T12:00'));
  return [...days, ...later].map((t, n) => {
    const day = isoDay(t), title = n === 0 ? 'Heute' : n === 1 ? 'Morgen' : t.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' });
    return el('section', {}, el('.head', {}, el('h3.group', {}, title), el('button.icon', { 'aria-label': `Essen für ${title} eintragen`, onclick: () => mealSheet(day, title) }, icon('plus'))),
      el('.card', {}, d.plan.filter((p) => p.day === day).map((p) => el('.row', { 'data-key': `w:${p.day} ${p.recipe}` }, p.recipe.startsWith('b:') ? el('button.grow', { onclick: () => recipeSheet(p.recipe) }, el('span', {}, p.name)) : el('.grow', {}, el('span', {}, p.name || p.recipe.replace(/^n:/, ''))),
        el('button.icon', { 'aria-label': `${p.name} entfernen`, onclick: () => {
          const is = (y) => y.day === p.day && y.recipe === p.recipe;
          change((x) => { x.plan = x.plan.filter((y) => !is(y)); });
          toast('Aus der Woche entfernt', () => change((x) => { if (!x.plan.some(is)) x.plan.push(p); }));
        } }, icon('close')))), !d.plan.some((p) => p.day === day) && el('.row', {}, el('.grow.soft', {}, el('span', {}, 'Nichts geplant')))));
  });
}

// ---------------------------------------------------------------- Rezepte

let book = null, bookFailed = false, shown = 30;
const find = { text: '', fit: '', cuisine: '', quick: false };
/** Was jemand isst, jeweils mit den Rezepten, die dazugehören. */
const DIETS = [['VEGAN', 'Vegan', ['VEGAN']], ['VEGETARIAN', 'Vegetarisch', ['VEGAN', 'VEGETARIAN']], ['MEAT', 'Mit Fleisch und Fisch', ['VEGAN', 'VEGETARIAN', 'FISH', 'MEAT']], ['FISH', 'Mit Fisch', ['VEGAN', 'VEGETARIAN', 'FISH']]];
/** Gilt für den ganzen Haushalt; solange dort niemand gewählt hat, zählt die letzte Wahl auf diesem Gerät. */
const diet = () => { const k = (homeId() && store.load(homeId()).diet) || db.get('diet', 'VEGETARIAN'); return DIETS.find((d) => d[0] === k) ?? DIETS[1]; };
/** «Mit Fisch» gibt es nur noch, wo es früher gewählt wurde. */
const diets = () => DIETS.filter(([k]) => k !== 'FISH' || k === diet()[0]);
const setDiet = (k) => { db.set('diet', k); change((d) => { d.diet = k; }); };
const missingTools = () => db.get('noTools', []);

function openBook() {
  bookFailed = false;
  loadBook().then((b) => { book = b; }, (e) => { console.warn(e); bookFailed = true; }).then(() => { if (tab === 'cook') render(); });
}
const missingText = (n) => (n === 0 ? 'Alles da' : n === 1 ? '1 Zutat fehlt' : `${n} Zutaten fehlen`);

function cookView(d) {
  if (!book) {
    if (bookFailed) return [el('p.soft', {}, 'Die Rezepte konnten nicht geladen werden.'), el('button.btn.tint', { onclick: () => { openBook(); render(); } }, 'Nochmals versuchen')];
    openBook();
    return [el('p.soft', { role: 'status' }, 'Rezepte werden geladen …')];
  }
  const checks = checkBook(d.pantry), some = d.pantry.length > 0, list = el('.col'), count = el('p.soft.small', { role: 'status' });
  const soon = new Set(d.pantry.filter((i) => (daysLeft(i.expires) ?? 99) <= 3));
  const all = book.map((r, i) => ({ ...r, ...checks[i], soon: checks[i].used.filter((x) => soon.has(x)).length }));
  const fill = () => {
    const words = find.text.toLowerCase().split(/\s+/).filter(Boolean), kinds = diet()[2], no = missingTools();
    const hits = all.filter((r) => kinds.includes(r.diet) && (!find.cuisine || r.cuisine === find.cuisine) && (!find.quick || r.minutes <= 30) && (!some || !find.fit || r.missing <= +find.fit) && !r.tools.some((t) => no.includes(t))
      && words.every((w) => (r.name + ' ' + r.desc).toLowerCase().includes(w)));
    // Zuerst, was am wenigsten Einkauf braucht und was bald weg muss.
    hits.sort((a, b) => (some ? a.missing - b.missing || b.soon - a.soon || b.used.length - a.used.length : 0) || a.name.localeCompare(b.name, 'de'));
    count.textContent = hits.length === 1 ? '1 Rezept' : `${hits.length} Rezepte`;
    list.replaceChildren(...[
      hits.length ? el('.card', {}, hits.slice(0, shown).map((r) => el('.row', { 'data-key': r.id }, el('button.grow', { onclick: () => recipeSheet(r.id) }, el('span', {}, r.name,
        el('small.small.soft', {}, [`${r.minutes} Min.`, r.diet === 'VEGAN' && 'vegan', r.diet === 'FISH' && 'mit Fisch', r.diet === 'MEAT' && 'mit Fleisch', some && missingText(r.missing), r.soon && 'braucht Ablaufendes auf'].filter(Boolean).join(' · '))))))) : el('.empty.soft', {}, 'Dazu gibt es kein Rezept. Nimm einen Filter weg.'),
      hits.length > shown && el('button.btn.line', { onclick: () => { shown += 50; fill(); } }, 'Mehr zeigen')].filter(Boolean));
  };
  const again = () => { shown = 30; glide(list, fill); };
  const pick = (label, value, options, set) => el('select', { 'aria-label': label, onchange: (e) => { set(e.target.value); again(); } }, options.map(([v, t]) => el('option', { value: v, selected: v === value }, t)));
  fill();
  return [
    el('.add', {}, el('input', { type: 'search', placeholder: 'Rezepte suchen', 'aria-label': 'Rezepte suchen', value: find.text, oninput: (e) => { find.text = e.target.value; shown = 30; fill(); } }),
      el('button.btn.tint.square', { 'aria-label': 'Geräte wählen', onclick: toolsSheet }, icon('filter'))),
    el('.picks', {},
      pick('Ernährung', diet()[0], diets().map(([k, n]) => [k, n]), setDiet),
      some && pick('Passend zum Vorrat', find.fit, [['', 'Egal, was fehlt'], ['0', 'Alles da'], ['1', 'Höchstens 1 fehlt'], ['3', 'Höchstens 3 fehlen']], (v) => { find.fit = v; }),
      pick('Küche', find.cuisine, [['', 'Alle Küchen'], ...[...new Set(book.map((r) => r.cuisine))].sort((a, b) => a.localeCompare(b, 'de')).map((c) => [c, c])], (v) => { find.cuisine = v; }),
      pick('Dauer', find.quick ? '30' : '', [['', 'Jede Dauer'], ['30', 'Bis 30 Minuten']], (v) => { find.quick = !!v; })),
    count, list];
}

function toolsSheet() {
  if (!book) return;
  const no = new Set(missingTools());
  sheet('Was hast du in der Küche?', el('p.soft', {}, 'Rezepte, für die dir etwas fehlt, werden ausgeblendet.'),
    el('.card', {}, allTools().map((t) => el('.row', {}, el('button.grow', { role: 'checkbox', 'aria-checked': String(!no.has(t)), onclick: () => {
      if (no.has(t)) no.delete(t); else no.add(t);
      db.set('noTools', [...no]); toolsSheet(); render();
    } }, el('i.box', {}, no.has(t) ? null : icon('check')), el('span', {}, t))))),
    el('button.btn', { onclick: closeSheet }, 'Fertig'));
}

/** Ein Rezept mit Zutaten, Abgleich und Schritten. */
async function recipeSheet(id, servings = 2) {
  if (!book) { try { book = await loadBook(); } catch { return toast('Die Rezepte konnten nicht geladen werden.'); } }
  const r = book.find((x) => x.id === id), steps = r && recipeSteps(id);
  if (!r) return toast('Dieses Rezept gibt es nur in der Android-App. Vielleicht fehlt hier noch ein Update.');
  const people = el('span', { role: 'status' }), box = el('.col');
  const fill = () => {
    const pantry = store.load(homeId()).pantry, lines = recipeLines(id, pantry, servings);
    people.textContent = servings === 1 ? '1 Portion' : `${servings} Portionen`;
    const text = (l) => { const a = l.state === 'SHORT' ? l.short : l.amount; return /^[\d¼½¾]/.test(a) ? `${a} ${l.name}` : l.name; };
    const buy = lines.filter((l) => l.state === 'SHORT' || (l.state === 'MISSING' && !l.optional)), extra = lines.filter((l) => l.state === 'MISSING' && l.optional);
    const send = (ls, done) => { change((d) => ls.forEach((l) => addShopping(d, text(l)))); done.disabled = true; done.replaceChildren(icon('check'), 'Auf der Einkaufsliste'); };
    const basics = lines.filter((l) => l.kind === 'B');
    box.replaceChildren(...[
      el('.card', {}, [...lines.filter((l) => l.kind !== 'B' && !extra.includes(l)), ...extra.filter((l) => l.kind !== 'B')].map((l) => el('.row.line', {}, el('.grow', {}, el('span', {}, l.name, (l.optional || l.state === 'SHORT') && el('small.small.soft', {}, [l.optional && 'nach Wunsch', l.state === 'SHORT' && `es fehlen noch ${l.short}`].filter(Boolean).join(' · '))), el('span.amount', {}, l.amount)),
        pantry.length && extra.includes(l) ? el('i.mark') : pantry.length ? el(l.state === 'HAVE' ? 'i.mark.ok' : 'i.mark', { role: 'img', 'aria-label': l.state === 'HAVE' ? 'vorhanden' : l.state === 'SHORT' ? 'zu wenig' : 'fehlt' }, icon(l.state === 'HAVE' ? 'check' : 'cart')) : null))),
      el('p.soft.small', {}, (basics.length ? `Dazu ${basics.map((l) => l.name).join(', ')}. ` : '') + 'Mengen sind Richtwerte.'),
      buy.length && el('button.btn.tint', { onclick: (e) => send(buy, e.currentTarget) }, icon('cart'), `${pantry.length ? 'Fehlendes' : 'Zutaten'} auf die Einkaufsliste (${buy.length})`),
      extra.length && el('button.btn.text', { onclick: (e) => send(extra, e.currentTarget) }, `Auch, was nach Wunsch ist (${extra.length})`)].filter(Boolean));
  };
  const step = (n) => () => { servings = Math.min(12, Math.max(1, servings + n)); fill(); };
  fill();
  sheet(r.name, el('p', {}, r.desc), el('p.soft.small', {}, [`${r.minutes} Min.`, r.cuisine, r.diet === 'VEGAN' ? 'vegan' : r.diet === 'VEGETARIAN' ? 'vegetarisch' : r.diet === 'FISH' ? 'mit Fisch' : 'mit Fleisch', ...r.tools].join(' · ')),
    el('.btns', {}, el('button.btn.line', { onclick: () => planSheet(r) }, icon('week'), 'Einplanen'), el('button.btn', { onclick: () => cookedSheet(r, servings) }, icon('check'), 'Gekocht')),
    el('.head', {}, people, el('.btns', {}, el('button.icon', { 'aria-label': 'Weniger Portionen', onclick: step(-1) }, icon('minus')), el('button.icon', { 'aria-label': 'Mehr Portionen', onclick: step(1) }, icon('plus')))),
    box, el('h3', {}, 'Zubereitung'), el('ol.steps', {}, steps.map((s) => el('li', {}, s))));
}

function planSheet(r) {
  const days = Array.from({ length: 7 }, (_, n) => { const t = new Date(); t.setHours(12); t.setDate(t.getDate() + n); return t; });
  sheet('Für welchen Tag?', el('p', {}, r.name), el('.col', {}, days.map((t, n) => el('button.btn.tint', { onclick: () => {
    const day = isoDay(t); closeSheet();
    change((d) => { if (!d.plan.some((p) => p.day === day && p.recipe === r.id)) d.plan.push({ day, recipe: r.id, name: r.name }); });
    toast('Im Wochenplan');
  } }, n === 0 ? 'Heute' : n === 1 ? 'Morgen' : t.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' })))));
}

/** Nach dem Kochen: zuerst, was jetzt leer ist; genaue Mengen nur auf Wunsch. */
function cookedSheet(r, servings) {
  const pantry = store.load(homeId()).pantry, used = new Map(), others = [], today = isoDay(new Date());
  for (const l of recipeLines(r.id, pantry, servings)) if (l.have) { if (!used.has(l.have)) used.set(l.have, l.amount); } else if (!l.optional) others.push(l.name);
  const lasts = (n) => usualPlace(n).lasts;
  // Was schnell weg ist, steht vorne: Kaum jemand braucht mit einem Essen das Salz auf.
  const names = [...new Set([...[...used.keys()].map((i) => i.name), ...others])].sort((a, b) => lasts(a) - lasts(b)), quick = names.filter((n) => lasts(n) < 2);
  const empty = new Set(), chips = el('.chips', { role: 'group', 'aria-label': 'Leer' });
  const chip = (n) => el('button', { 'aria-pressed': 'false', onclick: (e) => { const on = !empty.has(n); if (on) empty.add(n); else empty.delete(n); e.currentTarget.setAttribute('aria-pressed', String(on)); if (on) bump(e.currentTarget); } }, n);
  const rest = names.filter((n) => !quick.includes(n)), more = el('button.btn.text', { onclick: () => { const now = rest.map(chip); chips.append(...now); more.remove(); now.forEach(pop); } }, `Auch Gewürze, Öl und Vorräte zeigen (${rest.length})`);
  chips.append(...(quick.length ? quick : names).map(chip));
  const rows = [...used].filter(([i]) => i.amount).map(([item, amount]) => {
    const left = amountLeft(item.amount, amount), input = el('input', { type: 'text', maxLength: 60, value: left ?? item.amount, placeholder: 'leer', 'aria-label': `${item.name}, übrig` });
    return { item, input, view: el('.left', {}, el('span', {}, item.name, el('small.small.soft', {}, `vorher ${item.amount}`)), input) };
  });
  const exact = foldable(el('details.card', {}, el('summary', {}, 'Verbrauchte Mengen vom Vorrat abziehen', el('span', {}, icon('down'))), el('.pad.col', {}, el('p.soft.small', {}, 'So viel ist etwa übrig. Passe an, was nicht stimmt.'), rows.map((x) => x.view))));
  const tick = el('i.done', { 'aria-hidden': 'true' }, icon('check'));
  sheet('Guten Appetit!', tick, names.length > 0 && el('h3', {}, 'Ist jetzt etwas leer?'), names.length > 0 && el('p.soft.small', {}, 'Tippe es an, dann kommt es auf die Einkaufsliste.'), chips,
    quick.length > 0 && rest.length > 0 && more, rows.length > 0 && exact,
    el('button.btn', { onclick: () => {
      closeSheet();
      change((d) => {
        const gone = new Set(empty);
        if (exact.open) for (const { item, input } of rows) {
          const v = input.value.trim(), p = d.pantry.find((x) => same(x.name, item.name));
          if (!v || /^0+([.,]0+)?(\s|$)/.test(v)) gone.add(item.name); else if (p && v !== item.amount) p.amount = v;
        }
        for (const n of gone) { d.pantry = d.pantry.filter((p) => !same(p.name, n)); addShopping(d, n); }
        d.cooked = [{ recipe: r.id, name: r.name, date: today }, ...d.cooked.filter((c) => c.recipe !== r.id)].slice(0, 30);
        d.plan = d.plan.filter((p) => !(p.recipe === r.id && p.day <= today));
      });
      toast('Gespeichert');
    } }, 'Speichern'), el('button.btn.text', { onclick: () => recipeSheet(r.id, servings) }, 'Zurück zum Rezept'));
  move(tick, [{ transform: 'scale(0)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], 350);
  confetti($('sheet'), tick);
}

// ---------------------------------------------------------------- Dialoge

let onClose = null;
function sheet(title, ...kids) {
  onClose?.(); onClose = null;
  const s = $('sheet');
  s.setAttribute('aria-label', title);
  s.replaceChildren(el('.col', {}, el('.head', {}, el('h2', {}, title), el('button.icon', { 'aria-label': 'Schliessen', onclick: closeSheet }, icon('close'))), kids));
  if (!s.open) { s.showModal(); slide(s, 0, 48, 250); }
  s.scrollTop = 0;
}
const closeSheet = () => $('sheet').close();
$('sheet').addEventListener('close', () => { onClose?.(); onClose = null; });
$('sheet').addEventListener('click', (e) => { if (e.target === $('sheet') && !busy) closeSheet(); });
$('sheet').addEventListener('cancel', (e) => { if (busy) e.preventDefault(); });

function confirmSheet(title, text, action, yes) {
  sheet(title, el('p', {}, text), el('button.btn.danger', { onclick: yes }, action), el('button.btn.line', { onclick: closeSheet }, 'Abbrechen'));
}

function editSheet(item) {
  const name = el('input', { type: 'text', value: item.name, maxLength: MAX }), amount = el('input', { type: 'text', value: item.amount, maxLength: 60, placeholder: 'z. B. 500 g' }), date = el('input', { type: 'date', value: item.expires });
  const usually = PLACES.find(([k]) => k === usualPlace(item.name).place)[1], place = el('select', {}, el('option', { value: '', selected: !item.place }, `Wie üblich (${usually})`), PLACES.map(([k, n]) => el('option', { value: k, selected: k === item.place }, n)));
  const save = (e) => {
    e.preventDefault();
    if (!name.value.trim()) return;
    const now = { name: name.value.trim(), amount: amount.value.trim(), expires: date.value, place: place.value };
    // Nur was hier geändert wurde: Andere haben vielleicht gerade etwas anderes daran geändert.
    const diff = Object.fromEntries(Object.entries(now).filter(([k, v]) => v !== item[k]));
    closeSheet();
    // Der gewählte Ort gilt auch, wenn es wieder gekauft wird.
    if ('place' in diff) { const { [now.name.toLowerCase()]: _, ...rest } = db.get('places', {}); db.set('places', now.place ? { ...rest, [now.name.toLowerCase()]: now.place } : rest); }
    if (Object.keys(diff).length) change((d) => {
      const i = d.pantry.find((x) => same(x.name, item.name));
      if (!i) { addPantry(d, now); return; }
      Object.assign(i, diff);
      // So umbenannt, wie schon etwas heisst: ein Eintrag mit beiden Mengen und dem früheren Datum.
      const twin = d.pantry.find((x) => x !== i && same(x.name, i.name));
      if (twin) { i.amount = addAmounts(i.amount, twin.amount) ?? (i.amount || twin.amount); i.expires = [i.expires, twin.expires].filter(Boolean).sort()[0] ?? ''; d.pantry = d.pantry.filter((x) => x !== twin); }
    });
  };
  sheet('Zutat bearbeiten', el('form.col', { onsubmit: save }, field('Name', name), field('Menge', amount), field('Haltbar bis', date), field('Ort', place),
    el('button.btn', { type: 'submit' }, 'Speichern'),
    el('button.btn.danger', { onclick: () => {
      closeSheet(); change((d) => { d.pantry = d.pantry.filter((x) => !same(x.name, item.name)); });
      toast(`${item.name} gelöscht`, () => change((d) => addPantry(d, item)));
    } }, 'Aus dem Vorrat löschen')));
}

function mealSheet(day, title) {
  const name = el('input', { type: 'text', maxLength: MAX, placeholder: 'z. B. Gemüsecurry' });
  sheet(`Essen für ${title}`, el('form.col', { onsubmit: (e) => {
    e.preventDefault(); const n = name.value.trim(); if (!n) return; closeSheet();
    change((d) => { const recipe = 'n:' + n; if (!d.plan.some((p) => p.day === day && p.recipe === recipe)) d.plan.push({ day, recipe, name: n }); });
  } }, field('Was gibt es?', name), el('button.btn', { type: 'submit' }, 'Eintragen')));
  name.focus();
}

/** Führt etwas online aus, zeigt es an und sagt, wenn es nicht geklappt hat. */
let busy = false;
async function online(f, onError = toast) {
  if (busy) return;
  busy = true;
  const bar = el('.busy', { role: 'progressbar', 'aria-label': 'Bitte warten' });
  $('sheet').querySelector('.col')?.prepend(bar);
  const buttons = [...$('sheet').querySelectorAll('button')].filter((b) => !b.disabled);
  buttons.forEach((b) => { b.disabled = true; });
  const done = () => { busy = false; bar.remove(); buttons.forEach((b) => { b.disabled = false; }); };
  try { const r = await locked(f); done(); return { ok: r }; } catch (e) {
    done();
    if (!(e instanceof CloudError)) console.error(e);
    onError({ OFFLINE: 'Keine Verbindung. Versuch es nochmals, sobald du online bist.', LIMIT: 'Das Tageslimit für den Abgleich ist erreicht. Morgen geht es weiter.', GONE: 'Dein Zugang ist abgelaufen. Lass dir einen neuen Code geben.', DENIED: 'Dafür fehlt dir der Zugriff.' }[e.kind] || 'Das hat nicht geklappt. Versuch es nochmals.');
    return null;
  }
}
const myName = () => el('input', { type: 'text', value: db.get('myName', ''), maxLength: 40, autocomplete: 'given-name', placeholder: 'So sehen dich die anderen' });

function joinForm(start = '') {
  const code = el('input', { type: 'text', value: start, placeholder: 'ABCD-EFGH-JKLM-NPQR', autocomplete: 'off', autocapitalize: 'characters', spellcheck: false });
  const name = myName(), error = el('p.red', { role: 'alert', hidden: true });
  const fail = (t) => { error.textContent = t; error.hidden = false; };
  const place = el('.col');
  const scan = el('button.btn.tint', { onclick: () => scanQr(place, scan, (c) => { code.value = showCode(c); }, fail) }, icon('camera'), 'QR-Code scannen');
  return el('form.col', { onsubmit: async (e) => {
    e.preventDefault(); error.hidden = true;
    const c = parseCode(code.value);
    if (!c) return fail('Der Code hat 16 Zeichen, zum Beispiel ABCD-EFGH-JKLM-NPQR.');
    if (!name.value.trim()) return fail('Gib noch deinen Namen ein.');
    db.set('myName', name.value.trim());
    const button = e.submitter; if (button) button.textContent = 'Einen Moment …';
    const r = await online(() => sync.join(c, name.value.trim()), fail);
    if (button) button.textContent = 'Beitreten';
    if (!r) return;
    if (!r.ok) return fail('Dieser Code ist nicht gültig oder wurde schon benutzt. Lass dir einen neuen geben.');
    navigator.storage?.persist?.();
    db.set('usedCode', c); if (location.hash) history.replaceState(null, '', location.pathname);
    delete status[r.ok.id]; db.set('current', r.ok.id); tab = 'pantry';
    if ($('sheet').open) closeSheet();
    render(); await syncHome(r.ok.id); render();
  } }, scan, place, field('Oder Code eingeben', code), field('Dein Name', name), error, el('button.btn', { type: 'submit' }, 'Beitreten'));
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
    stop(); return fail(e?.name === 'NotAllowedError' ? 'Die Kamera ist für diese Seite nicht erlaubt.' : 'Die Kamera lässt sich nicht öffnen.');
  }
  if (!on || !place.isConnected) { stream.getTracks().forEach((t) => t.stop()); return stop(); }
  const video = el('video', { playsInline: true, muted: true, 'aria-label': 'Kamerabild' });
  video.setAttribute('playsinline', '');
  video.srcObject = stream;
  place.replaceChildren(video, el('button.btn.line', { onclick: stop }, 'Kamera schliessen'));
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
  camera(place, ['QRCode'], (t) => { const c = parseCode(t.split('#').pop()); if (c) found(c); return !!c; }, (t) => fail(t + ' Gib den Code unten ein.'), () => { button.hidden = false; });
}

/** Was gerade gescannt wurde, das Neueste zuerst: {name, product, what, was, line}. Im Vorrat steht es schon. Nach einer längeren Pause beginnt es neu. */
let session = [], sessionAt = 0;
const WHAT = { NEW: 'Neu im Vorrat', CHANGED: 'Menge angepasst', THERE: 'War schon da' };
function note(e) {
  if (Date.now() - sessionAt > 30 * 60000) session = [];
  sessionAt = Date.now();
  const old = session.find((x) => same(x.name, e.name));
  if (old) { e.was = old.was; e.line ??= old.line; if (old.what === 'NEW' || e.what === 'THERE') e.what = old.what; }
  session = [e, ...session.filter((x) => x !== old)];
}

/** Barcodes liest die Kamera laufend, jedes Produkt kommt sofort in den Vorrat. Loses erkennt sie auf Knopfdruck. */
function scanSheet(shop = false) {
  if (Date.now() - sessionAt > 30 * 60000) session = [];
  const place = el('.col'), list = el('.col'), error = el('p.red', { role: 'alert', hidden: true }), seen = new Map();
  const hint = el('p.soft', { role: 'status' }, 'Halte einen Barcode vor die Kamera. Für Loses wie Gemüse tippe auf «Ohne Barcode erkennen».');
  const again = el('button.btn.tint', { hidden: true, onclick: () => open() }, icon('camera'), 'Weiter scannen');
  const overview = el('.col'), rest = el('p.soft', { role: 'status', hidden: !shop });
  const fill = () => {
    const d = store.load(homeId()), open = d.shopping.filter((x) => !x.done), ticked = session.filter((e) => e.line).length;
    rest.textContent = (ticked ? `${ticked} von der Liste abgehakt. ` : '') + (open.length ? `Noch auf der Liste: ${open.map((x) => x.text).join(', ')}` : 'Alles von der Liste ist da.');
    overview.replaceChildren(...(session.length ? [
      el('.head', {}, el('h3', {}, `Gerade gescannt (${session.length})`), el('button.btn.text', { onclick: () => { session = []; fill(); } }, 'Neu beginnen')),
      el('.card', {}, session.map((e) => {
        const p = d.pantry.find((x) => same(x.name, e.name));
        return el('.row.scanned', {}, el('.grow', {}, el('span', {}, e.name, el('small.soft.small', {}, [e.product, p ? WHAT[e.what] + (e.line ? ', von der Liste abgehakt' : '') : 'Nicht mehr im Vorrat'].filter(Boolean).join(' · '))), p?.amount && el('span.amount', {}, p.amount),
          p && el('label.until', {}, 'Haltbar bis', el('input', { type: 'date', value: p.expires, 'aria-label': `${e.name}, haltbar bis`, onchange: (ev) => { const v = ev.target.value; change((x) => { const i = x.pantry.find((y) => same(y.name, e.name)); if (i) i.expires = v; }); } }))),
          p && e.what !== 'THERE' && el('button.icon', { 'aria-label': `${e.name}: rückgängig`, onclick: () => {
            change((x) => { x.pantry = x.pantry.filter((y) => !same(y.name, e.name)); if (e.was) x.pantry.push(e.was); if (e.line && !x.shopping.some((y) => same(y.text, e.line.text))) x.shopping.push(e.line); });
            session = session.filter((x) => x !== e); hint.textContent = `${e.name}: rückgängig gemacht.`; fill();
          } }, icon('close')));
      })), el('p.soft.small', {}, 'Alles ist schon gespeichert.')] : []));
  };
  const add = (row, item) => {
    change((d) => {
      const p = d.pantry.find((x) => same(x.name, item.name)), was = p && { ...p }, amount = (p && addAmounts(p.amount, item.amount)) ?? item.amount;
      addPantry(d, { ...item, amount });
      const line = shop ? d.shopping.find((x) => !x.done && sameFood(parseAmount(x.text).name, item.name)) : undefined;
      if (line) d.shopping = d.shopping.filter((x) => x !== line);
      note({ name: item.name, product: item.product, what: !p ? 'NEW' : amount && amount !== was.amount ? 'CHANGED' : 'THERE', was, line });
    });
    recent = { name: item.name, at: Date.now() };
    hint.textContent = `${item.name} ist im Vorrat. Das nächste bitte.`;
    row.remove(); fill();
    pop(overview.querySelector('.scanned')); bump(overview.querySelector('h3'));
    move(place.querySelector('video'), [{ boxShadow: '0 0 0 5px #2e9e6b' }, { boxShadow: '0 0 0 5px #2e9e6b00' }], 600);
  };
  const ask = (row, code) => {
    const name = el('input', { type: 'text', maxLength: MAX, placeholder: 'z. B. 500 g Mehl' });
    hint.textContent = 'Dieses Produkt kenne ich noch nicht.';
    row.replaceChildren(el('form.pad.col', { onsubmit: (e) => {
      e.preventDefault(); if (!name.value.trim()) return;
      const p = { ...parseAmount(name.value), product: '' };
      saveProduct(code, p); add(row, p);
    } }, field('Unbekanntes Produkt. Was ist das?', name), el('button.btn.tint', { type: 'submit' }, 'In den Vorrat')));
  };
  const look = el('button.btn', { hidden: true, onclick: async () => {
    if (!await sight.isReady()) return offer();
    const video = place.querySelector('video'); if (!video?.videoWidth) return;
    const shot = el('canvas.shot'); shot.width = 320; shot.height = 320;
    const side = Math.min(video.videoWidth, video.videoHeight), whole = document.createElement('canvas');
    whole.width = whole.height = side;
    whole.getContext('2d').drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, side, side);
    shot.getContext('2d').drawImage(whole, 0, 0, 320, 320);
    look.disabled = true; hint.textContent = 'Ich schaue es mir an …';
    let names = [];
    try { names = await sight.look(whole, side, side); } catch (e) { console.warn(e); if (place.isConnected) hint.textContent = 'Das hat nicht geklappt. Versuch es nochmals.'; return; } finally { look.disabled = false; }
    if (!place.isConnected) return;
    if (!names.length) { hint.textContent = 'Ich sehe keine Zutat. Geh näher heran, sodass sie in der Mitte ist.'; return; }
    hint.textContent = 'Was ist es?';
    const row = el('.card'), other = el('input', { type: 'text', maxLength: MAX, placeholder: 'z. B. 3 Pastinaken' });
    row.append(el('form.pad.col', { onsubmit: (e) => { e.preventDefault(); if (other.value.trim()) add(row, parseAmount(other.value)); } },
      el('.look', {}, shot, el('.chips', { role: 'group', 'aria-label': 'Vorschläge' }, names.map((n) => el('button', { type: 'button', onclick: () => add(row, { name: n, amount: '' }) }, n)))),
      field('Etwas anderes', other),
      el('.btns', {}, el('button.btn.tint', { type: 'submit' }, 'In den Vorrat'), el('button.btn.text', { type: 'button', onclick: () => { row.remove(); hint.textContent = 'Weiter geht’s.'; } }, 'Verwerfen'))));
    list.prepend(row);
  } }, icon('camera'), 'Ohne Barcode erkennen');
  /** Vor dem ersten Mal: das Modell ist gross, also zuerst fragen. */
  const offer = () => {
    if (list.querySelector('.offer')) return;
    const bar = el('progress', { max: 1, value: 0, hidden: true, 'aria-label': 'Fortschritt' }), text = el('p', {}, 'Um Loses zu erkennen, lädt Pantry Scan einmalig rund 70 MB, am besten im WLAN. Danach geht es auch ohne Internet, und die Bilder bleiben auf deinem Gerät.');
    const go = el('button.btn.tint', { onclick: async () => {
      go.disabled = true; bar.hidden = false; text.textContent = 'Wird geladen. Lass Pantry Scan so lange offen.';
      try { await sight.download((p) => { bar.value = p; }); card.remove(); hint.textContent = 'Bereit. Halte die Zutat in die Mitte und tippe auf «Ohne Barcode erkennen».'; }
      catch (e) { console.warn(e); go.disabled = false; bar.hidden = true; text.textContent = e?.name === 'QuotaExceededError' ? 'Dafür ist auf diesem Gerät zu wenig Platz.' : 'Das Laden hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.'; }
    } }, 'Laden');
    const card = el('.card.pad.col.offer', {}, text, bar, go); list.prepend(card);
  };
  const found = (code) => {
    // Dasselbe Produkt zählt erst wieder, wenn es kurz weg war.
    const last = seen.get(code); seen.set(code, Date.now());
    if (last && Date.now() - last < 3000) return false;
    if (last && list.querySelector(`[data-code="${CSS.escape(code)}"] form`)) return false;
    const row = el('.card', { 'data-code': code }); list.prepend(row);
    findProduct(code).then((p) => (p ? add(row, p) : ask(row, code)), () => { row.remove(); seen.delete(code); hint.textContent = 'Die Produktliste konnte nicht geladen werden. Bist du online?'; });
    return false;
  };
  const open = () => { again.hidden = true; look.hidden = false; error.hidden = true; camera(place, ['EAN-13', 'EAN-8', 'UPC-A'], found, (t) => { error.textContent = t + ' Prüfe die Erlaubnis in den iPhone-Einstellungen oder tippe die Zutaten ein.'; error.hidden = false; }, () => { again.hidden = false; look.hidden = true; sight.close(); }); };
  fill();
  sheet(shop ? 'Ganzen Einkauf scannen' : 'Mit der Kamera erfassen', rest, place, look, hint, error, again, list, overview, el('p.soft.small', {}, 'Die Bilder bleiben auf deinem Gerät. Produktdaten: ', el('a', { href: 'https://world.openfoodfacts.org', target: '_blank', rel: 'noopener' }, 'Open Food Facts'), ' (ODbL).'));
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
  const intro = [el('h1', {}, 'Pantry Scan'), el('p.soft', {}, 'Vorrat, Einkaufsliste und Wochenplan, gemeinsam mit allen in deinem Haushalt.')];
  if (isApple && !standalone && !inBrowser) return [...intro,
    el('.card.pad.col', {}, el('h2', {}, 'Zuerst auf den Home-Bildschirm'),
      el('ol', {}, el('li', {}, 'Tippe in Safari auf Teilen ', icon('share'), '. Je nach iOS-Version steckt es hinter den drei Punkten.'), el('li', {}, 'Wähle «Zum Home-Bildschirm» und dann «Hinzufügen».'), el('li', {}, 'Öffne Pantry Scan über das neue Symbol und tritt dort dem Haushalt bei.')),
      el('p.soft.small', {}, 'Die Reihenfolge ist wichtig: Das Symbol und Safari speichern getrennt, und ein Code gilt nur einmal.'),
      code && el('button.btn.tint', { onclick: async () => { try { await navigator.clipboard.writeText(showCode(code)); toast('Code kopiert'); } catch { toast(showCode(code)); } } }, 'Code kopieren')),
    el('button.btn.text', { onclick: () => { inBrowser = true; render(); } }, 'Lieber hier im Browser benutzen')];
  return [...intro,
    el('.card.pad.col', {}, el('h2', {}, 'Haushalt beitreten'), el('p.soft.small', {}, 'Den Code bekommst du von der Person, die den Haushalt in der Android-App oder hier verwaltet: Haushalte öffnen, teilen, dann «Jemanden einladen».'), joinForm(code ? showCode(code) : '')),
    el('button.btn.text', { onclick: newHomeSheet }, 'Neuen Haushalt anlegen'),
    privacy()];
}
const privacy = () => el('p.soft.small', {}, 'Die Inhalte werden auf deinem Gerät verschlüsselt und dann bei Google Firebase gespeichert. Lesen können sie nur die Personen im Haushalt.');

function newHomeSheet() {
  const home = el('input', { type: 'text', value: 'Zuhause', maxLength: 40 }), name = myName(), error = el('p.red', { role: 'alert', hidden: true });
  sheet('Neuer Haushalt', el('form.col', { onsubmit: async (e) => {
    e.preventDefault();
    if (!home.value.trim() || !name.value.trim()) { error.textContent = 'Gib beide Namen ein.'; error.hidden = false; return; }
    db.set('myName', name.value.trim());
    const r = await online(async () => {
      const h = store.create(home.value), own = db.get('diet');
      if (own) store.save(h.id, { ...store.load(h.id), diet: own });
      // Bricht es erst nach dem Anlegen ab, ist der Haushalt da und der Rest wird nachgeholt.
      try { await sync.share(h.id, name.value.trim()); } catch (x) { if (!sync.isShared(h.id)) { store.remove(h.id); throw x; } }
      return h;
    }, (t) => { error.textContent = t; error.hidden = false; });
    if (!r) return;
    navigator.storage?.persist?.();
    db.set('current', r.ok.id); closeSheet(); render(); syncHome(r.ok.id); peopleSheet(r.ok.id);
  } }, field('Name des Haushalts', home), field('Dein Name', name), error, el('button.btn', { type: 'submit' }, 'Anlegen')));
}

function homesSheet() {
  const now = homeId();
  sheet('Haushalte',
    store.all().map((h) => el(h.id === now ? '.card.home-on' : '.card', {}, el('.row', {},
      el('button.grow', { 'aria-current': h.id === now ? 'true' : null, onclick: () => { db.set('current', h.id); closeSheet(); render(); syncHome(h.id); } }, el('span', {}, el('b', {}, h.name), el('small.small', {}, statusText(h.id)))),
      el('button.icon', { 'aria-label': `${h.name}: Personen und Einladung`, onclick: () => peopleSheet(h.id) }, icon('more'))))),
    el('button.btn.tint', { onclick: () => peopleSheet(now) }, 'Personen und Einladung'),
    el('button.btn.tint', { onclick: settingsSheet }, 'Einstellungen'),
    el('button.btn.line', { onclick: () => sheet('Haushalt beitreten', joinForm()) }, 'Einem anderen beitreten'),
    el('button.btn.text', { onclick: newHomeSheet }, 'Neuer Haushalt'),
    isApple && !standalone && el('p.soft.small', {}, 'Du benutzt Pantry Scan in Safari. Safari kann gespeicherte Daten löschen, wenn du die Seite länger nicht öffnest. Dann brauchst du einen neuen Code.'),
    privacy(),
    el('p.soft.small', {}, 'Enthält ', el('a', { href: 'vendor/zxing-LICENSE.txt', target: '_blank' }, 'zxing-wasm (MIT)'), ' mit ZXing-C++ (Apache 2.0), ', el('a', { href: 'model/LICENSE.txt', target: '_blank' }, 'SigLIP 2 (Apache 2.0) und ONNX Runtime (MIT)'), ', qrcode-generator (MIT, © Kazuhiko Arase) und Daten von Open Food Facts (ODbL).'));
}

/** Reihenfolge wie in der Android-App: Land, Ernährung, Geräte, dann das Technische. */
function settingsSheet() {
  const choice = (label, value, options, set) => field(label, el('select', { onchange: (e) => set(e.target.value, e.target) }, options.map(([v, t]) => el('option', { value: v, selected: v === value }, t))));
  const box = el('.col'), note = (t) => box.replaceChildren(el('p.soft.small', { role: 'status' }, t));
  const land = async (key, select) => {
    if (key === country()) return box.replaceChildren();
    const back = () => { select.value = country(); };
    const fail = (e) => { console.warn(e); back(); note(e.message === 'OLD' ? 'Dafür braucht es iOS 16.4 oder neuer.' : 'Das Laden hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.'); };
    if (key === 'ch') { await chooseCountry('ch'); return note('Es gelten die Barcodes der Schweiz.'); }
    try {
      note('Einen Moment …');
      const { mb, products } = await countryInfo(key); if (select.value !== key) return;
      const bar = el('progress', { max: 1, value: 0, hidden: true, 'aria-label': 'Fortschritt' });
      const go = el('button.btn.tint', { onclick: async () => {
        go.disabled = select.disabled = true; bar.hidden = false;
        try { await chooseCountry(key, (p) => { bar.value = p; }); note('Die Barcodes sind bereit, auch ohne Internet.'); } catch (e) { fail(e); } finally { select.disabled = false; }
      } }, 'Laden');
      box.replaceChildren(el('.card.pad.col', {}, el('p', {}, `${products.toLocaleString('de-CH')} Produkte, einmalig rund ${mb} MB. Die Schweizer Barcodes bleiben dabei.`), bar, go));
    } catch (e) { fail(e); }
  };
  sheet('Einstellungen',
    choice('Barcodes aus', country(), COUNTRIES, land), box,
    homeId() && choice('Ernährung im Haushalt', diet()[0], diets().map(([k, n]) => [k, n]), setDiet),
    el('button.btn.tint', { onclick: async () => { if (!book) { try { book = await loadBook(); } catch { return toast('Die Rezepte konnten nicht geladen werden.'); } } toolsSheet(); } }, 'Küchengeräte wählen'),
    choice('Animationen', speed()[0], SPEEDS.map(([k, n]) => [k, n]), (k) => { setSpeed(k); slide(sample, 0, 16, 250); }),
    el('.card.pad', {}, sampleText()));
  const sample = $('sheet').querySelector('.sample');
}
const sampleText = () => el('p.sample.soft.small', {}, isCalm() ? 'Auf diesem Gerät ist «Bewegung reduzieren» eingeschaltet, deshalb sind die Animationen aus, bis du hier etwas wählst.' : 'Das Tempo der Animationen gilt nur für dieses Gerät.');

async function peopleSheet(id) {
  const h = store.one(id);
  const removeHere = () => { store.remove(id); delete status[id]; closeSheet(); render(); };
  if (!sync.isShared(id) || stopped(id)) {
    const gone = status[id] === 'GONE', owned = sync.wasOwner(id);
    const again = async () => {
      if (!db.get('myName')) db.set('myName', 'Ich');
      const r = await online(async () => { await sync.forget(id); await sync.share(id, db.get('myName')); return true; });
      if (r) { delete status[id]; render(); syncHome(id); peopleSheet(id); }
    };
    return sheet(h.name,
      el('p', {}, !sync.isShared(id) ? 'Dieser Haushalt ist nur auf diesem Gerät.' : gone ? 'Dein Zugang ist abgelaufen, deshalb wird dieser Haushalt nicht mehr abgeglichen. Was auf diesem Gerät ist, bleibt erhalten.' : 'Du hast keinen Zugriff mehr auf diesen Haushalt. Er wurde online gelöscht, oder du wurdest entfernt. Was auf diesem Gerät ist, bleibt dir.'),
      (!sync.isShared(id) || (gone && owned)) && el('button.btn', { onclick: again }, sync.isShared(id) ? 'Neu teilen' : 'Teilen'),
      sync.isShared(id) && el('button.btn.tint', { onclick: () => sheet('Wieder beitreten', joinForm()) }, 'Mit neuem Code wieder beitreten'),
      sync.isShared(id) && !gone && el('button.btn.text', { onclick: () => { delete status[id]; closeSheet(); render(); syncHome(id); } }, 'Nochmals versuchen'),
      el('button.btn.danger', { onclick: () => confirmSheet(`«${h.name}» löschen?`, 'Die Kopie auf diesem Gerät wird gelöscht.', 'Löschen', async () => { if (await online(() => sync.forget(id))) removeHere(); }) }, 'Von diesem Gerät löschen'));
  }
  sheet(h.name);
  const r = await online(() => sync.members(id), (t) => { sheet(h.name, el('p', {}, t), el('button.btn.tint', { onclick: () => peopleSheet(id) }, 'Nochmals versuchen')); });
  if (!r || !$('sheet').open) return;
  const members = r.ok, owner = members.some((m) => m.me && m.owner);
  const slot = el('.col');
  const rename = el('input', { type: 'text', value: h.name, maxLength: 40 });
  sheet(h.name, slot, el('h3', {}, 'Im Haushalt'),
    el('.card', {}, members.map((m) => el('.row', {}, el('.grow', {}, el('span', {}, m.name + (m.me ? ' (du)' : ''), m.owner && el('small.small.soft', {}, 'Verwaltet den Haushalt'))),
      owner && !m.me && el('button.btn.danger', { onclick: () => confirmSheet(`${m.name} entfernen?`, `${m.name} bekommt keine neuen Änderungen mehr. Was schon auf dem Gerät dieser Person ist, bleibt dort.`, 'Entfernen', async () => { if (await online(() => sync.removeMember(id, m.uid))) peopleSheet(id); }) }, 'Entfernen')))),
    el('form.col', { onsubmit: (e) => { e.preventDefault(); if (!rename.value.trim()) return; if (rename.value.trim() !== h.name) store.rename(id, rename.value); closeSheet(); render(); syncHome(id); } },
      field('Name des Haushalts', rename), el('button.btn.line', { type: 'submit' }, 'Umbenennen')),
    el('button.btn.danger', { onclick: () => confirmSheet('Haushalt verlassen?',
      members.length < 2 ? 'Du bist die letzte Person. Alles, was online ist, wird gelöscht, auch von diesem Gerät.' : `Der Haushalt wird von diesem Gerät gelöscht.${owner ? ' Eine andere Person verwaltet ihn weiter.' : ' Die anderen behalten alles.'}`,
      'Verlassen', async () => { if (await online(async () => { await sync.leave(id); return true; })) removeHere(); }) }, 'Haushalt verlassen'));
  const inviteButton = el('button.btn', { onclick: async () => {
    const c = await online(() => sync.invite(id));
    if (c) slot.replaceChildren(...await inviteCard(h.name, c.ok));
  } }, 'Jemanden einladen');
  slot.append(...(owner ? [inviteButton] : [el('p.soft', {}, `Einladen kann nur ${members.find((m) => m.owner)?.name ?? 'die Person, die den Haushalt verwaltet'}.`)]));
}

async function inviteCard(name, code) {
  if (!window.qrcode) await loadScript('vendor/qrcode.js').catch(() => {});
  const link = location.origin + location.pathname + '#' + showCode(code);
  const text = `Komm in meinen Haushalt «${name}» in Pantry Scan. iPhone oder Browser: ${link}\nAndroid-App: Haushalte öffnen, dann Beitreten, mit dem Code ${showCode(code)}`;
  let img = null;
  if (window.qrcode) {
    // Dieselbe Adresse wie in der Android-App, damit beide den Code lesen können.
    const q = window.qrcode(0, 'M'); q.addData('pantryscan://join/' + code); q.make();
    img = el('img.qr', { src: q.createDataURL(8, 24), alt: 'QR-Code mit der Einladung' });
  }
  return [img, el('p.code', {}, showCode(code)),
    el('p.small.soft', {}, 'Der Code gilt 24 Stunden für eine Person. Gib ihn nur jemandem, dem du vertraust.'),
    el('button.btn.tint', { onclick: async () => {
      if (navigator.share) return navigator.share({ text }).catch(() => {});
      try { await navigator.clipboard.writeText(text); toast('Einladung kopiert'); } catch { toast(showCode(code)); }
    } }, icon('share'), 'Einladung senden')].filter(Boolean);
}

// ---------------------------------------------------------------- Start

render();
// Danach noch einmal zeichnen: Erst mit dem Wörterbuch lassen sich alte, kaputte Einträge lesen.
setTimeout(() => loadFood().then(() => { if (homeId() && !$('sheet').open) render(); }), 600);
if (homeId() && linkedCode()) sheet('Haushalt beitreten', joinForm(showCode(linkedCode())));
tick();
setInterval(tick, 20000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') { if (homeId() && !$('sheet').open) render(); tick(); } else if (homeId()) { clearTimeout(soonTimer); syncHome(homeId()); }
});
addEventListener('online', tick);
addEventListener('hashchange', () => { const c = linkedCode(); if (!c) return; if (homeId()) sheet('Haushalt beitreten', joinForm(showCode(c))); else render(); });
// Ein zweiter Tab hat etwas geändert.
addEventListener('storage', () => { if (!$('sheet').open) render(); });

if ('serviceWorker' in navigator) {
  const had = navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Neue Version: neu laden, sobald gerade nichts offen ist.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!had) return;
    const reload = () => ($('sheet').open || busy || $('add')?.value ? setTimeout(reload, 3000) : location.reload());
    reload();
  });
}
