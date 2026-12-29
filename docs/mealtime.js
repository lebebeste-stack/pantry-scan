// Wer eine geplante Mahlzeit kocht, wann es Essen gibt, und wer dabei ist (wie CookLine, CookDialog und Answers der App).
import { el, icon } from './dom.js';
import { db, store, sync, kitchen, isoDay } from './core.js';
import * as people from './people.js';
import { face } from './faces.js';
import { t as T, locale } from './i18n.js';

let page;
/** {home, change, recipe: ein Rezept nach seiner Kennung, day und meal: wie sie heissen, form, closeSheet} */
export const setup = (p) => { page = p; };

// ---------------------------------------------------------------- Zeiten

const QUARTER = 15, LATEST = 23 * 60 + 45;
const minutes = (at) => { const [h, m] = at.split(':').map(Number); return h * 60 + m; };
const written = (n) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
/** «18:30», wie man hier Zeiten schreibt. */
export const clockText = (at) => new Date(`2026-01-05T${at}`).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
/** «Abendessen um 18:30», oder ohne Zeit, wenn sie niemand gesagt hat. */
export const mealAt = (d, i) => { const at = kitchen.saidTime(d, i.day, i.meal); return at ? T`${page.meal(i.meal)} um ${clockText(at)}` : page.meal(i.meal); };

/** So lange dauert es, wenn ein Rezept nichts sagt; was ohne Rezept entsteht, ist schnell gemacht. */
const UNKNOWN = 30, QUICK = 15, LONGEST = 7 * 24 * 60;
/** Ein bloss hingeschriebenes Gericht hat inzwischen vielleicht ein Rezept. */
const own = (name) => store.recipes(page.home()).find((r) => r.name === name);
const takes = ({ recipe }) => { const n = (recipe.startsWith('n:') ? own(recipe.slice(2)) : page.recipe(recipe))?.minutes; return n > 0 ? Math.min(n, LONGEST) : recipe.startsWith('q:') ? QUICK : UNKNOWN; };
/** Wann man anfangen muss, damit um at gegessen wird: {day, at}. null, solange das Rezeptbuch noch nicht da ist. */
function begin(day, at, dishes, book) {
  if (!dishes.length || (!book && dishes.some((p) => p.recipe.startsWith('b:')))) return null;
  // In Minuten gerechnet und nicht als Zeitpunkt: So stimmt es auch in der Nacht, in der die Uhr umgestellt wird.
  const start = minutes(at) - Math.max(...dishes.map(takes)), back = Math.floor(start / 1440), t = new Date(day + 'T12:00'); t.setDate(t.getDate() + back);
  return { day: isoDay(t), at: written(start - back * 1440) };
}
const moment = (day, b) => (b.day === day ? '' : page.day(b.day) + ', ') + clockText(b.at);

/** Eine Uhrzeit, mit jedem Tipp eine Viertelstunde früher oder später. */
function timeCounter(label, at, set) {
  const out = el('b', { role: 'status' }), less = el('button.icon', { type: 'button', 'aria-label': T`${label}: früher` }, icon('minus')), more = el('button.icon', { type: 'button', 'aria-label': T`${label}: später` }, icon('plus'));
  let now = minutes(at);
  const show = () => { out.textContent = clockText(written(now)); less.disabled = now <= 0; more.disabled = now >= LATEST; };
  const to = (n) => { now = n; show(); set(written(now)); };
  show(); less.addEventListener('click', () => to(Math.floor((now - 1) / QUARTER) * QUARTER)); more.addEventListener('click', () => to((Math.floor(now / QUARTER) + 1) * QUARTER));
  return el('.count', {}, el('span', {}, label), less, out, more);
}
/** Wann dieser Haushalt üblicherweise isst, für die Einstellungen. */
export function mealTimes() {
  const d = store.load(page.home());
  return [el('b', {}, T`Essenszeiten`), ...kitchen.meals(d).map(([k, name]) => timeCounter(name, kitchen.usual(d, k), (at) => page.change((x) => { x.times[k] = at; }))),
    el('p.soft.small', {}, T`Um diese Zeit wird gegessen. Daraus und aus der Dauer der Rezepte rechnet die App aus, wann du anfangen musst. Im Wochenplan kannst du für jede Mahlzeit eine andere Zeit wählen.`)];
}

// ---------------------------------------------------------------- wer kocht

/** Ob hier etwas dazu steht, wer kocht oder wann: Wo niemand sonst könnte und keine Zeit gesagt ist, gibt es nichts zu sagen. */
export const hasCook = (d, day, meal) => !!sync.me(page.home()) || !!kitchen.saidTime(d, day, meal);
/** Die Zeile unter den Gerichten. Ein Tipp ändert es. book: Das Rezeptbuch ist da. */
export function cookLine(d, day, meal, dishes, book, away) {
  if (!hasCook(d, day, meal)) return null;
  const id = page.home(), me = sync.me(id), who = kitchen.cookOf(d, day, meal, sync.known(id)), said = kitchen.saidTime(d, day, meal);
  const b = (!me || who === me) && begin(day, said || kitchen.usual(d, meal), dishes, book);
  const text = !me || who === me ? (b ? (me ? T`Du kochst ab ${moment(day, b)}` : T`Ab ${moment(day, b)} kochen`) : me ? T`Du kochst` : T`Kochen`)
    : !who ? T`Wer kocht?` : [T`${people.nameOf(id, who) || kitchen.cook(d, day, meal)?.who || '?'} kocht`, said && T`Essen um ${clockText(said)}`].filter(Boolean).join(', ');
  return el('button.who-cooks', { 'data-key': `k:${day} ${meal}`, 'data-away': away ? '' : null, 'aria-label': `${page.meal(meal)}, ${page.day(day)}: ${text}`, onclick: () => cookSheet(day, meal, book) }, icon('clock'), el('span', {}, text));
}
/** Wer kocht, wann es Essen gibt, und was daraus folgt. */
function cookSheet(day, meal, book) {
  const id = page.home(), d = store.load(id), me = sync.me(id), here = sync.known(id), all = me ? sync.people(id) : [], was = kitchen.cookOf(d, day, meal, here), dishes = d.plan.filter((p) => p.day === day && p.meal === meal);
  let who = was, at = kitchen.saidTime(d, day, meal) || kitchen.usual(d, meal);
  const start = el('p.soft', { role: 'status' }), show = () => { const b = begin(day, at, dishes, book); start.textContent = b ? T`Mit Kochen beginnen: ${moment(day, b)}` : ''; start.hidden = !b; }; show();
  const chips = el('.chips', { role: 'group', 'aria-label': T`Wer kocht?` }, all.map((p) => el('button', { type: 'button', 'data-who': p.id, 'aria-pressed': String(p.id === who), onclick: () => {
    who = who === p.id ? '' : p.id; for (const b of chips.children) b.setAttribute('aria-pressed', String(b.dataset.who === who));
  } }, p.me ? T`${p.name} (du)` : p.name)));
  const save = () => {
    page.closeSheet();
    page.change((x) => {
      // Wer nur eine andere Zeit sagt, hat damit niemanden zum Kochen eingeteilt.
      const c = kitchen.cook(x, day, meal), by = who === kitchen.cookOf(x, day, meal, here) ? c?.by || who : me;
      kitchen.cooks(x, { day, meal, uid: who, who: people.nameOf(id, who) ?? '', by, at: at === kitchen.usual(x, meal) ? '' : at });
    });
  };
  if (me && !here) people.look(id);
  page.form(`${page.day(day)}, ${page.meal(meal)}`, all.length > 0 && [el('h3', {}, T`Wer kocht?`), chips], timeCounter(T`Essen um`, at, (x) => { at = x; show(); }), start, el('button.btn', { onclick: save }, T`Speichern`));
}
/** Dieser Haushalt ist ab jetzt geteilt: Was schon geplant ist, hast du geplant. */
export function allMine(id) {
  const d = store.load(id), before = JSON.stringify(d.cooks); kitchen.allMine(d, sync.me(id), people.myName(id), sync.known(id));
  if (JSON.stringify(d.cooks) === before) return false;
  store.save(id, d); return true;
}

// ---------------------------------------------------------------- wer mitisst

/** Wer gefragt wurde und was sie sagen, [{id, name, yes: true, false oder null}]. Wer es plant, ist dabei, bis er etwas anderes sagt; das sehen die anderen, und einem selbst sagt es nichts Neues. */
export function asked(d, day, meal) {
  const i = kitchen.invite(d, day, meal), id = page.home(), me = sync.me(id); if (!i || !me) return [];
  const all = sync.people(id), said = kitchen.answers(d, day, meal, sync.known(id));
  // Ohne Namen sind alle gefragt, die ein Gerät haben, um zu antworten.
  const to = i.to ? i.to.split(' ') : all.filter((p) => p.devices.length).map((p) => p.id);
  return [...new Set([i.by, ...to, ...said.map((a) => a.uid)])].map((uid) => {
    const a = said.find((x) => x.uid === uid), yes = a ? a.yes : uid === i.by ? true : null, name = uid === me ? T`du` : people.nameOf(id, uid) ?? a?.who;
    return !uid || name === undefined || (uid === i.by && uid === me && yes) ? null : { id: uid, name: name || '?', yes };
  }).filter(Boolean);
}
const SAYS = new Map([[true, ['check', () => T`dabei`]], [false, ['close', () => T`nicht dabei`]], [null, ['question', () => T`noch offen¦Einladung`]]]);
const isMe = (p) => p.id === sync.me(page.home());
/** Für alle, die es sich vorlesen lassen: «Anna: dabei». */
export const saysText = (p) => (isMe(p) && p.yes === false ? T`Du bist nicht dabei` : `${p.name}: ${SAYS.get(p.yes)[1]()}`);
/** Bei jeder Person ein Zeichen, das sich in der Form und in der Farbe unterscheidet, und ihr Name. */
export const answers = (list) => el('span.guests', {}, list.map((p) => el('span.guest', { 'data-yes': String(p.yes) }, el('span.seat', {}, face(page.home(), p.id, isMe(p) ? people.myName(page.home()) || p.name : p.name, 26), icon(SAYS.get(p.yes)[0])), el('span', {}, isMe(p) && p.yes === false ? T`Du bist nicht dabei` : p.name))));
