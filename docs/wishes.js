// «Was soll ich kochen?»: Wer kochen wird, fragt die anderen, sie schlagen etwas vor, und wer gefragt hat, nimmt, was am besten gefällt (wie Wishes.kt und WishScreens.kt der App).
// Fragen und Vorschläge liegen bei den Einträgen des Haushalts. Was genommen wird, ist geplant wie jedes andere Gericht. Eine Frage ist vorbei, sobald es für ihre Mahlzeit etwas gibt, wer auch immer das mit welcher Version plante.
import { $, el, icon, field } from './dom.js';
import { store, sync, MEALS, isoDay, plusDays, str, whole, changedAt, mealOf } from './core.js';
import { LONGEST_NOTE, short } from './group.js';
import * as people from './people.js';
import { face } from './faces.js';
import { uses } from './features.js';
import { t as T } from './i18n.js';

let page = null;
/** Was es vom Rest der Seite braucht (app.js). */
export const setup = (p) => { page = p; };

// ---------------------------------------------------------------- die Einträge

const WISH = 'wish|', IDEA = 'idea|';
/** So viel schlägt eine Person für eine Mahlzeit vor, und so lang ist, was jemand hinschreibt. */
const MOST = 3;
export const LONGEST = 80;
const LONGEST_ID = 200;
const wishKey = (day, meal) => `${WISH}${day}|${meal}`;
const ideaKey = (day, meal, uid) => `${IDEA}${day}|${meal}|${uid}`.toLowerCase();
const noteWish = (w) => ({ [wishKey(w.day, w.meal)]: { day: w.day, meal: w.meal, by: w.by, who: w.who, to: w.to.join(' '), note: w.note, at: w.at } });
const noteIdea = (p) => ({ [ideaKey(p.day, p.meal, p.uid)]: { day: p.day, meal: p.meal, uid: p.uid, who: p.who, to: p.to, dishes: p.dishes.map((d) => ({ dish: d.name, recipe: d.recipe })) } });
const isDay = (t) => /^\d{4}-\d\d-\d\d$/.test(t) && isoDay(new Date(t + 'T12:00')) === t;
const isMeal = (m) => MEALS.some(([k]) => k === m);
/** Ein Gericht, wie es jemand hingeschrieben hat; null, wenn nichts dasteht. */
export function dish(text, recipe = '') {
  const name = text.trim().replace(/\s+/g, ' ').slice(0, LONGEST).replace(/[\ud800-\udbff]$/, '').trim();
  return name ? { name, recipe: recipe.slice(0, LONGEST_ID) } : null;
}
/** Es ist dasselbe, wenn es dasselbe Rezept ist oder, ohne Rezept, gleich heisst. */
const keyOf = (d) => d.recipe || d.name.toLowerCase();
const once = (l, key) => l.filter((x, i) => l.findIndex((y) => key(y) === key(x)) === i);
const sameMeal = (a) => (b) => a.day === b.day && a.meal === b.meal;
/** Die Frage steht im Eintrag, wie sie dorthin gehört, sonst null: Ein anderes Gerät kann alles hinschreiben. */
function wishOf(o) {
  const day = str(o.day), meal = str(o.meal), by = str(o.by);
  return isDay(day) && isMeal(meal) && by.trim() && o.key === wishKey(day, meal) ? { day, meal, by, who: short(o.who), to: str(o.to).split(' ').filter(Boolean), note: str(o.note).trim().slice(0, LONGEST_NOTE), at: whole(o.at) } : null;
}
function ideaOf(o) {
  const day = str(o.day), meal = str(o.meal), uid = str(o.uid);
  if (!isDay(day) || !isMeal(meal) || !uid.trim() || o.key !== ideaKey(day, meal, uid)) return null;
  const all = (Array.isArray(o.dishes) ? o.dishes : []).slice(0, MOST).filter((d) => d && typeof d === 'object' && !Array.isArray(d)).map((d) => dish(str(d.dish), str(d.recipe))).filter(Boolean);
  return { day, meal, uid, who: short(o.who), to: whole(o.to), dishes: once(all, keyOf) };
}
const planOf = (o) => ({ day: str(o.day), meal: mealOf(o.meal) });
/** Fragen, die noch auf ein Gericht warten, und alle Vorschläge, aus den Einträgen eines Haushalts. */
export function read(entries) {
  const here = entries.filter((o) => o.type === 'home' && !o.deleted), all = (kind, of) => here.filter((o) => o.key.startsWith(kind)).map(of).filter(Boolean);
  const wishes = all(WISH, wishOf), plans = wishes.length ? entries.filter((o) => o.type === 'plan') : [], order = (w) => w.day + MEALS.findIndex(([k]) => k === w.meal);
  return {
    // Auch was seither geplant war und schon wieder weg ist: Das hat jemand mit einer Version gekocht, die Fragen nicht kennt.
    wishes: wishes.filter((w) => !plans.some((o) => sameMeal(w)(planOf(o)) && (!o.deleted || changedAt(o) > w.at))).sort((a, b) => (order(a) < order(b) ? -1 : 1)),
    ideas: all(IDEA, ideaOf).sort((a, b) => (a.uid < b.uid ? -1 : a.uid > b.uid ? 1 : 0)),
  };
}
/** Jedes Gericht einmal, mit allen, die es möchten: [{dish, by}]. Zuerst, was die meisten wollen. Wer nur den Namen eines Rezepts hinschrieb, das jemand anderes vorschlägt, meint dieses. */
export function together(ideas) {
  const all = ideas.flatMap((p) => p.dishes.map((d) => ({ d, p }))), recipes = new Map(all.filter(({ d }) => d.recipe).map(({ d }) => [d.name.toLowerCase(), d.recipe])), by = new Map();
  for (const x of all) { const k = x.d.recipe || recipes.get(x.d.name.toLowerCase()) || keyOf(x.d); by.set(k, [...(by.get(k) ?? []), x]); }
  const first = (l) => l.map((x) => x.d).reduce((a, b) => (!a.recipe !== !b.recipe ? (a.recipe ? a : b) : b.name < a.name ? b : a));
  return [...by].map(([key, l]) => ({ key, dish: first(l), by: once(l.map((x) => x.p), (p) => p.uid) })).sort((a, b) => b.by.length - a.by.length);
}
const OVER = { breakfast: 12, lunch: 16, dinner: 24 };
/** Ab dann (ms) braucht niemand mehr etwas dafür. */
const overAt = (day, meal) => { const [y, m, d] = day.split('-').map(Number); return new Date(y, m - 1, d, OVER[meal]).getTime(); };

// ---------------------------------------------------------------- was gilt

const all = (id) => store.once(id, 'wishes', () => read(store.raw(id)));
const isOn = (id) => uses('WEEK') && sync.isShared(id) && !page.stopped(id) && !!sync.me(id);
/** Was in einem Haushalt gefragt ist und noch gilt. */
export function open(id) {
  if (!id || !isOn(id) || !all(id).wishes.length) return [];
  // Wer nicht mehr dabei ist, kocht auch nicht.
  const there = sync.groupOf(id) ? sync.people(id).filter((p) => p.devices.length).map((p) => p.id) : null, now = Date.now();
  return all(id).wishes.filter((w) => now < overAt(w.day, w.meal) && (!there || there.includes(w.by)));
}
/** Die Frage zu einer Mahlzeit. */
export const about = (id, day, meal) => open(id).find(sameMeal({ day, meal }));
const holds = (id, w) => about(id, w.day, w.meal)?.at === w.at;
const isFor = (w, person) => person !== w.by && (!w.to.length || w.to.includes(person));
/** Was für eine Mahlzeit vorgeschlagen ist, auch wenn niemand mehr fragt. */
export const ideas = (id, day, meal) => (isOn(id) ? all(id).ideas.filter(sameMeal({ day, meal })) : []);
/** Wer zu dieser Frage etwas gesagt hat, und sei es, dass sie keine Idee haben. */
const answers = (id, w) => ideas(id, w.day, w.meal).filter((p) => p.to === w.at);
const mine = (id, w) => ideas(id, w.day, w.meal).find((p) => p.uid === sync.me(id));
const mayPropose = (id, w) => { const me = sync.me(id), m = mine(id, w); return !!me && w.by !== me && (!m || m.to !== w.at || m.dishes.length < MOST); };
/** Was andere von dir wissen wollen und noch nicht wissen. */
export const waiting = (id) => { const me = sync.me(id); return open(id).filter((w) => isFor(w, me) && !answers(id, w).some((p) => p.uid === me)); };
/** Deine Fragen, zu denen jemand etwas vorgeschlagen hat. */
const answered = (id) => { const me = sync.me(id); return open(id).filter((w) => w.by === me && answers(id, w).some((p) => p.dishes.length)); };
/** Alle, die in diesem Haushalt antworten könnten. */
const others = (id) => (isOn(id) ? sync.people(id).filter((p) => !p.me && p.devices.length) : []);
const isPlanned = (id, day, meal) => store.table(id).plan.some(sameMeal({ day, meal }));
/** Es ist noch nichts geplant, niemand fragt, und jemand könnte etwas dazu sagen. */
export const mayAsk = (id, day, meal) => others(id).length > 0 && !isPlanned(id, day, meal) && !about(id, day, meal) && Date.now() < overAt(day, meal);

// ---------------------------------------------------------------- was jemand tut

function ask(id, day, meal, to, note) {
  const me = sync.me(id), there = about(id, day, meal), plans = store.raw(id).filter((o) => o.type === 'plan' && sameMeal({ day, meal })(planOf(o)));
  // Die Uhr des Geräts, das hier zuletzt plante, geht vielleicht vor. Wer nur andere fragt oder es anders sagt, fragt noch dasselbe: Sonst wären alle Antworten alt.
  const at = there?.by === me ? there.at : Math.max(Date.now(), ...plans.map((o) => changedAt(o) + 1));
  page.note(id, noteWish({ day, meal, by: me, who: people.myName(id), to, note: note.trim().slice(0, LONGEST_NOTE), at }));
}
const over = (id, w) => page.note(id, { [wishKey(w.day, w.meal)]: null });
const say = (id, w, dishes) => page.note(id, noteIdea({ day: w.day, meal: w.meal, uid: sync.me(id), who: people.myName(id), to: w.at, dishes }));
function propose(id, w, d) {
  if (!holds(id, w)) return settled(); if (!mayPropose(id, w)) return;
  say(id, w, [...(mine(id, w)?.dishes ?? []).filter((x) => keyOf(x) !== keyOf(d)), d].slice(-MOST)); page.toast(T`Vorgeschlagen: ${d.name}`);
}
const noIdea = (id, w) => (holds(id, w) ? say(id, w, []) : settled());
/** Das doch nicht. Wer alles zurücknimmt, wird wieder gefragt. */
function takeBack(id, w, d) {
  const left = mine(id, w)?.dishes.filter((x) => keyOf(x) !== keyOf(d)) ?? [];
  if (left.length) say(id, w, left); else page.note(id, { [ideaKey(w.day, w.meal, sync.me(id))]: null });
}
const settled = () => { page.toast(T`Die Frage hat sich erledigt.`); page.render(); };
/** Das gibt es: geplant wie jedes andere Gericht. Damit ist auch die Frage erledigt (store.save). */
export const take = (day, meal, d) => page.plan(day, meal, d.recipe || 'n:' + d.name, page.named(d));

/** Die Fragen einer Person, die geht, gehen mit. */
export const gone = (id, person) => Object.fromEntries(all(id).wishes.filter((w) => w.by === person).map((w) => [wishKey(w.day, w.meal), null]));
/** Von vorgestern braucht niemand mehr etwas. Einen Tag später erst, denn anderswo auf der Welt ist es vielleicht noch dieser Tag. */
export function tidy(id) {
  const old = plusDays(isoDay(), -1), past = store.raw(id).filter((o) => o.type === 'home' && !o.deleted && (o.key.startsWith(WISH) || o.key.startsWith(IDEA)) && str(o.day) < old);
  if (past.length) page.note(id, Object.fromEntries(past.map((o) => [o.key, null])), true);
}

// ---------------------------------------------------------------- was dasteht

const nameIn = (id, person, who = '') => people.nameOf(id, person) || who || T`Jemand`;
const mealLine = (w) => `${page.day(w.day)}, ${page.meal(w.meal)}`;
const asksText = (id, w) => { const who = nameIn(id, w.by, w.who); return id === page.home() ? T`${who} fragt: Was soll ich kochen?` : T`${who} fragt in «${store.one(id).name}»: Was soll ich kochen?`; };
const quoted = (w, cls = 'p') => w.note && el(cls, {}, T`«${w.note}»`);
/** Wer das möchte. */
const wanted = (id, by) => el('span.guests', {}, by.map((p) => { const name = nameIn(id, p.uid, p.who); return el('span.guest', {}, el('span.seat', {}, face(id, p.uid, name, 20)), el('span', {}, p.uid === sync.me(id) ? T`du` : name)); }));

/** Was andere von dir wissen wollen, in allen deinen Haushalten, und auf der ersten Seite auch, was sie dir vorschlagen. */
export function cards(first) {
  const now = page.home(), homes = [now, ...store.all().map((h) => h.id).filter((id) => id !== now)];
  return [...homes.flatMap((id) => waiting(id).map((w) => el('.card.pad.col.invite', { 'data-key': `ask:${id} ${w.day} ${w.meal}` }, el('b', {}, asksText(id, w)), el('p', {}, mealLine(w)), quoted(w),
    el('.btns', {}, el('button.btn', { onclick: () => proposeSheet(id, w) }, T`Vorschlagen`), el('button.btn.line', { onclick: () => noIdea(id, w) }, T`Keine Idee`))))),
  ...(first ? homes.flatMap((id) => answered(id).map((w) => { const all = together(answers(id, w)).map((x) => x.dish);
    return el('.card', { 'data-key': `ideas:${id} ${w.day} ${w.meal}` }, el('.row', {}, el('button.grow', { onclick: () => page.week(id) }, page.sign(all[0]),
      el('span', {}, el('b', {}, T`Vorschläge für ${mealLine(w)}`), el('small.small.soft', {}, [id !== now && store.one(id).name, ...all.map(page.named)].filter(Boolean).join(', '))), icon('next')))); })) : [])];
}

/** Die Frage an ihrem Platz in der Woche, mit dem, was vorgeschlagen ist. Wer gefragt hat, nimmt dort etwas davon. */
export function part(day, meal) {
  const id = page.home(), w = about(id, day, meal); if (!w) return null;
  const me = sync.me(id), asks = w.by === me, said = answers(id, w), my = said.find((p) => p.uid === me), silent = asks ? others(id).filter((p) => isFor(w, p.id) && !said.some((x) => x.uid === p.id)) : [];
  const title = [icon('chat'), el('span', {}, asks ? T`Du fragst: Was soll ich kochen?` : asksText(id, w), quoted(w, 'small.small.soft'))];
  const line = ({ key, dish: d, by }) => {
    const name = page.named(d), text = [page.sign(d), el('span', {}, name, wanted(id, by))];
    return el('.row.dish.idea', { 'data-key': `idea:${day} ${meal} ${key}` }, asks || d.recipe ? el('button.grow', { onclick: () => page.look(day, meal, d) }, text) : el('.grow', {}, text),
      asks && el('button.btn.tint', { 'aria-label': `${name}: ${T`Nehmen`}`, onclick: () => (holds(id, w) ? take(day, meal, d) : settled()) }, T`Nehmen`),
      !asks && by.some((p) => p.uid === me) && el('button.icon', { 'aria-label': T`${name} nicht mehr vorschlagen`, onclick: () => takeBack(id, w, mine(id, w)?.dishes.find((x) => keyOf(x) === key || x.name.toLowerCase() === d.name.toLowerCase()) ?? d) }, icon('close')));
  };
  return el('.wish', { 'data-key': `wish:${day} ${meal}` },
    asks ? el('button.asked', { onclick: () => askSheet(day, meal) }, title) : el('.asked', {}, title),
    together(ideas(id, day, meal)).map(line),
    said.filter((p) => !p.dishes.length).map((p) => el('p.small.soft', {}, p.uid === me ? T`Du hast keine Idee` : T`${nameIn(id, p.uid, p.who)} hat keine Idee`)),
    silent.length > 0 && el('p.small.soft', {}, T`Noch offen: ${silent.map((p) => p.name).join(', ')}`),
    // Wer noch nichts gesagt hat, hat dafür die Karte zuoberst.
    !asks && (my || !isFor(w, me)) && mayPropose(id, w) && el('button.btn.text', { onclick: () => proposeSheet(id, w) }, my?.dishes.length ? T`Noch etwas vorschlagen` : T`Etwas vorschlagen`));
}
/** Was über einer leeren Mahlzeit steht, für die jemand ein Gericht sucht: der Weg, die anderen zu fragen, oder dass schon jemand fragt. Vielleicht wollte, wer dort tippt, nur sagen, was gut wäre. */
export function pickerHead(day, meal) {
  const id = page.home(), w = about(id, day, meal);
  if (mayAsk(id, day, meal)) return el('button.btn.tint', { onclick: () => askSheet(day, meal) }, icon('chat'), T`Vorschläge holen`);
  return w && w.by !== sync.me(id) ? [el('p', {}, `${asksText(id, w)} ${T`Was du hier wählst, steht direkt im Plan.`}`), mayPropose(id, w) && el('button.btn.tint', { onclick: () => proposeSheet(id, w) }, T`Nur vorschlagen`)] : null;
}
/** Dort auch, was schon vorgeschlagen ist: [{dish, by: wer es möchte}]. */
export const proposed = (day, meal) => { const id = page.home(); return together(ideas(id, day, meal)).map((x) => ({ dish: x.dish, by: wanted(id, x.by) })); };

// ---------------------------------------------------------------- Fragen und Vorschlagen

/** Der offene Dialog, und ob es darin noch etwas zu sagen gibt: Vielleicht hat inzwischen jemand die Mahlzeit geplant. */
let shown = null;
const watch = (stale) => { shown = { is: $('sheet').firstChild, stale }; };
export function look() {
  if (!shown) return; if (!$('sheet').open || $('sheet').firstChild !== shown.is) { shown = null; return; }
  if (shown.stale()) { shown = null; page.closeSheet(); settled(); }
}
function askSheet(day, meal) {
  const id = page.home(), there = about(id, day, meal), all = others(id), note = el('textarea', { rows: 2, maxLength: LONGEST_NOTE, value: there?.note ?? '' });
  // Leer heisst alle, auch wer später dazukommt. Jemand muss gefragt sein.
  let to = all.map((p) => p.id).filter((p) => !there?.to.length || there.to.includes(p)); if (!to.length) to = all.map((p) => p.id);
  const chips = el('.chips', { role: 'group', 'aria-label': T`Wen fragst du?` }, all.map((p) => el('button', { type: 'button', 'aria-pressed': String(to.includes(p.id)), onclick: (e) => {
    const now = to.includes(p.id) ? to.filter((x) => x !== p.id) : [...to, p.id]; if (!now.length) return;
    to = now; e.currentTarget.setAttribute('aria-pressed', String(to.includes(p.id)));
  } }, p.name)));
  const send = () => { page.closeSheet(); ask(id, day, meal, to.length === all.length ? [] : to, note.value); };
  page.form(T`Was soll ich kochen?`, el('p', {}, mealLine({ day, meal })), all.length > 1 && [el('h3', {}, T`Wen fragst du?`), chips], field(T`Nachricht (freiwillig)`, note),
    el('p.soft.small', {}, T`Die anderen schlagen ein Rezept vor oder schreiben, was sie gern hätten, und du wählst aus. Sie sehen die Frage in der App, auf Android nach einer Weile auch als Benachrichtigung. Wer eine ältere Version nutzt, sieht sie nicht.`),
    el('button.btn', { onclick: send }, there ? T`Speichern` : T`Fragen`), there && el('button.btn.line', { onclick: () => { page.closeSheet(); over(id, there); } }, T`Nicht mehr fragen`));
  watch(() => (there ? !holds(id, there) : !mayAsk(id, day, meal)));
}
/** Ein Rezept, oder einfach, was man gern hätte. */
function proposeSheet(id, w) {
  if (!holds(id, w)) return settled();
  const send = (d) => { if (!d) return; page.closeSheet(); propose(id, w, d); };
  page.picker({ home: id, title: T`Was soll ${nameIn(id, w.by, w.who)} kochen?`, hint: T`Rezept suchen oder etwas schreiben`, offers: (text) => T`«${text}» vorschlagen`, most: LONGEST, head: () => [el('p', {}, mealLine(w)), quoted(w, 'p.soft')], written: (text) => send(dish(text)), pick: (recipe, name) => send(dish(name, recipe)) });
  watch(() => !holds(id, w));
}
