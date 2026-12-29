// «Schnell gekocht»: Karten für alles, was es ohne Rezept gibt. Ein Tipp, und die Zutaten sind vom Vorrat abgezogen; Routinen ziehen von selbst ab, und alle im Haushalt sehen dasselbe.
// Wie QuickMeals.kt, QuickScreens.kt, QuickEditor.kt und QuickNotes.kt der App. Gerechnet wird mit deren Regeln (food.js).
import { $, el, icon, tight, amountField, notAmount, ONLY_AMOUNT, toWrong } from './dom.js';
import { db, store, sync, foods as lexicon, isoDay, MOST } from './core.js';
import { rules, country, dishSign, dishSigns, fromTheTap } from './understand.js';
import * as house from './home.js';
import { uses } from './features.js';
import { whenFree } from './pages.js';
import { bump, glide } from './motion.js';
import { cheer } from './play.js';
import { sign, hasSign, mealSign, foodSign, nothing } from './signs.js';
import { t as T, german, lang, locale } from './i18n.js';

let page = null;
/** Was die Karten vom Rest der Seite brauchen (forCards in app.js). */
export const setup = (p) => { page = p; };
/** Fragt die Regeln der App. Scheitern sie an etwas, gilt other: Daran darf keine Ansicht hängen bleiben. */
const ask = (what, other, ...about) => { try { return rules()?.[what](...about) ?? other; } catch (e) { console.warn(what, e); return other; } };

const HOUR = 3600000, DAY = 24 * HOUR;
/** Nach so langer Zeit ohne ein Zeichen von jemandem fragen die Routinen, bevor sie etwas nehmen. Wer schneller zurückkommt als nach SEEN, findet die Hinweise zu ihnen noch einmal. */
const QUIET = 7 * DAY, SEEN = 10 * 60000;
/** Eine Pause ohne Ende. */
const FOREVER = 99999999999999;
/** Was auf einer Karte Platz hat: Zutaten, und Zeichen für ihren Namen, eine Zutat und eine Menge. */
const FOODS = 12, LONG = { dish: 80, food: 60, amount: 30 };

const on = () => uses('QUICK');
const load = () => store.load(page.home());
const cardsOf = (d) => (on() ? d.cards : []);
const cardOf = (d, id) => cardsOf(d).find((c) => c.id === id);
/** Eine Karte steht jetzt so da. */
const swap = (d, c) => { const i = d.cards.findIndex((x) => x.id === c.id); if (i >= 0) d.cards[i] = c; };
const ateOn = (d, c, day) => d.ate.find((a) => a.card === c.id && a.day === day);

// ---------------------------------------------------------------- Routinen

/** Was Routinen genommen haben und noch niemand weggelegt hat; an welchen Tagen welche Karten von selbst etwas nahmen («Karte|Tag»); was sie aufgebraucht haben, wie es im Vorrat stand. */
let taken = [], days = new Set(), usedUp = new Map();
/** Wann das nächste Mal nachzusehen ist. */
let due = 0;
/** Wann dieses Gerät zuletzt von den anderen eines Haushalts gehört hat. */
const heardAt = new Map();
/**
 * Was dieses Gerät über einen Haushalt weiss, alles in ms. used: Da war er zuletzt offen. shown: Was Routinen bis dahin nahmen, ist weggelegt, und zu sehen war es um viewed.
 * Zwischen start und end war er hier nicht offen, oder die Karten waren ausgeschaltet (off): Ob da etwas geschah, wissen nur die anderen Geräte. Ohne end sind sie es noch.
 */
function memory(home) { const m = db.get('quick.' + home); return m && Number.isFinite(m.used) ? { shown: m.used, viewed: 0, start: 0, end: 0, off: false, ...m } : null; }
function remember(home, m) { if (JSON.stringify(m) !== JSON.stringify(memory(home))) try { db.set('quick.' + home, m); } catch { /* Speicher voll: Dann fragt es eben noch einmal. */ } }
export const forget = (home) => { db.del('quick.' + home); db.del('quickQuiet.' + home); };
const midnight = (iso) => new Date(iso + 'T00:00').getTime();

/** Lässt die Routinen nehmen, was fällig ist, und liest, was sie genommen haben. Das darf laufen, sooft es will: Jedes Mal zählt nur einmal. true, wenn jetzt etwas anders dasteht. */
function takeDue() {
  const home = page.home(), before = JSON.stringify([taken, [...days]]);
  if (!home || (on() && !rules())) return false;
  if (!on() || !store.hasCards(home)) { taken = []; days = new Set(); usedUp = new Map(); due = 0; return before !== JSON.stringify([[], []]); }
  const now = Date.now(); let changed = false;
  let m = memory(home) ?? { used: Math.min(ask('lastSign', now, store.raw(home)), now), shown: midnight(isoDay()), viewed: 0, start: 0, end: 0, off: false };
  if (m.start > 0 && !m.end) m = { ...m, end: now }; else if (now - m.used > QUIET) m = { ...m, start: m.start > 0 ? m.start : m.used, end: now };
  if (m.start > 0 && (!sync.isShared(home) || page.stopped(home) || (heardAt.get(home) ?? 0) >= m.end)) { changed = lookBack(home, m, now); m = { ...m, start: 0, end: 0, off: false }; }
  // Was fällig war, während niemand hier war, wartet, bis klar ist, ob es die anderen waren.
  if (page.byItself(home, () => store.settle(home, m.start > 0 ? m.end : 0))) changed = true;
  const all = store.raw(home), cards = store.load(home).cards;
  days = new Set(ask('routineDays', [], all)); usedUp = store.usedUp(home);
  taken = ask('takenByRoutines', [], all, m.shown).filter((t) => cards.some((c) => c.id === t.card));
  // Hat eine Routine ihren Moment, ohne etwas zu finden, sagt ihre Karte danach trotzdem etwas anderes.
  if (due && now >= due) changed = true;
  due = Math.min(now + HOUR, Math.max(now + 1000, ask('nextDue', Infinity, cards, now)));
  remember(home, { ...m, used: now });
  return changed || before !== JSON.stringify([taken, [...days]]);
}
/** Hier war mehr als eine Woche niemand: Die Routinen lassen diese Zeit aus, bis jemand sagt, dass doch jemand da war. true, wenn eine Karte wartet. */
function lookBack(home, m, now) {
  const all = store.raw(home);
  // Wer hier allein wohnt und eine Weile ohne die Karten auskam, wollte nicht, dass etwas geschieht. Bei mehreren liefen die Routinen auf den anderen Geräten weiter.
  const alone = m.off && !sync.isShared(home), [start, end] = alone ? [m.start, m.end] : ask('quietest', [0, 0], all, m.start, m.end);
  if (!alone && end - start <= QUIET) return false;
  // Im ersten Moment selbst war noch jemand da.
  const waiting = ask('waitingCards', [], all, now, start + 1, end); if (!waiting.length) return false;
  const d = store.load(home); for (const c of d.cards.filter((x) => waiting.includes(x.id))) swap(d, ask(alone ? 'cardAway' : 'cardQuiet', c, c, start + 1, end, now));
  page.save(home, d); return true;
}
function run() { if (takeDue()) { page.render(); page.soon(); } }
/** Sobald niemand gerade etwas antippt. */
export const settle = () => whenFree(run);
/** Die Seite ist zu sehen, zum ersten Mal oder wieder. */
export function awake() {
  const home = page.home(), m = home && memory(home); if (!home) return;
  // Was letztes Mal zu sehen war, muss nicht noch einmal dastehen.
  if (m && m.viewed > m.shown && Date.now() - m.viewed > SEEN) remember(home, { ...m, shown: m.viewed });
  settle();
}
/** Das Wörterbuch ist da. Eine Karte, an der jemand schrieb, als das iPhone die Seite wegräumte, ist wieder offen. */
export function begin() { hush(); awake(); const s = db.get('quickDraft'); if (s?.home && s.home === page.home() && s.card?.id && on() && page.isFree()) editor(s); }
/** Alle paar Sekunden, solange die Seite zu sehen ist. */
export const tick = () => { if (due && Date.now() >= due) settle(); };
/** Die Änderungen der anderen sind da. changed: Es waren welche dabei. */
export function synced(home, changed) { heardAt.set(home, Date.now()); if (home === page.home() && (changed || memory(home)?.start > 0)) settle(); }
/** «Schnell gekocht» wurde ein- oder ausgeschaltet. */
export function switched() {
  // Von Karten spricht dann nichts mehr, auch nicht das Angebot, die letzte zurückzunehmen.
  if (!on()) { page.forgetGone('MADE', 'NOTED', 'SKIPPED'); for (const h of store.all()) { const m = memory(h.id); if (m) remember(h.id, { ...m, start: m.start > 0 ? m.start : Date.now(), end: 0, off: true }); } }
  takeDue();
}
/** Ein anderer Haushalt ist zu sehen. */
export function moved() { chosen.clear(); taken = []; days = new Set(); usedUp = new Map(); called = []; order = null; newest = ''; offers = null; offersFor = ''; due = 0; hush(); setTimeout(awake); }

// ---------------------------------------------------------------- was eine Karte weiss

/** Welcher Tag es für diese Karte ist, in Tagen seit 1970. */
const today = (c) => ask('cardDay', Math.floor(midnight(isoDay()) / DAY + 0.5), c, Date.now());
const tookToday = (c) => days.has(`${c.id}|${today(c)}`);
/** So oft hat heute jemand gesagt, dass es das gab. */
const times = (d, c) => ateOn(d, c, today(c))?.times ?? 0;
/** Heute noch einmal wäre ungewöhnlich. */
const twice = (d, c) => { const t = today(c), n = times(d, c); return (n > 0 || tookToday(c)) && !d.ate.some((a) => a.card === c.id && a.day !== t && a.times > n); };
const pauses = (c) => ask('cardPauses', null, c, Date.now());
/** Für wie viele, wie es jemand auf der Seite gewählt hat. */
const chosen = new Map();
const peopleOf = (d, c) => chosen.get(c.id) ?? (c.auto ? c.people : ask('usualPeople', c.people, c, d.ate));
const choose = (c, n) => { n = Math.min(MOST, Math.max(1, n)); chosen.set(c.id, n); return n; };
/** Die letzten sieben Tage, an denen eine Routine dran war: [{day, off: Sie liess ihn aus}]. */
function lastDays(d, c) {
  const last = today(c), all = Array.from({ length: 7 }, (_, i) => last - 6 + i), at = ask('cardDue', [], c, all), now = Date.now();
  return all.filter((_, i) => at[i] && at[i] <= now).map((day) => ({ day, off: ateOn(d, c, day)?.off === true }));
}

/** Zutaten, wie sie auf einer Karte stehen, eine Zeile je Zutat: Menge, Tabulator, Name. */
const read = (text) => text.split('\n').filter((l) => l.trim()).map((l) => { const at = l.indexOf('\t'); return { amount: at < 0 ? '' : l.slice(0, at), food: l.slice(at + 1) }; });
const write = (foods) => foods.map((f) => `${f.amount}\t${f.food}`).join('\n');
const tidy = (text) => ask('tidyFoods', text, text);
/** Was es für so viele braucht. */
const needs = (c, n) => ask('cardNeeds', c.foods, c, n);
const withAmount = (amount, name) => tight(`${amount} ${name}`.trim());
/** «60 g Müesli, 2 dl Milch» */
const words = (text) => tight(ask('cardWords', read(text).map((f) => withAmount(f.amount, f.food)).join(', '), text));
/** Je Zutat ihr Name, wie er bei dieser Zahl heisst: «3 Eier» von «Ei». */
const named = (foods) => { const all = ask('cardNames', [], write(foods)); return foods.map((f, i) => (all.length === foods.length ? all[i] : f.food)); };
let stockOf = '', stocks = new Map();
/** Was die Zutaten im Vorrat finden (pantry: samt dem, was für diese Karte gekauft ist), je Zutat {from: der Eintrag oder null, lasts: wie viele Male es reicht, null: das lässt sich nicht sagen, about: ungefähr}. */
function stock(d, text, pantry = d.pantry) {
  const key = pantry.map((i) => i.name + '\t' + i.amount).join('\n'); if (key !== stockOf) { stockOf = key; stocks = new Map(); }
  if (!stocks.has(text)) stocks.set(text, ask('cardStock', [], text, pantry.map((i) => i.name), pantry.map((i) => i.amount)));
  const found = stocks.get(text); return read(text).map((_, i) => ({ from: pantry[found[i]?.at] ?? null, lasts: found[i]?.lasts ?? null, about: !!found[i]?.about }));
}
/** Die Zeichnung, die jemand gewählt hat, sonst die, die zum Namen passt. */
const picture = (art, dish) => mealSign(dish, '', { art });

// ---------------------------------------------------------------- in Worten

const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/** «Mo» oder «Montag» zu 1. */
const weekday = (n, style = 'short') => new Date(Date.UTC(2024, 0, n, 12)).toLocaleDateString(locale, { weekday: style, timeZone: 'UTC' }).replace(/\.$/, '');
/** Dasselbe zu einem Tag seit 1970; der erste war ein Donnerstag. */
const weekdayOf = (day, style) => weekday(((day + 3) % 7) + 1, style);
/** «3.1.» */
const shortDate = (d) => d.toLocaleDateString(locale, { day: 'numeric', month: german ? 'numeric' : 'short' });
/** Ab wann eine Routine an einem Tag etwas nimmt: [Kennung, Name, Uhr]. «Morgen» heisst auf Deutsch zweierlei, in den anderen Sprachen nicht. */
const PARTS = [['morning', T`Morgen¦Tageszeit`, 10], ['noon', T`Mittag¦Tageszeit`, 14], ['evening', T`Abend¦Tageszeit`, 21]];
const partOf = (c) => PARTS.find(([k]) => k === c.part) ?? PARTS[0];
const clock = (h) => ({ DE: `${h} Uhr`, FR: `${h}\u00a0h`, IT: `${h}:00`, ES: `${h}:00` })[lang] ?? `${((h + 11) % 12) + 1}\u00a0${h < 12 ? 'am' : 'pm'}`;
const WEEK = [1, 2, 3, 4, 5, 6, 7];
/** «Jeden Morgen», «Mo–Fr · Morgen»: an welchen Tagen und wann eine Routine etwas nimmt. short: wo für viele Namen kein Platz ist. */
function rhythm(c, short = false) {
  const all = WEEK.filter((n) => c.auto.includes(n)), [k, name] = partOf(c);
  if (all.length === 7) return k === 'morning' ? T`Jeden Morgen` : k === 'noon' ? T`Jeden Mittag` : T`Jeden Abend`;
  const names = all.map((n) => weekday(n)), row = all.length > 2 && all.at(-1) - all[0] === all.length - 1;
  return `${row ? `${names[0]}–${names.at(-1)}` : short && all.length > 3 ? T`${all.length} Tage` : names.join(', ')} · ${name}`;
}
const goesOn = (until) => (until >= FOREVER ? T`Pause¦macht gerade` : T`Pause bis ${shortDate(new Date(until))}`);
/** Was eine Routine heute getan hat oder als Nächstes tut; ahead: nur das. */
function routineLine(d, c, ahead = false) {
  const until = pauses(c); if (until) return goesOn(until);
  if (!ahead && tookToday(c)) return T`Heute abgezogen`;
  if (!ahead && lastDays(d, c).some((x) => x.day === today(c) && x.off)) return times(d, c) > 0 ? T`Heute abgezogen` : T`Heute nicht`;
  const next = ask('nextDue', null, [c], Date.now()); if (!next) return '';
  const t = today(c), n = ask('cardDay', t, c, next) - t;
  return `${n === 0 ? T`Heute` : n === 1 ? T`Morgen` : capital(weekdayOf(t + n, 'long'))} ${T`ab ${clock(partOf(c)[2])}`}`;
}
/** Wie viel von einer Zutat da ist und wie lange das reicht: «500 g da, reicht 8 Mal». */
function stockLine(f, { from, lasts: n, about }) {
  if (!from) return fromTheTap(f.food) ? T`aus dem Hahn` : T`nicht im Vorrat`;
  if (!f.amount.trim()) return T`ohne Menge wird nichts abgezogen`;
  // Wie es im Vorrat heisst, steht nur da, wenn es anders ist: «Vollmilch» bei Milch.
  const there = withAmount(from.amount, from.name.toLowerCase() === f.food.toLowerCase() ? '' : from.name);
  if (n === null) return from.amount.trim() ? T`${there} da` : T`im Vorrat, aber ohne Menge`;
  if (n === 0) return T`nur ${there} da`;
  return n === 1 ? (about ? T`${there} da, reicht etwa 1 Mal` : T`${there} da, reicht 1 Mal`) : about ? T`${there} da, reicht etwa ${n} Mal` : T`${there} da, reicht ${n} Mal`;
}
/** «Heute», «Gestern», «Mittwoch», und mit dem Datum, wenn es länger her ist. */
function dayName(day, t, style = 'long') {
  if (day === t) return T`Heute`; if (day === t - 1) return T`Gestern`;
  if (day < t && day >= t - 6) return style === 'long' ? capital(weekdayOf(day, style)) : weekdayOf(day, style);
  return `${weekdayOf(day)} ${shortDate(new Date(day * DAY + 12 * HOUR))}`;
}

// ---------------------------------------------------------------- was ein Tipp tut

/** Jemand hat das gemacht: [{id, people}], ohne people für so viele wie sonst. Was es braucht, verlässt den Vorrat. quiet: ohne Meldung, dafür kommt {text, back} zurück. meal: das geplante Gericht, für das die Karte offen war. */
export function made(list, quiet = false, meal = null) {
  // Was vorher fällig war, kommt zuerst.
  takeDue();
  const d = load(), all = list.map(({ id, people }) => { const c = cardOf(d, id); return c && { id, people: people ?? peopleOf(d, c), took: tookToday(c) }; }).filter(Boolean); if (!all.length) return null;
  for (const x of all) chosen.delete(x.id);
  const r = page.changeWeek((x) => house.made(x, all.map(({ id, people }) => ({ id, people })), all.filter((c) => c.took).map((c) => c.id), house.mealKey(meal)), false, takeDue); if (!r) return null;
  const how = r.taken.length ? 'MADE' : 'NOTED', names = r.taken.length ? r.taken : r.noted;
  setTimeout(() => cheer(document.querySelector(`dialog[open] .top .sign, main [data-key="${CSS.escape('c:' + all[0].id)}"] .sign`)));
  if (quiet) return { text: page.says(how, names), back: r.back };
  page.gone(how, names, r.back, false, run); return null;
}
/** Seit die Seite offen ist, abgesagt: [Karte, Tag]. Der Tag bleibt in der Reihe stehen, falls es sich jemand anders überlegt. */
let called = [];
const notCalled = (all) => { called = called.filter(([id, day]) => !all.some(([c, dates]) => id === c.id && dates.includes(day))); };
/** An diesen Tagen war eine Routine nicht dran (isOff), oder doch. all: [[Karte, Tage]]. */
function skip(all, isOff) {
  notCalled(all); if (isOff) called.push(...all.flatMap(([c, dates]) => dates.map((day) => [c.id, day])));
  const set = (x) => (d) => { for (const [c, dates] of all) house.skip(d, c.id, dates, x); };
  return page.changeWeek((d) => { set(isOff)(d); return set(!isOff); }, false, takeDue);
}
/** Dasselbe mit einem Weg zurück in der Meldung. */
function callOff(all) { page.gone('SKIPPED', all.flatMap(([c, dates]) => dates.map(() => c.dish)), skip(all, true), false, () => { notCalled(all); takeDue(); page.render(); }); }
/** Routinen machen Pause bis until (ms); 0: Es geht weiter. */
const pause = (ids, until) => page.changeWeek((d) => { for (const c of d.cards.filter((x) => ids.includes(x.id) && x.auto)) swap(d, ask('cardPaused', c, c, until, Date.now())); }, true, takeDue);
/** War in der Zeit, in der die Seite nicht offen war, jemand da? */
const answer = (yes) => page.changeWeek((d) => { for (const c of d.cards.filter((x) => ask('cardQuestion', null, x))) swap(d, yes ? ask('cardPresent', c, c, Date.now()) : ask('cardAbsent', c, c)); }, true, takeDue);
function remove(c) { page.gone('DELETED', [c.dish], page.changeWeek((d) => house.dropCard(d, c.id), false, takeDue), false, run); }

// ---------------------------------------------------------------- Kacheln

/** Drumherum neu zeichnen, ohne dass jemandem mit der Tastatur sein Knopf abhandenkommt. */
function keeping(root, f) { const at = root.contains(document.activeElement) ? document.activeElement.dataset.act : null; f(); if (at) root.querySelector(`[data-act="${CSS.escape(at)}"]`)?.focus({ preventScroll: true }); }
/** Weniger und mehr. */
const steps = (n, act, set) => [
  el('button.icon.round', { 'data-act': act + '-', 'aria-label': T`Weniger`, disabled: n <= 1, onclick: () => set(n - 1) }, icon('minus')),
  el('button.icon.round', { 'data-act': act + '+', 'aria-label': T`Mehr`, disabled: n >= MOST, onclick: () => set(n + 1) }, icon('plus')),
];
/** Sagt, dass es das gab. Am selben Tag noch einmal fragt es zuerst, ausser das ist hier üblich. back: wohin es nach der Frage geht, first: was vor dem Abziehen geschieht. */
function madeButton(d, c, n, act, back, first = () => {}, meal = null) {
  const count = times(d, c), extra = count === 0 && tookToday(c), go = () => { first(); made([{ id: c.id, people: n }], false, meal); };
  return el(count || extra ? 'button.btn.tint.made' : 'button.btn.made', { 'data-act': act + 'made', onclick: () => {
    if (twice(load(), c)) question(T`Noch einmal abziehen?`, T`«${c.dish}» wurde heute schon vom Vorrat abgezogen.`, T`Ja, abziehen`, () => { leave(back); go(); }, back); else go();
  } }, icon('check'), el('span', {}, count === 0 ? (extra ? T`Noch einmal gemacht` : T`Gemacht`) : count === 1 ? T`Heute gemacht` : T`Heute ${count}× gemacht`));
}
const top = (art, dish) => el('span.top', {}, picture(art, dish), el('b', {}, dish));
/** Eine Karte mit allem, was man täglich braucht: für wie viele, und dass es das gab. Der Rest kommt, wenn man sie antippt. redraw zeichnet neu, worin sie steht; back: dorthin führt es zurück. */
function tile(d, c, redraw, back = null) {
  const n = peopleOf(d, c), text = needs(c, n), found = stock(d, text), missing = read(text).filter((f, i) => !found[i].from && !fromTheTap(f.food)), few = Math.min(...found.map((q) => q.lasts ?? Infinity));
  // Nur was sich zu wissen lohnt: dass etwas fehlt, oder bald.
  const says = !rules() ? '' : missing.length ? T`Fehlt: ${words(write(missing.map((f) => ({ ...f, amount: '' }))))}` : few === 0 ? T`Es reicht nicht ganz` : few === 1 ? T`Reicht noch 1 Mal` : few === 2 ? T`Reicht noch 2 Mal` : '';
  const open = () => cardSheet(c.id, null, back), [less, more] = steps(n, c.id + ' ', (to) => { choose(c, to); redraw(); });
  return el('.card.quick', { 'data-key': 'c:' + c.id }, el('button.about', { 'data-act': c.id, onclick: open }, top(c.art, c.dish), el('span.soft.foods', {}, words(text)), says && el('span.runs-out', {}, says)),
    c.auto ? [el('span.soft.when', {}, routineLine(d, c)), el('button.btn.line', { 'data-act': c.id + ' auto', onclick: open }, icon('renew'), el('span', {}, rhythm(c, true)))]
      : [el('.so-many', {}, less, el('span', {}, T`für` + ' ' + n), more), madeButton(d, c, n, c.id + ' ', back)]);
}
/** Ein Kurzvorschlag. Ein Tipp öffnet ihn, und da ist er erst, wenn ihn jemand speichert. */
const offer = (o, from = {}) => el('button.card.quick.offer', { 'data-key': 'i:' + o.id, onclick: () => editor({ card: cardFor(o), ...from }) }, top(o.art, o.dish), el('span.soft.foods', {}, words(o.foods)));
const newCard = (more = {}) => ({ id: ask('newCardId', String(Date.now()), Date.now()), dish: '', foods: '', people: 1, art: '', auto: '', part: 'morning', zone: '', from: '', runs: '', gap: '', ...more });
/** Was man zusammen isst, isst meistens der ganze Haushalt, den Rest jede und jeder für sich. */
function cardFor(o) {
  const people = o.time === 'MEAL' ? load().size || 2 : 1;
  return newCard({ dish: o.dish, foods: write(read(o.foods).map((f) => ({ ...f, amount: ask('timesAmount', f.amount, f.amount, people) }))), people, art: o.art, part: o.time === 'MEAL' ? 'evening' : 'morning' });
}

let offers = null, offersFor = '', offersTimer; const waiting = new Set();
/** Kurzvorschläge für diesen Haushalt, was am ehesten geht zuerst. Sie auszudenken dauert beim ersten Mal einen Moment: Bis dahin sind es keine oder die alten, und dann kommt then. */
function ideas(d, then) {
  const key = JSON.stringify([d.pantry.map((i) => i.name), d.cards.map((c) => c.dish), page.eats()]);
  if (rules() && key !== offersFor) {
    offersFor = key; clearTimeout(offersTimer);
    offersTimer = setTimeout(() => { offersTimer = 0; offers = ask('cardIdeas', [], d.pantry.map((i) => i.name), d.cards.map((c) => c.dish), page.eats()); const all = [...waiting]; waiting.clear(); for (const f of all) whenFree(f); }, 30);
  }
  if (offersTimer) waiting.add(then);
  return offers;
}
/** Was zu dieser Tageszeit passt. */
const timeNow = () => (new Date().getHours() < PARTS[0][2] ? 'MORNING' : 'MEAL');

// ---------------------------------------------------------------- die Reihe über den Rezepten

const WHAT = T`Karten für alles, was du immer wieder machst. Einmal antippen, und die Zutaten sind vom Vorrat abgezogen.`;
/** So viele Karten stehen in der Reihe, alle sind auf einer eigenen Seite. */
const IN_ROW = 12;
/** In der Reihenfolge von dem Moment, in dem die Seite aufging: Nichts wechselt seinen Platz unter dem Finger, wenn jemand mehrere nacheinander antippt. Neue kommen zuerst. */
let order = null, newest = '', row = null;
export const opened = () => { order = null; };
const sorted = (d) => { const all = cardsOf(d); return ask('sortedCards', all.map((_, i) => i), all, d.ate, Date.now()).map((i) => all[i]); };
const inOrder = (d, ids) => [...cardsOf(d)].sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));

/** Als knapp gilt, was für höchstens so viele Male reicht, und in letzter Zeit heisst in so vielen Tagen. */
const FEW = 2, LATELY = 14;
/** Was knapp wird: nur, was hier wirklich jemand braucht, also Routinen und was in letzter Zeit gemacht wurde. Was nie im Vorrat war, fehlt dort auch nicht. */
function low(d) {
  const lately = new Set(d.ate.filter((a) => a.times > 0 && a.day > Math.floor(Date.now() / DAY) - LATELY).map((a) => a.card)), out = new Map(); let left;
  for (const c of cardsOf(d)) if (c.auto ? !pauses(c) : lately.has(c.id)) {
    const text = needs(c, peopleOf(d, c)), foods = read(text);
    stock(d, text).forEach(({ from, lasts, about }, i) => {
      if (lasts === null || lasts > FEW || !foods[i].amount) return;
      const name = from?.name ?? (left ??= store.leftSince(page.home(), Date.now() - LATELY * DAY)).find((x) => ask('kin', false, foods[i].food, x)), key = name?.toLowerCase();
      if (name && !fromTheTap(name) && lasts < (out.get(key)?.lasts ?? 99)) out.set(key, { name, lasts, about, gone: !from });
    });
  }
  const all = [...out.values()].sort((a, b) => a.lasts - b.lasts), listed = house.lists(d, all.map((l) => l.name));
  return all.filter((_, i) => !listed[i]);
}
const lowLine = ({ lasts: n, about, gone }) => (gone ? T`aufgebraucht` : n === 0 ? T`reicht nicht mehr` : n === 1 ? (about ? T`reicht etwa noch 1 Mal` : T`reicht noch 1 Mal`) : about ? T`reicht etwa noch ${n} Mal` : T`reicht noch ${n} Mal`);

export function section(d) { if (!on()) return []; row = el('section.quicks.col', { 'data-key': 'x:quick' }); fillRow(d); return [row]; }
/** Nur die Reihe neu, zum Beispiel für eine andere Zahl von Personen. */
function redo() {
  const at = row; if (!at?.isConnected) return;
  keeping(at, () => glide(at, () => { const x = at.querySelector('.slides')?.scrollLeft ?? 0; fillRow(load()); const s = at.querySelector('.slides'); if (s) s.scrollLeft = x; }));
}
function fillRow(d) {
  order ??= sorted(d).map((c) => c.id);
  const cards = inOrder(d, order), few = cards.length ? null : ideas(d, redo), time = timeNow(), added = newest && cards.length && cards[0].id !== newest; newest = cards[0]?.id ?? '';
  row.replaceChildren(...[
    el('.head.over', {}, el('h3', {}, T`Schnell gekocht`), el('.btns', {}, cards.length > 0 && el('button.btn.text', { 'data-act': 'all', onclick: () => allSheet() }, T`Alle`),
      el('button.btn.text', { 'data-act': 'new', disabled: !rules(), onclick: () => newSheet() }, icon('plus'), T`Neu`))),
    !cards.length && el('p.soft', {}, WHAT),
    // Der Platz ist da, bevor es die Vorschläge sind: So rückt nachher nichts nach unten.
    cards.length ? el('.slides', { 'data-slides': 'quick' }, cards.slice(0, IN_ROW).map((c) => tile(d, c, redo)))
      : el('.slides.offers', { 'data-slides': 'offers' }, [...few ?? []].sort((a, b) => (b.time === time) - (a.time === time)).slice(0, 6).map((o) => offer(o))),
    ...(uses('SHOPPING') && cards.length ? low(d).slice(0, 3) : []).map((l) => el('.card.runs-low', { 'data-key': 'w:' + l.name.toLowerCase() }, foodSign(l.name), el('span', {}, el('b', {}, l.name), el('small.small.soft', {}, lowLine(l))),
      el('button.btn.text', { 'aria-label': T`${l.name} auf die Einkaufsliste`, onclick: () => page.toList([l.name]) }, T`Auf die Liste`))),
  ].filter(Boolean));
  // Eine neue Karte soll zu sehen sein.
  if (added) setTimeout(() => row?.querySelector('.slides')?.scrollTo({ left: 0, behavior: 'smooth' }), 60);
}

// ---------------------------------------------------------------- Dialoge

/** Liegt ein Dialog über einem anderen, führt sein Kreuz dorthin zurück. */
function over(back) { if (back) { page.askFirst(back); page.touched(true); } }
const leave = (back) => { if (back) back(); else page.closeSheet(); };
function question(title, text, yes, act, back = null) { page.sheet(title, el('p', {}, text), el('button.btn', { onclick: act }, yes), el('button.btn.line', { onclick: () => leave(back) }, T`Abbrechen`)); over(back); }

/** Alle Karten nebeneinander, so viele wie Platz haben. ids: in dieser Reihenfolge, at: so weit hinuntergerollt. */
function allSheet(ids = null, at = 0) {
  ids ??= sorted(load()).map((c) => c.id);
  const box = el('.quick-grid'), foot = el('.col'), whole = el('.col', {}, box, foot), back = () => allSheet(ids, at);
  const fill = () => {
    const d = load(), cards = inOrder(d, ids), routines = cards.filter((c) => c.auto), running = routines.some((c) => !pauses(c)), all = routines.map((c) => c.id);
    box.replaceChildren(...cards.map((c) => tile(d, c, () => { again(); redo(); }, back)));
    foot.replaceChildren(...[!cards.length && nothing('egg', [T`Noch keine Karten`, WHAT]),
      routines.length > 0 && el('button.btn.line', { 'data-act': 'pause', onclick: () => { if (running) pauseSheet(all, back); else pause(all, 0); } }, icon(running ? 'pause' : 'play'), running ? T`Alle Routinen pausieren` : T`Alle Routinen weiterführen`)].filter(Boolean));
  };
  const again = () => { if (box.isConnected) keeping(whole, () => glide(box, fill)); };
  fill();
  page.sheet(T`Schnell gekocht`, el('button.btn.tint', { onclick: () => newSheet(back) }, icon('plus'), T`Neue Karte`), whole);
  page.redraw(again); $('sheet').scrollTop = at;
  // Wer von einer Karte zurückkommt, ist wieder dort, wo sie steht.
  whole.addEventListener('click', () => { at = $('sheet').scrollTop; }, true);
}

/** Wann man so etwas isst. */
const TIMES = [['MORNING', PARTS[0][1]], ['MEAL', T`Mittag, Abend`], ['SNACK', () => (country() === 'ch' ? T`Znüni` : T`Zwischendurch`)], ['PANTRY', T`Tier und Baby`]];
/** Kurzvorschläge und der Weg zu einer eigenen Karte. under: was darunter liegt. */
function newSheet(under = null, time = timeNow()) {
  const kinds = el('.chips', { role: 'group', 'aria-label': T`Kurzvorschläge` }), box = el('.quick-grid.offers'), none = el('p.soft', { hidden: true }, T`Hier hast du schon für alles eine Karte.`), from = { back: () => newSheet(under, time), done: under };
  const fill = () => {
    const all = ideas(load(), () => { if (box.isConnected) fill(); }), here = (all ?? []).filter((o) => o.time === time);
    // Wofür hier niemand Verwendung hat, zum Beispiel Futter für eine Katze, das kommt nicht vor.
    keeping(kinds, () => kinds.replaceChildren(...TIMES.filter(([k]) => k !== 'PANTRY' || all?.some((o) => o.time === k)).map(([k, name]) => el('button', { 'aria-pressed': String(k === time), 'data-act': k, onclick: () => { time = k; fill(); } }, typeof name === 'string' ? name : name()))));
    box.replaceChildren(...here.map((o) => offer(o, from))); none.hidden = !all || here.length > 0;
  };
  fill();
  page.sheet(T`Neue Karte`, el('button.btn', { onclick: () => editor({ card: newCard(), ...from }) }, icon('plus'), T`Eigene Karte erstellen`), el('h3', {}, T`Kurzvorschläge`), kinds, box, none);
  over(under); page.redraw(fill);
}

/** Eine Karte aus dem Plan oder aus einer Liste, für so viele. meal: das geplante Gericht, für das jemand sie öffnet. */
export function show(recipe, people = null, meal = null) {
  if (!on()) return page.toast(T`«Schnell gekocht» ist ausgeschaltet. In den Einstellungen unter «Erweiterte Optionen» schaltest du es ein.`);
  const id = recipe.replace(/^q:/, ''); if (!cardOf(load(), id)) return page.toast(T`Diese Karte gibt es nicht mehr.`);
  cardSheet(id, people, null, meal);
}
/** Eine Karte als Gericht, für den Wochenplan und für Reste. */
const asRecipe = (c) => ({ id: 'q:' + c.id, name: c.dish, own: { ingredients: read(c.foods).map((f) => f.food) } });
/** Alles über eine Karte. meal: Ist sie für ein geplantes Gericht offen, lässt sich hier auch wählen, für wie viele es das ist. */
function cardSheet(id, people = null, under = null, meal = null) {
  const first = cardOf(load(), id); if (!first) return; let n = people;
  const box = el('.col'), back = () => cardSheet(id, n, under, meal), out = () => leave(under);
  const fill = () => {
    const d = load(), c = cardOf(d, id); if (!c) return out();
    n ??= peopleOf(d, c);
    const text = needs(c, n), foods = read(text), called_ = named(foods), cart = uses('SHOPPING');
    // Was dafür gekauft ist und noch unter «Gekauft» liegt, fehlt nicht.
    const found = stock(d, text, house.stockFor(d, 'q:' + c.id));
    // Für den Vorrat und nicht für dieses eine Mal: Morgen braucht es das wieder.
    const buy = foods.map((f, i) => found[i].from?.name ?? f.food), listed = cart ? house.wants(d, buy) : [];
    const line = (f, i) => el('.row', {}, el('.grow', {}, foodSign(f.food), el('span', {}, withAmount(f.amount, called_[i]), el('small.small.soft', {}, rules() ? stockLine(f, found[i]) : ''),
      found[i].from && !found[i].from.bought && !found[i].from.amount.trim() && f.amount.trim() && el('button.btn.text.inline', { 'data-act': 'count ' + f.food, onclick: () => countSheet(found[i].from, back) }, T`Menge eintragen`))),
      cart && !fromTheTap(buy[i]) && el('button.icon.tocart', { 'data-act': 'cart ' + f.food, 'aria-pressed': String(listed[i]), 'aria-label': listed[i] ? T`${buy[i]} von der Einkaufsliste nehmen` : T`${buy[i]} auf die Einkaufsliste`,
        onclick: () => { page.change((x) => house.want(x, buy[i], !listed[i])); bump(box.querySelector(`[data-act="${CSS.escape('cart ' + f.food)}"]`)); } }, icon(listed[i] ? 'check' : 'addcart')));
    box.replaceChildren(...[c.auto && routinePanel(d, c, back),
      el('.head', {}, el('b.eaten', {}, icon('group'), el('span', { role: 'status' }, n === 1 ? T`1 Portion` : T`${n} Portionen`)), el('.btns', {}, steps(n, 'n', (to) => { n = choose(c, to); if (meal) page.changeWeek((x) => { house.cookFor(x, meal, n); }); keeping(box, fill); redo(); }))),
      foods.length ? el('.card', {}, foods.map(line)) : el('p.soft', {}, T`Auf dieser Karte stehen noch keine Zutaten.`),
      el('.btns.now', {}, madeButton(d, c, n, '', back, out, meal), uses('WEEK') && el('button.btn.line', { onclick: () => page.plan(asRecipe(c), n) }, icon('week'), T`Planen`)),
      // Übrig sein kann erst etwas, wenn es das gab.
      uses('LEFTOVERS') && (times(d, c) > 0 || tookToday(c)) && el('button.btn.line', { onclick: () => page.saveLeft(asRecipe(c), n) }, icon('box'), T`Reste speichern`),
      el('.btns', {}, el('button.btn.line', { onclick: () => editor({ card: cardOf(load(), id) ?? c, back: under, done: under }) }, icon('edit'), T`Karte ändern`), el('button.btn.danger', { onclick: () => { out(); remove(c); } }, T`Löschen`))].filter(Boolean));
  };
  page.sheet(first.dish, box); $('sheet').querySelector('.head').prepend(picture(first.art, first.dish)); over(under); fill(); page.redraw(() => keeping(box, fill));
}
/** Die Tage einer Routine, heute zuletzt. Ein Tipp sagt, dass sie an einem nicht dran war, oder doch: change(Tag, sie war nicht dran). */
const dayChips = (c, all, isOff, change) => el('.chips.days', {}, all.map((day) => { const no = isOff(day); return el('button', { 'aria-pressed': String(!no), 'data-act': `day ${c.id} ${day}`, onclick: () => change(day, !no) }, icon(no ? 'close' : 'check'), dayName(day, today(c), 'short')); }));
/** Was eine Routine an den letzten Tagen getan hat, und ihre Pause. */
function routinePanel(d, c, back) {
  const paused = pauses(c), last = lastDays(d, c), isOff = (day) => last.some((x) => x.day === day && x.off);
  return el('.card.routine', {}, el('.head', {}, icon(paused ? 'pause' : 'renew'), el('span.grow', {}, el('b', {}, rhythm(c)), el('small.small.soft', {}, routineLine(d, c))),
    el('button.btn.text', { 'data-act': 'pause', onclick: () => { if (paused) pause([c.id], 0); else pauseSheet([c.id], back); } }, paused ? T`Weiter¦nach der Pause` : T`Pause`)),
  last.length > 0 && [el('p.soft.small', {}, T`An diesen Tagen abgezogen. Antippen, wenn es anders war:`), dayChips(c, last.map((x) => x.day), isOff, (day, no) => skip([[c, [day]]], no))]);
}
/** Wie lange Routinen Pause machen. */
function pauseSheet(ids, back = null) {
  const on = (n) => { const t = new Date(); t.setDate(t.getDate() + n); return isoDay(t); }, go = (until) => { pause(ids, until); leave(back); };
  const date = el('input', { type: 'date', value: on(1), min: on(1) }), until = el('.col', { hidden: true }, el('label', {}, T`Wieder ab`, date), el('button.btn', { onclick: () => { if (date.value >= on(1)) go(midnight(date.value)); else bump(date); } }, T`Pause`));
  const choose_ = el('button.btn.line', { onclick: () => { choose_.hidden = true; until.hidden = false; } }, T`Bis zu einem Datum`);
  page.sheet(T`Wie lange Pause?`, el('p', {}, T`So lange wird nichts von selbst abgezogen.`), [[T`Nur heute`, 1], [T`Eine Woche`, 7], [T`Zwei Wochen`, 14]].map(([name, n]) => el('button.btn.line', { onclick: () => go(midnight(on(n))) }, name)), choose_, until,
    el('button.btn.line', { onclick: () => go(FOREVER) }, T`Bis auf Weiteres`));
  over(back);
}
/** Jemand sagt, wie viel von etwas da ist. */
function countSheet(item, back = null) {
  const amount = el('input', { type: 'text', maxLength: LONG.food, value: item.amount, placeholder: T`z. B. 500 g`, enterKeyHint: 'done' });
  const much = amountField(T`Wie viel ist da?`, amount);
  const save = (says) => { if (much.wrong(!lexicon.fits(says, item.name)) || !says.trim()) return toWrong(amount); page.changeWeek((d) => { house.edit(d, item, { ...item, amount: says.trim() }); }, true, takeDue); leave(back); };
  page.sheet(item.name, el('form.col', { onsubmit: (e) => { e.preventDefault(); save(amount.value); } }, much.parts,
    el('.chips', {}, ask('usualPacks', [], item.name, load().cards).map((a) => el('button', { type: 'button', onclick: () => save(a) }, tight(a)))), el('button.btn', { type: 'submit' }, T`Speichern`)));
  over(back); amount.focus();
}

// ---------------------------------------------------------------- eine Karte schreiben

/**
 * Die Seite, auf der eine Karte entsteht. s ist, was darauf steht, und bleibt es, während ein anderer Dialog darüber liegt oder das iPhone die Seite wegräumt:
 * {card: wie sie vorher war, back: was darunter liegt, done: wohin es nach dem Speichern geht, dish, art, people, foods, base: {people, foods}, wofür die Mengen geschrieben wurden, typed: was im Feld steht, auto, days, part}.
 */
function editor(s) {
  const old = s.card, isNew = !cardOf(load(), old.id), whole = needs(old, old.people);
  if (!s.foods) Object.assign(s, { home: page.home(), dish: old.dish, art: old.art, people: old.people, foods: read(whole), base: null, typed: '', auto: old.auto, days: old.auto || WEEK.join(''), part: old.part });
  const card = () => ({ ...old, dish: s.dish.trim().replace(/\s+/g, ' ').slice(0, LONG.dish), foods: tidy(write(s.foods.filter((f) => f.food.trim()))), people: s.people, art: s.art, auto: s.auto, part: s.part,
    zone: !s.auto || old.auto ? old.zone : Intl.DateTimeFormat().resolvedOptions().timeZone || '' });
  const isChanged = () => { const c = card(); return !!s.typed.trim() || c.foods !== whole || ['dish', 'people', 'art', 'auto', 'part'].some((k) => c[k] !== old[k]); };
  /** Nach jeder Änderung: Bleibt sie ungespeichert, steht sie noch da, wenn die Seite wieder aufgeht. */
  const keep = () => { const yes = isChanged(); page.touched(yes || !!s.back); try { if (yes) db.set('quickDraft', s); else db.del('quickDraft'); } catch { /* Speicher voll: Hier steht es ja noch. */ } };
  const back = () => editor(s), out = (to = s.back) => { db.del('quickDraft'); leave(to); };

  /** Bei diesen Zutaten stand beim Speichern etwas anderes als eine Menge, und dort hat seither niemand weitergeschrieben. */
  const wrong = new Set();
  /** Setzt Zutaten dazu. Eine, die schon da ist, übernimmt die Menge. */
  const add = (more) => { const all = [...s.foods]; for (const f of more) { const i = all.findIndex((x) => x.food.toLowerCase() === f.food.toLowerCase()); wrong.delete((all[i] ?? f).food); if (i < 0) { if (all.length < FOODS) all.push(f); } else if (f.amount) all[i] = f; } set(all); s.typed = field.value = ''; hints.replaceChildren(); keep(); };
  const set = (foods, base = null) => { s.foods = foods; s.base = base; fillFoods(); keep(); };
  /** Halb geschrieben zählt auch. */
  const addTyped = () => { if (s.typed.trim()) add(read(ask('typedFoods', '\t' + s.typed.trim(), s.typed, s.people))); };
  const save = () => {
    addTyped(); if (!card().dish) return stay(true);
    wrong.clear(); for (const f of s.foods) if (!lexicon.fits(f.amount, f.food)) wrong.add(f.food);
    if (wrong.size) { stay(); says(); return toWrong(list.querySelector('[aria-invalid]')); }
    s.foods = s.foods.map((f) => ({ ...f, amount: lexicon.amountOf(f.amount.trim(), f.food) })); const c = card();
    chosen.delete(c.id); page.changeWeek((d) => { house.putCard(d, c); }, true, takeDue); out(s.done);
  };

  const enter = (then) => (e) => { if (e.key === 'Enter') { e.preventDefault(); then(e.target); } }, blur = (e) => e.blur();
  const pic = el('button.choose-sign', { 'aria-label': T`Zeichnung wählen`, onclick: () => signSheet(s, back) }), drawSign = () => pic.replaceChildren(picture(s.art, s.dish), el('i', { 'aria-hidden': 'true' }, icon('edit')));
  const name = el('input', { type: 'text', value: s.dish, maxLength: LONG.dish, placeholder: T`z. B. Morgenmüsli`, enterKeyHint: 'done', onkeydown: enter(blur), oninput: () => { s.dish = name.value; drawSign(); nameless.hidden = true; keep(); } });
  const nameless = el('p.red', { role: 'alert', hidden: true }, T`Dafür fehlt noch der Name.`);
  const people = page.counter(T`Zutaten für`, s.people, 1, (n) => {
    // Immer von dem aus, was jemand geschrieben hat: So geht auf dem Weg hin und zurück nichts verloren.
    const from = s.base ?? { people: s.people, foods: s.foods }; s.people = n;
    const foods = n === from.people ? from.foods : from.foods.map((f) => ({ ...f, amount: ask('timesAmount', f.amount, f.amount, n / from.people) }));
    set(foods, n !== from.people && write(foods) !== write(from.foods) ? from : null);
  });
  const counted = el('.head', { hidden: true }, el('span.soft.small', {}, T`Mengen umgerechnet`), el('button.btn.text', { onclick: () => set(s.base.foods) }, T`Nicht umrechnen`));

  const list = el('div'), full = el('p.soft.small', { hidden: true }, T`Mehr als ${FOODS} Zutaten passen nicht auf eine Karte.`);
  /** Was unter jeder Zutat steht. Die Felder bleiben, damit niemand beim Schreiben seinen Platz verliert. */
  const says = () => {
    const found = stock(load(), write(s.foods)), names = named(s.foods);
    [...list.children].forEach((r, i) => {
      const f = s.foods[i], q = found[i], no = wrong.has(f.food), blank = !no && !!q.from && !q.from.amount.trim() && !!f.amount.trim(), count = r.querySelector('.inline'), line = r.querySelector('small');
      r.querySelector('.name').textContent = names[i]; line.textContent = no ? ONLY_AMOUNT : blank || !rules() ? '' : stockLine(f, q); line.className = no ? 'small red' : 'small soft'; notAmount(r.querySelector('input'), no && line.id);
      count.hidden = !blank; count.onclick = () => countSheet(q.from, back);
    });
  };
  const fillFoods = () => {
    list.replaceChildren(...s.foods.map((f, i) => el('.used', {}, el('span', {}, el('span.name', {}, f.food), el('small.small.soft', { id: 'amount-of-' + i }), el('button.btn.text.inline', { hidden: true }, T`Wie viel ist da?`)),
      el('input', { type: 'text', value: f.amount, maxLength: LONG.amount, placeholder: T`Menge`, 'aria-label': T`Menge ${f.food}`, enterKeyHint: 'done', onkeydown: enter(blur), oninput: (e) => { wrong.delete(f.food); s.foods = s.foods.map((x, k) => (k === i ? { ...x, amount: e.target.value } : x)); s.base = null; counted.hidden = true; says(); keep(); } }),
      el('button.icon', { 'aria-label': T`${f.food} entfernen`, onclick: () => set(s.foods.filter((_, k) => k !== i)) }, icon('close')))));
    counted.hidden = !s.base; full.hidden = s.foods.length < FOODS; more.hidden = !full.hidden; says();
  };

  const field = el('input', { type: 'text', value: s.typed, maxLength: 300, placeholder: T`Zutat, z. B. 1 Banane`, 'aria-label': T`Zutat, z. B. 1 Banane`, enterKeyHint: 'done', autocomplete: 'off', oninput: () => { s.typed = field.value; find(); keep(); }, onkeydown: enter((e) => { if (s.typed.trim()) addTyped(); else e.blur(); }) });
  // Das Feld behält die Tastatur, damit gleich die nächste Zutat kommen kann.
  const stays = { onpointerdown: (e) => e.preventDefault(), onmousedown: (e) => e.preventDefault() }, hints = el('.chips.inside');
  const more = el('.col', {}, el('.add', {}, field, el('button.btn.tint.square', { ...stays, 'aria-label': T`Hinzufügen`, onclick: () => { if (s.typed.trim()) addTyped(); else field.focus(); } }, icon('plus'))), hints);
  /** Während jemand tippt, kommt zuerst, was im Vorrat ist. */
  const find = () => {
    const all = s.typed.trim() ? read(ask('completedFoods', '', s.typed, load().pantry.map((i) => i.name), write(s.foods), page.eats())) : [], names = named(all);
    hints.replaceChildren(...all.map((f, i) => el('button', { ...stays, onclick: () => add([...read(ask('typedBefore', '', s.typed)), f]) }, icon('plus'), withAmount(f.amount, names[i]))));
  };

  const routine = el('.card.routine-form'), fillRoutine = () => {
    const isOn = !!s.auto, turn = (now) => { Object.assign(s, now); keeping(routine, fillRoutine); keep(); }, next = isOn && preview();
    routine.replaceChildren(...[el('button.switch', { role: 'switch', 'aria-checked': String(isOn), 'data-act': 'auto', onclick: () => turn({ auto: isOn ? '' : s.days }) }, el('span.grow', {}, el('b', {}, T`Von selbst abziehen`), el('small.small.soft', {}, T`Ohne Antippen, an diesen Tagen`)), el('i.knob')),
      isOn && el('.col', {}, el('.week-days', { role: 'group', 'aria-label': T`Tage` }, WEEK.map((n) => el('button', { 'aria-pressed': String(s.days.includes(n)), 'aria-label': weekday(n, 'long'), 'data-act': 'd' + n, onclick: () => {
        // Mindestens ein Tag, sonst wäre es keine Routine.
        const all = WEEK.filter((x) => s.days.includes(x) !== (x === n)).join(''); if (all) turn({ days: all, auto: all });
      } }, weekday(n).slice(0, 3)))),
      el('.chips', { role: 'group', 'aria-label': T`Tageszeit` }, PARTS.map(([k, label]) => el('button', { 'aria-pressed': String(k === partOf(s)[0]), 'data-act': k, onclick: () => turn({ part: k }) }, label))),
      [next && T`Nächstes Mal: ${next}`, T`Auf der Startseite steht dann, was abgezogen wurde.`, sync.isShared(page.home()) && T`Gilt für alle in «${store.one(page.home()).name}». Abgezogen wird nur einmal, nicht auf jedem Gerät.`].filter(Boolean).map((t) => el('p.soft.small', {}, t)))].filter(Boolean));
  };
  /** Wann es losgeht, wenn jemand jetzt speichert. */
  const preview = () => { const c = card(), was = cardOf(load(), c.id), now = Date.now(); return routineLine(load(), was ? ask('cardChanged', c, was, c, now) : { ...c, from: String(now), runs: '' }, true); };

  const form = el('.col', {}, el('.name-it', {}, pic, el('label', {}, T`Name`, name)), nameless, people, counted, list, more, full, routine, el('button.btn', { onclick: save }, T`Speichern`), !isNew && el('button.btn.danger', { onclick: () => { out(s.done); remove(cardOf(load(), old.id) ?? old); } }, T`Löschen`));
  const yes = el('button.btn', { onclick: save }, T`Speichern`), why = el('p', {}, T`Dafür fehlt noch der Name.`), no = el('button.btn.line', { onclick: () => stay() }, T`Weiter schreiben`);
  const leaving = el('.col', { hidden: true, role: 'alert' }, el('b', {}, isNew ? T`Karte speichern?` : T`Änderungen speichern?`), why, yes, no, el('button.btn.danger', { onclick: () => out() }, T`Verwerfen`));
  const stay = (withoutName = false) => { leaving.hidden = true; form.hidden = false; nameless.hidden = !withoutName; if (withoutName) name.focus(); };
  page.sheet(isNew ? T`Neue Karte` : T`Karte ändern`, form, leaving);
  drawSign(); fillFoods(); fillRoutine(); find(); keep();
  page.askFirst(() => { if (!isChanged()) return out(); form.hidden = true; leaving.hidden = false; why.hidden = !!card().dish; yes.hidden = !card().dish; $('sheet').scrollTop = 0; (yes.hidden ? no : yes).focus(); });
  page.redraw(() => { says(); keeping(routine, fillRoutine); });
}
/** Alle Zeichnungen von Gerichten, eine zum Wählen. */
function signSheet(s, back) {
  const now = hasSign(s.art) ? s.art : dishSign(s.dish), pick = (id) => { s.art = id; back(); };
  page.sheet(T`Zeichnung wählen`, el('.sign-grid', {}, dishSigns().map((id, i) => el('button', { 'aria-label': T`Zeichnung ${i + 1}`, 'aria-pressed': String(id === now), onclick: () => pick(id) }, sign(id, '')))), s.art && el('button.btn.line', { onclick: () => pick('') }, T`Passend zum Namen`));
  over(back);
}

// ---------------------------------------------------------------- Hinweise auf der Startseite

/** So viele Routinen stehen einzeln da, so viele Tage zum Antippen (mit mehr wiederholten sich ihre kurzen Namen), und nach so vielen Zutaten auf einmal wird gefragt. */
const AT_ONCE = 4, DAYS = 7, MANY = 6;
/** Ab so vielen Tagen kann es gut sein, dass niemand zu Hause war. */
const AWAY = 3;
const note = (key, sym, title, { strong, close, buttons = [] }, ...more) => el(strong ? '.card.note.strong' : '.card.note', { 'data-key': key }, icon(sym), el('.grow', {}, el('b', {}, title), more, buttons.some(Boolean) && el('.btns', {}, buttons)), close && el('button.icon', { 'aria-label': T`Schliessen`, onclick: close }, icon('close')));
const textButton = (label, onclick) => el('button.btn.text', { onclick }, label);

export function notes(d) {
  if (!on() || !rules() || !d.cards.length) return [];
  return [missedNote(d), tookNote(d), ...emptyNotes(d), countNote(d)].filter(Boolean);
}
/** So lange hat hier niemand die Seite geöffnet, dass die Routinen stillstanden. */
function missedNote(d) {
  const open = d.cards.map((c) => [c, ask('cardQuestion', null, c)]).filter(([, q]) => q); if (!open.length) return null;
  const from = shortDate(new Date(Math.min(...open.map(([, q]) => q[0])))), to = shortDate(new Date(Math.max(...open.map(([, q]) => q[1]))));
  return note('r:missed', 'renew', open.length === 1 ? T`«${open[0][0].dish}» nachholen?` : T`Routinen nachholen?`, { strong: true, buttons: [textButton(T`Ja, abziehen`, () => answer(true)), textButton(T`Nein`, () => answer(false))] },
    el('p.small', {}, T`Vom ${from} bis ${to} war die App nicht offen. Für diese Zeit wurde nichts abgezogen.`));
}
let seen = '', seenTimer;
/** Nach einem Moment gilt es als gesehen, wenn es dann noch dasteht. */
function noteSeen(key) {
  if (key === seen) return; seen = key; clearTimeout(seenTimer);
  if (key) seenTimer = setTimeout(() => { const home = page.home(), m = memory(home); if (m && page.isStart() && document.visibilityState === 'visible') remember(home, { ...m, viewed: Date.now() }); else seen = ''; }, 800);
}
/** Was Routinen seit dem letzten Mal genommen haben. Es bleibt, bis jemand das nächste Mal kommt oder es weglegt. */
function tookNote(d) {
  // days: alle Tage in der Reihe, held: an denen es dabei blieb, off: die eben abgesagten.
  const all = d.cards.map((c) => {
    const foods = taken.filter((t) => t.card === c.id), held = [...new Set(foods.map((t) => t.day))].sort((a, b) => a - b), off = called.filter(([id, day]) => id === c.id && !held.includes(day)).map(([, day]) => day);
    return foods.length ? { c, foods, held, off, days: [...held, ...off].sort((a, b) => a - b) } : null;
  }).filter(Boolean);
  noteSeen(all.map((n) => `${n.c.id} ${n.days}`).join('|')); if (!all.length) return null;
  const one = all.length === 1 ? all[0] : null, t = one && today(one.c), day = one?.held.length === 1 ? one.held[0] : null, dish = one?.c.dish;
  const title = !one ? T`Von selbst abgezogen` : day === null ? T`${one.held.length} Mal abgezogen: ${dish}` : day === t ? T`Heute abgezogen: ${dish}` : day === t - 1 ? T`Gestern abgezogen: ${dish}` : T`${dayName(day, t)} abgezogen: ${dish}`;
  const no = ({ c, days: [x, ...rest] }) => !rest.length && textButton(x === today(c) ? T`Heute nicht` : x === today(c) - 1 ? T`Gestern nicht` : T`${dayName(x, today(c))} nicht`, () => callOff([[c, [x]]]));
  // Bis wann, sobald das gewählt ist: Sonst stünde hier nirgends, dass es geklappt hat.
  const until = [...new Set(all.map((n) => pauses(n.c)))], until_ = until.length === 1 && until[0];
  const line = (n) => {
    const sum = tight(ask('cardInAll', '', n.c, n.foods.map((f) => f.food), n.foods.map((f) => f.amount))), flip = (x, isOff) => (isOff && n.held.length === 1 ? callOff([[n.c, [x]]]) : skip([[n.c, [x]]], isOff));
    return el('.took', {}, el('.head', {}, el('span', {}, !one && el('b', {}, n.c.dish), sum && el('p.small', {}, n.held.length > 1 ? T`Insgesamt ${sum}` : sum)), !one && no(n)), n.days.length > 1 && dayChips(n.c, n.days.slice(-DAYS), (x) => n.off.includes(x), flip));
  };
  return note('r:took', 'renew', title, { strong: true, close: putAway, buttons: [one && no(one), all.some((n) => n.held.length >= AWAY) && textButton(T`Niemand war da`, () => callOff(all.map((n) => [n.c, n.held]))), textButton(until_ ? goesOn(until_) : T`Pause`, () => pauseSheet(all.map((n) => n.c.id)))] },
    all.slice(0, AT_ONCE).map(line), all.length > AT_ONCE && el('p.small', {}, T`und ${all.length - AT_ONCE} weitere`));
}
/** Das ist gelesen. */
function putAway() { const home = page.home(), m = memory(home); if (m) remember(home, { ...m, shown: Date.now(), viewed: 0 }); called = []; taken = []; page.render(); }
/** Nach dem, was Routinen genommen haben, ist davon nichts mehr da. Wer es besser weiss, sagt es. */
function emptyNotes(d) {
  const all = [...new Set(taken.filter((t) => t.left === '0').map((t) => t.entry.toLowerCase()))].map((k) => usedUp.get(k)).filter((i) => i && !d.pantry.some((p) => p.name.toLowerCase() === i.name.toLowerCase())).slice(0, AT_ONCE);
  const shop = uses('SHOPPING'), listed = shop ? house.lists(d, all.map((i) => i.name)) : [];
  return all.map((i, n) => note('r:empty ' + i.name.toLowerCase(), 'cart', T`Aufgebraucht: ${i.name}`, { buttons: [shop && !listed[n] && !fromTheTap(i.name) && textButton(T`Auf die Liste`, () => page.toList([i.name])),
    // Es kommt zurück, und jemand muss sagen, wie viel davon da ist.
    textButton(T`Noch da`, () => { page.changeWeek((x) => { house.putBack(x, [i]); }, false, takeDue); countSheet(i); })] }, listed[n] && el('p.small.soft', {}, T`Steht auf der Einkaufsliste`)));
}
/** Wonach hier niemand mehr gefragt werden will, in kleinen Buchstaben. */
let silent = [];
function hush() { const l = page.home() && db.get('quickQuiet.' + page.home()); silent = Array.isArray(l) ? l : []; }
function keepSilent(names) { if (names.length === silent.length) return; silent = names; try { if (names.length) db.set('quickQuiet.' + page.home(), names); else db.del('quickQuiet.' + page.home()); } catch { /* dann eben nicht */ } }
/** Was Routinen brauchen, ohne dass jemand gesagt hat, wie viel davon da ist: Davon können sie nichts abziehen. */
function countNote(d) {
  const unknown = new Map();
  for (const c of d.cards) if (c.auto && !pauses(c)) { const text = needs(c, peopleOf(d, c)), foods = read(text); stock(d, text).forEach((q, i) => { if (q.from && q.lasts === null && foods[i].amount) unknown.set(q.from.name.toLowerCase(), q.from); }); }
  // Weiss man einmal, wie viel es ist, darf die Frage ein andermal wiederkommen.
  keepSilent(silent.filter((n) => unknown.has(n)));
  const all = [...unknown].filter(([k]) => !silent.includes(k)); if (!all.length) return null;
  return note('r:count', 'renew', T`Wie viel ist davon da?`, { close: () => { keepSilent([...silent, ...all.map(([k]) => k)]); page.render(); } }, el('p.small.soft', {}, T`Die Menge fehlt oder passt nicht zur Karte. So kann nichts von selbst abgezogen werden.`),
    el('.chips.inside', {}, all.slice(0, MANY).map(([, i]) => el('button', { onclick: () => countSheet(i) }, icon('edit'), i.amount.trim() ? `${i.name} (${tight(i.amount)})` : i.name))));
}

// ---------------------------------------------------------------- für die anderen Seiten

export const routines = (d) => cardsOf(d).some((c) => c.auto);
const diets = new Map();
/** Als Gerichte für den Wochenplan: [{id, name, diet, text: woran die Suche sie findet, minutes}]. */
export const dishes = (d) => sorted(d).map((c) => {
  const key = c.dish + '\n' + c.foods; if (!diets.has(key)) { if (diets.size > 500) diets.clear(); diets.set(key, ask('cardDiet', 'MEAT', c)); }
  return { id: 'q:' + c.id, name: c.dish, diet: diets.get(key), text: [c.dish, ...read(c.foods).map((f) => f.food)].join(' '), minutes: 0 };
});
/** «Ich habe Porridge gemacht»: {made: das ist klar, [{id, people}], ask: danach muss man fragen, [{kind, name, amount, id, people}], rest: was sonst noch gesagt wurde}, null, wenn es um keine Karte geht. */
export function heard(text) {
  const d = page.home() && load(), cards = d ? sorted(d) : []; if (!cards.length) return null;
  const said = ask('heardCards', null, text, cards, true); if (!said) return null;
  const all = said.made.map(({ at, people }) => ({ c: cards[at], people: people ?? undefined })).filter((x) => x.c);
  // Was es heute schon gab, sagt eher jemand noch einmal, als dass es das noch einmal gab.
  const clear = (x) => said.sure && !twice(d, x.c);
  return { made: all.filter(clear).map((x) => ({ id: x.c.id, people: x.people })), ask: all.filter((x) => !clear(x)).map((x) => ({ kind: 'made', name: x.c.dish, amount: '', id: x.c.id, people: x.people })), rest: said.rest };
}
