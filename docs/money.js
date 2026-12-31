// Haushaltskasse: was ausgegeben wurde, wie gross der Teil von wem ist, und wer wem etwas schuldet (wie Money.kt der App, und auf den Rappen gleich).
// Jeder Betrag ist eine ganze Zahl von Rappen. Nichts wird geteilt, ohne zu sagen, wer bekommt, was übrig bleibt: Alle Teile zusammen sind immer genau das, was bezahlt wurde, auf jedem Gerät.
import { short } from './group.js';

export const AREAS = ['FOOD', 'HOUSEHOLD', 'LIVING', 'OTHER'];
export const WAYS = ['EQUAL', 'PARTS', 'AMOUNTS'];
/** Vom gemeinsamen Konto bezahlt: Niemand schuldet etwas. MINE: nur für sich selbst; das verlässt dieses Gerät nie. */
export const JOINT = 'joint', MINE = 'mine';
/** Mehr gibt niemand auf einmal aus: Was andere schicken, kann alles sagen, und Summen dürfen nicht überlaufen. */
export const MOST = 10000000, MOST_PARTS = 99, LONGEST_TITLE = 60;

/** Eine Ausgabe: {id, day, title, cents, by, among: [Personen], split, only: [{people, cents}], areas: Map von AREAS zu Rappen, names: Map von Personen zu Namen}. split: {way, parts: Map, amounts: Map}. */
export const EQUALLY = { way: 'EQUAL', parts: new Map(), amounts: new Map() };
const partOf = (split, p) => (split.way === 'PARTS' ? split.parts.get(p) ?? 1 : 1);
const sum = (l) => l.reduce((a, b) => a + b, 0);
/** Was zu einem Bereich gehört. Wozu nichts dasteht, ist anderes. */
export const inArea = (e, area) => (e.areas.get(area) ?? 0) + (area === 'OTHER' ? e.cents - sum([...e.areas.values()]) : 0);
/** Der Bereich, zu dem das meiste davon gehört. */
export const areaOf = (e) => AREAS.reduce((a, b) => (inArea(e, b) > inArea(e, a) ? b : a));

// ---------------------------------------------------------------- rechnen

/** Teilt cents nach Gewichten. Was übrig bleibt, geht reihum, je einen Rappen, und beginnt dort, wo turn es sagt: Immer beim Ersten zahlte jedes Mal dieselbe Person. Die Reihenfolge ist die der Kennungen, die alle Geräte kennen. */
export function cut(cents, weights, turn = 0) {
  const people = [...weights].filter(([, w]) => w > 0).map(([p]) => p).sort(); if (!people.length) return new Map();
  const all = sum(people.map((p) => weights.get(p))), sign = cents < 0 ? -1 : 1, whole = cents * sign, out = new Map(people.map((p) => [p, Math.floor((whole * weights.get(p)) / all)]));
  const left = whole - sum([...out.values()]);
  for (let k = 0; k < left; k++) { const p = people[(turn + k) % people.length]; out.set(p, out.get(p) + 1); }
  return sign < 0 ? new Map([...out].map(([p, c]) => [p, c ? -c : 0])) : out;
}
const turnOf = (id) => { let a = 0; for (let i = 0; i < id.length; i++) a = (a * 31 + id.charCodeAt(i)) % 10007; return a; };

/** Wessen Teil einer Ausgabe wie gross ist. Zusammen sind sie, was bezahlt wurde. */
export function shares(e) {
  const among = [...new Set(e.among)], out = new Map(among.map((p) => [p, 0])); if (!among.length) return out;
  const add = (cents, people, turn) => {
    // Was nur für Leute ist, die sonst keinen Teil haben, ist trotzdem für sie alle.
    let w = new Map(people.map((p) => [p, partOf(e.split, p)])); if (![...w.values()].some((x) => x > 0)) w = new Map(people.map((p) => [p, 1]));
    for (const [p, c] of cut(cents, w, turn)) out.set(p, out.get(p) + c);
  };
  const turn = turnOf(e.id);
  if (e.split.way === 'AMOUNTS') {
    // Die Beträge sagen alles: Wer einen festen zahlt, zahlt nicht auch noch das Bier.
    for (const p of among) if (p !== e.by) out.set(p, e.split.amounts.get(p) ?? 0);
    const rest = e.cents - sum([...out.values()]); if (out.has(e.by)) out.set(e.by, rest); else add(rest, among, turn);
    return out;
  }
  const own = new Map();
  for (const o of e.only) { let l = [...new Set(o.people)].filter((p) => out.has(p)).sort(); if (!l.length) l = [...among].sort(); const k = l.join(' '); own.set(k, { people: l, cents: (own.get(k)?.cents ?? 0) + o.cents }); }
  let n = 0; for (const { people, cents } of own.values()) add(cents, people, turn + n++);
  add(e.cents - sum(e.only.map((o) => o.cents)), among, turn + n);
  return out;
}
const nonzero = (m) => new Map([...m].filter(([, c]) => c !== 0));
/** Was alle über ihren Teil hinaus bezahlt haben; unter 0 ist, wer etwas schuldet. Zusammen ist es immer 0. */
export function balances(expenses, payments) {
  const out = new Map(), add = (p, c) => out.set(p, (out.get(p) ?? 0) + c);
  for (const e of expenses) {
    if (e.by === JOINT) continue;
    const s = shares(e); if (!s.size) continue;
    add(e.by, e.cents); for (const [p, c] of s) add(p, -c);
  }
  for (const p of payments) if (p.from !== p.to) { add(p.from, p.cents); add(p.to, -p.cents); }
  return nonzero(out);
}
/** Wer sich als dieselbe Person herausstellt, zählt als eine. */
export function fold(all, who) { const out = new Map(); for (const [p, c] of all) out.set(who(p), (out.get(who(p)) ?? 0) + c); return nonzero(out); }
/** Wer wem wie viel geben soll, mit wenigen Zahlungen: [{from, to, cents}]. */
export function settle(all) {
  const open = new Map([...nonzero(all)].sort(([a], [b]) => (a < b ? -1 : 1))), out = [];
  const pay = (from, to, cents) => { out.push({ from, to, cents }); for (const [p, c] of [[from, cents], [to, -cents]]) { const n = open.get(p) + c; if (n) open.set(p, n); else open.delete(p); } };
  // Wer mit jemandem genau aufgeht, braucht niemand anderen.
  for (const from of [...open.keys()]) { const c = open.get(from); if (c < 0) { const to = [...open.keys()].find((p) => open.get(p) === -c); if (to !== undefined) pay(from, to, -c); } }
  for (;;) {
    let from = null, to = null; for (const [p, c] of open) { if (from === null || c < open.get(from)) from = p; if (to === null || c > open.get(to)) to = p; }
    if (from === null || open.get(from) >= 0 || open.get(to) <= 0) return out;
    pay(from, to, Math.min(-open.get(from), open.get(to)));
  }
}

// ---------------------------------------------------------------- was jemand tippt

const NAMES = 'franken|francs?|franchi|francos|euros?|eur|chf|sfr\\.?|fr\\.?|gbp|usd|cad|aud|sek|nok|dkk|pln|czk|kr\\.?|zł|kč|[€£$]';
const FIRST = new RegExp(`^(?:${NAMES})(?!\\p{L})`, 'iu'), LAST = new RegExp(`(^|[^\\p{L}])(?:${NAMES})$`, 'iu');
/** Ohne die Währung davor oder dahinter. */
const bareOf = (t) => t.replace(FIRST, '').replace(LAST, '$1');
/** Ein Betrag in Rappen: «47.80», «47,8», «1'234.50», «CHF 12.–». null, wenn es keiner ist, nichts oder mehr, als jemand ausgibt. */
export function read(text) {
  const t = bareOf(text.slice(0, 40).replace(/\s/g, '').replace(/\u2212/g, '-')), minus = t.startsWith('-'), n = minus ? t.slice(1) : t;
  if (!/^[0-9]+(?:[.,'’][0-9]+)*(?:[.,](?:[-–—]+)?)?$/.test(n)) return null;
  const bare = n.replace(/[-–—.,]+$/, ''), at = Math.max(bare.lastIndexOf('.'), bare.lastIndexOf(','));
  // Drei Ziffern dahinter: 1.234 ist mehr als tausend, denn niemand schreibt Zehntelrappen. Zweimal dasselbe Zeichen trennt auch keine Rappen ab.
  const dot = at < 0 || bare.length - at - 1 > 2 || bare.split(bare[at]).length > 2 ? -1 : at, whole = (dot < 0 ? bare : bare.slice(0, dot)).replace(/[^0-9]/g, '');
  if ((dot < 0 && at >= 0 && bare.length - at - 1 !== 3) || whole.length > 9) return null;
  const all = Number(whole || 0) * 100 + (dot < 0 ? 0 : Number(bare.slice(dot + 1).padEnd(2, '0')));
  return all !== 0 && all <= MOST ? (minus ? -all : all) : null;
}
/** «Internet 45», «CHF 12.50 Putzmittel»: [was es war, was es kostete oder null]. Was Rappen oder eine Währung bei sich hat, geht «2» und «4» vor. */
export function understood(text) {
  const words = text.slice(0, 200).trim().split(/\s+/).filter(Boolean), isSign = (w) => w !== undefined && bareOf(w) === '';
  const sure = (i) => bareOf(words[i]) !== words[i] || /[.,]/.test(words[i]) || isSign(words[i - 1]) || isSign(words[i + 1]);
  const found = [...words.keys()].filter((i) => !isSign(words[i]) && read(words[i]) !== null), at = found.filter(sure).pop() ?? found.pop(); if (at === undefined) return [words.join(' '), null];
  return [words.filter((w, i) => i !== at && !((i === at - 1 || i === at + 1) && isSign(w))).join(' ').replace(/^[ :\-=]+|[ :\-=]+$/g, ''), read(words[at])];
}

// ---------------------------------------------------------------- wie man es schreibt

/** Was Beträge sind: {Zeichen, ob es dahinter steht}. Umgerechnet wird nie. */
export const COINS = { CHF: ['CHF'], EUR: ['€', true], GBP: ['£'], USD: ['$'], CAD: ['$'], AUD: ['$'], SEK: ['kr', true], NOK: ['kr', true], DKK: ['kr', true], PLN: ['zł', true], CZK: ['Kč', true] };
const LESS = '\u2212';
export const coinOf = (country) => ({ CH: 'CHF', GB: 'GBP', US: 'USD', CA: 'CAD', AU: 'AUD' })[country] ?? 'EUR';
export const withCoin = (coin, number) => { const [sign, behind] = COINS[coin]; return behind ? `${number}\u00a0${sign}` : sign.length > 1 ? `${sign}\u00a0${number}` : number.startsWith(LESS) ? LESS + sign + number.slice(1) : sign + number; };
/** [Komma, Tausender], wie man es in einem Land schreibt: 1’234.50 in der Schweiz, 1.234,50 in Deutschland. */
export const styleOf = (country, german) => ({ CH: ['.', '’'], GB: ['.', ','], US: ['.', ','], CA: ['.', ','], AU: ['.', ','], FR: [',', '\u202f'], BE: [',', '\u202f'], INTL: german ? [',', '.'] : ['.', ','] })[country] ?? [',', '.'];
const two = (n) => String(n % 100).padStart(2, '0');
export const written = ([point, thousands], cents) => { const a = Math.abs(cents); return (cents < 0 ? LESS : '') + String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+$)/g, thousands) + point + two(a); };
/** Wie es jemand tippen würde, für ein Feld. */
export const typed = ([point], cents) => { const a = Math.abs(cents); return (cents < 0 ? '-' : '') + Math.floor(a / 100) + point + two(a); };

// ---------------------------------------------------------------- Einträge im Haushalt

const COST = 'cost|', PAID = 'paid|', BILL = 'bill|', WITH = 'with|', RULES = 'money';
/** So lang (Bytes) darf ein Kassenzettel werden: Ein zu grosser Eintrag bliebe auf diesem Gerät. */
const LONGEST_BILL = 3000, MOST_LINES = 200, MOST_PEOPLE = 40, LONGEST_ID = 64;
const SPACE = /[\t-\r\x1c-\x20\xa0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]/, str = (v) => (v === undefined || v === null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v)), yes = (v) => v === true || str(v).toLowerCase() === 'true';
export const titled = (t) => t.slice(0, 4 * LONGEST_TITLE).trim().replace(/\s+/g, ' ').slice(0, LONGEST_TITLE).trim();
const isPerson = (t) => t.length > 0 && t.length <= LONGEST_ID && !SPACE.test(t);
const dayOf = (t) => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(t); if (!m) return null; const d = new Date(0); d.setUTCFullYear(+m[1], m[2] - 1, +m[3]); return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[3] ? t : null; };
const amountOf = (v) => (typeof v === 'number' && Math.abs(Math.trunc(v)) <= MOST && Math.trunc(v) !== 0 ? Math.trunc(v) : null);
const wholeOf = (t) => (/^[+-]?\d+$/.test(t) && Math.abs(Number(t)) <= MOST ? Number(t) + 0 : null);
const listOf = (v) => (Array.isArray(v) ? v.slice(0, 200).map(str) : []);
/** «350 person person» */
const numbered = (t) => { const [n, ...rest] = t.slice(0, MOST_PEOPLE * (LONGEST_ID + 1)).split(' '), c = wholeOf(n); return c === null ? null : [c, rest.filter(isPerson)]; };
const numbers = (o) => new Map(listOf(o.share).map(numbered).filter((x) => x?.[1].length === 1).map(([c, [p]]) => [p, c]));
const partsOf = (all) => new Map([...all].map(([p, n]) => [p, Math.min(MOST_PARTS, Math.max(0, n))]));

export const isMoney = (o) => o.type === 'home' && (o.key === RULES || [COST, PAID, BILL, WITH].some((k) => str(o.key).startsWith(k)));
const isHome = (o) => o.type === 'home' && !o.deleted;
const ofKind = (entries, prefix) => entries.filter((o) => isHome(o) && /^[a-z0-9-]{1,64}$/.test(str(o.id)) && o.key === prefix + str(o.id));
const latest = (a, b) => (a.day !== b.day ? (a.day < b.day ? 1 : -1) : a.id < b.id ? 1 : a.id > b.id ? -1 : 0);

function expense(o) {
  const cents = amountOf(o.cents), among = [...new Set(listOf(o.among).filter(isPerson))].slice(0, MOST_PEOPLE), by = str(o.by), way = str(o.way), day = dayOf(str(o.day));
  // Teilt es sich so, wie es erst eine neuere Version kennt, sagte dieses Gerät etwas anderes als die anderen: Dann zeigt es nichts.
  if (cents === null || !among.length || !isPerson(by) || !WAYS.includes(way) || !day) return null;
  const share = numbers(o), parts = way === 'PARTS' ? partsOf(share) : new Map();
  return {
    id: str(o.id), day, title: titled(str(o.title)), cents, by, among, split: { way, parts: among.every((p) => parts.get(p) === 0) ? new Map() : parts, amounts: way === 'AMOUNTS' ? share : new Map() },
    only: listOf(o.only).map(numbered).filter((x) => x?.[1].length).map(([c, p]) => ({ people: [...new Set(p)], cents: c })),
    areas: new Map(listOf(o.areas).map(numbered).filter((x) => x && AREAS.includes(x[1][0])).map(([c, [a]]) => [a, c])),
    names: new Map(listOf(o.who).map((t) => { const x = t.slice(0, 200), i = x.indexOf(' '); return [i < 0 ? x : x.slice(0, i), i < 0 ? '' : short(x.slice(i + 1))]; }).filter(([p, n]) => isPerson(p) && n)),
  };
}
function payment(o) { const from = str(o.from), to = str(o.to), day = dayOf(str(o.day)), cents = amountOf(o.cents); return isPerson(from) && isPerson(to) && from !== to && day && cents > 0 ? { id: str(o.id), day, from, to, cents } : null; }
/** Was ausgegeben wurde, das Neuste zuerst. Andere können alles hineingeschrieben haben: Was keinen Sinn ergibt, wird nicht gezeigt und zählt nicht. */
export const expensesIn = (entries) => ofKind(entries, COST).map(expense).filter(Boolean).sort(latest);
export const paymentsIn = (entries) => ofKind(entries, PAID).map(payment).filter(Boolean).sort(latest);
/** Die Zeilen der Kassenzettel zu den Ausgaben: Map von der Kennung zu [{name, cents, people: leer heisst alle}]. */
export const linesIn = (entries) => new Map(ofKind(entries, BILL).map((o) => {
  const groups = listOf(o.groups).map((g) => [...new Set(g.slice(0, MOST_PEOPLE * (LONGEST_ID + 1)).split(' ').filter(isPerson))]);
  return [str(o.id), listOf(o.rows).slice(0, MOST_LINES).map((r) => { const m = /^([^ ]*) ([^ ]*) ([^]*)$/.exec(r.slice(0, 200)), cents = m && wholeOf(m[1]), name = m && titled(m[3]); return name && cents !== null ? { name, cents, people: groups[(wholeOf(m[2]) ?? 0) - 1] ?? [] } : null; }).filter(Boolean)];
}));
/** Wer mitzahlt und hier kein Gerät hat: {id, name, became: wer das inzwischen ist, left: zahlt nicht mehr mit}. */
export const guestsIn = (entries) => entries.filter((o) => isHome(o) && isPerson(str(o.id)) && o.key === WITH + str(o.id).toLowerCase()).slice(0, MOST_PEOPLE * 5)
  .map((o) => ({ id: str(o.id), name: short(str(o.who).slice(0, 200)), became: isPerson(str(o.is)) ? str(o.is) : '', left: yes(o.left) }));
/** Was im Haushalt gilt: {splits: ob jemand etwas schuldet, null: Das hat noch niemand gesagt, split, joint, budget: Rappen im Monat, 0: keines, coin: '' oder eine aus COINS}. */
export function rulesIn(entries) {
  const o = entries.find((x) => isHome(x) && x.key === RULES); if (!o) return { splits: null, split: EQUALLY, joint: false, budget: 0, coin: '' };
  const parts = partsOf(numbers(o)), n = typeof o.budget === 'number' ? Math.trunc(o.budget) : 0;
  return {
    splits: o.splits === 'yes' ? true : o.splits === 'no' ? false : null, split: o.way === 'PARTS' && (!parts.size || [...parts.values()].some((x) => x > 0)) ? { way: 'PARTS', parts, amounts: new Map() } : EQUALLY,
    joint: yes(o.joint), budget: Math.min(MOST, Math.max(0, n)), coin: Object.hasOwn(COINS, str(o.coin)) ? str(o.coin) : '',
  };
}

// Dieselben Einträge zum Schreiben, je [Schlüssel, Felder]; null nimmt sie weg (store.note in core.js).
export const noteExpense = (e) => [COST + e.id, {
  id: e.id, day: e.day, title: titled(e.title), cents: e.cents, by: e.by, among: e.among, way: e.split.way,
  share: e.split.way === 'PARTS' ? e.among.map((p) => `${partOf(e.split, p)} ${p}`) : e.split.way === 'AMOUNTS' ? e.among.filter((p) => p !== e.by).map((p) => `${e.split.amounts.get(p) ?? 0} ${p}`) : [],
  only: e.only.map((o) => `${o.cents} ${[...o.people].sort().join(' ')}`), areas: [...e.areas].map(([a, c]) => `${c} ${a}`),
  who: [...e.names].filter(([p]) => e.among.includes(p) || p === e.by).sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, n]) => `${p} ${n}`),
}];
const bytes = (t) => new TextEncoder().encode(t).length;
/** So viele Zeilen eines Kassenzettels, wie Platz haben. */
export function noteLines(id, lines) {
  const key = (l) => [...l.people].sort().join(' '), groups = [...new Set(lines.map(key).filter(Boolean))], rows = [];
  let room = LONGEST_BILL - sum(groups.map((g) => g.length + 5));
  for (const l of lines) { const row = `${l.cents} ${groups.indexOf(key(l)) + 1} ${titled(l.name)}`; room -= bytes(row) + 4; if (room <= 0) break; rows.push(row); }
  return [BILL + id, rows.length ? { id, rows, groups } : null];
}
export const noteGuest = (g) => [WITH + g.id.toLowerCase(), { id: g.id, who: short(g.name), is: g.became, left: g.left }];
export const noteRules = (r) => [RULES, { splits: r.splits === null ? '' : r.splits ? 'yes' : 'no', way: r.split.way, share: [...r.split.parts].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, n]) => `${n} ${p}`), joint: r.joint, budget: r.budget, coin: r.coin }];
export const notePayment = (p) => [PAID + p.id, { id: p.id, day: p.day, from: p.from, to: p.to, cents: p.cents }];
export const goneExpense = (id) => ({ [COST + id]: null, [BILL + id]: null });
export const gonePayment = (id) => ({ [PAID + id]: null });
