// Die Haushaltskasse: was der Haushalt ausgibt, wer es bezahlt hat und wer wem etwas schuldet (wie Purse.kt und MoneyPage.kt der App). Wie gerechnet wird, steht in money.js.
// Was für alle ist, liegt in den Einträgen des Haushalts. Was jemand nur für sich ausgibt, bleibt auf diesem Gerät.
import { $, el, icon, field } from './dom.js';
import { db, store, sync, isoDay } from './core.js';
import * as money from './money.js';
import * as people from './people.js';
import { face as faceIn } from './faces.js';
import { short } from './group.js';
import { uses } from './features.js';
import { country, spendArea } from './understand.js';
import { nothing } from './signs.js';
import { t as T, german, locale } from './i18n.js';

const { JOINT, MINE, AREAS } = money;
let page;
/** {home, soon: der Haushalt soll bald abgeglichen werden, render, toast, gone, sheet, form, closeSheet, onClose, menu, receipt, settings} */
export const setup = (p) => { page = p; };

// ---------------------------------------------------------------- was da ist

const SELF = 'self';
const home = () => page.home();
const book = (id = home()) => store.once(id, 'money', () => { const all = store.raw(id).filter(money.isMoney); return { rules: money.rulesIn(all), expenses: money.expensesIn(all), payments: money.paymentsIn(all), guests: money.guestsIn(all), lines: money.linesIn(all) }; });
/** Was man nur für sich ausgibt: als dieselben Einträge, aber nur hier. */
const kept = (id = home()) => { const l = db.get('costs.' + id, []); return Array.isArray(l) ? l.filter((o) => o && typeof o === 'object') : []; };
const keep = (l) => (l.length ? db.set('costs.' + home(), l) : db.del('costs.' + home()));
let ownWas = [null, []];
const own = () => { let t = null; try { t = localStorage.getItem('ps.costs.' + home()); } catch { /* dann keine */ } const k = home() + '|' + t; if (ownWas[0] !== k) ownWas = [k, money.expensesIn(kept())]; return ownWas[1]; };
/** Der Haushalt ist von diesem Gerät weg, und was man darin für sich ausgab, mit ihm. */
export function drop(id) { db.del('costs.' + id); const { [id]: _, ...rest } = mes(); db.set('moneyMe', rest); }
const mes = () => { const m = db.get('moneyMe', {}); return m && typeof m === 'object' ? m : {}; };

/** In einem Haushalt, der nicht geteilt war, oder auf einem anderen Gerät warst du unter einer anderen Kennung. Was darunter steht, gehört trotzdem dir. */
export function follow(id = home()) {
  if (!id || !uses('MONEY')) return;
  const now = sync.me(id), before = mes()[id]; if (!now || now === before || !sync.groupOf(id)) return;
  const all = sync.people(id); if (!all.some((p) => p.id === now)) return;
  db.set('moneyMe', { ...mes(), [id]: now });
  const b = book(id), isIn = b.expenses.some((e) => e.by === before || e.among.includes(before)) || b.payments.some((p) => p.from === before || p.to === before) || b.rules.split.parts.has(before) || b.guests.some((g) => g.became === before);
  if (before && !all.some((p) => p.id === before) && isIn && store.note(id, Object.fromEntries([money.noteGuest({ id: before, name: people.myName(id), became: now, left: false })]))) page.soon(id);
}
/** Schreibt Einträge und schickt sie bald. */
function note(...notes) {
  const id = home(); if (!id) return;
  // Noch bevor etwas dasteht: unter welcher Kennung das du bist.
  if (!sync.me(id) && !mes()[id]) db.set('moneyMe', { ...mes(), [id]: SELF });
  try { if (store.note(id, Object.assign({}, ...notes.map((n) => (Array.isArray(n) ? { [n[0]]: n[1] } : n))))) page.soon(id); } catch { page.toast(T`Der Speicher dieses Browsers ist voll. Die Änderung wurde nicht gespeichert.`); }
}

// ---------------------------------------------------------------- wer mitzahlt

const me = () => sync.me(home()) || mes()[home()] || SELF;
/** Wer jemand inzwischen ist. Zwei, die aufeinander zeigen, führen nirgendwohin. */
function who(p) {
  const became = store.once(home(), 'became', () => new Map(book().guests.filter((g) => g.became).map((g) => [g.id, g.became]))), seen = new Set(); let at = p;
  while (!seen.has(at)) { seen.add(at); if (!became.has(at)) return at; at = became.get(at); }
  return p;
}
/** Alle, die sich die Kosten teilen, du zuerst: {id, name, me, guest: ohne die App}. */
function mates() {
  const i = me(), out = sync.people(home()).map((p) => ({ id: p.id, name: p.name, me: p.me || p.id === i, guest: false }));
  if (!out.some((p) => p.me)) out.unshift({ id: i, name: people.myName(home()) || '', me: true, guest: false });
  for (const g of book().guests) if (!g.became && !g.left && g.name && !out.some((p) => p.id === g.id)) out.push({ id: g.id, name: g.name, me: false, guest: true });
  return out.sort((a, b) => b.me - a.me);
}
const isMe = (p) => who(p) === me();
/** Wie jemand heisst; auch, wer nicht mehr da ist. */
function nameOf(p) {
  const id = who(p), b = book();
  return mates().find((m) => m.id === id)?.name || b.guests.find((g) => g.id === id)?.name || b.expenses.map((e) => e.names.get(p) ?? e.names.get(id)).find(Boolean) || T`Jemand von früher`;
}
const called = (p) => (isMe(p) ? T`Du` : nameOf(p));
const face = (p) => faceIn(home(), who(p), mates().find((m) => m.id === who(p))?.name ?? nameOf(p), 36);

// ---------------------------------------------------------------- was gilt

const rules = () => book().rules;
/** Ob hier jemand jemandem etwas schuldet. Allein ist da niemand. */
const splits = () => rules().splits !== false && mates().length > 1;
const land = () => country().toUpperCase();
const coin = () => rules().coin || money.coinOf(land());
const style = () => money.styleOf(land(), german);
const number = (cents) => money.written(style(), cents), amount = (cents) => money.withCoin(coin(), number(cents));
export { amount };
const agree = (r) => { note(money.noteRules({ ...rules(), ...r })); page.render(); };
/** Wie etwas Neues geteilt wird: wie abgemacht, für alle, die jetzt da sind. */
function usual() {
  const s = rules().split; if (s.way !== 'PARTS') return money.EQUALLY;
  const parts = new Map(mates().map((m) => [m.id, s.parts.get(m.id) ?? 1])); return { way: 'PARTS', parts: [...parts.values()].some((n) => n > 0) ? parts : new Map(), amounts: new Map() };
}
const expenses = () => [...book().expenses, ...own()].sort((a, b) => (a.day !== b.day ? (a.day < b.day ? 1 : -1) : a.id < b.id ? 1 : a.id > b.id ? -1 : 0));
const debts = () => (splits() ? money.settle(money.fold(money.balances(book().expenses, book().payments), who)) : []);
/** Was jemand von einer Ausgabe trägt, als dieselbe Person gezählt. */
const sharesOf = (e) => money.fold(money.shares(e), who);
const inMonth = (m) => book().expenses.filter((e) => e.day.startsWith(m));
const total = (l) => l.reduce((a, e) => a + e.cents, 0);

/** Beginnt mit dem Augenblick: So steht, was zuletzt eingetragen wurde, bei allen zuoberst. */
const newId = () => Date.now().toString(16).padStart(12, '0') + '-' + [...crypto.getRandomValues(new Uint8Array(6))].map((x) => x.toString(16).padStart(2, '0')).join('');
/** Wofür es war: wie beim letzten Mal, sonst nach den Wörtern der App. */
function guess(title) { const t = title.trim().toLowerCase(); return !t ? 'OTHER' : expenses().find((e) => e.title.toLowerCase() === t) ? money.areaOf(expenses().find((e) => e.title.toLowerCase() === t)) : spendArea(title); }
const alone = () => db.get('moneyAlone', false) === true;
function fresh(title, cents, day = isoDay(), areas = new Map([[guess(title), cents]])) {
  const mine = alone(), s = splits();
  return { id: newId(), day, title, cents, by: mine ? MINE : s ? me() : JOINT, among: mine ? [MINE] : mates().map((m) => m.id), split: mine || !s ? money.EQUALLY : usual(), only: [], areas, names: new Map() };
}
/** Zeilen, die nicht alle teilen, zusammen für dieselben. */
function onlySome(lines, all) {
  const by = new Map(); for (const { people: p, cents } of lines) { const some = p.filter((x) => all.has(x)); if (some.length && some.length < all.size) { const k = [...some].sort().join(' '); by.set(k, { people: by.get(k)?.people ?? some, cents: (by.get(k)?.cents ?? 0) + cents }); } }
  return [...by.values()].filter((o) => o.cents);
}

// ---------------------------------------------------------------- eintragen

/** Schreibt eine Ausgabe auf, neu oder geändert. lines: die ihres Kassenzettels, null, wenn sich daran nichts geändert hat. */
function put(e, lines = null) {
  if (!e.cents) return;
  const b = book(), old = expenses().find((x) => x.id === e.id), was = b.lines.get(e.id) ?? [], names = new Map(e.names);
  for (const p of [...e.among, e.by]) { const n = p !== JOINT && p !== MINE && mates().find((m) => m.id === p)?.name; if (n) names.set(p, n); }
  const rest = () => kept().filter((o) => o.id !== e.id);
  if (e.by === MINE) {
    const [key, fields] = money.noteExpense({ ...e, names }); keep([...rest(), { type: 'home', key, ...fields }]);
    if (old && old.by !== MINE) note(money.goneExpense(e.id));
  } else {
    if (old?.by === MINE) keep(rest());
    // Die Währung steht ab der ersten Ausgabe fest: Ein Gerät mit einem anderen Land zeigt sonst Euro.
    note(money.noteExpense({ ...e, names }), money.noteLines(e.id, lines ?? was), ...(!b.rules.coin && !b.expenses.length ? [money.noteRules({ ...b.rules, coin: coin() })] : []));
  }
}
const takeBack = (e) => (e.by === MINE ? keep(kept().filter((o) => o.id !== e.id)) : note(money.goneExpense(e.id)));
function remove(e) { const lines = book().lines.get(e.id) ?? []; takeBack(e); page.render(); page.gone('DELETED', [e.title || amount(e.cents)], null, false, () => { put(e, lines); page.render(); }); }

/** Beide tippen vielleicht auf «Ist bezahlt»: Auf demselben Stand ist das dieselbe Zahlung und zählt einmal. */
async function settling(d, cents) {
  const b = book(), state = [...b.expenses.map((e) => `${e.id} ${e.cents} ${e.by}`).sort(), ...b.payments.map((p) => `${p.id} ${p.cents}`).sort(), `${d.from} ${d.to} ${d.cents} ${cents}`];
  return 's' + [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(state.join('\n')))).slice(0, 12)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
async function paid(d, cents = d.cents) {
  const same = (x) => x.from === d.from && x.to === d.to && x.cents === d.cents, id = home();
  if (cents < 1 || cents > money.MOST || !debts().some(same)) return;
  const p = { id: await settling(d, cents), day: isoDay(), from: d.from, to: d.to, cents }; if (home() !== id || !debts().some(same)) return;
  note(money.notePayment(p)); page.render(); page.gone('PAID', [amount(cents)], null, false, () => { note(money.gonePayment(p.id)); page.render(); });
}
function removePayment(p) { note(money.gonePayment(p.id)); page.render(); page.gone('DELETED', [amount(p.cents)], null, false, () => { note(money.notePayment(p)); page.render(); }); }

// ---------------------------------------------------------------- die Seite

const SIGNS = { FOOD: 'basket', HOUSEHOLD: 'clean', LIVING: 'house', OTHER: 'name' };
const AREA = { FOOD: T`Lebensmittel`, HOUSEHOLD: T`Haushalt`, LIVING: T`Wohnen`, OTHER: T`Anderes¦Ausgaben` };
const thisMonth = () => isoDay().slice(0, 7);
const cap = (s) => s.charAt(0).toLocaleUpperCase(locale) + s.slice(1);
/** «Dezember», und mit dem Jahr, wenn es ein anderes ist. */
const monthName = (m) => cap(new Date(m + '-15T12:00').toLocaleDateString(locale, { month: 'long' })) + (m.slice(0, 4) === isoDay().slice(0, 4) ? '' : ' ' + m.slice(0, 4));
const shortMonth = (m) => cap(new Date(m + '-15T12:00').toLocaleDateString(locale, { month: 'short' }));
const shortDay = (day) => new Date(day + 'T12:00').toLocaleDateString(locale, { day: 'numeric', month: 'numeric', ...(day.slice(0, 4) !== isoDay().slice(0, 4) && { year: 'numeric' }) });
const owes = (d) => (isMe(d.from) ? T`Du schuldest ${nameOf(d.to)}` : isMe(d.to) ? T`${nameOf(d.from)} schuldet dir` : T`${nameOf(d.from)} schuldet ${nameOf(d.to)}`);
const paidBy = (e) => (e.by === MINE ? T`nur für dich` : e.by === JOINT ? splits() && T`gemeinsames Konto` : isMe(e.by) ? T`du hast bezahlt` : T`${nameOf(e.by)} hat bezahlt`);
const gave = (p) => (isMe(p.from) ? T`Du an ${nameOf(p.to)}` : isMe(p.to) ? T`${nameOf(p.from)} an dich` : T`${nameOf(p.from)} an ${nameOf(p.to)}`);
/** Wie viel von etwas. Was sie sagt, steht daneben in Worten. */
function bar(part, over = false) { const i = el('i'); i.style.width = Math.min(1, Math.max(0, part)) * 100 + '%'; return el(over ? 'span.fills.over' : 'span.fills', { 'aria-hidden': 'true' }, i); }

export function view() {
  follow();
  const b = book(), mine = own(), all = [...expenses().map((e) => ({ day: e.day, e })), ...b.payments.map((p) => ({ day: p.day, p }))].sort((x, y) => (x.day < y.day ? 1 : x.day > y.day ? -1 : 0)), none = !all.length, open = debts(), month = thisMonth();
  const input = el('input', { type: 'text', id: 'spent', value: page.typed(), maxLength: 200, 'data-tab': 'shopping money', autocomplete: 'off', enterKeyHint: 'done', placeholder: T`Was hast du ausgegeben?`, 'aria-label': T`Was hast du ausgegeben?`, oninput: () => page.typed(input.value) });
  const add = (e) => { e.preventDefault(); const t = input.value; if (!t.trim()) return; const [what, cents] = money.understood(t); page.typed(input.value = ''); costSheet(fresh(money.titled(what), cents ?? 0)); };
  const months = new Map(); for (const x of all) { const m = x.day.slice(0, 7); months.set(m, [...(months.get(m) ?? []), x]); }
  return [
    el('form.addbox.col.sticky', { onsubmit: add }, el('.add', {}, input, el('button.btn.square', { type: 'submit', 'aria-label': T`Hinzufügen`, onpointerdown: (e) => e.preventDefault() }, icon('plus')),
      uses('RECEIPT') && el('button.btn.square.tint', { 'aria-label': T`Kassenzettel fotografieren`, onclick: page.receipt }, icon('receipt')))),
    none ? nothing('bag', [T`Noch keine Ausgaben`, uses('RECEIPT') ? T`Fotografiere einen Kassenzettel, oder schreib auf, was du ausgegeben hast.` : T`Schreib auf, was du ausgegeben hast.`]) : monthCard(month, b, mine),
    open.length > 0 ? el('button.card.debts', { 'data-key': 'm:debts', onclick: settleSheet }, open.map((d) => el('span.debt', {}, face(isMe(d.from) ? d.to : d.from), el('span', {}, owes(d)), el('b', {}, number(d.cents)))), el('span.does', {}, T`Ausgleichen`))
      : splits() && !none && el('p.row-ok', { 'data-key': 'm:even' }, icon('check'), T`Alles ausgeglichen`),
    mates().length === 1 && b.rules.splits === null && el('button.btn.text', { 'data-key': 'm:alone', onclick: page.settings }, icon('group'), T`Kosten mit jemandem aufteilen`),
    ...[...months].map(([m, l]) => el('section.col.costs', { 'data-key': 'm:' + m }, el('h3', {}, m === month ? T`Ausgaben` : monthName(m)), el('.card', {}, l.map(({ e, p }) => (e ? costRow(e) : paidRow(p)))))),
  ].filter(Boolean);
}
function monthCard(month, b, mine) {
  const spent = total(inMonth(month)), left = b.rules.budget - spent, forMe = total(mine.filter((e) => e.day.startsWith(month)));
  return el('button.card.month', { 'data-key': 'm:month', onclick: () => spentSheet(0) }, el('span.soft.small.over-it', {}, monthName(month), icon('bars')), el('b.sum', {}, amount(spent)),
    b.rules.budget > 0 && [bar(spent / b.rules.budget, left < 0), el(left < 0 ? 'span.red.small' : 'span.soft.small', {}, left >= 0 ? T`Noch ${number(left)} vom Budget` : T`${number(-left)} über dem Budget`)],
    forMe !== 0 && el('span.soft.small', {}, T`Nur für dich: ${number(forMe)}`));
}
const costRow = (e) => el('.row', {}, el('button.grow.cost', { 'data-key': 'c:' + e.id, onclick: () => costSheet(e, e, book().lines.get(e.id) ?? []) }, icon(SIGNS[money.areaOf(e)]),
  el('span', {}, e.title || AREA[money.areaOf(e)], el('small.small.soft', {}, [shortDay(e.day), paidBy(e)].filter(Boolean).join(' · '))), el('b', {}, number(e.cents))));
const paidRow = (p) => el('.row', {}, el('button.grow.cost', { 'data-key': 'p:' + p.id, 'aria-haspopup': 'menu', onclick: (e) => page.menu(e.currentTarget, [['trash', T`Zahlung löschen`, () => removePayment(p)]]) }, icon('swap'),
  el('span', {}, gave(p), el('small.small.soft', {}, `${shortDay(p.day)} · ${T`ausgeglichen`}`)), el('b.soft', {}, number(p.cents))));

// ---------------------------------------------------------------- Bausteine der Dialoge

/** Ein Feld für einen Betrag. Es sagt, wenn keiner darin steht. zero: Nichts ist auch eine Antwort. */
let fields = 0;
function moneyField(label, text, set, { zero = false } = {}) {
  const note = el('p.red.small', { id: 'money-' + ++fields, role: 'alert', hidden: true }, T`Nur ein Betrag, z. B. ${money.typed(style(), 1250)}`), sign = money.COINS[coin()][0];
  const input = el('input', { type: 'text', inputMode: 'decimal', value: text, maxLength: 20, autocomplete: 'off', oninput: () => { say(); set(input.value); } });
  const say = () => { const t = input.value, wrong = t.trim() !== '' && money.read(t) === null && !(zero && /^[0., ]*$/.test(t)); note.hidden = !wrong; if (wrong) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', note.id); } else for (const a of ['aria-invalid', 'aria-describedby']) input.removeAttribute(a); };
  say(); return el('.col.tight', {}, field(`${label} (${sign})`, input), note);
}
/** Eine Auswahl, immer genau eines: [[Kennung, Text, Symbol], …]. */
const one = (label, all, at, set, cls = '.chips') => { const box = el(cls, { role: 'group', 'aria-label': label }, all.map(([k, text, ic]) => el('button', { type: 'button', 'data-k': k, 'aria-pressed': String(k === at), onclick: () => { for (const b of box.children) b.setAttribute('aria-pressed', String(b.dataset.k === k)); set(k); } }, ic && icon(ic), text))); return box; };
const visibility = (now, set) => { const say = el('p.soft.small', { hidden: !now }, T`Bleibt auf diesem Gerät und wird nicht aufgeteilt.`); return [one(T`Für wen sichtbar`, [['all', T`Für alle¦sichtbar`], ['me', T`Nur für mich`]], now ? 'me' : 'all', (k) => { say.hidden = k !== 'me'; set(k === 'me'); }, '.tabs'), say]; };
/** Wer etwas teilt, mindestens jemand. */
const mateChips = (all, chosen, set) => { const box = el('.chips', { role: 'group', 'aria-label': T`Aufteilen auf` }, all.map((p) => el('button', { type: 'button', 'aria-pressed': String(chosen.has(p)), onclick: (e) => {
  if (chosen.has(p)) { if (chosen.size === 1) return; chosen.delete(p); } else chosen.add(p); e.currentTarget.setAttribute('aria-pressed', String(chosen.has(p))); set();
} }, called(p)))); return box; };
/** Wie viele Teile jemand trägt, und was das vom Ganzen ist. */
function partsRows(all, partOf, set) {
  const says = [], show = () => { const sum = all.reduce((a, p) => a + partOf(p), 0); for (const f of says) f(sum); };
  const rows = all.map((p) => {
    const name = called(p), out = el('b', { role: 'status' }), share = el('small.small.soft'), less = el('button.icon', { type: 'button', 'aria-label': T`${name}: weniger` }, icon('minus')), more = el('button.icon', { type: 'button', 'aria-label': T`${name}: mehr` }, icon('plus'));
    says.push((sum) => { const n = partOf(p); out.textContent = n + '×'; share.textContent = sum ? Math.round((100 * n) / sum) + ' %' : '–'; less.disabled = n <= 0; more.disabled = n >= money.MOST_PARTS; });
    const to = (by) => () => { set(p, partOf(p) + by); show(); }; less.addEventListener('click', to(-1)); more.addEventListener('click', to(1));
    return el('.count', {}, el('span', {}, name, share), less, out, more);
  });
  show(); return rows;
}
/** Eine Frage nach einem Betrag über dem, was gerade offen ist. none: was der Knopf heisst, der ihn wegnimmt. */
export function askMoney(title, cents, done, none = '') {
  let text = cents ? money.typed(style(), cents) : '';
  const go = el('button.btn', { type: 'submit' }, T`Speichern`), check = () => { go.disabled = money.read(text) === null; }; check();
  const m = el('dialog.asks', { 'aria-label': title, onclose: () => m.remove(), onclick: (e) => { if (e.target === m) m.close(); } }, el('form.col', { onsubmit: (e) => { e.preventDefault(); const n = money.read(text); if (n === null) return; m.close(); done(n); } },
    el('h2', {}, title), moneyField(T`Betrag`, text, (t) => { text = t; check(); }), el('.btns', {}, go, none && cents ? el('button.btn.line', { onclick: () => { m.close(); done(0); } }, none) : null, el('button.btn.text', { onclick: () => m.close() }, T`Abbrechen`))));
  document.body.append(m); m.showModal(); m.querySelector('input').focus();
}

// ---------------------------------------------------------------- eine Ausgabe

/** Alles zu einer Ausgabe. old: wie sie war, null bei einer neuen. */
function costSheet(start, old = null, billed = []) {
  const id = home(), joint = splits() ? me() : JOINT, given = start.split;
  const f = {
    title: start.title, amount: start.cents ? money.typed(style(), start.cents) : '', day: start.day, alone: start.by === MINE, by: start.by === MINE ? joint : start.by === JOINT ? JOINT : who(start.by), way: given.way, chosen: null,
    lines: billed.map((l) => ({ ...l, people: [...new Set(l.people.map(who))] })), touched: false,
  };
  /** Wer daran beteiligt war, wird auch gefragt, wenn er nicht mehr da ist. */
  const all = [...new Set([...mates().map((m) => m.id), ...(old && old.by !== MINE ? [...start.among.map(who), who(start.by)] : [])])].filter((p) => p !== JOINT && p !== MINE);
  const among = new Set(start.among.map(who).filter((p) => all.includes(p))); if (!among.size) for (const m of mates()) among.add(m.id);
  const parts = new Map(given.way === 'PARTS' ? start.among.map((p) => [who(p), given.parts.size ? given.parts.get(p) ?? 1 : 1]) : rules().split.parts), amounts = new Map([...given.amounts].map(([p, c]) => [who(p), c ? money.typed(style(), c) : '']));
  const only = start.only.map((o) => ({ ...o, people: [...new Set(o.people.map(who))] })), guesses = !old && !billed.length, partOf = (p) => parts.get(p) ?? 1, inIt = () => all.filter((p) => among.has(p));
  const cents = () => money.read(f.amount), area = () => f.chosen ?? (guesses ? guess(f.title) : money.areaOf(start));
  const given_ = (p) => { const t = amounts.get(p) ?? ''; if (/^[0., ]*$/.test(t)) return 0; const n = money.read(t); return n > 0 ? n : null; };
  const rest = () => { const c = cents(); return c === null ? null : c - inIt().filter((p) => p !== f.by).reduce((a, p) => a + (given_(p) ?? 0), 0); };
  const exceptions = () => (f.lines.length ? onlySome(f.lines, among) : only);
  /** Wie sie dastünde; null, solange etwas fehlt. */
  const result = () => {
    const c = cents(); if (c === null || !c) return null;
    const a = area(), areas = f.chosen || guesses ? new Map([[a, c]]) : c === start.cents ? start.areas : new Map([...start.areas, [a, (start.areas.get(a) ?? 0) + c - start.cents]].filter(([, n]) => n));
    const base = { id: start.id, day: f.day, title: money.titled(f.title), cents: c, by: MINE, among: [MINE], split: money.EQUALLY, only: [], areas, names: old?.names ?? new Map() };
    if (f.alone) return base;
    const some = inIt(); if (f.by === JOINT) return { ...base, by: JOINT, among: some.length ? some : [me()] };
    if (!some.length) return null;
    let split = money.EQUALLY;
    if (f.way === 'PARTS') { const p = new Map(some.map((x) => [x, partOf(x)])); if ([...p.values()].every((n) => !n)) return null; split = { way: 'PARTS', parts: p, amounts: new Map() }; }
    if (f.way === 'AMOUNTS') {
      const m = new Map(some.filter((p) => p !== f.by).map((p) => [p, given_(p)])); if ([...m.values()].includes(null)) return null;
      // Mehr als ausgegeben wurde, lässt sich nicht verteilen; hat jemand bezahlt, der nichts davon hat, muss alles verteilt sein.
      const over = c - [...m.values()].reduce((x, y) => x + y, 0); if (over < 0 || (!some.includes(f.by) && over)) return null; split = { way: 'AMOUNTS', parts: new Map(), amounts: m };
    }
    return { ...base, by: f.by, among: some, split, only: f.way === 'AMOUNTS' ? [] : exceptions().map((o) => ({ ...o, people: o.people.filter((p) => some.includes(p)) })).filter((o) => o.people.length && o.people.length < some.length) };
  };
  const says = el('.col'), more = el('.col'), rows = el('.col.tight'), kinds = el('.chips', { role: 'group', 'aria-label': T`Bereich` }), save = el('button.btn', { type: 'submit' }, old ? T`Speichern` : T`Eintragen`);
  const kindsNow = () => { const a = area(); kinds.replaceChildren(...AREAS.map((k) => el('button', { type: 'button', 'data-k': k, 'aria-pressed': String(k === a), onclick: (e) => { f.chosen = k; for (const b of kinds.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, icon(SIGNS[k]), AREA[k]))); };
  const check = () => {
    const e = result(), over = rest(); save.disabled = !e;
    says.replaceChildren(...[f.alone || f.by === JOINT ? null
      : e ? el('.card.shares', {}, [...sharesOf(e)].map(([p, c]) => el('.line-of', {}, el('span', {}, isMe(p) ? T`Dein Teil` : nameOf(p)), el('b', {}, number(c)))))
        : f.way === 'AMOUNTS' && over ? el('p.red', {}, over < 0 ? T`${number(-over)} zu viel verteilt` : T`Noch ${number(over)} zu verteilen`) : null].filter(Boolean));
  };
  /** Was davon abhängt, wer bezahlt hat und wie geteilt wird. */
  const draw = () => {
    const split = f.by !== JOINT;
    more.hidden = f.alone; more.replaceChildren(...[el('h3', {}, T`Bezahlt von`),
      one(T`Bezahlt von`, [...all.map((p) => [p, called(p)]), ...(rules().joint || f.by === JOINT ? [[JOINT, T`Gemeinsames Konto`, 'house']] : [])], f.by, (k) => { f.by = k; draw(); }),
      !split && el('p.soft', {}, T`Niemand schuldet etwas.`),
      split && [el('h3', {}, T`Aufteilen auf`), mateChips(all, among, draw), one(T`Aufteilen`, [['EQUAL', T`Gleich¦aufteilen`], ['PARTS', T`Anteile`], ['AMOUNTS', T`Beträge`]], f.way, (k) => { f.way = k; draw(); }, '.tabs'),
        f.way === 'PARTS' && partsRows(inIt(), partOf, (p, n) => { parts.set(p, n); check(); }),
        f.way === 'AMOUNTS' && inIt().filter((p) => p !== f.by).map((p) => moneyField(called(p), amounts.get(p) ?? '', (t) => { amounts.set(p, t); check(); }, { zero: true })),
        !f.lines.length && f.way !== 'AMOUNTS' && only.map((o) => el('p.soft.small', {}, T`${number(o.cents)} davon nur für: ${o.people.map(called).join(', ')}`))]].flat(4).filter(Boolean));
    const some = f.alone || !split || f.way === 'AMOUNTS' || !splits() ? null : inIt();
    rows.replaceChildren(...f.lines.map((l) => el('.line-of.billed', {}, el('span', {}, l.name), some?.length > 1 && forWhom(l.name, l.people, some, (p) => { f.touched = true; l.people = p; draw(); }), el('b', {}, l.cents ? number(l.cents) : '–'))));
    check();
  };
  const day = el('input', { type: 'date', value: f.day, oninput: () => { if (day.value) f.day = day.value; } }), name = el('input', { type: 'text', value: f.title, maxLength: money.LONGEST_TITLE, enterKeyHint: 'next', oninput: () => { f.title = name.value; if (guesses && !f.chosen) kindsNow(); check(); } });
  const who_ = splits() || (old && old.by !== MINE && old.by !== JOINT);
  kindsNow();
  page.form(old ? T`Ausgabe` : T`Neue Ausgabe`, el('form.col', { onsubmit: (e) => { e.preventDefault(); const r = result(); if (!r || home() !== id) return; page.closeSheet(); put(r, f.touched ? f.lines : old ? null : f.lines); page.render(); } },
    field(T`Wofür`, name), moneyField(T`Betrag`, f.amount, (t) => { f.amount = t; check(); }), field(T`Wann bezahlt`, day), el('h3', {}, T`Bereich`), kinds,
    who_ && [el('h3', {}, T`Für wen sichtbar`), ...visibility(f.alone, (on) => { f.alone = on; draw(); }), more, says], f.lines.length > 0 && el('h3', {}, T`Einzelne Artikel`), rows,
    save, old && el('button.btn.danger', { onclick: () => { page.closeSheet(); remove(old); } }, icon('trash'), T`Ausgabe löschen`)));
  draw(); if (!old) { const first = $('sheet').querySelectorAll('form input')[f.title ? 1 : 0]; if (!(f.title && f.amount)) first?.focus(); }
}
const whomText = (some, all) => (!some.length || some.length === all.length ? T`Für alle` : T`Nur ${some.map(called).join(', ')}`);
/** Ein Knopf, der sagt, für wen etwas ist, und ein Menü, das es ändert. */
function forWhom(what, chosen, all, set) {
  const now = all.filter((p) => chosen.includes(p)), label = whomText(now, all);
  return el('button.btn.text.whom', { type: 'button', 'aria-label': `${what}: ${label}`, 'aria-haspopup': 'menu', onclick: (e) => page.menu(e.currentTarget, all.map((p) => { const some = now.length ? now : all, on = some.includes(p); return ['person', called(p), () => { const to = on ? some.filter((x) => x !== p) : [...some, p]; if (to.length) set(to.length === all.length ? [] : to); }, on]; })) }, label);
}

// ---------------------------------------------------------------- ausgleichen und auswerten

function settleSheet() {
  const box = el('.col'), draw = () => { const all = debts(); box.replaceChildren(...(all.length ? all.map((d) => el('.card.settles', {}, el('.from-to', {}, face(d.from), icon('next'), face(d.to), el('b', {}, number(d.cents))), el('p', {}, `${owes(d)} ${amount(d.cents)}`),
    el('.btns', {}, el('button.btn.tint', { 'aria-label': `${owes(d)} ${amount(d.cents)}: ${T`Ist bezahlt`}`, onclick: (e) => { e.currentTarget.disabled = true; paid(d).then(done); } }, T`Ist bezahlt`), el('button.btn.text', { 'aria-label': `${owes(d)} ${amount(d.cents)}: ${T`Anderer Betrag`}`, onclick: () => askMoney(owes(d), d.cents, (n) => { if (n > 0) paid(d, n).then(done); }) }, T`Anderer Betrag`)))) : [el('p.row-ok', {}, icon('check'), T`Alles ausgeglichen`)])); };
  const done = () => { if (!box.isConnected) return; if (debts().length) draw(); else page.closeSheet(); };
  draw(); page.sheet(T`Ausgleichen`, box, el('p.soft.small', {}, sync.me(home()) ? T`Die App überweist nichts. Alle im Haushalt sehen, dass bezahlt wurde.` : T`Die App überweist nichts, sie merkt sich nur, was bezahlt ist.`));
}
const MONTHS = 6, MOST_NAMES = 8;
/** Die letzten Monate nebeneinander, und wofür der gewählte draufging. */
function spentSheet(back) {
  const now = thisMonth(), at = (n) => { const d = new Date(now + '-15T12:00'); d.setMonth(d.getMonth() - n); return isoDay(d).slice(0, 7); }, months = Array.from({ length: MONTHS }, (_, i) => at(MONTHS - 1 - i)), sums = new Map(months.map((m) => [m, total(inMonth(m))])), most = Math.max(1, ...sums.values());
  const body = el('.col', { 'aria-live': 'polite' }), chart = el('.card.months', { role: 'group', 'aria-label': T`Auswertung` }, months.map((m) => { const i = el('i'); i.style.height = Math.max(2, (96 * Math.max(0, sums.get(m))) / most) + 'px';
    return el('button', { 'data-m': m, 'aria-label': `${monthName(m)}: ${amount(sums.get(m))}`, onclick: () => draw(m) }, el('span.small', {}, String(Math.round(sums.get(m) / 100))), i, el('span.small', {}, shortMonth(m))); }));
  const parts = (title, l) => { const some = l.filter(([, c]) => c).sort(([, a], [, b]) => b - a); if (!some.length) return null; const top = Math.max(1, ...some.map(([, c]) => c)); return [el('h3', {}, title), el('.card.parts', {}, some.map(([n, c]) => el('div', {}, el('.line-of', {}, el('span', {}, n), el('b', {}, number(c))), bar(c / top))))]; };
  const draw = (m) => {
    for (const b of chart.children) b.setAttribute('aria-pressed', String(b.dataset.m === m));
    const all = inMonth(m), names = new Map(); for (const e of all) { const k = e.title.toLowerCase(), x = names.get(k) ?? [e.title || T`Ohne Namen`, 0]; x[1] += e.cents; names.set(k, x); }
    const l = [...names.values()].sort(([, a], [, b]) => b - a), others = l.slice(MOST_NAMES).reduce((a, [, c]) => a + c, 0);
    body.replaceChildren(...[el('.line-of', {}, el('h3', {}, monthName(m)), el('b', {}, amount(total(all)))),
      splits() && all.some((e) => e.by !== JOINT) && el('p.soft', {}, T`Dein Teil: ${number(all.reduce((a, e) => a + (sharesOf(e).get(me()) ?? 0), 0))}`),
      !all.length && el('p.soft', {}, T`Keine Ausgaben in diesem Monat`),
      parts(T`Nach Bereich`, AREAS.map((a) => [AREA[a], all.reduce((s, e) => s + money.inArea(e, a), 0)])),
      parts(T`Nach Laden und Zweck`, [...l.slice(0, MOST_NAMES), [T`Weitere`, others]])].flat(2).filter(Boolean));
  };
  draw(at(back)); page.sheet(T`Auswertung`, chart, body);
}

// ---------------------------------------------------------------- Einstellungen

const COIN = { CHF: T`Schweizer Franken`, EUR: T`Euro`, GBP: T`Britische Pfund`, USD: T`US-Dollar`, CAD: T`Kanadische Dollar`, AUD: T`Australische Dollar`, SEK: T`Schwedische Kronen`, NOK: T`Norwegische Kronen`, DKK: T`Dänische Kronen`, PLN: T`Polnische Zloty`, CZK: T`Tschechische Kronen` };
/** Was auf der Zeile der Einstellungen steht. */
export const brief = () => [!splits() ? T`Nur Übersicht` : rules().split.way === 'PARTS' ? T`Nach Anteilen aufteilen` : T`Gleich aufteilen`, rules().budget > 0 && T`${amount(rules().budget)} pro Monat`].filter(Boolean).join(' · ');
/** Die Karte in den Einstellungen. toggle(Text, an, setzen, Satz darunter) baut einen Schalter, redraw zeichnet sie neu. */
export function settings(toggle, redraw) {
  follow();
  const r = rules(), all = mates(), again = (x) => { agree(x); redraw(); };
  const guest = (p, how) => { note(money.noteGuest({ ...book().guests.find((g) => g.id === p), ...how })); page.render(); redraw(); };
  const row = (m) => el('.row.mate', {}, face(m.id), el('span.grow', {}, called(m.id), m.guest && el('small.small.soft', {}, T`ohne App`)), m.guest && el('button.icon', { 'aria-label': T`Mehr zu ${m.name}¦Person`, 'aria-haspopup': 'menu', onclick: (e) => page.menu(e.currentTarget, [
    ['edit', T`Name ändern`, () => askName(T`Name ändern`, m.name, (n) => guest(m.id, { name: n }))],
    mates().some((x) => !x.guest && !x.me) && ['person', T`Hat jetzt die App`, () => joins(m, (to) => guest(m.id, { became: to }))],
    ['close', T`Teilt nicht mehr mit`, () => { guest(m.id, { left: true }); page.gone('LEFT', [m.name], null, false, () => guest(m.id, { left: false })); }]]) }, icon('more')));
  const ids = all.map((m) => m.id), split = r.split;
  return [
    el('h3', {}, T`Wer sich die Kosten teilt`), el('.card', {}, all.map(row)), el('button.btn.tint', { onclick: () => askName(T`Person hinzufügen`, '', (n) => { note(money.noteGuest({ id: newId(), name: n, became: '', left: false })); page.render(); redraw(); }) }, icon('plus'), T`Person ohne App hinzufügen`),
    all.length > 1 && [el('h3', {}, T`Aufteilen`), toggle(T`Kosten aufteilen`, splits(), (on) => again({ splits: on }), T`Aus: nur Übersicht, niemand schuldet etwas.`),
      splits() && [one(T`Aufteilen`, [['EQUAL', T`Gleich¦aufteilen`], ['PARTS', T`Anteile`]], split.way, (k) => { if (k !== split.way) again({ split: { ...split, way: k, parts: split.parts } }); }, '.tabs'),
        split.way === 'PARTS' && partsRows(ids, (p) => rules().split.parts.get(p) ?? 1, (p, n) => { const parts = new Map([...ids.map((x) => [x, rules().split.parts.get(x) ?? 1]), [p, n]]); if ([...parts.values()].some((x) => x > 0)) agree({ split: { way: 'PARTS', parts, amounts: new Map() } }); }),
        el('p.soft.small', {}, T`Gilt für neue Ausgaben. Bei jeder einzelnen kannst du es ändern.`),
        toggle(T`Gemeinsames Konto`, r.joint, (on) => again({ joint: on }), T`Wählbar unter «Bezahlt von». Dann schuldet niemand etwas.`)]],
    el('h3', {}, T`Budget und Währung`), el('.card', {}, el('.row', {}, el('button.grow', { onclick: () => askMoney(T`Budget pro Monat`, r.budget, (n) => { if (n >= 0) again({ budget: n }); }, T`Kein Budget`) }, el('span', {}, T`Budget pro Monat`), el('span.amount', {}, r.budget ? amount(r.budget) : T`Keines`)))),
    field(T`Währung`, el('select', { onchange: (e) => again({ coin: e.target.value }) }, Object.keys(money.COINS).map((k) => el('option', { value: k, selected: k === coin() }, COIN[k])))), el('p.soft.small', {}, T`Beträge werden nicht umgerechnet.`),
    el('h3', {}, T`Neue Ausgaben auf diesem Gerät`), ...visibility(alone(), (on) => db.set('moneyAlone', on)),
    uses('RECEIPT') && toggle(T`Kassenzettel übernehmen`, fromReceipts(), (on) => { db.set('moneyReceipts', on); }, T`Was auf dem Zettel steht, kommt auch in die Haushaltskasse.`),
  ].flat(3).filter(Boolean);
}
/** Eine Frage nach einem Namen über dem, was gerade offen ist. */
function askName(title, was, done) {
  const input = el('input', { type: 'text', value: was, maxLength: 30, autocomplete: 'off', autocapitalize: 'words', oninput: () => { go.disabled = !input.value.trim(); } }), go = el('button.btn', { type: 'submit', disabled: !was }, T`Speichern`);
  const m = el('dialog.asks', { 'aria-label': title, onclose: () => m.remove(), onclick: (e) => { if (e.target === m) m.close(); } }, el('form.col', { onsubmit: (e) => { e.preventDefault(); const n = short(input.value); if (!n) return; m.close(); done(n); } }, el('h2', {}, title), field(T`Name`, input), el('.btns', {}, go, el('button.btn.text', { onclick: () => m.close() }, T`Abbrechen`))));
  document.body.append(m); m.showModal(); input.focus();
}
/** Wer von denen mit der App jemand ist, der bisher ohne sie dabei war. */
function joins(p, done) {
  const m = el('dialog.asks', { 'aria-label': T`Wer ist ${p.name} in der App?`, onclose: () => m.remove(), onclick: (e) => { if (e.target === m) m.close(); } }, el('.col', {}, el('h2', {}, T`Wer ist ${p.name} in der App?`), mates().filter((x) => !x.guest && !x.me).map((x) => el('button.btn.tint', { onclick: () => { m.close(); done(x.id); } }, x.name)), el('button.btn.text', { onclick: () => m.close() }, T`Abbrechen`)));
  document.body.append(m); m.showModal();
}

// ---------------------------------------------------------------- vom Kassenzettel

const fromReceipts = () => db.get('moneyReceipts', true) !== false;
/** Was ein Zettel über Geld sagt, aus allen seinen Fotos: {total, extra, shop, by, typed: von Hand berichtigt, wanted: ob es in die Kasse soll, null wie immer, id}. */
export const till = () => ({ total: null, extra: 0, shop: null, by: me(), typed: null, wanted: null, id: newId() });
/** Ein langer Zettel braucht mehrere Fotos: Das Total steht auf dem letzten, Rabatte auf allen. told: Davon steht schon so viel bei den Dingen. */
export function more(t, bill, told) { t.total = bill.total ?? t.total; t.extra += bill.extra - told; t.shop ??= bill.shop ?? null; }
const sumOf = (t, rows) => rows.reduce((a, r) => a + r.cents, 0) + t.extra, isHere = (e) => expenses().some((x) => x.cents === e.cents && x.day === e.day && x.title === e.title);
/** Ein Zettel als Ausgabe; null, wenn nichts bezahlt wurde. */
function cost(t, rows, days) {
  const cents = t.typed ?? t.total ?? sumOf(t, rows); if (!cents || Math.abs(cents) > money.MOST) return null;
  const today = isoDay(), day = days.filter((d) => d <= today).sort().at(-1) ?? today, food = total(rows.filter((r) => r.food)), things = total(rows.filter((r) => !r.food)), rest = cents - food - things;
  // Rabatte, Pfand und was nicht lesbar war, gehört zu dem, wovon es am meisten gibt.
  const areas = new Map([['FOOD', things > food ? food : food + rest], ['HOUSEHOLD', things > food ? things + rest : things]].filter(([, c]) => c)), e = { ...fresh(t.shop ?? T`Einkauf`, cents, day, areas), id: t.id };
  if (e.by === MINE || e.by === JOINT) return e;
  const all = new Set(mates().map((m) => m.id)); return { ...e, by: t.by === JOINT || all.has(t.by) ? t.by : me(), only: onlySome(rows, all) };
}
/** Was vom Zettel in die Kasse kommt, oder null. */
const taken = (t, rows, days) => { const e = t && uses('MONEY') ? cost(t, rows, days) : null; return e && (t.wanted ?? (fromReceipts() && !isHere(e))) ? e : null; };
/** Der Teil der Durchsicht, der vom Geld handelt: {cost: die Ausgabe oder null, rows(i): was zu einer Zeile dazukommt, extra: Rabatte, box}. again zeichnet neu. */
export function onReceipt(t, rows, days, again) {
  const draft = t && uses('MONEY') ? cost(t, rows, days) : null, e = taken(t, rows, days); if (!draft) return { cost: null, line: () => null, extra: null, box: null };
  const all = e && splits() && e.by !== JOINT && e.by !== MINE ? mates().map((m) => m.id) : null, off = t.typed === null && t.total !== null ? t.total - sumOf(t, rows) : null;
  const payer = () => page.menu($('sheet').querySelector('.payer'), [...mates().map((m) => ['person', called(m.id), () => { t.by = m.id; t.wanted = true; again(); }, e.by === m.id]), ['house', T`Gemeinsames Konto`, () => { t.by = JOINT; t.wanted = true; again(); }, e.by === JOINT]]);
  return {
    cost: e,
    line: (r) => e && [all?.length > 1 && forWhom(r.name, r.people, all, (p) => { r.people = p; again(); }), el('button.btn.text.price', { 'aria-label': `${T`Preis`} ${r.name}`, onclick: () => askMoney(r.name, r.cents, (n) => { r.cents = n; again(); }) }, r.cents ? number(r.cents) : T`Preis?`)],
    extra: e && t.extra ? el('.line-of.billed', {}, el('span', {}, T`Rabatt und Pfand`), el('b', {}, number(t.extra))) : null,
    box: el('.card.till', {}, el('button.switch', { type: 'button', role: 'switch', 'aria-checked': String(!!e), onclick: () => { t.wanted = !e; again(); } }, el('span.grow', {}, el('b', {}, T`In die Haushaltskasse`), el('small.small.soft', {}, isHere(draft) ? T`Dieser Einkauf ist schon eingetragen.` : off === 0 ? T`Die Preise ergeben das Total auf dem Zettel.` : off !== null ? T`${number(off)} vom Total auf dem Zettel ist keinem Artikel zugeordnet.` : t.typed !== null ? T`Betrag von dir geändert.` : T`Kein Total gelesen, das ist die Summe der Preise.`)), el('i.knob')),
      e && el('.line-of.pays', {}, splits() && e.by !== MINE ? el('button.btn.text.payer', { 'aria-haspopup': 'menu', onclick: payer }, e.by === JOINT ? T`Vom gemeinsamen Konto bezahlt` : isMe(e.by) ? T`Du hast bezahlt` : T`${nameOf(e.by)} hat bezahlt¦Kassenzettel`, icon('down')) : el('span', {}, e.by === MINE ? T`Nur für dich` : ''), el('button.btn.text.price', { 'aria-label': `${T`Bezahlt`} ${amount(e.cents)}`, onclick: () => askMoney(T`Bezahlt`, e.cents, (n) => { t.typed = n; again(); }) }, amount(e.cents)))),
  };
}
/** Trägt einen Zettel ein und gibt zurück, was es ungeschehen macht. */
export function bring(e, rows) { put(e, rows.filter((r) => r.cents).map((r) => ({ name: r.name, cents: r.cents, people: e.by === MINE || e.by === JOINT ? [] : r.people }))); return () => takeBack(e); }
