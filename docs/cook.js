// Der Kochmodus: ein Schritt nach dem anderen, gross geschrieben. Ein Schritt zeigt, was zu ihm gehört, und sonst nichts: einen Timer
// nur dort, wo etwas Zeit braucht, Mengen nur von dem, was jetzt hineinkommt (wie CookingScreen.kt, CookPages.kt und CookTools.kt).
import { $, el, icon, field, tight } from './dom.js';
import { db, MOST, forField } from './core.js';
import { t as T, german, lang, locale } from './i18n.js';
import { cookPlan, cookTimes, cookWeights, swapNames, swapsFor, aloud, amountLeft, usualPlace, fromTheTap } from './understand.js';
import { timers, onTimers, start, startFree, toggle, addMinutes, again, wave, clear, clearDish, restore, running, anyRunning, left, over, clock, lasts } from './timers.js';
import { move, bump, pop, slide, confetti } from './motion.js';
import { whenFree } from './pages.js';

/** Was die Hauptseite dafür kann (setup in app.js). */
let app = null;
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase(), among = (names, n) => names.some((x) => same(x, n));

// ---------------------------------------------------------------- Sterne und Notizen, je Gericht

const dishKey = (r) => r.of ?? r.id;
const put = (what, r, value) => { const { [dishKey(r)]: _, ...rest } = db.get(what, {}); db.set(what, value ? { ...rest, [dishKey(r)]: value } : rest); };
/** Einmal lesen, viele Rezepte fragen. */
export const allStars = () => { const all = db.get('stars', {}); return (r) => { const n = all[dishKey(r)]; return n >= 1 && n <= 5 ? Math.floor(n) : 0; }; };
export const starsOf = (r) => allStars()(r);
export const starText = (n) => (n === 1 ? T`1 Stern` : T`${n} Sterne`);
/** Fünf Sterne zum Antippen. Derselbe nochmals nimmt die Bewertung weg. */
export function starRow(r, after = () => {}, label = '') {
  const box = el('.stars', { role: 'group', 'aria-label': T`Deine Bewertung` });
  const fill = () => { const n = starsOf(r); fresh(box, [label && el('span', {}, label), el('span.five', {}, [1, 2, 3, 4, 5].map((i) => el(i <= n ? 'button.icon.on' : 'button.icon', { 'data-act': 'star' + i, 'aria-pressed': String(i === n), 'aria-label': starText(i), onclick: () => {
    put('stars', r, starsOf(r) === i ? 0 : i); fill(); for (const s of box.querySelectorAll('.on')) bump(s); after();
  } }, icon(i <= n ? 'star' : 'unstar'))))]); };
  fill(); return box;
}
const NOTE = 1000;
const noteOf = (r) => { const t = db.get('cookNotes', {})[dishKey(r)]; return typeof t === 'string' ? t : ''; };
/** «Weniger Salz»: steht beim nächsten Mal auf der ersten Seite. Jeder Buchstabe ist sofort gespeichert. */
const noteField = (r) => field(T`Notiz fürs nächste Mal`, el('textarea', { rows: 2, value: noteOf(r), placeholder: T`Zum Beispiel: weniger Salz, 5 Minuten länger`, oninput: (e) => {
  const t = forField(e.target.value, NOTE); if (t !== e.target.value) e.target.value = t;
  put('cookNotes', r, t.trim());
} }));

// ---------------------------------------------------------------- was auf dem Herd steht

const KEY = 'stove', DAY = 24 * 3600000, FEW = 4;
/**
 * Die angefangenen Gerichte: {key (Kennung des Rezepts), name, steps (Texte), page, people, ready (was schon bereitliegt), at (wann zuletzt),
 * counted (steht unter «Zuletzt gekocht»), celebrated, empty (was leer ist), other (halb getippt), listed (was davon schon auf der Einkaufsliste steht),
 * used, applied, saved}. Seite 0 heisst bereitlegen, dann kommt jeder Schritt, zuletzt «Guten Appetit!».
 */
let dishes = [], open = null, recipe = null, plan = null;
const blank = () => ({ ready: [], empty: [], other: '', listed: [], used: {} });
const finished = (d) => d.page > d.steps.length;
/** Etwas davon braucht noch Zeit, ein Kuchen zum Auskühlen oder ein Teig im Kühlschrank. */
const timed = (d) => timers.some((t) => t.desk === d.key && !t.done);
/** Einer läuft noch, oder er hat geklingelt und niemand hat es bestätigt. */
const ticks = (d) => timers.some((t) => t.desk === d.key);
const fits = (d) => d && typeof d.key === 'string' && typeof d.name === 'string' && Array.isArray(d.steps) && d.steps.every((s) => typeof s === 'string') && Number.isInteger(d.page) && d.page >= 0 && d.page <= d.steps.length + 1 && d.people > 0;
/** Von gestern: Es steht nicht mehr auf dem Herd, aber vielleicht muss davon noch etwas auf die Einkaufsliste (catchUp). */
let late = [];
function load() {
  const saved = db.get(KEY), young = (d) => Date.now() - d.at < DAY;
  // sent: So stand es bis 1.13 da, für alles zusammen.
  const all = (Array.isArray(saved) ? saved : []).filter(fits).map(({ sent, ...d }) => ({ ...blank(), listed: sent ? [...(d.empty ?? [])] : [], ...d }));
  dishes = all.filter(young); late = all.filter((d) => !young(d));
}
function save() { const all = [...dishes, ...late]; try { if (all.length) db.set(KEY, all); else db.del(KEY); } catch { /* Speicher voll: Es gilt trotzdem, bis die Seite zugeht */ } }
/** Fertig und ohne Timer, oder gestern begonnen: Das steht nicht mehr auf dem Herd. Was noch auf die Einkaufsliste muss, wartet auf catchUp oder gehört einem zweiten Fenster. */
export function tidy() {
  const gone = dishes.filter((d) => d !== open && !ticks(d) && !due(d).length && (finished(d) || Date.now() - d.at >= DAY));
  if (gone.length) { dishes = dishes.filter((d) => !gone.includes(d)); save(); bar(); }
}

/** Mit einem Rezept an den Herd, oder zurück dorthin, wenn es schon draufsteht. done: gleich zur letzten Seite. */
export function cook(r, people, done = false) {
  const steps = app.steps(r), page = steps.length + 1;
  let d = dishes.find((x) => x.key === r.id);
  // Ein fertiges Gericht geht nicht weiter, sondern beginnt von vorne.
  if (d && d !== open && finished(d) && !timed(d)) { quit(d); d = null; }
  if (!d) { after.delete(r.id); dishes.push(d = { ...blank(), key: r.id, page: 0 }); }
  Object.assign(d, { name: r.name, steps, people, page: done ? page : Math.min(d.page, page), at: Date.now() });
  // Zu viele: Das älteste geht, aber keines, dessen Timer noch läuft oder klingelt.
  for (const x of dishes.filter((x) => x !== d && x !== open && !ticks(x)).sort((a, b) => a.at - b.at).slice(0, Math.max(0, dishes.length - FEW))) quit(x);
  save(); show(d, r);
}
/** Zurück zu einem angefangenen Gericht. Ohne Rezeptbuch, oder wenn das Rezept inzwischen gelöscht ist, stehen immer noch die Schritte da. */
async function resume(d, page) {
  if (d.key.startsWith('b:')) await app.book();
  if (!dishes.includes(d)) return;
  const r = app.recipe(d.key), steps = r && app.steps(r);
  if (r) { if (steps.length !== d.steps.length) d.page = Math.min(d.page, steps.length + 1); Object.assign(d, { name: r.name, steps }); }
  if (page) d.page = Math.min(page, d.steps.length);
  d.at = Date.now(); save();
  show(d, r ?? { id: d.key, name: d.name, minutes: 0, diet: 'MEAT', tools: [], own: { id: d.key.slice(2), name: d.name, minutes: 0, servings: 0, ingredients: [], steps: d.steps } });
}
/** Weg vom Herd. Begonnenes bleibt; wer nur die erste Seite ansah, lässt nichts zurück. */
function leave(d) {
  const begun = d.page > 0 || d.ready.length > 0;
  if ((finished(d) || !begun) && !timed(d)) quit(d); else { sendEmpty(d); save(); }
}
/** Was leer ist und noch nicht auf der Einkaufsliste steht, auch halb Getipptes. */
const due = (d) => { const typed = d.other.trim(); return (typed && !among(d.empty, typed) ? [...d.empty, typed] : d.empty).filter((n) => !among(d.listed, n)); };
/** Es kommt auf die Einkaufsliste, wie es auf der letzten Seite steht: Schliessen genügt. */
function sendEmpty(d, afterwards = false) {
  const news = due(d); d.other = ''; if (!news.length) return;
  d.empty.push(...news.filter((n) => !among(d.empty, n))); d.listed.push(...news); save();
  app.empty(news, () => {
    // «Rückgängig» nimmt auch das Häkchen weg, sonst käme es beim Schliessen gleich wieder.
    const x = dishes.find((o) => o.key === d.key) ?? d; for (const k of ['empty', 'listed']) x[k] = x[k].filter((n) => !among(news, n));
    save(); if (open === x) ui.page.querySelector('.empties')?.fill();
  }, afterwards && d);
}
export const owes = () => [...late, ...dishes].some((d) => d !== open && due(d).length > 0);
/** Das iPhone räumt Seiten im Hintergrund weg, und viele wischen die App weg, statt zu schliessen: Was da auf der letzten Seite angetippt war, kommt beim nächsten Start auf die Liste. */
export function catchUp() {
  const all = [...late, ...dishes]; late = [];
  for (const d of all) if (d !== open) sendEmpty(d, true);
  tidy(); save();
}
function quit(d) { sendEmpty(d); dishes = dishes.filter((x) => x !== d); after.delete(d.key); save(); clearDish(d.key); bar(); }

export const isOpen = () => !!open;
/** Neu laden darf die Seite jetzt nicht: Der nächste Tipp wäre nötig, bis wieder etwas klingeln kann. */
export const isBusy = () => !!open || anyRunning();

// ---------------------------------------------------------------- vorlesen

const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
/** Gilt nur für diese Mahlzeit: Das Handy soll nicht morgen von selbst zu reden beginnen. */
let speaks = false, saying = null;
/** Die mitgelieferten Rezepte gibt es deutsch und englisch, eigene in der Sprache der App. */
const stepLang = () => (german ? 'de-DE' : !recipe?.own && lang !== 'en' ? 'en-GB' : locale);
/** Am Computer lesen manche Browser mit Stimmen aus dem Internet vor. Gibt es für die Sprache auch eine auf dem Gerät, dann die: Was jemand kocht, geht sonst niemanden etwas an. Auf dem iPhone sind alle auf dem Gerät, dort bleibt es bei der eingestellten. */
function ownVoice(language) {
  const all = speechSynthesis.getVoices().filter((v) => v.lang.slice(0, 2).toLowerCase() === language.slice(0, 2)), own = all.filter((v) => v.localService);
  return own.length < all.length ? own.find((v) => v.lang.replace('_', '-') === language) ?? own[0] : null;
}
function say(text, language, afterwards = false) {
  if (!speaks || !canSpeak) return;
  try {
    if (!afterwards) speechSynthesis.cancel();
    saying = new SpeechSynthesisUtterance(aloud(text, language.slice(0, 2))); saying.lang = language; saying.rate = 0.95;
    const voice = ownVoice(language); if (voice) saying.voice = voice;
    speechSynthesis.speak(saying);
  } catch (e) { console.warn('Vorlesen', e); }
}
const hush = () => { if (canSpeak) try { speechSynthesis.cancel(); } catch { /* dann eben nicht */ } };
const readPage = () => { const d = open, p = d.page; if (p > 0 && p <= d.steps.length) say(plan.steps[p - 1].text, stepLang()); else say(p ? T`Guten Appetit!` : d.name, german ? 'de-DE' : p || recipe.own ? locale : stepLang()); };

// ---------------------------------------------------------------- der Bildschirm bleibt an

let lock = null, asking = false, touchedAt = 0;
/** Solange jemand kocht. Bleibt das Gerät eine Stunde liegen und es läuft kein kürzerer Timer, darf es wieder schlafen. */
const wanted = () => document.visibilityState === 'visible' && (timers.some((t) => running(t) && left(t) < 3 * 3600) || (!!open && Date.now() - touchedAt < 3600000));
async function stayAwake() {
  if (!navigator.wakeLock || asking) return;
  if (wanted() && !lock) {
    asking = true;
    try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } catch { lock = null; }
    asking = false;
  }
  if (!wanted() && lock) { const l = lock; lock = null; l.release().catch(() => {}); }
}

// ---------------------------------------------------------------- Bausteine

const dialog = $('cook');
/** Zeichnet einen Teil neu. Wer dort gerade etwas angewählt hatte, bleibt darauf. */
function fresh(box, parts) {
  const on = box.contains(document.activeElement) ? document.activeElement.dataset.act : null;
  box.replaceChildren(...parts.flat(9).filter(Boolean));
  if (on) (box.querySelector(`[data-act="${CSS.escape(on)}"]`) ?? box.querySelector('button:not(:disabled)'))?.focus({ preventScroll: true });
}
/** Etwas zum Merken. strong: Es ist jetzt dran. */
const notice = (sym, text, done, strong = !!done) => el(strong ? '.notice.strong' : '.notice', { role: strong ? 'alert' : null }, icon(sym), el('span', {}, tight(text)), done && el('button.btn.text', { 'data-act': 'ok:' + text, onclick: done }, 'OK'));
const hint = (text) => el('p.soft.small', {}, text);
/** «25 Min. backen», oder nur die Zeit, wenn der Satz darum herum zu lang für einen Knopf ist. */
const timeName = (t) => (t.said.length <= 28 ? t.said : lasts(t.seconds));
const mine = (d, p) => timers.filter((t) => t.desk === d.key && t.step === p);
/** Ein Timer, den jemand bei einem Schritt selbst stellt, neben denen für die geschriebenen Zeiten. */
const OWN = 90;
const about = () => ({ dish: open.name, desk: open.key });
const begin = (time, step, slot) => { start({ seconds: time.seconds, step, slot, label: timeName(time), reminders: time.reminders, ...about() }); };
function beginOwn(minutes, name, step) {
  if (step) start({ seconds: minutes * 60, step, slot: OWN, label: name || T`Schritt ${step}`, ...about() });
  else startFree({ seconds: minutes * 60, label: name || T`Timer`, ...about() });
}
const pauseName = (t) => (running(t) ? T`Timer anhalten` : T`Timer weiterlaufen lassen`);
/** «Pro Seite 3 Min. braten»: Die erste Seite ist fertig. */
const SIDE = /(?:^|[^\p{L}])(?:seiten?|hautseite|side|côté|lato|lado)(?![\p{L}])/iu;

/** Grosser runder Timer wie an einem Küchengerät: die Zeit in der Mitte, der Ring zeigt, wie viel noch bleibt. */
function dial(t, small, named) {
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), act = (k) => `t${t.id}:${k}`, s = left(t);
  ring.setAttribute('viewBox', '0 0 100 100'); ring.setAttribute('aria-hidden', 'true');
  for (const cls of ['track', 'turn']) {
    const c = document.createElementNS(ring.namespaceURI, 'circle');
    for (const [k, v] of Object.entries({ cx: 50, cy: 50, r: 46, class: cls, pathLength: 100, transform: 'rotate(-90 50 50)' })) c.setAttribute(k, v);
    ring.append(c);
  }
  const box = el('.dial' + (small ? '.low' : '') + (t.done ? '.over' : ''), { role: 'group', 'aria-label': t.label, 'data-timer': t.id },
    el('.face', {}, ring, el('.in', {}, el('b' + (s >= 3600 ? '.long' : ''), { role: t.done ? 'alert' : 'timer' }, t.done ? T`Zeit ist um!` : clock(s)),
      !t.done && el('button.icon', { 'data-act': act('stop'), 'aria-label': pauseName(t), onclick: () => toggle(t) }, icon(running(t) ? 'pause' : 'play')))),
    el('.dial-side', {}, named && el('p.soft.small', {}, tight(t.label)), t.done && el('p.since.soft.small', { hidden: !since(t) }, since(t)), el('.btns', {}, t.done ? [
      el('button.btn', { 'data-act': act('ok'), onclick: () => clear(t) }, 'OK'),
      el('button.btn.line', { 'data-act': act('again'), onclick: () => again(t) }, SIDE.test(t.label) ? T`Andere Seite` : T`Nochmals`),
      el('button.btn.line', { 'data-act': act('1'), onclick: () => addMinutes(t, 1) }, `+ 1 ${T`Min.`}`)] : [
      el('button.btn.line.less', { 'data-act': act('-1'), disabled: s <= 60, onclick: () => { if (left(t) > 60) addMinutes(t, -1); } }, '− 1'),
      el('button.btn.line', { 'data-act': act('1'), onclick: () => addMinutes(t, 1) }, `+ 1 ${T`Min.`}`),
      el('button.btn.line', { 'data-act': act('5'), onclick: () => addMinutes(t, 5) }, '+ 5'),
      el('button.icon', { 'data-act': act('x'), 'aria-label': T`Timer löschen`, onclick: () => clear(t) }, icon('close'))])));
  turn(box, t); return box;
}
/** Wie lange es schon fertig ist, ab einer Minute. */
const since = (t) => { const m = Math.floor(over(t) / 60); return m ? T`Seit ${lasts(m * 60)} fertig` : ''; };
const turn = (box, t) => { const c = box.querySelector('.turn'); c?.setAttribute('stroke-dasharray', `${t.done || !t.total ? 0 : Math.max(0.01, (left(t) / t.total) * 100)} 200`); };
/** Ein Timer, der zu einer anderen Seite oder einem anderen Gericht gehört, in einer Zeile. */
function timerLine(t) {
  const act = (k) => `t${t.id}:${k}`, d = dishes.find((x) => x.key === t.desk), go = t.step > 0 && d;
  const inside = [icon(t.done ? 'alarm' : 'timer'), !t.done && el('b.secs', {}, clock(left(t))), el('span', {}, t.done && el('b', {}, T`Zeit ist um!`), el('small.small', {}, [t.desk !== open?.key && t.dish, tight(t.label)].filter(Boolean).join(' · ')), t.reminder && el('b.small', {}, T`Jetzt: ` + tight(t.reminder)))];
  return el(t.done ? '.clock.over' : '.clock', { 'data-timer': t.id, role: t.done || t.reminder ? 'alert' : null },
    go ? el('button.grow', { 'data-act': act('go'), onclick: () => (d === open ? turnTo(t.step) : resume(d, t.step)) }, inside) : el('.grow', {}, inside),
    t.done ? el('button.btn.text', { 'data-act': act('ok'), onclick: () => clear(t) }, 'OK') : [
      el('button.icon', { 'data-act': act('stop'), 'aria-label': pauseName(t), onclick: () => toggle(t) }, icon(running(t) ? 'pause' : 'play')),
      el('button.icon', { 'data-act': act('x'), 'aria-label': T`Timer löschen`, onclick: () => clear(t) }, icon('close'))]);
}
/** Jede Sekunde: nur die Zahlen und Ringe. */
function tick() {
  for (const box of document.querySelectorAll('[data-timer]')) {
    const t = timers.find((x) => x.id === +box.dataset.timer); if (!t) continue;
    if (t.done) { const p = box.querySelector('.since'), text = since(t); if (p && p.textContent !== text) { p.textContent = text; p.hidden = !text; } continue; }
    const s = left(t), b = box.querySelector('b'), text = clock(s); if (!b || b.textContent === text) continue;
    b.textContent = text; b.classList.toggle('long', s >= 3600); turn(box, t);
    const less = box.querySelector('.less'); if (less) less.disabled = s <= 60;
  }
}

// ---------------------------------------------------------------- der Rahmen

/** Die festen Teile: oben, die Seite, daneben die Zutaten, unten. Sie bleiben stehen, damit beim Blättern nichts springt und die Tastatur bleibt, wo sie war. */
let ui = null;
function build() {
  const title = el('h2', { id: 'cooking' }), live = el('span.unseen', { 'aria-live': 'polite' });
  const voice = canSpeak && el('button.icon.aloud', { 'aria-label': T`Vorlesen`, 'aria-pressed': 'false', onclick: () => { speaks = !speaks; voice.setAttribute('aria-pressed', String(speaks)); if (speaks) readPage(); else hush(); } }, icon('voice'));
  const bars = el('.leaf-bars'), step = el('button.btn.text.way', { onclick: stepsSheet }), foods = el('button.btn.tint.foods', { onclick: foodsSheet }, T`Zutaten`), kit = el('.kit', {}, foods, el('button.btn.tint', { onclick: () => toolsSheet() }, T`Werkzeuge`));
  const page = el('.leaf', { tabIndex: -1 }), aside = el('aside.beside-step', { 'aria-label': T`Zutaten` }), clocks = el('.clocks'), others = el('.chips');
  const back = el('button.btn.line', { onclick: () => turnTo(open.page - 1) }, icon('back'), el('span', {}, T`Zurück`)), next = el('button.btn.next', { autofocus: true, onclick: () => { if (finished(open)) dialog.close(); else turnTo(open.page + 1); } });
  ui = { title, live, voice, bars, step, foods, kit, page, aside, clocks, others, back, next };
  dialog.replaceChildren(
    el('.cook-top', {}, el('button.icon.away', { 'aria-label': T`Schliessen`, onclick: () => dialog.close() }, icon('close')), title, voice, bars, step, kit),
    el('.cook-mid', {}, page, aside), el('.cook-bottom', {}, el('.going', {}, clocks, others), el('.cook-nav', {}, back, next)), live);
  dialog.setAttribute('aria-labelledby', 'cooking');
  swipe(page);
}
/** Mit dem Finger blättern: Die Seite kommt ein Stück mit. */
function swipe(area) {
  let from = null, x = 0;
  const touch = (e) => [...e.changedTouches].find((t) => t.identifier === from?.id), rest = () => { const inner = area.firstChild; if (inner && x) { move(inner, [{ transform: inner.style.transform }, { transform: 'none' }], 160); inner.style.transform = ''; } x = 0; };
  area.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) { from = null; return rest(); }
    if (e.target.closest('input, textarea')) return;
    const t = e.changedTouches[0]; from = { id: t.identifier, x: t.clientX, y: t.clientY, on: false }; x = 0;
  }, { passive: true });
  area.addEventListener('touchmove', (e) => {
    const t = from && touch(e); if (!t) return;
    // Der zweite Finger kann auch neben der Seite liegen.
    if (e.touches.length > 1) { from = null; return rest(); }
    const dx = t.clientX - from.x, dy = t.clientY - from.y;
    if (!from.on) { if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return; if (Math.abs(dx) < 1.2 * Math.abs(dy) || !e.cancelable) { from = null; return; } from.on = true; }
    if (e.cancelable) e.preventDefault();
    const free = dx < 0 ? !finished(open) : open.page > 0; x = dx;
    if (area.firstChild) area.firstChild.style.transform = `translateX(${dx / (free ? 2.5 : 8)}px)`;
  }, { passive: false });
  const release = (e) => {
    if (!from || !touch(e)) return;
    const { on } = from, way = x; from = null; if (!on) return;
    rest();
    if (e.type === 'touchend' && Math.abs(way) > 80) turnTo(open.page - Math.sign(way));
  };
  area.addEventListener('touchend', release); area.addEventListener('touchcancel', release);
}
function show(d, r) {
  if (open && open !== d) leave(open);
  if (open !== d) unfolded = new Set();
  open = d; recipe = r; touchedAt = Date.now();
  if (!ui) build();
  if (!dialog.open) dialog.showModal();
  draw(); slide(dialog, 0, 48, 250); bar(); stayAwake();
}
function turnTo(p) {
  const d = open, from = d.page; if (p < 0 || p > d.steps.length + 1 || p === from) return;
  d.page = p; d.at = Date.now(); save(); draw(from);
}
/** Zeichnet die offene Seite. from: von welcher jemand kommt. */
function draw(from) {
  const d = open, n = d.steps.length, p = d.page;
  plan = cookPlan(recipe, d.steps, d.people);
  ui.title.textContent = d.name; ui.title.classList.toggle('unseen', !p);
  const name = (i) => (i === 0 ? T`Bereitlegen` : i > n ? T`Fertig` : T`Schritt ${i}`);
  // Bei sehr vielen Schritten wären die Striche zu schmal zum Antippen.
  fresh(ui.bars, n > 22 ? [el('progress', { max: n + 1, value: p, 'aria-label': name(p) })] : Array.from({ length: n + 2 }, (_, i) => el(i <= p ? 'button.on' : 'button', { 'data-act': 'p' + i, 'aria-label': name(i), 'aria-current': i === p ? 'step' : null, onclick: () => turnTo(i) })));
  ui.step.hidden = ui.kit.hidden = p > n; ui.step.replaceChildren(el('span', {}, p ? T`Schritt ${p} von ${n}` : T`Bereitlegen`), icon('down')); ui.step.setAttribute('aria-label', (p ? T`Schritt ${p} von ${n}` : T`Bereitlegen`) + ', ' + T`Alle Schritte`);
  ui.foods.hidden = !p;
  ui.back.disabled = !p;
  ui.next.replaceChildren(el('span', {}, p === 0 ? T`Kochen starten` : p < n ? T`Weiter` : p === n ? T`Fertig` : T`Schliessen`), ...(p < n ? [icon('next')] : []));
  if (document.activeElement === ui.back && !p) ui.next.focus();
  dialog.dataset.at = p === 0 ? 'start' : p > n ? 'end' : 'step';
  const inner = el('.leaf-in', {}, p === 0 ? preparePage(d) : p <= n ? stepPage(d, p) : donePage(d));
  // Was dort angewählt war, ist weg: Tasten und Vorlesehilfen machen auf der neuen Seite weiter.
  const inside = ui.page.contains(document.activeElement);
  ui.page.replaceChildren(inner); ui.page.scrollTop = 0; if (inside) ui.page.focus({ preventScroll: true });
  ui.aside.hidden = p === 0 || p > n; if (!ui.aside.hidden) { ui.aside.replaceChildren(el('h3', {}, T`Zutaten`), ...foodList(d, p)); follow(ui.aside); }
  bottom();
  if (from !== undefined) { slide(inner, 32 * Math.sign(p - from), 0); ui.live.textContent = p && p <= n ? `${T`Schritt ${p} von ${n}`}. ${plan.steps[p - 1].text}` : name(p); }
  if (speaks) readPage(); else hush();
  if (p > n && !d.celebrated) { d.celebrated = true; save(); confetti(dialog, inner.querySelector('.done')); }
}
/** Rückt eine lange Liste so, dass zu sehen ist, was gerade dran ist; hat nicht alles Platz, dann das Erste davon. */
const follow = (box) => { const lit = [...box.querySelectorAll('.lit')]; for (const x of [lit.at(-1), lit[0]]) x?.scrollIntoView?.({ block: 'nearest' }); };
/** Timer anderer Schritte und Gerichte bleiben hier unten zu sehen, zuoberst was klingelt, darunter die anderen Gerichte. */
function bottom() {
  const d = open;
  fresh(ui.clocks, timers.filter((t) => t.desk !== d.key || t.step !== d.page || !d.page).sort((a, b) => !!b.done - !!a.done).map(timerLine));
  fresh(ui.others, dishes.filter((o) => o !== d && !finished(o)).map((o) => el('button', { 'data-act': 'to:' + o.key, onclick: () => resume(o) }, icon('swap'), el('span', {}, T`Zu «${o.name}»`))));
}
dialog.addEventListener('close', () => { const d = open; open = null; hush(); if (d) leave(d); bar(); stayAwake(); app.closed(); });
dialog.addEventListener('cancel', (e) => { if (e.target !== dialog || !open) return; if (open.page) { e.preventDefault(); turnTo(open.page - 1); } });
document.addEventListener('keydown', (e) => {
  if (!open || $('sheet').open || e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
  // Zurück geht Seite um Seite. Der Dialog selbst (cancel) lässt sich das nur zweimal sagen, dann ginge er zu.
  const to = { ArrowRight: 1, ArrowLeft: -1, Escape: open.page ? -1 : 0 }[e.key];
  if (to && (e.key === 'Escape' || !e.target.closest('input, textarea, select'))) { e.preventDefault(); turnTo(open.page + to); }
});
dialog.addEventListener('pointerdown', () => { touchedAt = Date.now(); stayAwake(); }, { passive: true });

// ---------------------------------------------------------------- bereitlegen

const known = new Map();
/** Bei welchen Zutaten der Ersatz aufgeklappt ist. */
let unfolded = new Set();
/** Für wie viele, was man vorher wissen muss, und alles, was auf den Tisch gehört. */
function preparePage(d) {
  const r = recipe, base = r.own ? r.own.servings : 2, note = noteOf(r), written = plan.steps.some((s) => s.written);
  const count = (n) => () => { d.people = Math.min(2 * MOST, Math.max(1, d.people + n)); save(); const at = ui.page.scrollTop; plan = cookPlan(r, d.steps, d.people); fresh(ui.page.firstChild, preparePage(d)); ui.page.scrollTop = at; };
  const list = el('.needs');
  const fill = () => {
    const home = app.home(), lines = app.lines(r, home.pantry, d.people), basics = lines.filter((l) => l.kind === 'B');
    fresh(list, [lines.filter((l) => l.kind !== 'B').map((l) => {
      const key = l.de || l.name, ok = d.ready.includes(key), missing = l.state !== 'HAVE' && !ok, listed = missing && app.listed(home, l.buy.name), swaps = missing && l.state === 'MISSING' && l.de ? known.get(swapKey(l.de)) ?? [] : [];
      const more = el('ul.swaps', { hidden: !unfolded.has(key) }, swapList(swaps));
      return el(ok ? '.need.ok' : '.need', {}, el('button.grow', { role: 'checkbox', 'aria-checked': String(ok), 'data-act': 'n:' + key, onclick: () => {
        d.ready = ok ? d.ready.filter((k) => k !== key) : [...d.ready, key]; save(); fill(); if (!ok) bump(list.querySelector(`[data-act="${CSS.escape('n:' + key)}"] svg`));
      } }, icon(ok ? 'done' : 'circle'), el('span.plain', {}, tight([l.amount, l.name].filter(Boolean).join('  ')) + (l.spare && l.amount !== T`nach Wunsch` ? T` (nach Wunsch)` : ''),
        missing && el(listed ? 'small.small.good-news' : 'small.small.soft', {}, listed ? T`Auf der Einkaufsliste` : l.state === 'SHORT' ? T`Es fehlen noch ${l.short}` : T`Nicht im Vorrat`))),
      swaps.length > 0 && el('button.btn.text', { 'data-act': 's:' + key, 'aria-expanded': String(!more.hidden), onclick: (e) => { more.hidden = !more.hidden; e.currentTarget.setAttribute('aria-expanded', String(!more.hidden)); if (more.hidden) unfolded.delete(key); else { unfolded.add(key); pop(more); } } }, T`Ersatz`), more);
    }), basics.length > 0 && el('p.soft.small', {}, T`Dazu: ` + basics.map((l) => l.name).join(', '))]);
  };
  // Was fehlt, lässt sich vielleicht ersetzen. Das weiss erst die Tabelle dazu.
  const home = app.home(), swapKey = (de) => JSON.stringify([de, diet(), home.pantry.map((i) => i.name)]);
  const without = app.lines(r, home.pantry, d.people).filter((l) => l.kind !== 'B' && l.state === 'MISSING' && l.de && !known.has(swapKey(l.de)));
  if (without.length) Promise.all(without.map(async (l) => { const s = await swapsFor(l.de, diet(), home.pantry); if (known.size > 200) known.clear(); known.set(swapKey(l.de), s); return s.length; })).then((n) => { if (n.some(Boolean)) whenFree(() => { if (list.isConnected) fill(); }); });
  fill();
  return [el('h1.dish-name', {}, d.name),
    el('.facts', {}, r.minutes > 0 && el('span.soft', {}, icon('clock'), T`${r.minutes} Min.`),
      base > 0 && el('span.people', {}, el('button.icon', { 'data-act': 'fewer', 'aria-label': T`Weniger Portionen`, disabled: d.people <= 1, onclick: count(-1) }, icon('minus')), el('b', { role: 'status' }, d.people === 1 ? T`1 Portion` : T`${d.people} Portionen`), el('button.icon', { 'data-act': 'more', 'aria-label': T`Mehr Portionen`, disabled: d.people >= 2 * MOST, onclick: count(1) }, icon('plus')))),
    note && notice('note', T`Deine Notiz: ` + note),
    plan.waits.map((w) => notice('hourglass', w.night ? T`Schritt ${w.step} dauert über Nacht.` : T`In Schritt ${w.step} musst du warten: ${lasts(w.seconds)}`)),
    plan.oven && notice('fire', plan.oven.step === 1 && !plan.oven.written ? T`Den Backofen jetzt auf ${plan.oven.celsius} °C vorheizen.` : T`Der Backofen braucht ${plan.oven.celsius} °C, ab Schritt ${plan.oven.step}.`),
    written && hint(T`In einzelnen Schritten gelten die Mengen für ${base} Portionen. Es steht dort dabei.`), list];
}
const swapList = (swaps) => swaps.map((w) => el('li', {}, w.text, w.have && el('small.small.good-news', {}, T`Hast du im Vorrat`)));
const diet = () => (recipe.own ? app.diet() : recipe.diet);
/** Alle Zutaten zum Nachschauen; die von diesem Schritt sind hervorgehoben. */
function foodList(d, p) {
  const now = new Set((plan.steps[p - 1]?.foods ?? []).map((f) => f.name)), lines = app.lines(recipe, [], d.people), basics = lines.filter((l) => l.kind === 'B');
  return [el('ul.foods-all', {}, lines.filter((l) => l.kind !== 'B').map((l) => el(now.has(l.name.split(' (')[0]) ? 'li.lit' : 'li', {}, el('span', {}, l.name), ' ', el('b', {}, tight(l.amount))))),
    basics.length > 0 && el('p.soft.small', {}, T`Dazu: ` + basics.map((l) => l.name).join(', '))].filter(Boolean);
}

// ---------------------------------------------------------------- ein Schritt

function stepPage(d, p) {
  const s = plan.steps[p - 1], times = el('.times'), base = recipe.own ? recipe.own.servings : 2, next = plan.steps[p];
  const fill = () => {
    const all = mine(d, p), own = all.filter((t) => t.slot >= s.times.length), small = all.length > 1, one = (t) => dial(t, small, small || !s.text.toLowerCase().includes(t.label.toLowerCase()));
    fresh(times, [
      s.times.map((time, slot) => { const t = all.find((x) => x.slot === slot); return t ? one(t) : el('button.btn.clock-start', { 'data-act': 'go' + slot, 'aria-label': `${T`Timer stellen`}: ${timeName(time)}`, onclick: () => { begin(time, p, slot); times.querySelector('.dial')?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }); } }, icon('timer'), el('span', {}, tight(timeName(time)))); }),
      own.length ? own.map(one) : s.minutes !== null && el('button.btn.line', { 'data-act': 'set', onclick: () => timerSheet({ minutes: s.minutes, step: p }) }, icon('timer'), T`Timer stellen`),
      all.filter((t) => t.reminder).map((t) => notice('bell', T`Jetzt: ` + t.reminder, () => wave(t))),
      all.some(running) && !all.some((t) => t.done) && !db.get('ringHint') && notice('bell', ringHint(), () => { db.set('ringHint', 1); fill(); }, false)]);
  };
  times.fill = fill; fill();
  return [el('p.step', { lang: stepLang().slice(0, 2) }, tight(s.text)),
    s.written && hint(T`Die Mengen in diesem Schritt sind für ${base} Portionen.`),
    s.foods.length > 0 && el('ul.step-foods', { 'aria-label': T`Zutaten` }, s.foods.map((f) => el('li', {}, f.name, ' ', el('b', {}, tight(f.amount) + (f.shared ? T` insgesamt` : ''))))),
    times,
    plan.oven && !plan.oven.written && plan.oven.step - 1 === p && notice('fire', T`Den Backofen auf ${plan.oven.celsius} °C vorheizen, er wird im nächsten Schritt gebraucht.`),
    next && el('p.after.soft.small', {}, T`Danach: ` + tight(next.text))];
}
/** Anders als eine richtige App kann eine Webseite nicht klingeln, wenn sie zu ist. */
const ringHint = () => (lock ? T`Der Timer klingelt nur, solange die App offen ist. Der Bildschirm bleibt darum an.` : T`Der Timer klingelt nur, solange die App offen und der Bildschirm an ist.`);

// ---------------------------------------------------------------- fertig

/** Was gebraucht wurde und jetzt leer sein kann, einmal ausgerechnet: Es bleibt hier stehen, auch wenn es eben aus dem Vorrat ging. */
const after = new Map();
function usedUp(d) {
  if (after.has(d.key)) return after.get(d.key);
  const lines = app.lines(recipe, app.home().pantry, d.people), used = [...new Set(lines.map((l) => l.have).filter(Boolean))], names = [];
  for (const n of [...used.map((i) => i.name), ...lines.filter((l) => l.kind !== 'B' && !l.have && !fromTheTap(l.name)).map((l) => l.name)]) if (!names.some((x) => same(x, n))) names.push(n);
  // Was schnell weg ist, steht vorne: Kaum jemand braucht mit einem Essen das Salz auf.
  const long = new Map(names.map((n) => [n, usualPlace(n).lasts])); names.sort((a, b) => long.get(a) - long.get(b));
  const a = { used, names, quick: names.filter((n) => long.get(n) < 2) }; after.set(d.key, a); return a;
}
/** Zuletzt: was leer ist, was übrig ist, wie es war und was man sich merken will. */
function donePage(d) {
  const r = recipe, { used, names, quick } = usedUp(d);
  if (!d.counted) { d.counted = true; save(); app.cooked(r, d.people); }
  const tick = el('i.done', { 'aria-hidden': 'true' }, icon('check'));
  move(tick, [{ transform: 'scale(0)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], 350);
  // Ist etwas leer?
  let all = !quick.length; const empties = el('.empties'), has = (n) => among(d.empty, n), touch = () => { d.at = Date.now(); save(); };
  const other = el('input', { type: 'text', maxLength: 120, placeholder: T`Etwas anderes …`, 'aria-label': T`Etwas anderes …`, enterKeyHint: 'done', oninput: () => { d.other = other.value; touch(); send(); } });
  const typed = el('form.add', { onsubmit: (e) => { e.preventDefault(); const n = d.other.trim(); if (!n) return; d.other = ''; if (!has(n)) d.empty.push(n); touch(); fill(); } }, other, el('button.btn.tint.square', { type: 'submit', 'aria-label': T`Hinzufügen` }, icon('plus')));
  // Was schon auf der Liste steht, bleibt angekreuzt. Fällt jemandem danach noch etwas ein, kommt das dazu.
  const send = () => {
    const n = due(d).length;
    fresh(sending, [(n > 0 || d.listed.length > 0) && el('button.btn', { 'data-act': 'send', disabled: !n, onclick: () => { sendEmpty(d); fill(); amounts(); } }, icon(n ? 'addcart' : 'check'), n ? T`Auf die Einkaufsliste (${n})` : T`Auf der Einkaufsliste`)]);
  };
  const fill = () => {
    fresh(empties, [
      el('.chips', { role: 'group', 'aria-label': T`Ist jetzt etwas leer?` }, [...names.filter((n) => all || quick.includes(n) || has(n)), ...d.empty.filter((n) => !among(names, n))].map((n) => el('button', { 'data-act': 'e:' + n, disabled: among(d.listed, n), 'aria-pressed': String(has(n)), onclick: () => { d.empty = has(n) ? d.empty.filter((x) => !same(x, n)) : [...d.empty, n]; touch(); fill(); if (has(n)) bump(empties.querySelector(`[data-act="${CSS.escape('e:' + n)}"]`)); } }, n))),
      !all && names.length > quick.length && el('button.btn.text', { 'data-act': 'all', onclick: () => { all = true; fill(); } }, T`Auch Gewürze, Öl und Vorräte zeigen (${names.length - quick.length})`)]);
    if (other.value !== d.other) other.value = d.other;
    send();
  };
  empties.fill = () => { fill(); amounts(); };
  // Ist etwas übrig?
  const rest = el('.part-of'), sending = el('div'), c = app.asCooked(r, d.people);
  const leftovers = (asked) => {
    const l = asked && app.newLeft(c);
    rest.replaceChildren(...(d.saved ? [el('p.row-ok', { role: 'status' }, icon('check'), T`Reste sind im Vorrat`)] : asked ? [el('h2', {}, T`Was ist übrig?`), el('.card.pad.col.leftover', {}, app.leftForm(l, c)), el('button.btn', { onclick: () => { app.keepLeft(l); d.saved = true; save(); leftovers(); } }, T`In den Vorrat`)]
      : [el('button.btn.line', { onclick: () => { leftovers(true); pop(rest); rest.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }); } }, icon('box'), T`Reste speichern`)]));
  };
  // Genaue Mengen sind die letzte Frage: Die meisten wollen nur sagen, was leer ist.
  const exact = el('.part-of'); let wide = Object.keys(d.used).length > 0;
  // Die Namen schreibt jeder im Haushalt: «constructor» hätte jedes Objekt schon, und «__proto__» liesse sich nicht einfach setzen.
  const usedOf = (i) => (Object.hasOwn(d.used, i.name) ? d.used[i.name] : ''), setUsed = (i, v) => { d.used = { ...d.used, [i.name]: v }; };
  const amounts = () => {
    const items = used.filter((i) => d.applied || !among(d.listed, i.name)), some = () => Object.values(d.used).some((v) => v.trim());
    if (!items.length) return exact.replaceChildren();
    if (!wide) return exact.replaceChildren(el('button.btn.text', { onclick: () => { wide = true; amounts(); pop(exact); exact.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }); } }, icon('pantry'), T`Verbrauchte Mengen vom Vorrat abziehen`));
    const go = el('button.btn', { disabled: !!d.applied || !some(), onclick: () => { apply(items); amounts(); fill(); } }, icon(d.applied ? 'check' : 'pantry'), d.applied ? T`Abgezogen` : T`Abziehen`);
    exact.replaceChildren(el('h2', {}, T`Was hast du verbraucht?`), hint(T`Die Mengen werden von deinem Vorrat abgezogen. Leer lassen heisst: nichts verbraucht.`), ...items.map((i) => {
      const whole = el('button', { type: 'button', disabled: !!d.applied, 'aria-pressed': String(usedOf(i) === ALL), 'aria-label': `${i.name}: ${T`Alles`}`, onclick: () => { write(usedOf(i) === ALL ? '' : ALL); } }, T`Alles`);
      const input = el('input', { type: 'text', maxLength: 60, disabled: !!d.applied, placeholder: '0', 'aria-label': T`${i.name}, verbraucht`, oninput: () => { setUsed(i, input.value); whole.setAttribute('aria-pressed', 'false'); go.disabled = !some(); save(); } });
      const write = (v) => { setUsed(i, v); input.value = v === ALL ? T`Alles` : v; whole.setAttribute('aria-pressed', String(v === ALL)); go.disabled = !some(); save(); };
      input.value = usedOf(i) === ALL ? T`Alles` : usedOf(i);
      return el('.used', {}, el('span', {}, i.name, i.amount && el('small.small.soft', {}, i.amount)), input, el('.chips', {}, whole));
    }), go);
  };
  /** Was damit aufgebraucht ist, kommt auch auf die Liste: oben angekreuzt, oder gleich, wenn die schon verschickt ist. */
  const apply = (items) => {
    // Vielleicht hat inzwischen jemand anders davon genommen: Es zählt, was jetzt da ist.
    const { pantry } = app.home(), take = items.map((i) => [pantry.find((x) => same(x.name, i.name)) ?? i, usedOf(i).trim()]).filter(([, v]) => v), gone = [], unclear = [], less = [];
    for (const [i, v] of take) {
      // «200» bei «500 g» meint Gramm.
      const unit = i.amount.replace(/^[\d.,/¼½¾\s]+/, ''), still = v === ALL ? '' : amountLeft(i.amount || '1', /^[\d.,/¼½¾]+$/.test(v) && unit ? `${v} ${unit}` : v);
      if (still === '') gone.push(i.name); else if (still === null) unclear.push(i.name); else less.push([i.name, still]);
    }
    d.applied = true;
    d.empty.push(...gone.filter((n) => !has(n))); touch();
    app.use(less, gone);
    if (d.listed.length) sendEmpty(d);
    if (unclear.length) app.toast(T`${unclear.join(', ')}: Im Vorrat steht keine passende Menge, es bleibt alles, wie es ist.`);
  };
  fill(); leftovers(); amounts();
  return [tick, el('h1', {}, T`Guten Appetit!`),
    el('.part-of', {}, el('h2', {}, T`Ist jetzt etwas leer?`), hint(T`Antippen, was aufgebraucht ist. Es kommt auf die Einkaufsliste. Sonst einfach schliessen.`), empties, typed, sending), rest,
    el('.part-of', {}, el('h2', {}, T`Wie war es?`), starRow(r), noteField(r)), exact];
}
/** Steht statt einer Menge, wenn alles davon weg ist. */
const ALL = '*';

// ---------------------------------------------------------------- was von unten heraufkommt

const row = (sym, name, why, go) => el('button.tool', { onclick: go }, icon(sym), el('span', {}, el('b', {}, name), el('small.small.soft', {}, why)));
const backToTools = () => el('button.btn.text.to-tools', { onclick: () => toolsSheet() }, icon('back'), T`Alle Werkzeuge`);
function toolsSheet() {
  app.sheet(T`Werkzeuge`, el('.tools', {},
    row('timer', T`Timer`, T`Für alles, was nicht im Rezept steht`, () => timerSheet()),
    row('egg', T`Garzeiten`, T`Eier, Gemüse, Reis und mehr`, timesSheet),
    row('scale', T`Umrechnen`, T`Löffel in Gramm, Umluft, Fahrenheit`, convertSheet),
    row('swap', T`Ersatz finden`, T`Wenn eine Zutat fehlt`, swapSheet),
    row('note', T`Notiz zum Rezept`, T`Steht beim nächsten Mal am Anfang`, () => app.sheet(T`Notiz zum Rezept`, backToTools(), noteField(recipe), el('button.btn', { onclick: app.closeSheet }, T`Fertig`)))));
}
function stepsSheet() {
  const d = open, line = (p, text) => el(p === d.page ? 'button.step-line.lit' : 'button.step-line', { 'aria-current': p === d.page ? 'step' : null, onclick: () => { app.closeSheet(); turnTo(p); } },
    el(p < d.page ? 'i.past' : 'i', {}, p < d.page ? icon('check') : p || '•'), el('span', {}, tight(text)), p > 0 && mine(d, p).length > 0 && el('i.runs', { role: 'img', 'aria-label': T`Hier läuft ein Timer` }, icon('timer')));
  app.sheet(T`Alle Schritte`, el('.step-lines', {}, line(0, T`Bereitlegen`), plan.steps.map((s, i) => line(i + 1, s.text))));
  follow($('sheet'));
}
const foodsSheet = () => app.sheet(T`Zutaten`, foodList(open, open.page));

/** Minuten wählen und starten. step: gehört zu diesem Schritt; what: wofür er ist. */
function timerSheet({ minutes = 5, step = 0, what = '' } = {}) {
  const out = el('b.minutes', { role: 'status' }), name = el('input', { type: 'text', maxLength: 40, value: what });
  const chips = el('.chips.mins', { role: 'group', 'aria-label': T`Minuten` }, [3, 5, 10, 15, 20, 30, 60].map((m) => el('button', { onclick: () => set(m) }, String(m))));
  const less = el('button.icon', { 'aria-label': `− 1 ${T`Min.`}`, onclick: () => set(minutes - 1) }, icon('minus')), more = el('button.icon', { 'aria-label': `+ 1 ${T`Min.`}`, onclick: () => set(minutes + 1) }, icon('plus'));
  const set = (m) => { minutes = Math.min(600, Math.max(1, m)); out.textContent = lasts(minutes * 60); less.disabled = minutes <= 1; more.disabled = minutes >= 600; for (const b of chips.children) b.setAttribute('aria-pressed', String(+b.textContent === minutes)); };
  set(minutes);
  app.sheet(T`Timer stellen`, !step && backToTools(), el('.set-timer', {}, less, out, more), chips, !step && field(T`Wofür? (freiwillig)`, name),
    el('button.btn', { onclick: () => { app.closeSheet(); beginOwn(minutes, name.value.trim(), step); } }, icon('timer'), T`Starten`), hint(ringHint()));
}

const KINDS = { E: T`Eier, ins kochende Wasser`, V: T`Gemüse, zugedeckt in wenig Wasser`, G: T`Getreide und Hülsenfrüchte`, M: T`Fleisch, Temperatur im Innern`, F: T`Fisch, Temperatur im Innern` };
const TOO_OLD = () => el('p.soft', {}, T`Das hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.`);
async function timesSheet() {
  const rows = await cookTimes(app.diet()), kinds = [...new Set(rows.map((r) => r.kind))]; if (!open) return;
  app.sheet(T`Garzeiten`, backToTools(), rows.length ? hint(T`Tippe auf eine Zeile, um den Timer zu stellen. Die Zeiten sind Richtwerte.`) : TOO_OLD(), kinds.map((k) => el('section', {}, el('h3.group', {}, KINDS[k]), el('.card', {}, rows.filter((r) => r.kind === k).map((r) => {
    const degrees = k === 'M' || k === 'F', range = r.to > r.from ? `${r.from}–${r.to}` : String(r.from), inside = [el('span', {}, r.name), el('b', {}, !degrees ? T`${range} Min.` : r.to ? `${range} °C` : T`ab ${r.from} °C`)];
    return el('.row.lasts', {}, degrees ? el('.grow', {}, inside) : el('button.grow', { onclick: () => timerSheet({ minutes: r.from, what: r.name }) }, inside));
  })), (k === 'M' || (k === 'F' && !kinds.includes('M'))) && hint(T`Sicher vor Keimen ist es ab 70 °C im Innern. Das gilt besonders für Geflügel, Hackfleisch, Fisch und Aufgewärmtes.`))));
}

/** «1/2», «1 1/2» und «1,5», wie man es schreibt. */
const amountIn = (t) => { const [, whole = 0, over, under = 1] = /^(?:(\d+) +(?=\d+ *\/))?(\d*\.?\d*)(?: *\/ *(\d+))?$/.exec(t.trim().replaceAll(',', '.')) ?? [], n = +whole + (over ? +over / +under : NaN); return Number.isFinite(n) && n > 0 ? n : null; };
const number = (v) => String(+v.toFixed(v >= 10 ? 0 : v >= 1 ? 1 : 2));
/** Löffel in Vierteln; bei vielen kommt es darauf nicht an. */
const spoons = (v) => { const q = Math.max(1, Math.round(v * 4)); return v >= 6 ? String(Math.round(v)) : (q >= 4 ? String(Math.floor(q / 4)) : '') + ['', '¼', '½', '¾'][q % 4]; };
async function convertSheet() {
  const foods = await cookWeights(); if (!open) return;
  let food = Math.min(1, foods.length - 1), from = 'tbsp', c = 200;
  const units = [['tsp', T`TL`], ['tbsp', T`EL`], ['dl', 'dl'], ['g', 'g']], grams = (w, u) => (u === 'g' ? 1 : w[u]), out = el('.equals', { role: 'status' });
  const input = el('input', { type: 'text', inputMode: 'decimal', maxLength: 6, value: '1', 'aria-label': T`Menge`, oninput: () => { const v = input.value.replace(/[^\d.,/ ]/g, ''); if (v !== input.value) input.value = v; fill(); } });
  const pick = (label, list, now, set) => { const box = el('.chips', { role: 'group', 'aria-label': label }, list.map(([k, n]) => el('button', { 'aria-pressed': String(k === now), onclick: (e) => { for (const b of box.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); set(k); fill(); } }, n))); return box; };
  const fill = () => {
    const n = amountIn(input.value), w = foods[food], g = n && n * grams(w, from); out.hidden = !g; if (!g) return;
    // Niemand misst einen Löffel voll im Krug oder einen Liter mit dem Teelöffel.
    out.replaceChildren(...['g', 'tbsp', 'tsp', 'dl'].filter((u) => u !== from).map((u) => [u, g / grams(w, u)]).filter(([u, v]) => !(u === 'dl' && v < 0.5) && !(u === 'tsp' && v > 12) && !(u === 'tbsp' && v > 32))
      .map(([u, v]) => el('span', {}, `= ${u === 'g' || u === 'dl' ? number(v) : spoons(v)} ${units.find(([k]) => k === u)[1]}`)));
  };
  const oven = el('b.minutes', { role: 'status' }), heats = el('dl.heats');
  const heat = (n) => { c = Math.min(300, Math.max(60, c + n)); oven.textContent = `${c} °C`; heats.replaceChildren(...[[T`Ober- und Unterhitze`, `${c} °C`], [T`Umluft`, `${c - 20} °C`], ['Fahrenheit', `${Math.floor((Math.floor((c * 9) / 5) + 34) / 5) * 5} °F`]].flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)])); };
  heat(0); if (foods.length) fill();
  app.sheet(T`Umrechnen`, backToTools(), foods.length ? [pick(T`Zutat`, foods.map((w, i) => [i, w.name]), food, (i) => { food = i; }), el('.measure', {}, input, pick(T`Einheit`, units, from, (u) => { from = u; })), out, hint(T`Löffel gestrichen voll. Je nach Sorte ist es etwas mehr oder weniger.`)] : TOO_OLD(),
    el('h3', {}, T`Backofen`), el('.set-timer', {}, el('button.icon', { 'aria-label': '− 10 °C', onclick: () => heat(-10) }, icon('minus')), oven, el('button.icon', { 'aria-label': '+ 10 °C', onclick: () => heat(10) }, icon('plus'))), heats);
}

async function swapSheet() {
  const all = await swapNames(), { pantry } = app.home(), here = new Set(recipe.own ? [] : app.lines(recipe, [], open?.people ?? 2).map((l) => l.de)); if (!open) return;
  const list = el('.col', { 'aria-live': 'polite' }); let round = 0;
  // Zuerst, was in diesem Gericht vorkommt; alles andere lässt sich suchen.
  const fill = async () => {
    const q = search.value.trim().toLowerCase(), now = ++round, found = await Promise.all(all.filter((x) => (q ? x.name.toLowerCase().includes(q) : !here.size || here.has(x.de))).map(async (x) => [x, await swapsFor(x.de, diet(), pantry)]));
    if (now !== round || !open) return;
    const some = found.filter(([, s]) => s.length);
    list.replaceChildren(...(some.length ? some.map(([x, s]) => el('section', {}, el('h3.group', {}, x.name), el('ul.swaps', {}, swapList(s)))) : [all.length ? el('p.soft', {}, T`Dafür kennt die App keinen Ersatz.`) : TOO_OLD()]));
  };
  const search = el('input', { type: 'search', 'aria-label': T`Welche Zutat fehlt?`, placeholder: T`Welche Zutat fehlt?`, oninput: fill });
  await fill(); if (open) app.sheet(T`Ersatz finden`, backToTools(), search, list);
}

// ---------------------------------------------------------------- im Rest der App

/** Unten in der App, solange etwas auf dem Herd steht: wie weit es ist, der nächste Timer, und mit einem Tipp geht es weiter. */
export function bar() {
  const box = $('stove'), waiting = dishes.filter((d) => d !== open && (!finished(d) || ticks(d))), before = box.childElementCount;
  // Timer, deren Gericht nicht mehr da ist, bleiben erreichbar.
  const lost = timers.filter((t) => !dishes.some((d) => d.key === t.desk));
  // Was klingelt, steht zuoberst: Auf einem kleinen Bildschirm wäre es sonst nicht zu sehen.
  fresh(box, open ? [] : [...waiting.map((d) => {
    const all = timers.filter((t) => t.desk === d.key), ended = all.find((t) => t.done), next = all.filter(running).sort((a, b) => a.endAt - b.endAt)[0], n = d.steps.length;
    return [!!ended, el(ended ? '.pot.over' : '.pot', { 'data-timer': !ended && next ? next.id : null },
      el('button.grow', { 'data-act': 'on:' + d.key, onclick: () => resume(d, ended?.step) }, icon('cook'), el('span', {}, el('strong', {}, d.name), el('small.small', {}, `${T`Weiterkochen`} · ${d.page === 0 ? T`Bereitlegen` : finished(d) ? T`Fertig` : T`Schritt ${d.page} von ${n}`}`)),
        ended ? el('b.secs', { role: 'alert' }, T`Zeit ist um!`) : next && el('b.secs', {}, clock(left(next)))),
      el('button.icon', { 'data-act': 'end:' + d.key, 'aria-label': T`${d.name}: Kochen beenden`, onclick: () => {
        if (!all.some(running)) return quit(d);
        app.sheet(T`Kochen beenden?`, el('p', {}, T`Der Timer von «${d.name}» läuft noch. Er wird dann gelöscht.`), el('button.btn.danger', { onclick: () => { app.closeSheet(); quit(d); } }, T`Beenden`), el('button.btn.line', { onclick: app.closeSheet }, T`Weiterkochen`));
      } }, icon('close')))];
  }), ...lost.map((t) => [!!t.done, timerLine(t)])].sort(([a], [b]) => b - a).map(([, line]) => line));
  box.hidden = !box.childElementCount;
  if (!before && !box.hidden) slide(box, 0, 24, 200);
}

/** Fertige Timer, die schon gemeldet sind. */
const told = new Set();
export function setup(functions) {
  app = functions; load();
  onTimers(() => {
    for (const t of timers) if (!t.done) told.delete(t.id); else if (!told.has(t.id)) {
      told.add(t.id); say(`${T`Zeit ist um!`} ${t.label}`, german ? 'de-DE' : locale, true);
      // Steht gerade etwas anderes davor, sieht man es sonst nicht.
      if ((!open || $('sheet').open) && over(t) < 60) app.alarm([t.dish, t.label].filter(Boolean).join(' · '), () => timers.includes(t) && t.done, () => clear(t));
    }
    // Fertig gekocht, und jetzt ist auch der letzte Timer weg.
    tidy();
    if (open) { ui.page.querySelector('.times')?.fill(); bottom(); }
    bar(); stayAwake();
  }, tick);
  restore(); bar();
  document.addEventListener('visibilitychange', stayAwake); setInterval(stayAwake, 60000);
  addEventListener('storage', (e) => { if (!open && e.key?.endsWith('.' + KEY)) { load(); bar(); } });
}
