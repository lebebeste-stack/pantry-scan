import { $, el, icon, field, amountField, tight, toWrong } from './dom.js';
import { db, store, sync, locked, kitchen, foods, alike, MEALS, MOST, parseCode, showCode, parseAmount, daysLeft, isoDay, plusDays, LONGEST, forField, limited, isPage, CloudError } from './core.js';
import SHELVES, { KINDS } from './shelves.js';
import { rules, plainDialect, understand, understandShopping, remembered, movedTo, onlyPlace, wish, forget, splitDates, aimed, ranOut as ranOutIn, sameFood, usualPlace, COUNTRIES, country, countryInfo, chooseCountry, everywhere, allLoading, allState, loadEverywhere, onlyHere, canUnpack, loadFood, loadBook, baseOf, nextSize, sizeText, stepsFor, bookId, bookName, bookShort, dishes, versions, strict, bookFoods, allTools, checkBook, recipeSteps, recipeLines, useSoon, stillGood, NO_LIMIT, openUntil, openedIn, ownRecipe, ownLines, leftoverDays, readReceipt, shelfName, foodReady, fromTheTap, cookPlan } from './understand.js';
import { t as T, german, lang, locale, LANGUAGES, chosen, choose } from './i18n.js';
import * as house from './home.js';
import * as shop from './shop.js';
import * as quick from './quick.js';
import { FEATURES, uses, off, use, useAll, partsOf } from './features.js';
import * as scan from './scan.js';
import * as receipt from './receipt.js';
import * as sight from './see.js';
import { due, openGuide, guideOpen, guideAside, VERSION } from './guide.js';
import { sidePages, swiping, whenFree, glideMark } from './pages.js';
import { pickable, pickBar, showPicked, keepPicked, clearPicked } from './picking.js';
import { foodSign, mealSign, sign, scene, nothing } from './signs.js';
import * as homeLook from './homelook.js';
import { SHADES, TINTS, CONTRASTS, look, isDark, setLook, colours } from './look.js';
import { SPEEDS, speed, setSpeed, isCalm, bump, slide, glide, foldable } from './motion.js';
import { isPlayful, plays, applyPlay, setPlayful, tapped, sparks, poof, spots, greet, arrives, presents, roll, spreads, pan } from './play.js';
import * as stove from './cook.js';
import * as people from './people.js';
import * as faces from './faces.js';
import * as purse from './purse.js';
import * as posts from './posts.js';
import * as mealtime from './mealtime.js';
import * as wishes from './wishes.js';
import * as bell from './bell.js';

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
/** undo gilt nur für den Haushalt, in dem es passiert ist; wird ein anderer gezeigt, geht die Meldung weg. label: Der Knopf tut etwas anderes. other: noch ein Knopf, [Text, was er tut]. */
function toast(text, undo, label = '', other = null) {
  undoHome = undo && !label ? homeId() : null; lately = null;
  const way = (name, f) => el('button', { onclick: () => { toastBox.hidden = true; f(); } }, name), ways = [undo && way(label || T`Rückgängig`, undo), other && way(...other)].filter(Boolean);
  toastBox.replaceChildren(el('span', {}, text), ...(ways.length > 1 ? [el('div', {}, ways)] : ways));
  const shown = !toastBox.hidden; delete toastBox.dataset.alarm;
  if (toastBox.parentNode !== inFront()) inFront().append(toastBox);
  toastBox.hidden = false;
  if (!shown) slide(toastBox, 0, 24, 200, plays());
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastBox.hidden = true; }, undo ? 10000 : 4000);
}

const GONE = {
  DELETED: (n, one) => (n === 1 ? T`«${one}» gelöscht` : T`${n} Einträge gelöscht`),
  UNLISTED: (n, one) => (n === 1 ? T`«${one}» von der Einkaufsliste genommen` : T`${n} Einträge von der Einkaufsliste genommen`),
  EMPTY: (n, one) => (n === 1 ? T`«${one}» ist aufgebraucht` : T`${n} Lebensmittel sind aufgebraucht`),
  UNPLANNED: (n, one, listed) => (listed ? (n === 1 ? T`«${one}» aus dem Plan und von der Einkaufsliste genommen` : T`${n} Gerichte aus dem Plan und von der Einkaufsliste genommen`) : n === 1 ? T`«${one}» aus dem Plan genommen` : T`${n} Gerichte aus dem Plan genommen`),
  BOUGHT: (n, one) => (n === 1 ? T`«${one}» in den Vorrat gelegt` : T`${n} Einträge in den Vorrat gelegt`),
  EATEN: (n, one) => (n === 1 ? T`«${one}» ist aufgegessen` : T`${n} Gerichte sind aufgegessen`),
  // Karten von «Schnell gekocht»: gemacht, gemacht ohne etwas im Vorrat, und eine Routine, die nicht dran war.
  MADE: (n, one, listed, all) => (n === 1 ? T`«${one}» vom Vorrat abgezogen` : all.every((x) => x === one) ? T`«${one}» ${n}× vom Vorrat abgezogen` : T`${n} Karten vom Vorrat abgezogen`),
  NOTED: (n, one) => (n === 1 ? T`«${one}» notiert. Im Vorrat war nichts abzuziehen.` : T`${n} Karten notiert. Im Vorrat war nichts abzuziehen.`),
  SKIPPED: (n, one) => (n === 1 ? T`«${one}» nicht abgezogen` : T`${n} Mal nicht abgezogen`),
  // Haushaltskasse: eine Schuld beglichen, und jemand ohne App teilt nicht mehr mit.
  PAID: (n, one) => (n === 1 ? T`${one} als bezahlt notiert` : T`${n} Zahlungen notiert`),
  LEFT: (n, one) => (n === 1 ? T`${one} teilt keine neuen Ausgaben mehr` : T`${n} Personen teilen keine neuen Ausgaben mehr`),
};
/** Was ein Tipp weggenommen hat, holt «Rückgängig» zurück: back(d) macht es im Haushalt ungeschehen, wie es von changeWeek kommt. listed: Es ist auch von der Einkaufsliste weg. undone: was danach sonst noch zu tun ist.
 *  Mehreres von derselben Art hintereinander, solange die Meldung noch dasteht, kommt zusammen zurück, das Letzte zuerst (wie MainViewModel.gone). */
function gone(how, names, back, listed = false, undone = null) {
  const before = lately?.how === how && lately.home === homeId() && !toastBox.hidden ? lately : null, all = [...(before?.names ?? []), ...names];
  const now = { how, home: homeId(), names: all, listed: listed || !!before?.listed, backs: [back, ...(before?.backs ?? [])].filter(Boolean), undone: [undone, ...(before?.undone ?? [])] };
  toast(GONE[how](all.length, all[0], now.listed, all), () => { if (now.backs.length) changeWeek(now.backs, false); for (const f of now.undone) f?.(); }); lately = now;
}
/** Diese Meldungen gibt es nicht mehr: Worum es ging, ist ausgeschaltet. */
function forgetGone(...hows) { if (lately && hows.includes(lately.how)) { lately = null; toastBox.hidden = true; } }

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

/** Ändert den gezeigten Haushalt, speichert sofort und schickt es kurz darauf. then: was noch dazugehört, bevor es dasteht. */
function change(f, then = null) {
  const id = homeId(), d = store.load(id);
  const r = f(d), me = sync.me(id);
  if (me) kitchen.noteEats(d, me, people.myName(id), stricter(d));
  house.restock(d);
  write(id, d); house.keep(); then?.(); render(); soon(id);
  return r;
}
function write(id, d) { try { store.save(id, d); } catch { toast(T`Der Speicher dieses Browsers ist voll. Die Änderung wurde nicht gespeichert.`); } }
/** Was sich eben an der Woche geändert hat, bis die Einkaufsliste dem gefolgt ist: {id, was, tell, asked}. */
let weekWas = null, weekTimer;
/**
 * Ändert den Plan, den Vorrat, ein eigenes Rezept oder wie viele essen, und danach auch, was die Einkaufsliste für die Gerichte der Woche sagt (wie MainViewModel.changeWeek). Gerichte, für die niemand eingekauft hat,
 * bleiben, wie sie sind, und was jemand von der Liste nahm, kommt nicht wieder. tell: Lautet die Liste danach anders, steht es in einer Meldung.
 * f gibt zurück, was es zu sagen gibt; ein Weg zurück darin (die Funktion selbst oder .back) weiss danach auch, wie Liste und Woche waren. Eine Liste solcher Wege nimmt alles davon zurück, das Letzte steht vorn:
 * Hat seither niemand die Einkaufsliste angefasst, ist sie wieder genau wie vorher.
 */
function changeWeek(f, tell = true, then = null) {
  if (weekWas && weekWas.id !== homeId()) followWeek();
  // Mehrere Änderungen hintereinander zählen als eine.
  const id = homeId(); let was = weekWas?.was ?? null, pantry = weekWas?.pantry;
  const r = change((d) => {
    pantry ??= d.pantry.map((i) => ({ ...i }));
    if (Array.isArray(f)) { for (const back of f) if (back) [, was] = house.changing(d, back, was, back.was); return undefined; }
    let out; [out, was] = house.changing(d, f, was); return out;
  }, () => { weekIsNow(id, was, tell, pantry); then?.(); });
  const back = typeof r === 'function' ? r : r?.back; if (back) back.was = was;
  return r;
}
/** Nach einer Änderung an der Woche. was: was die Regeln dazu sagen (house.changed), pantry: der Vorrat davor. */
function weekIsNow(id, was, tell, pantry) {
  if (was?.settled) { weekWas = null; clearTimeout(weekTimer); }
  else if (was?.follows) { weekWas = { id, was, tell, pantry, asked: weekWas?.asked }; clearTimeout(weekTimer); weekTimer = setTimeout(followWeek, 30); }
}
const needsBook = (d) => !book && d.plan.some((p) => p.recipe.startsWith('b:'));
/** Was die Gerichte brauchen, steht im Rezeptbuch: Ist es noch nicht da, folgt die Liste erst danach. now: Die Seite geht gerade zu. */
function followWeek(now = false) {
  clearTimeout(weekTimer);
  const first = weekWas; if (!first || !store.one(first.id)) { weekWas = null; return; }
  const needs = needsBook(store.load(first.id));
  if (needs && !now && !first.asked) { first.asked = true; loadBook().then((b) => { book ??= b; }, (e) => { console.warn(e); }).then(() => { if (weekWas) followWeek(); }); return; }
  weekWas = null;
  const d = store.load(first.id), says = JSON.stringify(d.shopping), differs = house.follow(d, first.was);
  // Was Gerichte aus dem Rezeptbuch brauchen, kommt dran, wenn jemand die Seite wieder öffnet.
  if (needs && now) { house.took(d, first.pantry); house.keep(); }
  if (JSON.stringify(d.shopping) === says) return;
  write(first.id, d); soon(first.id);
  if (first.id !== homeId() || !differs) return;
  whenFree(render);
  // Wer noch etwas zurücknehmen kann, muss das lesen können.
  if (first.tell && toastBox.hidden) toast(T`Die Einkaufsliste ist angepasst`); else if (first.tell && !lately) toastBox.querySelector('span').append('. ' + T`Die Einkaufsliste ist angepasst`);
}
/** Ausser diesem Gerät ändert hier niemand etwas: Der Haushalt ist nicht geteilt, oder nicht mehr mit diesem Gerät. */
const alone = (id) => !sync.isShared(id) || stopped(id);
/**
 * Was die Uhr ändert, ohne dass jemand etwas tat (wie MainViewModel.byItself): Eine Routine nimmt ihre Milch. f ändert den gespeicherten Haushalt und sagt, ob es das tat. Die Einkaufsliste folgt ohne ein Wort.
 * Wer mit anderen wohnt, war vielleicht weg, als sie einkaufen gingen: Dort folgt sie erst, wenn deren Änderungen da sind (followClock).
 */
function byItself(id, f) {
  const before = store.load(id), waits = !alone(id) && !weekWas, pantry = before.pantry.map((i) => ({ ...i }));
  if (!f()) return false;
  // Erst jetzt: Was die Liste noch nicht weiss, gilt damit als erledigt.
  const then = waits ? null : house.moment(before), d = store.load(id); d.over = false; house.restock(d);
  if (waits) house.took(d, pantry); else weekIsNow(id, house.changed(d, then, weekWas?.was), weekWas?.tell ?? false, weekWas?.pantry ?? pantry);
  write(id, d); house.keep(); return true;
}
/** Danach weiss auch die Einkaufsliste, was die Uhr geändert hat: was Routinen nahmen, und dass nicht mehr geplant ist, was für gestern geplant war. Kostet nichts, wo es nichts gibt. */
function followClock() { const id = homeId(); if (!id || !rules()) return; tidyAmounts(id); if (store.apart(id)) { store.apart(id, false); house.late(); } if (house.behind(store.load(id))) changeWeek(() => {}, false); }
/**
 * Nimmt Lebensmittel aus den Mengen im Vorrat (wie MainViewModel.tidyAmounts): Bis 1.14.1 galten «3 Rüebli» auch bei einem Haferdrink als Menge. Was gar keine ist, lässt schon store.load weg.
 * Und «Rüebli 500 g», in einem Zug als Name getippt, sind Rüebli: Davon wusste kein Rezept. Hinter dem Namen braucht eine Menge eine Einheit, «Spaghetti 5» nennt sie vielleicht jemand so.
 * In einem geteilten Haushalt erst, wenn die Änderungen der anderen da sind: Vielleicht hat es dort längst jemand richtiggestellt.
 */
function tidyAmounts(id) {
  const right = (i) => { if (i.amount) return { ...i, amount: foods.amountOf(i.amount, i.name) }; const r = /\d/.test(i.name) ? parseAmount(i.name, true) : null; return r && r.name && /\p{L}/u.test(r.amount) ? { ...i, name: r.name, amount: r.amount } : i; };
  const wrong = store.load(id).pantry.map((i) => [i, right(i)]).filter(([i, now]) => now.amount !== i.amount || now.name !== i.name);
  if (wrong.length) changeWeek((d) => { for (const [i, now] of wrong) house.edit(d, i, now); }, false);
}
let soonTimer;
function soon(id) { clearTimeout(soonTimer); soonTimer = setTimeout(() => syncHome(id), 800); }

async function syncHome(id) {
  if (!sync.isShared(id) || stopped(id) || Date.now() < limitUntil) return;
  let result = 'OK', changed = false;
  const ate = store.load(id).diet, eatsIn = () => store.load(id).eats.find((e) => e.uid === sync.me(id))?.diet ?? null, iAte = eatsIn();
  try { changed = await locked(() => sync.sync(id)); } catch (e) {
    result = ['DENIED', 'GONE', 'LIMIT'].includes(e.kind) ? e.kind : 'OFFLINE';
    if (result === 'LIMIT') limitUntil = Date.now() + 15 * 60000;
    if (!(e instanceof CloudError)) console.error(e);
  }
  if (!sync.isShared(id)) return;
  const before = status[id];
  status[id] = result;
  if (changed && eatsIn() !== iAte && people.hasMore(id)) eatLikeElsewhere(id, eatsIn());
  if (result === 'OK' && id === homeId() && eatsIn() !== stricter(store.load(id))) change(() => {});
  if (changed && id === homeId() && store.load(id).diet !== ate) toast(T`In «${store.one(id).name}» gilt jetzt: ${homeDiet()[1]}`);
  if (changed) whenFree(render); else if (before !== result) whenFree(renderTop);
  // Was Routinen schuldig sind, nehmen sie erst, wenn klar ist, was die anderen inzwischen taten.
  if (result === 'OK' || stopped(id)) { quick.synced(id, changed); if (id === homeId()) whenFree(followClock); }
  people.merged(id); wishes.look(); bell.keep();
}
/** Auf einem anderen deiner Geräte hast du gewählt, wie du isst: Hier gilt dasselbe. */
function eatLikeElsewhere(id, now) {
  // Isst der Haushalt gleich streng, steht auch nichts da: Das sagt nichts über dich.
  const own = db.get('ownDiet', '') || null; if (now === own || (now === null && !stricter(store.load(id)))) return;
  toast(now === null ? T`Du isst jetzt wieder wie der Haushalt` : T`Für dich gilt jetzt: ${dietName(now)}`); setOwnDiet(now ?? '');
}
people.setup({
  sheet: (...a) => sheet(...a), formSheet: (...a) => formSheet(...a), confirmSheet: (...a) => confirmSheet(...a), closeSheet: () => closeSheet(), onClose: (f) => { onClose = f; }, online: (...a) => online(...a), toast: (...a) => toast(...a),
  render: () => render(), stopped: (id) => stopped(id), soon: (id) => (id === homeId() ? soon(id) : syncHome(id)), syncHome: (id) => syncHome(id), showDate: (day) => showDate(day), dietName: (k) => dietName(k), ownDiet: () => stricter(),
  lookButton: (id) => lookButton(id), people: (id) => peopleSheet(id), loadScript: scan.loadScript, scanQr: (...a) => scanQr(...a),
  removeHere: (id) => removeHere(id),
  /** Dieses Gerät gehört jetzt jemand anderem im Haushalt: Was über diese Person bekannt ist, gilt ab jetzt hier. */
  becomes: (id, before, now) => {
    const d = store.load(id), e = d.eats.find((x) => x.uid === now), gone = d.eats.some((x) => x.uid === before) && !sync.people(id).some((p) => p.id === before);
    if (gone) { d.eats = d.eats.filter((x) => x.uid !== before); store.save(id, d); }
    setOwnDiet(e && id === homeId() ? e.diet : db.get('ownDiet', ''));
  },
  joined: (id, code) => { navigator.storage?.persist?.(); usedCode(code); const first = !db.get('guide') && store.all().length === 1; delete status[id]; const synced = openHome(id); if (first) firstGuide('joined'); synced.then(() => people.look(id)).then(() => { whenFree(render); if (!guideOpen()) people.askWho(id); }); },
  already: (id, code) => { usedCode(code); openHome(id); toast(T`Diesen Haushalt hast du schon: «${store.one(id).name}»`); },
  declined: (code) => { usedCode(code); if ($('sheet').open) closeSheet(); render(); },
});
/** Ein Link öffnet seine Einladung nur einmal. */
const usedCode = (c) => { db.set('usedCode', c); if (location.hash) history.replaceState(null, '', location.pathname); };
const openHome = (id) => { db.set('current', id); tab = 'pantry'; if ($('sheet').open) closeSheet(); render(); return syncHome(id); };
const removeHere = (id) => { store.remove(id); purse.drop(id); quick.forget(id); house.forget(); delete status[id]; bell.keep(); if ($('sheet').open) closeSheet(); render(); };
bell.setup({ soon: (id) => (id === homeId() ? soon(id) : syncHome(id)), toast: (...a) => toast(...a), open: fromBell });
/** Jemand hat eine Benachrichtigung angetippt, oder «Ja» oder «Nein» darauf: Es geht dort weiter, worum es ging. */
async function fromBell({ home, kind, day, meal, answer }) {
  const id = sync.here(home); if (!id) return;
  if ($('sheet').open) closeSheet();
  db.set('current', id); tab = kind === 'ask' || !uses('WEEK') ? 'pantry' : 'week'; render(); scrollTo(0, 0); await syncHome(id);
  if (!answer || homeId() !== id) return;
  // Inzwischen kann das Essen abgesagt sein, oder jemand hat auf einem anderen Gerät schon geantwortet: Es gilt, was zuletzt angetippt wurde.
  const me = sync.me(id), i = store.load(id).invites.find((x) => x.day === day && x.meal === meal && x.by !== me && (!x.to || x.to.split(' ').includes(me)));
  if (!i) return toast(T`Dieses Essen ist nicht mehr geplant.`);
  changeWeek((x) => kitchen.answer(x, day, meal, me, people.myName(id), answer === 'yes')); render(); toast(answer === 'yes' ? T`Du bist dabei` : T`Du bist nicht dabei`);
}
let round = 0;
function tick() {
  if (document.visibilityState !== 'visible') return;
  bell.tidy();
  // Bleibt die Seite über Nacht offen, stünde am Morgen noch «noch 1 Tag» von gestern da.
  if (homeId() && drawnOn !== isoDay()) { whenFree(() => { render(); stove.tidy(); }); for (const h of store.all()) wishes.tidy(h.id); }
  wishes.look();
  const now = homeId();
  for (const h of store.all()) { if (h.id === now || round % 15 === 0) syncHome(h.id); people.lookAround(h.id, 15); }
  round++; quick.tick();
  if (now && alone(now)) whenFree(followClock);
}

// ---------------------------------------------------------------- Vorrat und Einkauf: was passiert

/** Der Ort, den jemand hier für eine Zutat gewählt hat; er gilt auch, wenn sie wieder gekauft wird. */
const chosenPlace = (name) => new Map(Object.entries(db.get('places', {}))).get(name.trim().toLowerCase()) ?? '';
// Was die Regeln des Haushalts von hier wissen müssen, jedes Mal frisch.
house.knows(() => ({
  id: homeId() ?? '', me: sync.me(homeId()) ?? '', myName: people.myName(homeId()), home: db.get('diet', 'VEGETARIAN'), mine: forAll ? '' : db.get('ownDiet', ''), present: sync.known(homeId()) ?? null, place: chosenPlace, title: bookName,
  // «n:…» wurde als blosser Name geplant und vielleicht seither gespeichert.
  recipe: (id) => { const mine = store.recipes(homeId()); return mine.find((r) => 'm:' + r.id === id) ?? mine.find((r) => 'n:' + r.name === id) ?? null; },
}));
/** Unklare Wörter vom letzten Satz, zum Antippen: {kind: have, buy, empty (Mehr ist meist nicht in einer Packung, vielleicht ist es leer) oder made (eine Karte), name, amount}. */
let maybe = [], askedAt = 0;
function maybeCard() {
  if (!maybe.length) return null;
  const take = (g) => {
    maybe = maybe.filter((x) => x !== g);
    if (g.kind === 'made') quick.made([g]); else if (g.kind === 'empty') usedUp(g); else if (g.kind === 'have') changeWeek((d) => { house.put(d, [g]); }); else change((d) => house.say(d, [g]));
  };
  const text = (g) => (g.kind === 'made' ? T`${g.name} abziehen?` : g.kind === 'empty' ? T`${g.name} ist leer` : `${g.amount} ${g.name}`.trim() + (g.kind === 'have' ? '' : T` (einkaufen)`));
  return el('.card.pad.col', { role: 'status' }, el('p', {}, T`Meintest du das?`), el('.chips', {}, maybe.map((g) => el('button', { onclick: () => take(g) }, text(g))),
    el('button', { 'aria-pressed': 'false', onclick: () => { maybe = []; render(); } }, T`Nichts davon`)));
}
/** Zuletzt Genanntes oder Gescanntes: «haltbar bis Freitag» meint meistens das. */
let recent = null;
const showDate = (iso) => new Date(iso + 'T12:00').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
/** Was zuletzt gesagt und dadurch neu eingetragen wurde («p:Mehl» im Vorrat, «s:Mehl» auf der Liste, mit der Zeit): Nur das nimmt ein nächster Satz wieder zurück. */
let talk = { home: '', new: new Map() };
/** Was die Einkaufsliste zu einem Lebensmittel sagt: zuerst, was davon zu kaufen ist, sonst, was davon unter «Gekauft» liegt. */
const lineOf = (list, name) => { const all = list.filter((s) => alike(parseAmount(s.text).name, name)); return all.find((s) => !s.done) ?? all[0]; };
/** Wann jemand unter «Vorrat» den letzten Satz abschickte und wann den nächsten zu schreiben begann. */
let spokeAt = 0, wroteAt = 0;
/** Die Eingabetaste beendet einen Satz: Wer danach nur etwas nennt, wünscht es sich nicht mehr, auch wenn es sofort kommt. Gesprochen gehört zusammen, was ohne eine Pause von anderthalb Sekunden folgt. */
const PAUSE = 1501;
/**
 * Was der letzte Satz unter «Vorrat» an einen einzigen Ort gebracht hat (wie MainViewModel.lately): {home, at, list: auf die Einkaufsliste, items: [{name, amount}] für den anderen Ort,
 * fresh: was davon neu auf der Liste steht, was: die Liste davor, back}.
 */
let latest = null;
/** Ein langer Satz hätte in der Meldung keinen Platz. */
const short = (t) => (t.length > 80 ? t.slice(0, 79).trimEnd() + '…' : t);
const placedText = (l) => { const names = l.items.map((i) => `${i.amount} ${i.name}`.trim()).join(', '); return l.list ? T`Einkaufsliste: ${names}` : T`Im Vorrat: ${names}`; };
/** Nimmt zurück, was ein Satz getan hat. Was danach kommt, gehört nicht mehr dazu. */
const unsay = (backs) => { latest = null; forget(); talk.new.clear(); shop.slipped(() => changeWeek(backs, false)); };
/** Die Meldung dazu, mit dem Weg zurück und dem an den anderen Ort. */
const tellPlace = (l, text = placedText(l)) => toast(text, () => unsay([l.back]), '', [l.list ? T`Doch in den Vorrat` : T`Doch auf die Liste`, () => elsewhere(l)]);
/** «Nein, in den Vorrat» oder der Knopf dafür: zuerst zurück, dann an den anderen Ort, und was als Nächstes kommt, geht von dort aus weiter (wie MainViewModel.move). */
function elsewhere(l) {
  if (l.home !== homeId()) return;
  const at = Date.now(), list = !l.list, key = (i) => i.name.toLowerCase();
  shop.slipped(() => changeWeek([l.back], false));
  const before = store.load(l.home), was = (i) => (list ? lineOf(before.shopping, i.name) : before.pantry.find((p) => alike(p.name, i.name)));
  if (list) shop.knowPast();
  const back = changeWeek((d) => { const undo = house.track(d, 'pantry', 'shopping'); if (list) house.say(d, l.items); else house.put(d, l.items); house.restock(d); return undo(); });
  for (const i of l.items) { talk.new.delete('p:' + key(i)); talk.new.delete('s:' + key(i)); if (!was(i)) talk.new.set((list ? 's:' : 'p:') + key(i), at); }
  movedTo(l.items.map((i) => i.name), list);
  recent = !list && l.items.length === 1 ? { name: l.items[0].name, at, home: l.home } : null;
  latest = { ...l, at, list, back, was: before.shopping, fresh: list ? l.items.filter((i) => !(was(i)?.done === false)).map((i) => i.name) : [] };
  tellPlace(latest);
}
/** «Haben wir noch Milch?»: Die Antwort steht im Vorrat. */
function answer(names) {
  const there = store.load(homeId()).pantry.filter((p) => names.some((n) => alike(p.name, n) || sameFood(p.name, n)));
  toast(there.length ? T`Im Vorrat: ${there.map((p) => `${p.amount} ${p.name}`.trim()).join(', ')}` : names.length ? T`Das ist nicht im Vorrat.` : T`Welche Zutat? Schreib zum Beispiel «3 Rüebli».`);
}
/** Getippt oder diktiert: was da ist, kommt in den Vorrat, Leeres und Fehlendes auf die Einkaufsliste. */
function said(input, toShopping = false) {
  // «Mir hei no Milch»
  if (german) input = plainDialect(input);
  const now = Date.now(), listing = uses('SHOPPING'), began = Math.min(now, wroteAt || now), quiet = Math.max(PAUSE, began - spokeAt);
  if (talk.home !== homeId() || toShopping) { forget(); talk = { home: homeId(), new: new Map() }; }
  if (toShopping || latest?.home !== homeId()) latest = null;
  if (!toShopping) spokeAt = now;
  // «Nein, in den Vorrat»: Was eben eingetragen wurde, kommt an den anderen Ort. Sonst gilt es dem, was als Nächstes kommt, und eine Zutat ist es nie.
  const place = onlyPlace(input), just = place && latest && began - latest.at < 15000 ? latest : null;
  if (just && (place === 'list') !== just.list) return elsewhere(just);
  if (place && (just || /\s/.test(input.trim()))) {
    if (place === 'pantry') forget(); else if (!toShopping) remembered(input, false, quiet);
    return just ? tellPlace(just) : toast(T`Welche Zutat? Schreib zum Beispiel «3 Rüebli».`);
  }
  // «Ich habe Porridge gemacht»: Was die Karte dafür braucht, geht zuerst vom Vorrat ab.
  const eaten = toShopping ? null : quick.heard(input); if (eaten) input = eaten.rest;
  if (eaten && !input.trim()) {
    latest = null;
    if (eaten.ask.length) { maybe = [...eaten.ask, ...maybe.filter((g) => !eaten.ask.some((x) => same(x.name, g.name)))].slice(0, 6); askedAt = now; render(); }
    if (eaten.made.length) quick.made(eaten.made);
    return;
  }
  const { text: heard, dates } = toShopping ? { text: input, dates: [] } : splitDates(input), goal = aimed(heard, toShopping), only = !goal.text.trim() && !dates.length && !eaten;
  // «Leg die Milch in den Vorrat», auf der Einkaufsseite gesagt
  if (only && goal.home.length && !goal.off.length) return gone('BOUGHT', goal.home.map((i) => i.name), changeWeek((d) => house.putHome(d, goal.home), false));
  // «Nimm Milch von der Einkaufsliste»
  const strike = listing ? store.load(homeId()).shopping.filter((s) => goal.off.some((n) => alike(parseAmount(s.text).name, n))) : [], struck = strike.map((s) => s.text), unlisted = listing ? goal.off.filter((n) => !lineOf(strike, n)) : [];
  if (only && goal.off.length && !goal.home.length) {
    latest = null;
    if (strike.length) gone('UNLISTED', struck, change((d) => house.unlist(d, strike))); else if (listing) toast(T`Nicht auf der Einkaufsliste: ` + unlisted.join(', '));
    return;
  }
  // Was zum Satz davor gehört, wird mit ihm zusammen verstanden.
  let more = !toShopping && goal.text.trim() ? remembered(goal.text, dates.length > 0, quiet) : null;
  if (more && !more.text) {
    maybe = more.ask; askedAt = now; render();
    if (!maybe.length) toast(T`Das passt nicht zu den letzten Zutaten. Schreib zum Beispiel «3 Rüebli».`);
    return;
  }
  const whole = more && understand(more.text, true, goal.text); if (!whole) more = null;
  const text = more?.text ?? goal.text, u = whole ?? (!text.trim() ? { have: [], gone: [], buy: [], used: [], maybe: [] } : toShopping ? understandShopping(text) : understand(text));
  if (u.asks) {
    // «Soll ich Brot kaufen?»: Der Vorrat antwortet, und ein Tipp setzt es auf die Liste.
    const more = listing ? u.maybe.filter((g) => !store.load(homeId()).shopping.some((s) => !s.done && alike(parseAmount(s.text).name, g.name))) : [];
    if (more.length) { maybe = [...more, ...maybe.filter((g) => !more.some((x) => same(x.name, g.name)))].slice(0, 6); askedAt = now; render(); }
    return answer(u.asks);
  }
  if (u.nothing && !dates.length && !eaten) { render(); toast(T`Welche Zutat? Schreib zum Beispiel «3 Rüebli».`); return; }
  const before = store.load(homeId()), inStock = (n) => before.pantry.find((p) => alike(p.name, n)), listedAs = (s) => parseAmount(s.text).name;
  // Wer sagt, «die Milch» sei leer oder offen, meint auch die Vollmilch. Aber Paniermehl ist kein Brot.
  const similar = (n) => { const [is] = house.means(before, [n]); return is ? before.pantry.find((p) => p.name === is) : undefined; };
  const cut = (l) => l.map((i) => ({ ...i, name: i.name.slice(0, MAX) }));
  // «Die Milch ist leer» heisst auch, dass sie zu kaufen ist, wenn niemand sie eingetragen hatte. «Da hat es keine Nüsse drin» heisst das nicht unbedingt, und «der Käse ist leer» meint vielleicht den Gruyère.
  const absent = u.gone.filter((g) => !inStock(g.name) && !similar(g.name)), sure = absent.length > 0 && ranOutIn(text), near = u.gone.filter((g) => !inStock(g.name)).map((g) => similar(g.name)).filter(Boolean);
  const have = cut(u.have), empty = cut([...u.gone, ...u.maybe.filter((g) => g.kind === 'gone')].filter((g) => inStock(g.name))), buy = listing ? cut([...u.buy, ...(sure ? absent : [])]) : [];
  const asked = maybe, doubt = [...near.map((p) => ({ kind: 'empty', name: p.name, amount: '' })), ...u.maybe, ...(sure ? [] : absent.map((g) => ({ ...g, kind: 'buy' })))].filter((g) => (g.kind === 'buy' ? listing && ![...buy, ...before.shopping.filter((s) => !s.done).map((s) => parseAmount(s.text))].some((b) => alike(b.name, g.name)) : g.kind === 'empty' || (g.kind === 'have' && (!inStock(g.name) || house.boughtOf(before, [g.name])))));
  if (eaten) doubt.unshift(...eaten.ask);
  if (have.length) recent = have.length === 1 ? { name: have[0].name, at: now, home: homeId() } : null;
  const until = [], lost = [], here = [...have, ...before.pantry], there = (n) => here.find((p) => alike(p.name, n)) ?? here.find((p) => sameFood(p.name, n));
  for (const { date, names } of dates) {
    const which = (names.length ? names : recent?.home === homeId() && now - recent.at < 5 * 60000 ? [recent.name] : []).map(there).filter(Boolean);
    if (which.length) which.forEach((p) => until.push({ name: p.name, date })); else lost.push(date);
  }
  const open = toShopping ? [] : openedIn(text).map((n) => here.find((p) => alike(p.name, n)) ?? similar(n)).filter((p) => p && !p.opened), less = [], unclear = [];
  // «Mehl», dann «brauche ich noch»: Das Mehl war gar nicht da. «3 Rüebli», dann «nein, Tomaten»: Rüebli sind es so viele wie vorher.
  const fresh = (kind, n) => now - (talk.new.get(kind + n.toLowerCase()) ?? -1e9) < 60000, wrong = more?.undo ?? [];
  // «Wir brauchen Haferdrink», dann «Haferdrink»: Gleich nochmals genannt, gehört in den Vorrat, was der Satz davor auf die Liste brachte. Es ist doch da, oder die App hatte es falsch verstanden (wie MainViewModel.saidAgain).
  const wished = latest?.list && now - latest.at < 45000 ? latest : null, again = wished && !u.bought && have.every((i) => wished.fresh.some((n) => alike(n, i.name))) ? have.map((i) => i.name).filter((n) => !wrong.includes(n)) : [];
  if (listing && (buy.length || empty.length || u.used.length)) shop.knowPast();
  const cooked = eaten?.made.length ? quick.made(eaten.made, true) : null; let out = [], home = [], off = false;
  const back = changeWeek((d) => {
    const undo = house.track(d, 'pantry', 'shopping'), entry = (n) => d.pantry.find((x) => alike(x.name, n));
    if (strike.length) house.unlist(d, strike);
    for (const n of wrong) {
      house.takeBack(d, n, fresh('p:', n));
      if (fresh('s:', n)) d.shopping = d.shopping.filter((s) => !alike(listedAs(s), n));
      // Es lag unter «Gekauft», war es aber gar nicht.
      if (buy.some((b) => alike(b.name, n))) for (const s of d.shopping.filter((x) => x.done && alike(listedAs(x), n))) house.tick(d, s.text, false);
      talk.new.delete('p:' + n.toLowerCase()); talk.new.delete('s:' + n.toLowerCase());
    }
    for (const n of again) {
      // Lag es davor schon unter «Gekauft», liegt es wieder dort und wird jetzt eingeräumt.
      house.unsay(d, n, lineOf(wished.was, n));
      talk.new.delete('s:' + n.toLowerCase());
    }
    if (goal.home.length) { house.putHome(d, goal.home); home = goal.home.map((i) => entry(i.name) ?? i); }
    const n = d.shopping.length; if (have.length) home = [...home, ...house.put(d, have, !!u.bought, !!u.left)]; off = d.shopping.length < n;
    for (const g of u.used) {
      const r = house.use(d, g.name, g.amount);
      if (!r) unclear.push(inStock(g.name)?.name ?? g.name); else if (r.ask) doubt.unshift({ kind: 'empty', name: r.name, amount: '' }); else if (r.amount === null) empty.push({ name: r.name, amount: '' }); else less.push(r);
    }
    for (const i of until) { const p = entry(i.name); if (p) p.expires = i.date; }
    for (const i of open) { const p = entry(i.name); if (p) p.opened = openUntil(p.name, p.place); }
    out = [...empty, ...buy];
    if (listing && out.length) house.say(d, out);
    d.pantry = d.pantry.filter((p) => !empty.some((g) => alike(g.name, p.name)));
    // Wer weiterschreibt, hatte noch keine Zeit für die Frage davor: Sie bleibt stehen, solange sie offen ist.
    const settled = (g) => g.kind !== 'made' && ([...have, ...out].some((x) => alike(x.name, g.name)) || (g.kind === 'buy' ? before.shopping.some((s) => alike(listedAs(s), g.name)) : g.kind === 'empty' ? !inStock(g.name) : inStock(g.name)));
    if (doubt.length) askedAt = now;
    maybe = [...doubt, ...asked.filter((g) => !settled(g))].filter((g, i, all) => all.findIndex((x) => same(x.name, g.name)) === i).slice(0, 6);
    // Was dadurch zu wenig ist und immer da sein soll, geht mit zurück.
    house.restock(d); return undo();
  }, !u.bought);
  for (const i of have) if (!inStock(i.name)) talk.new.set('p:' + i.name.toLowerCase(), now);
  for (const i of out) if (!before.shopping.some((s) => alike(listedAs(s), i.name))) talk.new.set('s:' + i.name.toLowerCase(), now);
  const list = (l) => l.map((i) => `${i.amount} ${i.name}`.trim()).join(', '), names = [...home, ...out, ...less, ...until, ...open, ...wrong, ...strike];
  // Nach einem Wunsch steht auch bei einem einzelnen Namen da, dass er in den Vorrat kam.
  const plain = names.length < 2 && !more && !u.bought && !off && !wished && !cooked && !empty.length && !less.length && !until.length && !open.length && !strike.length && (toShopping ? !home.length : !out.length);
  // Unter «Vorrat» getippt und doch auf der Liste: Der Satz daneben sagt, warum. Wer den Ort selbst nannte, weiss es schon.
  const words = !toShopping && goal.text === heard ? short(wish(more?.said || heard)) : '';
  const parts = [cooked?.text, !plain && home.length && T`Im Vorrat: ${list(home)}`, listing ? !plain && out.length && (words ? T`Einkaufsliste: ${list(out)} · «${words}»` : T`Einkaufsliste: ${list(out)}`) : empty.length && T`Aus dem Vorrat genommen: ${list(empty)}`, less.length && T`Noch übrig: ${list(less)}`,
    strike.length && `${T`Von der Einkaufsliste genommen`}: ${struck.join(', ')}`, unlisted.length && T`Nicht auf der Einkaufsliste: ` + unlisted.join(', '),
    ...until.filter(() => uses('DATES')).map((i) => T`${i.name}: haltbar bis ${showDate(i.date)}`),
    uses('DATES') && open.length && T`Angebrochen: ${open.map((i) => i.name).join(', ')}`,
    uses('DATES') && lost.length && T`Haltbar bis ${showDate(lost[0])}, aber welche Zutat? Schreib zum Beispiel «Milch haltbar bis …».`,
    unclear.length && T`${unclear.join(', ')}: Im Vorrat steht keine passende Menge, es bleibt alles, wie es ist.`].filter(Boolean);
  // Wer die Einkaufsliste ausgeblendet hat, bekommt auf «Butter auf die Einkaufsliste» nichts. Was danach kommt, gehört nicht dazu.
  if (!listing && !names.length) forget();
  // Kam alles an denselben Ort, lässt es sich noch umlenken. Was schon dort war, sagt nicht, wie viel am anderen Ort dazukommt.
  const kept = have.length || out.length, moves = listing && !toShopping && !!have.length !== !!out.length && !eaten && !empty.length && !less.length && !strike.length && !unlisted.length;
  if (kept || strike.length || less.length) latest = null;
  if (moves) {
    const now_ = store.load(homeId()).shopping, at = (l, i) => lineOf(l, i.name), there = (i) => (have.length ? home.some((h) => h.what === 'THERE' && alike(h.name, i.name)) : at(now_, i)?.text === at(before.shopping, i)?.text && at(before.shopping, i)?.done === false);
    latest = { home: homeId(), at: now, list: !have.length, items: [...have, ...out].map((i) => ({ name: i.name, amount: there(i) ? '' : i.amount })), fresh: out.filter((i) => at(before.shopping, i)?.done !== false).map((i) => i.name), was: before.shopping, back };
  }
  if (!parts.length) return;
  if (latest && (out.length || wished)) tellPlace(latest, parts.join('. ')); else toast(parts.join('. '), names.length || cooked ? () => { unsay([back, cooked?.back]); quick.settle(); } : undefined);
}
/** Gekauft: diese Einträge kommen von der Liste in den Vorrat, zu dem dazu, was noch da ist. Ein zweiter Tipp in Eile findet nichts mehr davon. */
function bought(items) { const r = changeWeek((d) => house.buy(d, items), false); if (r) gone('BOUGHT', r.items.map((text) => parseAmount(text).name), r.back); }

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
  // Was ausgeschaltet wurde, während es offen war, ist nicht mehr da.
  if (!areas().some(([k]) => k === tab)) tab = 'pantry';
  if (!cookPages().some(([k]) => k === cookPage)) cookPage = 'fit';
  if (!uses('MONEY')) shopPage = 'list';
  $('tabs').hidden = !id || areas().length < 2;
  if (undoHome && undoHome !== id) { toastBox.hidden = true; undoHome = null; }
  if (!id) { $('top').replaceChildren(); $('main').replaceChildren(...welcome()); clearPicked(); return; }
  // Während jemand tippt, bleibt das Eingabefeld samt Tastatur stehen.
  const typing = document.activeElement?.closest('.addbox') && document.activeElement.dataset.tab === pageName() ? document.activeElement : null;
  renderTop(); renderTabs();
  const d = store.load(id);
  // Beim Wechsel gleitet die Seite herein, sonst nur, was sich geändert hat.
  const at = pageName(), page = id + '|' + at, [oldHome, old = ''] = drawn.split('|'), order = ['pantry', ...COOK.map(([k]) => 'cook ' + k), 'shopping', 'shopping money', 'week'];
  if (oldHome && oldHome !== id) { tops = {}; query = ''; seek = false; ideas = []; maybe = []; quick.moved(); if (alone(id)) setTimeout(() => whenFree(followClock)); }
  if (at !== 'shopping') $('main').removeAttribute('data-finding');
  keepPicked(tab === 'pantry' && oldHome === id ? [...d.pantry.map((i) => 'p:' + i.name.toLowerCase()), ...d.leftovers.map((l) => 'l:' + l.id)] : []);
  if (drawn === page) glide($('main'), () => inPlace(() => draw(d, typing)));
  else {
    quick.opened(); draw(d, typing);
    // Zwischen den Seiten eines Bereichs bewegt sich nur, was unter den Reitern steht. Wer gewischt hat, ist schon da.
    const side = oldHome === id && old.split(' ')[0] === tab && $('main').querySelector('.side');
    if (side && !swiped) glideMark($('main').querySelector('.sides'), order.indexOf(old) - order.findIndex((k) => k.split(' ')[0] === tab));
    if (drawn && !swiped) slide(side || $('main'), oldHome === id ? 24 * Math.sign(order.indexOf(at) - order.indexOf(old)) : 0, 0);
  }
  drawn = page; if (at === 'shopping') shop.drawn(); redraw?.(); stove.atHome();
}
/** Kommt oder geht weiter oben etwas, bleibt stehen, was jemand gerade anschaut. Safari tut das nicht von selbst. */
function inPlace(draws) {
  // Zuoberst steht nichts über dem Bild: Dort soll man sehen, was dazukommt.
  if (scrollY < 1) return draws();
  const main = $('main'), edge = Math.max(0, (main.querySelector('.sticky') ?? main.querySelector('.sides'))?.getBoundingClientRect().bottom ?? 0);
  // Kacheln und Chips wechseln die Reihe, sobald davor eine dazukommt. Darum zählt, worin sie stehen.
  const blocks = () => new Map([...main.querySelectorAll(':scope > *, [data-key]')].filter((e) => !e.matches('.sticky, .tile') && !e.parentElement.closest('.chips')).map((e) => [e.dataset.key ?? e.className, e.getBoundingClientRect()]).filter(([, r]) => r.height));
  const above = [...blocks()].filter(([, r]) => r.top < edge); draws();
  const now = blocks(), moved = above.filter(([k]) => now.has(k)).slice(-3).map(([k, r]) => (r.bottom <= edge + 1 ? now.get(k).bottom - r.bottom : now.get(k).top - r.top));
  // Eines davon wechselt vielleicht selbst den Platz, zum Beispiel in den Kühlschrank.
  const votes = (d) => moved.filter((x) => Math.abs(x - d) < 1).length, by = moved.sort((x, y) => votes(y) - votes(x) || Math.abs(x) - Math.abs(y))[0] ?? 0;
  if (Math.abs(by) >= 1) scrollBy({ top: by, behavior: 'instant' });
}
/** Woran man einen Knopf oder ein Feld nach dem Zeichnen wiedererkennt. */
const signOf = (e) => (e.id || e.dataset.key ? `#${e.id} ${e.dataset.key ?? ''}` : `${e.closest('[data-key]')?.dataset.key ?? ''} ${e.dataset.act ?? ''} ${e.getAttribute('aria-label') ?? e.placeholder ?? e.textContent}`);
function draw(d, typing) {
  const parts = { pantry: pantryView, cook: cookView, shopping: shopView, week: weekView }[tab](d), rows = () => $('main').querySelectorAll('[data-slides]'), slid = new Map([...rows()].map((e) => [e.dataset.slides, e.scrollLeft]));
  if (typing) {
    // Mit Reitern steht es eine Ebene tiefer.
    const keep = typing.closest('.addbox'), all = el('div', {}, parts), box = all.querySelector('.addbox'), now = [...box.parentElement.childNodes], at = now.indexOf(box);
    while (keep.previousSibling) keep.previousSibling.remove();
    while (keep.nextSibling) keep.nextSibling.remove();
    keep.before(...now.slice(0, at)); keep.after(...now.slice(at + 1));
  } else {
    // Kommt im Hintergrund etwas dazu, behält den Fokus, was ihn hatte, ein Suchfeld samt Schreibmarke: Sonst finge, wer mit der Tastatur unterwegs ist, wieder von vorne an.
    const old = $('main').contains(document.activeElement) ? document.activeElement : null, find_ = old?.type === 'search', at = find_ ? old.selectionStart : 0, was = old && signOf(old);
    $('main').replaceChildren(...parts);
    const now = old && [...$('main').querySelectorAll(old.tagName)].find((e) => signOf(e) === was); now?.focus({ preventScroll: !find_ }); if (find_) now?.setSelectionRange(at, at);
  }
  for (const e of rows()) if (slid.get(e.dataset.slides)) e.scrollLeft = slid.get(e.dataset.slides);
  showPicked();
}
function renderTop() {
  const h = store.one(homeId()), l = h && homeLook.looks()[h.id]; homeLook.title(l);
  if (!h) return;
  $('top').replaceChildren(el(l ? 'button.home.marked' : 'button.home', { onclick: homesSheet, 'aria-label': T`Haushalt ${h.name}, wechseln oder teilen` }, l && homeLook.badge(l),
    el('b', {}, el('span', {}, h.name), icon('down')), el(stopped(h.id) ? 'span.small.red' : 'span.small.soft', {}, statusText(h.id))),
    el('button.icon.gear', { 'aria-label': T`Einstellungen`, onclick: () => settingsSheet() }, icon('gear')));
}
/** Wo jede Seite zuletzt stand und was in ihrem Feld halb geschrieben ist: Ein Blick auf eine andere kostet nichts davon. */
let tops = {}, typed = {};
/** Die offene Seite. Kochen hat drei, Einkaufen zwei. */
const pageName = () => (tab === 'cook' ? 'cook ' + cookPage : tab === 'shopping' && shopPage === 'money' ? 'shopping money' : tab);
/** Die Bereiche unten: [Kennung, Symbol, Name, Funktion]. Ohne die Funktion fehlt der Bereich. */
const AREAS = [['pantry', 'pantry', T`Vorrat`], ['cook', 'cook', T`Kochen`, 'COOK'], ['shopping', 'cart', T`Einkaufen`, 'SHOPPING'], ['week', 'week', T`Woche`, 'WEEK']];
const areas = () => AREAS.filter(([, , , f]) => !f || uses(f));
/** Zu einem Bereich. Wer den offenen nochmals antippt, kommt nach oben. */
function goTo(k) {
  tops[pageName()] = k === tab ? 0 : scrollY;
  // Eine offene Frage wartet eine Weile, aber nicht ewig.
  if (Date.now() - askedAt > 300000) maybe = [];
  // Wer den Vorrat neu öffnet, setzt dort nicht fort, was er davor sagte.
  if (k !== tab) forget();
  const from = tab; tab = k; render(); scrollTo(0, tops[pageName()] ?? 0); if (k !== from) greet(k);
  if (k === 'week') whoIsThere();
}
let counted = {};
function renderTabs() {
  const d = store.load(homeId()), open = d.shopping.filter((s) => !s.done).length, asked = kitchen.open(d, sync.me(homeId())).length + wishes.waiting(homeId()).length;
  const badge = (k) => (k === 'shopping' ? open : k === 'week' ? asked : 0);
  const one = (k, ic, name) => el('button', { 'data-tab': k, 'aria-current': tab === k ? 'page' : null, onclick: () => goTo(k) },
    el('i', {}, icon(ic), badge(k) ? el('span.badge', {}, String(badge(k))) : null), name);
  const all = areas(); $('tabs').replaceChildren(...all.map((a) => one(...a)));
  // Was von einer anderen Seite aus dazukam, macht sich am Symbol bemerkbar.
  const lies = d.shopping.filter((s) => !s.done).map((s) => s.text), stock = new Map(d.pantry.map((i) => [i.name.toLowerCase(), i.amount])), now = { home: homeId(), pantry: d.pantry.length, shopping: open, lies, stock }, icons = $('tabs').querySelectorAll('i'), sign = (k) => icons[all.findIndex((a) => a[0] === k)] ?? null;
  if (counted.home === now.home) {
    // Eingeräumt: neu im Vorrat, oder beim Einkaufen mehr von etwas, das schon da war.
    const put = tab === 'pantry' && !$('sheet').open ? [] : d.pantry.filter((i) => { const k = i.name.toLowerCase(); return !counted.stock.has(k) || (pageName() === 'shopping' && counted.stock.get(k) !== i.amount); }).map((i) => i.name);
    const wanted = pageName() === 'shopping' && !$('sheet').open ? [] : lies.filter((t) => !counted.lies.includes(t));
    if (!arrives('pantry', put) && now.pantry > counted.pantry && (tab !== 'pantry' || $('sheet').open)) bump(sign('pantry'));
    if (!arrives('shopping', wanted) && now.shopping > counted.shopping) bump(pageName() === 'shopping' ? sign('shopping')?.querySelector('.badge') : sign('shopping'));
  }
  counted = now;
}

/** Bleibt oben stehen wie das Feld auf der Einkaufsseite, damit es beim Blättern in Reichweite ist. */
function addBox(placeholder, onAdd, extra) {
  const chips = el('.chips');
  const at = tab, input = el('input', { type: 'text', id: 'add', placeholder, maxLength: 500, autocomplete: 'off', enterKeyHint: 'done', 'data-tab': at, 'aria-label': placeholder, value: typed[at] ?? '', oninput: () => { if (!typed[at]?.trim()) wroteAt = Date.now(); typed[at] = input.value; hints(); } });
  const hints = () => chips.replaceChildren(...suggestions(input.value).map((s) => el('button', { onpointerdown: (e) => e.preventDefault(), onclick: () => add(s) }, s)));
  const add = (text) => { const t = text.trim(); if (!t) return; input.value = typed[at] = ''; hints(); onAdd(t); };
  if (input.value) hints();
  return el('form.addbox.col.sticky', { onsubmit: (e) => { e.preventDefault(); add(input.value); } },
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
          changeWeek(back ? [back] : (d) => { house.put(d, [{ name }]); });
        }, 'data-name': name }, name); return b; })); };
      const section = el('details.card', { ontoggle: () => { if (section.open) show(); } }, el('summary', {}, shelfName(shelf), el('span.soft.small', {}, String(items.length), icon('down'))), box);
      if (q) { show(); section.open = true; }
      return foldable(section);
    }));
    if (!shelves.length) list.append(nothing('lens', T`Nichts gefunden. Du kannst jede Zutat auch einfach eintippen.`));
  };
  const kinds = el('.chips', { role: 'group', 'aria-label': T`Art` }, [['', 'Alle'], ...KINDS].map(([k, name]) => el('button', { 'aria-pressed': String(k === kind), onclick: (e) => {
    kind = k; for (const b of kinds.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); fill();
  } }, T(name))));
  fill();
  sheet(T`Zutaten`, el('p.soft', {}, T`Tippe an, was du zu Hause hast.`), search, kinds, list, el('button.btn', { onclick: closeSheet }, T`Fertig`));
  redraw = () => { const have = new Set(store.load(homeId()).pantry.map((i) => i.name.toLowerCase())); for (const b of list.querySelectorAll('[data-name]')) b.setAttribute('aria-pressed', String(have.has(b.dataset.name.toLowerCase()))); };
}

/** Leer: aus dem Vorrat und auf die Einkaufsliste, wenn es eine gibt. */
const emptyButton = (i) => el('button.icon', { 'aria-label': uses('SHOPPING') ? T`${i.name} ist leer, auf die Einkaufsliste` : T`${i.name} ist leer, aus dem Vorrat nehmen`, onclick: () => usedUp(i) }, icon(uses('SHOPPING') ? 'cart' : 'gone'));
/** Was zuerst gegessen werden sollte. Geschätztes sagt, dass es geschätzt ist. */
function soonCard(due) {
  const line = ({ item: i, left, guess, life }) => {
    if (!guess) return [i.opened && T`angebrochen`, left < 0 ? T`abgelaufen` : left === 0 ? T`läuft heute ab` : left === 1 ? T`noch 1 Tag` : T`noch ${left} Tage`].filter(Boolean).join(' · ');
    const age = -daysLeft(i.since);
    return T`${age === 1 ? T`seit gestern da` : T`seit ${age} Tagen da`}, hält meist ${life === 1 ? T`nur 1 Tag` : T`etwa ${life} Tage`}`;
  };
  return el('.card', {}, due.map((x) => { const i = x.item; return pickable(el('.row.soon' + (x.left <= 0 ? '.now' : '') + (x.guess ? '.guess' : ''), { 'data-key': 'p:' + i.name.toLowerCase() },
    el('button.grow', { onclick: () => editSheet(i) }, foodSign(i.name), el('span', {}, i.name, el('small.small', {}, line(x))), i.amount && el('span.amount', {}, tight(i.amount))),
    x.guess && el('button.btn.text.good', { 'aria-label': T`${i.name} ist noch gut`, onclick: () => change((d) => { const p = d.pantry.find((y) => same(y.name, i.name)); if (p) p.good = stillGood(p); }, sparks(tapped())) }, T`Noch gut`),
    emptyButton(i))); }),
  uses('COOK') && el('button.btn.text', { onclick: () => { tops['cook fit'] = 0; tops.pantry = scrollY; cookPage = 'fit'; goTo('cook'); } }, icon('cook'), T`Rezepte dafür`));
}
function pantryCard(items) {
  return el('.card', {}, items.map((i) => {
    const until = uses('DATES') && [i.expires, i.opened].filter((x) => x && x !== NO_LIMIT).sort()[0], days = until ? daysLeft(until) : null;
    const over = days === null ? null : days < 0 ? T`abgelaufen` : days === 0 ? T`läuft heute ab` : days === 1 ? T`noch 1 Tag` : T`noch ${days} Tage`, left = [uses('DATES') && i.opened && T`angebrochen`, over].filter(Boolean).join(' · ');
    return pickable(el('.row', { 'data-key': 'p:' + i.name.toLowerCase() },
      el('button.grow', { onclick: () => editSheet(i) }, foodSign(i.name), el('span', {}, i.name, left && el('small.soft.small', {}, left)), i.amount && el('span.amount', {}, i.amount)),
      emptyButton(i)));
  }));
}
/** Löscht Einträge (Namen und Kennungen von Resten). Zurückholen lässt sich alles, auch was deswegen auf die Einkaufsliste kam: mit der Meldung oder dem, was zurückkommt. */
function takeOut(names, ids = []) {
  const was = store.load(homeId()), items = was.pantry.filter((p) => names.some((n) => same(n, p.name))), left = was.leftovers.filter((l) => ids.includes(l.id));
  if (!items.length && !left.length) return;
  const at = spots([...items.map((i) => 'p:' + i.name.toLowerCase()), ...left.map((l) => 'l:' + l.id)]), back = changeWeek((d) => house.remove(d, names, ids), false);
  at.forEach((r, i) => poof(r, i * 50));
  gone('DELETED', [...items.map((i) => i.name), ...left.map(leftName)], back);
  return back;
}
/** Leer: aus dem Vorrat und auf die Einkaufsliste. Zurückholen lässt sich beides mit der Meldung; undone: was sonst noch zurückgeht. */
function ranOut(names, text, undone = () => {}) {
  const back = changeWeek((d) => house.empty(d, names), false);
  if (uses('SHOPPING')) toast(text, () => { changeWeek([back], false); undone(); }); else gone('EMPTY', names, back, false, undone);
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
/** Fragt, wie viel übrig ist und wo es steht. c: was gekocht wurde (asCooked). */
function saveLeft(c) {
  const l = newLeft(c), save = () => { closeSheet(); if (db.get('cooked')?.recipe === c.recipe) db.del('cooked'); change((d) => kitchen.putLeft(d, l)); toast(T`Reste sind im Vorrat`); };
  formSheet(leftName(l), leftForm(l, (p) => kitchen.leftUntil(p, c.days, c.day)), el('button.btn', { onclick: save }, T`Speichern`));
}
function leftQuestion() {
  const c = uses('LEFTOVERS') && justCooked(); if (!c) return null;
  return el('.card.pad.col.invite', { 'data-key': 'q:' + c.recipe }, el('b', {}, T`Ist etwas übrig von «${leftName(c)}»?`),
    el('.btns', {}, el('button.btn', { onclick: () => saveLeft(c) }, T`Reste speichern`), el('button.btn.line', { onclick: () => { db.del('cooked'); render(); } }, T`Nichts übrig`)));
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
  const eat = (l) => { sparks(tapped()); const last = change((d) => kitchen.eatLeft(d, l.id)); if (last) gone('EATEN', [leftName(l)], (d) => kitchen.putLeft(d, last)); };
  return el('section', {}, el('h3.group', {}, T`Reste`), el('.card', {}, items.map((l) => {
    const n = daysLeft(l.until), text = [l.portions === 1 ? T`1 Portion` : T`${l.portions} Portionen`, PLACES.find(([k]) => k === leftPlace(l))[1], when(l, n)].filter(Boolean);
    return pickable(el(n === null || n > 3 ? '.row' : n > 0 ? '.row.soon' : '.row.soon.now', { 'data-key': 'l:' + l.id },
      el('button.grow', { onclick: () => leftSheet(l) }, dishSign(l.recipe, leftName(l)), el('span', {}, leftName(l), el(n === null || n > 3 ? 'small.small.soft' : 'small.small', {}, text.flatMap((t, i) => [el('span.part', {}, i < text.length - 1 ? t + ' ·' : t), ' '])))),
      el('button.btn.text.good', { 'aria-label': l.portions === 1 ? T`${leftName(l)}: gegessen` : T`${leftName(l)}: 1 Portion gegessen`, onclick: () => eat(l) }, l.portions === 1 ? T`Gegessen` : T`1 gegessen`)));
  })));
}

/** Eine Zeile: Was sich jetzt kochen lässt. Die Gerichte selbst sind einen Tipp entfernt. Alles nachzurechnen dauert auf einem älteren iPhone, darum kommen die Namen nach, ohne dass sich etwas verschiebt. */
let ideas = [], ideasAt = 0;
const ideasText = () => [ideas.length ? mealSign(ideas[0].name, ideas[0].id, { of: ideas[0].sign }) : icon('cook'), el('span', {}, el('b', {}, T`Das kannst du kochen`), el('small.small.soft', {}, ideas.length ? ideas.map((r) => r.name).join(', ') : T`Ideen zu deinem Vorrat`)), icon('next')];
function ideasLine(d) {
  if (!uses('COOK') || !d.pantry.length) return null;
  clearTimeout(ideasAt); ideasAt = setTimeout(freshIdeas, 500);
  return el('.card.ideas', { 'data-key': 'x:ideas' }, el('.row', {}, el('button.grow', { onclick: () => { cookPage = 'fit'; tops['cook fit'] = 0; goTo('cook'); } }, ideasText())));
}
async function freshIdeas() {
  const home = homeId(), there = () => tab === 'pantry' && homeId() === home;
  try { if (!there()) return; book ??= await loadBook(); } catch (e) { return console.warn(e); }
  whenFree(() => {
    if (!there()) return;
    const { mine, book: all } = rateRecipes(store.load(home)), now = [...mine, ...all].filter((r) => !r.missing && r.used.length).filter(allowed(false)).filter(doable()).sort(byNeed).slice(0, 4), says = (l) => l.map((r) => r.id + r.name).join();
    if (says(now) === says(ideas)) return;
    ideas = now; $('main').querySelector('.ideas button')?.replaceChildren(...ideasText());
  });
}
/** Ob die Suche im Vorrat offen ist. */
let seek = false;
function pantryView(d) {
  const searching = d.pantry.length > 0 && (seek || !!query);
  const by = (a, b) => a.name.localeCompare(b.name, locale);
  const due = uses('DATES') ? useSoon(d.pantry) : [], leftovers = uses('LEFTOVERS') ? d.leftovers : [], urgent = due.map((x) => x.item);
  const list = el('.col'), rest = el('div');
  const fill = () => {
    const q = query.trim().toLowerCase(), folded = db.get('folded', ['SPICES']);
    const items = d.pantry.filter((x) => !urgent.includes(x) && x.name.toLowerCase().includes(q)).sort((a, b) => (uses('DATES') ? (a.expires || '9999').localeCompare(b.expires || '9999') : 0) || by(a, b)).map((i) => [placeOf(i), i]);
    list.replaceChildren(...PLACES.map(([k, name]) => [k, name, items.filter(([p]) => p === k).map(([, i]) => i)]).filter(([, , l]) => l.length).map(([k, name, l]) => {
      const box = el('details.place', { 'data-key': 'o:' + k, open: !!q || !folded.includes(k) }, el('summary', {}, name, el('span.soft.small', {}, String(l.length), icon('down'))), pantryCard(l));
      // Gewürze sind am Anfang zugeklappt: Sie sind immer da und werden selten gesucht.
      if (!q) box.querySelector('summary').addEventListener('click', () => { const open = box.open && !box.dataset.closing, now = db.get('folded', ['SPICES']).filter((x) => x !== k); db.set('folded', open ? [...now, k] : now); });
      return foldable(box);
    }));
    const left = leftovers.filter((l) => leftName(l).toLowerCase().includes(q));
    rest.hidden = !left.length; rest.replaceChildren(...(left.length ? [leftCard(left)] : []));
    if (q && !items.length && !left.length) list.append(nothing('lens', T`Das ist nicht im Vorrat.`));
  };
  fill();
  // Was nur im Tiefkühler liegt, eilt nicht und kommt weiter unten.
  const first = leftovers.some((l) => l.place !== 'FREEZER');
  return [
    ...people.news(homeId()), ...invitations(d), ...wishes.cards(true),
    ...quick.notes(d),
    leftQuestion(),
    // Wer nur Karten macht und nie nach Rezept kocht, hat sie hier, sonst stehen sie unter «Kochen».
    ...(uses('QUICK') && !uses('COOK') ? quick.section(d) : []),
    addBox(T`Was hast du da?`, said, uses('SCAN') && el('button.btn.tint.square', { 'aria-label': T`In den Vorrat scannen`, onclick: () => scan.open() }, icon('camera'))),
    maybeCard(),
    ideasLine(d),
    d.pantry.length > 0 && el('.head.over', { 'data-key': 'x:stock' }, el('h3', {}, T`Vorrat` + ` (${d.pantry.length})`), (d.pantry.length > 6 || searching) && el('button.icon', { 'aria-label': T`Im Vorrat suchen`, 'aria-expanded': String(searching), onclick: () => {
      seek = !searching; query = ''; render(); if (seek) $('main').querySelector('.stock-search')?.focus();
    } }, icon('search'))),
    searching && el('input.stock-search', { type: 'search', placeholder: T`Im Vorrat suchen`, 'aria-label': T`Im Vorrat suchen`, value: query, oninput: (e) => { query = e.target.value; fill(); showPicked(); } }),
    first && rest,
    due.length && el('section', {}, el('h3.group', {}, T`Bald aufbrauchen`), soonCard(due)),
    !first && rest,
    list,
    !d.pantry.length && nothing('fridge', uses('SCAN') ? T`Noch nichts im Vorrat. Tippe oder diktiere oben, was du zu Hause hast, zum Beispiel «drei Tomaten, ein Liter Milch und Reis», oder scanne Barcodes.` : T`Noch nichts im Vorrat. Tippe oder diktiere oben, was du zu Hause hast, zum Beispiel «drei Tomaten, ein Liter Milch und Reis».`),
    el('button.btn.text', { 'data-key': 'x:browse', onclick: () => browseSheet() }, icon('filter'), T`Zutaten durchblättern`),
  ].filter(Boolean);
}

async function shareText(text, copied) {
  if (navigator.share) return navigator.share({ text }).catch(() => {});
  try { await navigator.clipboard.writeText(text); toast(copied); } catch { toast(T`Das hat nicht geklappt. Versuch es nochmals.`); }
}
// Was die Einkaufsseite (shop.js) vom Rest der App braucht.
shop.setup({
  home: () => homeId(), change, gone, render: () => render(), isOpen: () => pageName() === 'shopping', bought, share: shareText, menu: (...a) => menu(...a), said: (t) => said(t, true), maybe: maybeCard, soon: () => soon(homeId()),
  scan: () => scan.open({ unpacking: true }), scanOnto: () => scan.open({ list: true }), receipt: () => receiptSheet(), minimums: () => minimumsSheet(), eats: () => homeDiet()[0], day: (day) => dayName(day), dish: (x) => dishName(x),
  /** Was im Feld steht. Es bleibt da, während jemand auf einer anderen Seite ist. */
  typed: (t) => (t === undefined ? typed.shopping ?? '' : (typed.shopping = t)), form: (...a) => formSheet(...a), closeSheet: () => closeSheet(),
});

// Die Haushaltskasse daneben (purse.js).
purse.setup({
  home: () => homeId(), soon: (id = homeId()) => (id === homeId() ? soon(id) : syncHome(id)), render: () => render(), toast: (...a) => toast(...a), gone, sheet: (...a) => sheet(...a), form: (...a) => formSheet(...a), closeSheet: () => closeSheet(),
  menu: (...a) => menu(...a), receipt: () => receiptSheet(), settings: () => settingsSheet('money'), typed: (t) => (t === undefined ? typed.money ?? '' : (typed.money = t)),
});
// Wie jemand aussieht (faces.js).
faces.setup({ sheet: (...a) => sheet(...a), onClose: (f) => { onClose = f; }, soon: (id) => (id === homeId() ? soon(id) : syncHome(id)), render: () => render(), confirm: (title, text, action, yes) => confirmSheet(title, text, action, yes) });
/** Was zum Einkaufen gehört: die Liste, und daneben, was es gekostet hat (wie ShoppingPages der App). */
let shopPage = 'list';
const SHOP = [['list', T`Liste`], ['money', T`Kasse`]];
const shopView = (d) => (uses('MONEY') ? sidePages(T`Einkaufen`, SHOP, shopPage, { view: (k) => (k === 'list' ? shop.view(store.load(homeId())) : purse.view()), top: (k) => tops[k === 'list' ? 'shopping' : 'shopping money'] ?? 0, go: openShop }) : shop.view(d));
function openShop(page, bySwipe = false) { openSide(() => { shopPage = page; }, bySwipe, 'shopping'); }

mealtime.setup({ home: () => homeId(), change, recipe: (id) => recipeOf(id), day: (day) => dayName(day), meal: (m) => mealName(m), form: (...a) => formSheet(...a), closeSheet: () => closeSheet() });
// «Was soll ich kochen?» (wishes.js).
wishes.setup({
  home: () => homeId(), stopped, render: () => render(), toast: (...a) => toast(...a), form: (...a) => formSheet(...a), closeSheet: () => closeSheet(), day: (day) => dayName(day), meal: (m) => mealName(m), plan: (...a) => planMeal(...a), picker: (o) => dishPicker(o),
  /** quiet: Niemand tat etwas dafür, darum stört es niemanden, der gerade tippt. */
  note: (id, notes, quiet = false) => { let done = false; try { done = store.note(id, notes); } catch { toast(T`Der Speicher dieses Browsers ist voll. Die Änderung wurde nicht gespeichert.`); } if (!done) return; if (id === homeId()) soon(id); else syncHome(id); if (quiet) whenFree(render); else render(); },
  /** Wie ein vorgeschlagenes Gericht heisst, wie es aussieht, und was es ist. Was jemand nur hingeschrieben hat, ist vielleicht der Name eines Rezepts. */
  named: (d) => dishName(d), sign: (d) => dishSign(d.recipe, dishName(d)), look: (day, meal, d) => (d.recipe ? openDish(d.recipe) : mealSheet(day, meal, d.name)),
  week: (id) => { if (id !== homeId()) { db.set('current', id); syncHome(id); } goTo('week'); },
});

const inDays = (n) => { const t = new Date(); t.setHours(12); t.setDate(t.getDate() + n); return isoDay(t); };
const dayName = (day) => (day === inDays(0) ? T`Heute` : day === inDays(1) ? T`Morgen` : new Date(day + 'T12:00').toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }));
const mealName = (m) => MEALS.find(([k]) => k === m)[1];
/** Wer noch im Haushalt ist, damit Antworten von früher nicht mitzählen. */
const whoIsThere = () => { const id = homeId(); if (id) people.lookAround(id, 10); };
const called = (uid, who = '') => people.nameOf(homeId(), uid) || who || '?';

/** Ein geplantes oder gekochtes Gericht in der eigenen Sprache, sobald das Rezeptbuch da ist. */
const dishName = (p) => (p.recipe.startsWith('b:') && !german && book && recipeOf(p.recipe)?.name) || p.name || p.recipe.replace(/^n:/, '');

/** Was die Woche auch braucht, ohne dass es im Vorrat steht, zum Beispiel Butter und Mehl: Die meisten haben es und haben es nur nie gesagt. Gilt, bis sich der Plan ändert: {home, plan, asks}. */
let weekAsks = null;
const inPlan = (d) => d.plan.map((p) => `${p.day} ${p.meal} ${p.recipe}`).join('\n');
/** Ein Tipp setzt etwas davon auf die Liste, und zwar für alle Gerichte, die es brauchen. */
function weekQuestions(d) {
  if (!uses('SHOPPING') || weekAsks?.home !== homeId() || weekAsks.plan !== inPlan(d) || !weekAsks.asks.length) return null;
  const foods = new Map(); for (const a of weekAsks.asks) { const k = a.name.toLowerCase(); foods.set(k, [...(foods.get(k) ?? []), a]); }
  const isOn = (x, all) => all.every((a) => house.has(x, a.dish, [a])[0]);
  const flip = (all) => changeWeek((x) => { const there = isOn(x, all); for (const a of all) if (there) house.notFor(x, a.dish, a); else house.shopFor(x, a.dish, [a]); }, false);
  return el('.col', { 'data-key': 'q:week' }, el('p.soft', {}, T`Das brauchst du auch, es steht aber nicht in deinem Vorrat. Tippe an, was du kaufen musst.`),
    el('.chips', {}, [...foods].sort(([a], [b]) => a.localeCompare(b, locale)).map(([k, all]) => { const on = isOn(d, all); return el('button', { 'data-key': 'q:' + k, 'aria-pressed': String(on), onclick: () => flip(all) }, on && icon('check'), el('span', {}, all[0].name)); })));
}
function weekView(d) {
  const here = sync.known(homeId()), me = sync.me(homeId()), asked = wishes.open(homeId());
  const days = [...new Set([0, 1, 2, 3, 4, 5, 6].map(inDays).concat(d.plan.map((p) => p.day), asked.map((w) => w.day)))].sort();
  // Ob ein Gericht jemandem nicht passt und wie lange es dauert, weiss erst das Rezeptbuch.
  if (!book && !bookFailed && !german && asked.length) openBook();
  if (!book && !bookFailed && (d.eats.length || stricter(d) || !german || d.plan.some((p) => mealtime.hasCook(d, p.day, p.meal))) && d.plan.some((p) => p.recipe.startsWith('b:'))) openBook();
  const eaters = (day, meal) => {
    const i = kitchen.invite(d, day, meal); if (!i) return me ? T`Einladen` : T`Für wie viele?`;
    const n = kitchen.eaters(d, day, meal, here);
    return [n === 1 ? T`1 Person` : T`${n} Personen`, i.guests > 0 && (i.guests === 1 ? T`davon 1 Gast` : T`davon ${i.guests} Gäste`)].filter(Boolean).join(' · ');
  };
  const dish = (p, away) => {
    const not = misfits(d, p, here);
    // Für wie viele, nur wo es nicht einfach alle sind, die mitessen.
    const pic = dishSign(p.recipe, dishName(p)), text = el('span', {}, dishName(p), p.people > 0 && sizeOf(p) && el('small.small.soft', {}, sizeOf(p)), not.length > 0 && el('small.small.red', {}, T`Passt nicht für ` + not.map((e) => `${e.uid === me ? T`dich` : called(e.uid, e.who)} (${dietName(e.diet).toLowerCase()})`).join(', ')));
    return el('.row.dish', { 'data-key': `w:${p.day} ${p.meal} ${p.recipe}`, 'data-away': away ? '' : null }, opens(p.recipe) ? el('button.grow', { onclick: () => openDish(p.recipe, p) }, pic, text) : el('.grow', {}, pic, text),
      el('button.icon', { 'aria-label': T`${p.name} entfernen`, onclick: () => unplan(p) }, icon('close')));
  };
  const plus = (day, [k, name]) => el('button.grow', { 'aria-label': T`${name} planen, ${dayName(day)}`, onclick: () => mealSheet(day, k) }, el('span.soft', {}, name), icon('plus'));
  const planned = (day) => {
    const meals = MEALS.filter(([k]) => k !== 'breakfast' || d.breakfast || [...d.plan, ...asked].some((p) => p.day === day && p.meal === k));
    // An einem Tag, für den noch nichts geplant ist, stehen die Mahlzeiten nebeneinander: So passt die ganze Woche auf den Bildschirm.
    if (![...d.plan, ...asked].some((p) => p.day === day)) return el('.row.meal.free', {}, meals.map((m) => plus(day, m)));
    return meals.map(([k, name]) => {
      const dishes = d.plan.filter((p) => p.day === day && p.meal === k); if (!dishes.length) return [el('.row.meal', {}, plus(day, [k, name])), wishes.part(day, k)];
      // Wer abgesagt hat, sieht blasser, was es gibt.
      const table = mealtime.asked(d, day, k), away = table.some((p) => p.id === me && p.yes === false), many = eaters(day, k);
      return [el('.row.meal', {}, plus(day, [k, name])), dishes.map((p) => dish(p, away)), mealtime.cookLine(d, day, k, dishes, book || bookFailed, away),
        el('button.eaters', { onclick: () => eatersSheet(day, k), 'aria-label': `${name}, ${dayName(day)}: ${[many, ...table.map(mealtime.saysText)].join(', ')}` }, icon('group'), el('span', {}, many), table.length > 0 && mealtime.answers(table))];
    });
  };
  return [...invitations(d), ...wishes.cards(false), ...days.map((day) => el('section', { 'data-key': 'd:' + day }, el('h3.group', {}, dayName(day)),
    el('.card', {}, planned(day)))),
    uses('SHOPPING') && (d.plan.length > 0 || quick.routines(d)) && el('button.btn', { 'data-key': 'x:buy', onclick: shopForWeek }, icon('addcart'), T`Was für die Woche fehlt, auf die Einkaufsliste`),
    weekQuestions(d),
    el('.card', {}, el('.row', {}, el('button.grow', { role: 'checkbox', 'aria-checked': String(d.breakfast), onclick: () => change((x) => { x.breakfast = !d.breakfast; }) }, el('i.box', {}, d.breakfast ? icon('check') : null), el('span.plain', {}, T`Morgenessen auch planen`)))),
    el('section', {}, el('h3.group', {}, T`Zuletzt gekocht`), d.cooked.length > 0 ? el('.card', {}, d.cooked.slice(0, 10).map((c) => el('.row', { 'data-key': 'h:' + c.recipe }, opens(c.recipe) ? el('button.grow', { onclick: () => openDish(c.recipe) }, dishSign(c.recipe, dishName(c)), el('span', {}, dishName(c), el('small.small.soft', {}, showDate(c.date)))) : el('.grow', {}, dishSign(c.recipe, c.name), el('span', {}, c.name, el('small.small.soft', {}, showDate(c.date)))),
      el('button.icon', { 'aria-label': T`${c.name} wieder planen`, onclick: () => planSheet({ id: c.recipe, name: c.name }) }, icon('week')))))
      : nothing('pot', [T`Noch nichts gekocht`, uses('QUICK') ? T`Hier erscheint, was du mit der Kochansicht oder mit «Schnell gekocht» gemacht hast.` : T`Hier erscheint, was du mit der Kochansicht gekocht hast.`]))].filter(Boolean);
}
/** Ob sich ein Gericht aus dem Plan öffnen lässt: Rezepte (b und m) und Karten (q), aber nicht, was jemand nur hingeschrieben hat. */
const opens = (id) => /^[bmq]:/.test(id);
/** meal: das geplante Gericht, für das jemand es öffnet. Für wie viele das ist, lässt sich dann dort wählen. */
/** Die Zeichnung eines geplanten, gekochten oder übrigen Gerichts: die der Karte, sonst was das Rezept oder sein Name sagt. */
const dishSign = (id, name) => mealSign(name, id, { art: id.startsWith('q:') ? store.load(homeId()).cards.find((c) => 'q:' + c.id === id)?.art : '' });
const openDish = (id, meal = null) => {
  return id.startsWith('q:') ? quick.show(id, meal && kitchen.portions(store.load(homeId()), meal, sync.known(homeId())), meal) : recipeSheet(id, { meal });
};
/** «4 Portionen», oder «12 Stück» bei einem Kuchen. Das weiss erst das Rezeptbuch. */
const sizeOf = (p) => { const r = recipeOf(p.recipe); return r || !p.recipe.startsWith('b:') ? sizeText(r, p.people) : ''; };
/** Aus dem Plan, samt dem, was nur dafür auf der Einkaufsliste steht. */
function unplan(p) {
  const says = (d) => JSON.stringify(d.shopping), was = says(store.load(homeId())), back = changeWeek((d) => house.unplan(d, p), false);
  gone('UNPLANNED', [dishName(p)], back, uses('SHOPPING') && says(store.load(homeId())) !== was);
}
/** Mahlzeiten, die andere geplant haben, mit den zwei Antworten, auch in anderen Haushalten. */
function invitations(d) {
  if (!uses('WEEK')) return [];
  const card = (key, who, home, i, when, dishes, ...answer) => el('.card.pad.col.invite', { 'data-key': key }, el('b', {}, home ? T`${who} lädt dich in «${home}» zum Essen ein` : T`${who} lädt dich ein`), el('p', {}, `${dayName(i.day)}, ${when}` + (dishes ? `: ${dishes}` : '')), i.note && el('p', {}, T`«${i.note}»`), ...answer);
  const says = (id, i) => people.nameOf(id, i.by) || i.who || T`Jemand`;
  return [...kitchen.open(d, sync.me(homeId())).map((i) => card(`v:${i.day} ${i.meal}`, says(homeId(), i), '', i, mealtime.mealAt(d, i), d.plan.filter((p) => p.day === i.day && p.meal === i.meal).map((p) => p.name).join(', '), replies(d, i))),
    ...people.elsewhere(homeId()).map(({ home, invite: i, when, dishes }) => {
      const say = (yes) => () => { const x = store.load(home); kitchen.answer(x, i.day, i.meal, sync.me(home), people.myName(home), yes); write(home, x); render(); syncHome(home); };
      return card(`v:${home} ${i.day} ${i.meal}`, says(home, i), store.one(home).name, i, when, dishes, el('.btns', {}, el('button.btn', { onclick: say(true) }, icon('check'), T`Ich bin dabei`), el('button.btn.line', { onclick: say(false) }, T`Ich kann nicht`)));
    })];
}
function replies(d, i, then = () => {}) {
  const me = sync.me(homeId()), mine = kitchen.answers(d, i.day, i.meal).find((a) => a.uid === me);
  // Wer mitisst oder nicht, ändert, wie viel es braucht.
  const say = (yes) => () => { changeWeek((x) => kitchen.answer(x, i.day, i.meal, me, people.myName(homeId()), yes)); then(); };
  return el('.btns', {}, mine?.yes !== true && el('button.btn', { onclick: say(true) }, icon('check'), T`Ich bin dabei`), mine?.yes !== false && el('button.btn.line', { onclick: say(false) }, T`Ich kann nicht`));
}
/** Eine Zahl mit einem Knopf auf jeder Seite. value null: Noch niemand hat eine gewählt, und Plus beginnt mit first. */
function counter(label, value, least, set, first = least) {
  const out = el('b', { role: 'status' }), less = el('button.icon', { 'aria-label': T`${label}: weniger` }, icon('minus')), more = el('button.icon', { 'aria-label': T`${label}: mehr` }, icon('plus'));
  const show = () => { out.textContent = value === null ? '–' : String(value); if (value === null) out.setAttribute('aria-label', T`noch offen¦nicht gewählt`); else out.removeAttribute('aria-label'); less.disabled = value === null || value <= least; more.disabled = value !== null && value >= MOST; };
  const step = (n) => () => { value = Math.min(MOST, Math.max(least, value === null ? first : value + n)); show(); set(value); };
  show(); less.addEventListener('click', step(-1)); more.addEventListener('click', step(1));
  return el('.count', {}, el('span', {}, label), less, out, more);
}
/** «Am besten bis …» mit einem Tag weniger oder mehr. */
function bestBy(day, set) {
  const text = el('span', { role: 'status' }), show = () => { text.textContent = T`Am besten bis ${showDate(day)}`; };
  const step = (n) => () => { day = plusDays(day, n); show(); set(day); };
  show();
  return el('.count', {}, text, el('button.icon', { 'aria-label': T`Ein Tag weniger`, onclick: step(-1) }, icon('minus')), el('button.icon', { 'aria-label': T`Ein Tag mehr`, onclick: step(1) }, icon('plus')));
}
/** Für wie viele eine Mahlzeit ist, wer eingeladen ist, wer zu- und abgesagt hat, und die eigene Antwort. */
function eatersSheet(day, meal) {
  const id = homeId(), d = store.load(id), there = kitchen.invite(d, day, meal), me = sync.me(id), here = sync.known(id), all = sync.people(id);
  let count = there?.people ?? (d.size || Math.max(2, here?.length ?? 0)), guests = there?.guests ?? 0;
  // Wer es plant, isst mit. Die anderen kann man fragen, wenn sie ein Gerät haben, um zu antworten. Leer heisst alle, auch wer später dazukommt.
  const host = there?.by || me, others = me ? all.filter((p) => p.id !== host && p.devices.length) : []; let to = there?.to ? there.to.split(' ') : [];
  const note = el('textarea', { rows: 2, maxLength: 120, value: there?.note ?? '' });
  const save = el('button.btn', { onclick: () => { closeSheet(); changeWeek((x) => kitchen.ask(x, day, meal, count, guests, me, people.myName(id), to.join(' '), note.value.trim())); } }, !there && me ? T`Einladen` : T`Speichern`);
  const check = () => { save.disabled = count + guests < 1; }, home = el('.col'), counts = () => home.replaceChildren(counter(T`Haushalt`, count, 0, (n) => { count = n; check(); }));
  const isAsked = (p) => !to.length || to.includes(p.id);
  const chips = el('.chips', { role: 'group', 'aria-label': T`Wer ist eingeladen?` }, others.map((p) => { const b = el('button', { 'aria-pressed': String(isAsked(p)), onclick: () => {
    const on = isAsked(p), now = others.filter((x) => (x === p ? !on : isAsked(x))).map((x) => x.id);
    to = now.length === others.length ? [] : [...now, host]; count = Math.min(MOST, Math.max(0, count + (on ? -1 : 1))); counts(); check(); b.setAttribute('aria-pressed', String(!on));
  } }, p.me ? T`${p.name} (du)` : p.name); return b; }));
  counts(); if (me && !here) people.look(id);
  formSheet(`${dayName(day)}, ${mealName(meal)}`,
    home, counter(T`Gäste`, guests, 0, (n) => { guests = n; check(); }),
    others.length > 0 && [el('h3', {}, T`Wer ist eingeladen?`), chips, field(T`Nachricht (freiwillig)`, note)],
    el('p.soft.small', {}, me ? T`Wer eingeladen ist, sieht das in der App, auf Android auch als Benachrichtigung, und kann zu- oder absagen. Die Mengen im Rezept richten sich danach.` : T`Die Mengen im Rezept richten sich danach. Wenn du den Haushalt teilst, können die anderen hier zu- oder absagen.`),
    there && el('ul.told', {}, kitchen.answers(d, day, meal, here).map((a) => el('li', {}, a.uid === me ? (a.yes ? T`Du bist dabei` : T`Du bist nicht dabei`) : a.yes ? T`${called(a.uid, a.who)} ist dabei` : T`${called(a.uid, a.who)} ist nicht dabei`))),
    there && me && kitchen.isFor(there, me) && replies(d, there, () => eatersSheet(day, meal)), save,
    there && el('button.btn.danger', { onclick: () => { closeSheet(); changeWeek((x) => kitchen.withdraw(x, day, meal)); } }, me ? T`Einladung zurückziehen` : T`Löschen`));
}
/** Wer ein geplantes Gericht nicht essen würde. */
function misfits(d, p, here) {
  const me = sync.me(homeId()), own = stricter(d), picky = me ? kitchen.picky(d, p.day, p.meal, here) : own ? [{ uid: '', who: '', diet: own }] : [];
  const kind = picky.length && recipeOf(p.recipe)?.diet;
  return kind ? picky.filter((e) => !DIETS.find(([k]) => k === e.diet)[2].includes(kind)) : [];
}
/** Setzt mit f etwas auf die Einkaufsliste und sagt, wie viel neu dazukam. */
function listing(f) {
  let n = 0;
  const back = changeWeek((d) => { const undo = house.track(d, 'shopping', 'plan'); n = f(d); return undo(); }, false);
  toast(n > 0 ? T`${n} auf die Einkaufsliste gesetzt` : T`Steht schon auf der Einkaufsliste`, n > 0 ? () => changeWeek([back], false) : undefined);
}
/** Was ein Gericht davon braucht ({name, text, need}). people: für so viele, wenn das jemand am Rezept gewählt hat. */
const shopFor = (id, buys, people) => listing((d) => house.shopFor(d, id, buys, people));
/** Was für den Plan und die Routinen der nächsten sieben Tage fehlt. */
async function shopForWeek() {
  const id = homeId(); if (store.load(id).plan.some((p) => p.recipe.startsWith('b:')) && !await needBook()) return;
  await loadFood(); if (homeId() !== id) return;
  let r = null;
  const back = change((d) => { const undo = house.track(d, 'shopping', 'plan'); r = house.shopWeek(d); return undo(); });
  if (!r) return toast(T`Das hat nicht geklappt. Versuch es nochmals.`);
  weekAsks = { home: id, plan: inPlan(store.load(id)), asks: r.asks }; render();
  toast(r.added > 0 ? T`${r.added} auf die Einkaufsliste gesetzt` : r.changed ? T`Die Einkaufsliste ist angepasst` : r.needs ? T`Steht schon auf der Einkaufsliste` : r.asks.length ? T`Alles Wichtige ist da` : T`Für die Woche ist alles da`,
    r.added > 0 || r.changed ? () => change(back) : undefined);
}

// ---------------------------------------------------------------- Rezepte

let book = null, bookFailed = false;
/** Wie viele Rezepte jede Seite gerade zeigt. */
const shown = { fit: 30, book: 30, mine: 30 };
const find = { text: '', fit: '', cuisine: '', best: '', quick: false, others: false };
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
  for (const h of store.all()) if (h.id !== homeId() && sync.me(h.id)) { const d = store.load(h.id); kitchen.noteEats(d, sync.me(h.id), people.myName(h.id), stricter(d)); store.save(h.id, d); syncHome(h.id); }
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
const missingText = (n) => (n === 0 ? T`Alles Wichtige da` : n === 1 ? T`1 Zutat fehlt` : T`${n} Zutaten fehlen`);

// Kochen hat drei Seiten nebeneinander, wie die App.
const COOK = [['fit', T`Passt zum Vorrat`], ['book', T`Rezeptbuch`], ['mine', T`Meine Rezepte`]];
const cookPages = () => COOK.filter(([k]) => k !== 'mine' || uses('OWN_RECIPES'));
let cookPage = 'fit', swiped = false;
function openCook(page, bySwipe = false) { openSide(() => { cookPage = page; }, bySwipe, 'cook'); }
function openSide(choose, bySwipe, area) {
  const keys = document.activeElement?.getAttribute('role') === 'tab';
  // Jede Seite steht nachher wieder dort, wo man sie verlassen hat.
  tops[pageName()] = scrollY; choose();
  swiped = bySwipe; render(); swiped = false;
  if (tab !== area) return;
  scrollTo(0, tops[pageName()] ?? 0);
  if (keys) $('main').querySelector('[role=tab][aria-selected=true]')?.focus({ preventScroll: true });
}
/** Wovon zwar etwas da ist, aber zu wenig, fehlt auch. Danach gefragt wird nur bei Gerichten, die man fast kochen kann, weil es dauert: {key, of: Rezept → so viel davon}. */
let tooLittle = { key: null, of: new Map() }, askedShort = null;
const AT_ONCE = 150;
/** Beim ersten Mal gleich, danach nebenher: Bis die neuen Zahlen da sind, gelten die alten. */
function shortOf(d, near, key) {
  if (tooLittle.key === key || askedShort === key) return tooLittle.of;
  const pantry = d.pantry.map((i) => ({ ...i })), out = new Map(), look = (l) => bookShort(pantry, l, d.size).forEach((x, i) => { if (x.length) out.set(l[i].id, x.length); });
  if (tooLittle.key === null || near.length <= AT_ONCE) { look(near); askedShort = null; tooLittle = { key, of: out }; return out; }
  askedShort = key; let at = 0;
  const go = () => {
    if (askedShort !== key) return;
    look(near.slice(at, at += AT_ONCE)); if (at < near.length) return void setTimeout(go, 30);
    askedShort = null; tooLittle = { key, of: out }; rated = {}; whenFree(() => { if (tab === 'cook') render(); });
  };
  setTimeout(go, 60);
  return tooLittle.of;
}
let rated = {};
/** Jedes Gericht in der Fassung, die zur Ernährung passt, mit dem, was dafür da ist oder fehlt. Wird nur neu gerechnet, wenn sich Ernährung, Vorrat, Personenzahl oder eigene Rezepte ändern. */
function rateRecipes(d) {
  const mine = uses('OWN_RECIPES') ? ownRecipes() : [], kinds = diet()[2], stock = d.pantry.map((i) => [i.name, i.amount, i.expires, i.opened, i.place, i.since, i.good]), key = JSON.stringify([homeId(), kinds, stock, d.size, uses('DATES'), mine]);
  if (rated.key === key) return rated;
  const soon = new Set(uses('DATES') ? useSoon(d.pantry).map((x) => x.item) : []), rate = (r, c) => ({ ...r, ...c, soon: c.used.filter((x) => soon.has(x)).length }), own = dishes(book, kinds), checks = checkBook(d.pantry, own);
  const all = own.map((r, i) => rate(r, checks[i])), short = shortOf(d, all.filter((r) => r.missing <= 1 && r.used.length), key);
  for (const r of all) r.missing += short.get(r.id) ?? 0;
  return rated = { key, kinds, some: d.pantry.length > 0, book: all,
    mine: mine.map((r) => { const l = ownLines(r.own, d.pantry, d.size || r.own.servings); return rate(r, { missing: l.filter((x) => x.state !== 'HAVE' && !x.basic).length, used: l.map((x) => x.have).filter(Boolean) }); }) };
}
/** Dasselbe für eine Liste, die schon offen ist: Nach dem Wählen einer anderen Ernährung sind es andere Fassungen. */
const nowRated = () => (rated.kinds === diet()[2] ? rated : rateRecipes(store.load(homeId())));
function cookView(d) {
  if (!book) {
    if (bookFailed) return [el('p.soft', {}, T`Die Rezepte konnten nicht geladen werden.`), el('button.btn.tint', { onclick: () => { openBook(); render(); } }, T`Nochmals versuchen`)];
    openBook();
    return [el('p.soft', { role: 'status' }, T`Rezepte werden geladen …`)];
  }
  return sidePages(T`Kochen`, cookPages(), cookPage, { view: (k) => ({ fit: fitPage, book: bookPage, mine: minePage })[k](rateRecipes(d)), top: (k) => tops['cook ' + k] ?? 0, go: openCook });
}
/** Ob ein Rezept zu Ernährung und Dauer passt, und ob dafür alle Geräte da sind. */
/** picked: auch, was jemand über der Liste gewählt hat. */
const allowed = (picked = true) => { const kinds = diet()[2]; return (r) => kinds.includes(r.diet) && (!picked || !find.quick || (r.minutes > 0 && r.minutes <= 30)); };
const doable = () => { const no = missingTools(); return (r) => !r.tools.some((t) => no.includes(t)); };
const byName = (a, b) => a.name.localeCompare(b.name, locale);
/** Zuerst, was am wenigsten Einkauf braucht und was bald weg muss. */
const byNeed = (a, b) => a.missing - b.missing || b.soon - a.soon || b.used.length - a.used.length || byName(a, b);
/** Die Zeichnung zu jedem Gerät (Appliance.kt). */
const TOOL_SIGNS = { Backofen: 'oven', 'Mixer / Stabmixer': 'blender', 'Dämpfeinsatz / Steamer': 'steamer', 'Grill / Grillpfanne': 'grill', Waffeleisen: 'waffle', 'Fondue-Caquelon': 'fondue', 'Spätzlisieb / -hobel': 'sieve' };
const recipeRow = (page, r, need, n = stove.starsOf(r)) => el('.row.recipe', { 'data-key': page + ' ' + r.id }, el('button.grow', { onclick: () => recipeSheet(r.id) }, mealSign(r.name, r.id, { of: r.sign }), el('span', {}, r.name,
  n > 0 && el('small.small.rated', { role: 'img', 'aria-label': stove.starText(n) }, '★'.repeat(n) + '☆'.repeat(5 - n)),
  el('small.small.soft', {}, [r.own && page !== 'mine' && T`Eigenes Rezept`, r.minutes > 0 && T`${r.minutes} Min.`, r.diet === 'VEGAN' && T`vegan`, r.diet === 'FISH' && T`mit Fisch`, r.diet === 'MEAT' && T`mit Fleisch`, need && missingText(r.missing), r.soon && T`braucht Ablaufendes auf`].filter(Boolean).join(' · ')))));
/** Ein Knopf mit einem Menü: Er sagt, was gewählt ist. Nach dem Wählen füllt fill die Liste neu. */
function pickMenu(page, list, fill, label, value, options, set, kind = 'button.opens') {
  const says = () => options.find(([v]) => v === value)?.[1] ?? options[0][1], text = el('span', {}, says());
  const b = el(kind, { 'aria-haspopup': 'menu', 'aria-label': `${label}: ${says()}`, onclick: () => menu(b, options.map(([v, t]) => [null, t, () => {
    if (v === value) return;
    value = v; text.textContent = says(); b.setAttribute('aria-label', `${label}: ${says()}`); b.classList.toggle('narrowed', !!v && kind === 'button.opens'); set(v); shown[page] = 30; glide(list, fill);
  }, v === value])) }, text, icon('down'));
  b.classList.toggle('narrowed', !!value && kind === 'button.opens'); return b;
}
/** Eines, das an oder aus ist. */
const pickOne = (page, list, fill, name, on, set) => { const b = el('button', { 'aria-pressed': String(on), onclick: () => { on = !on; b.setAttribute('aria-pressed', String(on)); set(on); shown[page] = 30; glide(list, fill); } }, name); return b; };
const pickQuick = (page, list, fill) => pickOne(page, list, fill, T`Bis 30 Minuten`, find.quick, (on) => { find.quick = on; });
const pickDiet = (page, list, fill) => pickMenu(page, list, fill, T`Ernährung`, ...dietChoice(), 'button.btn.text');
const moreButton = (page, n, fill) => n > shown[page] && el('button.btn.line', { onclick: () => { shown[page] += 50; fill(); } }, T`Mehr zeigen`);
/** Nichts passt: sagt warum und bietet gleich den Ausweg an. */
function noRecipe(page) {
  const inBook = page === 'book', text = inBook && find.text.trim(), best = inBook && find.best, picky = find.quick || best || (inBook && (find.fit || find.cuisine));
  const way = (name, f) => el('button.btn.tint', { onclick: () => { f(); shown[page] = 30; render(); } }, name);
  return nothing('lens', [text ? T`Nichts gefunden` : T`Keine Rezepte`, best && !text ? T`Mit «Favoriten» siehst du Rezepte, denen du mindestens 4 Sterne gegeben hast.` : picky ? T`Ohne die Filter gibt es mehr Auswahl.` : text ? T`Versuch es mit einem anderen Wort oder einer Zutat.` : T`Vielleicht hilft eine andere Ernährung, oder dir fehlt ein Küchengerät.`],
    picky ? way(T`Filter zurücksetzen`, () => Object.assign(find, { quick: false }, inBook && { fit: '', cuisine: '', best: '' })) : text && way(T`Suche leeren`, () => { find.text = ''; }));
}

function fitPage({ some }) {
  const cards = uses('QUICK') ? quick.section(store.load(homeId())) : [];
  if (!some) return [...cards, el('.card', {}, nothing('pot', T`Erfasse zuerst, was du im Vorrat hast. Dann siehst du hier, was du damit kochen kannst.`,
    el('.btns', {}, el('button.btn', { onclick: () => goTo('pantry') }, icon('pantry'), T`Vorrat`), el('button.btn.line', { onclick: () => openCook('book') }, icon('book'), T`Rezeptbuch`))))];
  const list = el('.col'), fill = () => {
    const { mine, book: all } = nowRated(), hits = [...mine, ...all].filter(allowed()).filter(doable()).sort(byNeed), groups = [];
    for (const r of hits.slice(0, shown.fit)) if (groups.at(-1)?.[0].missing === r.missing) groups.at(-1).push(r); else groups.push([r]);
    list.replaceChildren(...[hits.length ? groups.map((g) => el('section', {}, el('h3.group', {}, missingText(g[0].missing)), el('.card', {}, g.map((r) => recipeRow('fit', r, false))))) : noRecipe('fit'), moreButton('fit', hits.length, fill)].flat().filter(Boolean));
  };
  fill();
  return [...cards, el('.head.over', {}, el('h3', {}, T`Vorschläge`), pickDiet('fit', list, fill)), el('.chips.picks', {}, pickQuick('fit', list, fill)), list];
}

/** Favoriten haben mindestens so viele Sterne. */
const BEST = 4;
/** Kleine Buchstaben ohne Akzente: «crepes» findet «Crêpes». */
const plain = (t) => t.toLowerCase().normalize('NFD').replace(/\p{M}+/gu, '').replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const searched = (t) => plain(t).split(/[\s,;/]+/).filter(Boolean);
/** Während jemand die ersten Buchstaben tippt. 2: Der Name beginnt so, 1: ein Wort darin, 0: «pas» steht mitten in «Antipasti». */
function begins(name, words) {
  const n = plain(name), starts = (w) => { let i = n.indexOf(w); while (i > 0 && /[\p{L}\p{N}]/u.test(n[i - 1])) i = n.indexOf(w, i + 1); return i >= 0; };
  return !words.length || !words.every(starts) ? 0 : n.startsWith(words[0]) ? 2 : 1;
}
/** Die Rezepte, die zu den gesuchten Wörtern passen, in beliebiger Reihenfolge der Wörter, je mit einer Zahl: ab 20 heissen sie so, ab 10 steht es bei den Zutaten oder in der Beschreibung. Die Einer: siehe begins. */
function matching(words, all, mine) {
  const foods = bookFoods(all), hit = new Map();
  for (const r of [...all, ...mine]) {
    const every = (t) => words.every((w) => t.includes(w)), rank = every(plain(r.name)) ? 2 : every(plain(`${r.name}\n${r.desc}\n${r.own ? r.own.ingredients.join('\n') : foods[r.n]}`)) ? 1 : 0;
    if (rank) hit.set(r, 10 * rank + begins(r.name, words));
  }
  return hit;
}
function bookPage({ some, mine, book: all }) {
  const stars = stove.allStars(), list = el('.col'), count = el('p.soft.small', { role: 'status' }), more = el('.chips', { hidden: true });
  const fill = () => {
    // Die Suche findet auch Zutaten und eigene Rezepte; was so heisst, kommt zuerst.
    const { mine, book: all } = nowRated(), words = searched(find.text), hit = words.length ? matching(words, all, mine) : new Map(), stars = stove.allStars();
    const found = (words.length ? [...hit.keys()] : all).filter(allowed()).filter((r) => (!find.cuisine || r.cuisine === find.cuisine) && (!some || !find.fit || r.missing <= +find.fit) && (!find.best || stars(r) >= BEST)), rank = (r) => Math.floor((hit.get(r) ?? 0) / 10), first = (r) => (hit.get(r) ?? 0) % 10;
    // Wofür ein Gerät fehlt, zählt nur unter dem, was sonst passt: Wer eine Pizza sucht, will nichts von Waffeln wissen.
    const mine_ = found.filter(doable()), others = found.length - mine_.length, hits = find.others ? found : mine_;
    more.hidden = !others; if (others) more.replaceChildren(el('button', { 'aria-pressed': String(!!find.others), onclick: () => { find.others = !find.others; shown.book = 30; fill(); more.firstChild.focus(); } }, others === 1 ? T`Auch 1 Rezept für ein Gerät zeigen, das du nicht hast` : T`Auch ${others} Rezepte für Geräte zeigen, die du nicht hast`));
    // Was so heisst wie das Gesuchte, dann, was am wenigsten Einkauf braucht oder dir am besten schmeckte.
    hits.sort((a, b) => rank(b) - rank(a) || (some && find.fit ? byNeed(a, b) : stars(b) - stars(a) || first(b) - first(a) || byName(a, b)));
    count.textContent = hits.length === 1 ? T`1 Rezept` : T`${hits.length} Rezepte`;
    list.replaceChildren(...[hits.length ? el('.card', {}, hits.slice(0, shown.book).map((r) => recipeRow('book', r, some))) : noRecipe('book'), moreButton('book', hits.length, fill)].filter(Boolean));
  };
  fill();
  return [
    el('.add', {}, el('input', { type: 'search', placeholder: T`Rezept oder Zutat suchen`, 'aria-label': T`Rezept oder Zutat suchen`, value: find.text, oninput: (e) => { find.text = e.target.value; shown.book = 30; fill(); } }),
      el('button.btn.tint.square', { 'aria-label': T`Geräte wählen`, onclick: toolsSheet }, icon('filter'))),
    el('.chips.picks', {},
      pickMenu('book', list, fill, T`Küche`, find.cuisine, [['', T`Alle Küchen`], ...[...new Set(book.map((r) => r.cuisine))].map((c) => [c, T(c)]).sort((a, b) => a[1].localeCompare(b[1], locale))], (v) => { find.cuisine = v; }),
      some && pickMenu('book', list, fill, T`Passend zum Vorrat`, find.fit, [['', T`Egal, was fehlt`], ['0', T`Alles Wichtige da`], ['1', T`Höchstens 1 fehlt`], ['3', T`Höchstens 3 fehlen`]], (v) => { find.fit = v; }),
      (find.best || [...all, ...mine].some((r) => stars(r) >= BEST)) && pickOne('book', list, fill, T`Favoriten`, !!find.best, (on) => { find.best = on ? '1' : ''; }),
      pickQuick('book', list, fill)),
    el('.head.over', {}, count, pickDiet('book', list, fill)), more, list];
}

/** Die eigenen Rezepte des Haushalts, alle, auch was gerade nicht zur Ernährung passt. */
function minePage({ some, mine }) {
  const list = el('.col'), fill = () => { list.replaceChildren(...[mine.length ? el('.card', {}, [...mine].sort(byName).slice(0, shown.mine).map((r) => recipeRow('mine', r, some))) : nothing('book', T`Noch keine eigenen Rezepte. Schreib auf, was ihr gern kocht, dann hat es der ganze Haushalt.`), moreButton('mine', mine.length, fill)].filter(Boolean)); };
  fill();
  return [el('.btns', {}, el('button.btn.tint', { onclick: () => ownSheet() }, icon('plus'), T`Neues Rezept`), el('button.btn.tint', { onclick: () => posts.takeOver() }, icon('link'), T`Rezept übernehmen`)), list];
}

/** Alle Küchengeräte zum Ankreuzen. */
function toolRows() {
  const no = new Set(missingTools());
  return el('.card', {}, allTools().map((tool) => { const box = el('i.box'), b = el('button.grow', { role: 'checkbox', onclick: () => { if (no.has(tool)) no.delete(tool); else no.add(tool); db.set('noTools', [...no]); show(); render(); } }, box, el('span.plain', {}, T(tool)));
    const show = () => { b.setAttribute('aria-checked', String(!no.has(tool))); box.replaceChildren(...(no.has(tool) ? [] : [icon('check')])); };
    show(); return el('.row', {}, b); }));
}
const toolsText = () => el('p.soft', {}, T`Rezepte, für die dir etwas fehlt, werden ausgeblendet.`);
function toolsSheet() {
  if (book) sheet(T`Was hast du in der Küche?`, toolsText(), toolRows(), el('button.btn', { onclick: closeSheet }, T`Fertig`));
}

const stepsOf = (r) => r.own?.steps ?? recipeSteps(r.id);
/** Ein Rezept mit Zutaten, Abgleich und Schritten. servings: für so viele. meal: das geplante Gericht, für das jemand es öffnet; für wie viele es das ist, lässt sich dann hier wählen. usual: So viele waren es, als es aufging. */
async function recipeSheet(id, { servings, meal = null, usual } = {}) {
  if (!await needBook()) return;
  const r = recipeOf(id), steps = r && stepsOf(r), no = missingTools();
  if (!r) return toast(id.startsWith('m:') ? T`Dieses eigene Rezept ist nicht mehr im Haushalt.` : T`Dieses Rezept gibt es nur in der Android-App. Vielleicht fehlt hier noch ein Update.`);
  // Für wie viele ein eigenes Rezept ist, weiss vielleicht niemand (0). Dann gelten die Mengen, wie sie dastehen.
  // Einen Kuchen gibt es ganz, egal wie viele davon essen.
  const counted = baseOf(r) > 0, d = store.load(homeId());
  servings ||= meal ? meal.people || r.gives?.n || kitchen.portions(d, meal, sync.known(homeId())) : counted && !r.gives && d.size; servings ||= baseOf(r) || 1; usual ??= servings;
  // Hat jemand hier eine andere Zahl gewählt, gilt sie auch für den Plan und den Einkauf. Die Mahlzeit, für die es offen ist, kennt sie schon.
  const chosen = () => (servings === usual ? null : servings), forList = () => (meal ? null : chosen());
  const people = el('span', { role: 'status' }), box = el('.col'), how = el('ol.steps');
  const fill = () => {
    const d = store.load(homeId()), all = linesOf(r, house.stockFor(d, r.id), servings), lines = all.filter((l) => l.kind !== 'B'), basics = all.filter((l) => l.kind === 'B');
    people.textContent = sizeText(r, servings);
    how.replaceChildren(...stepsFor(r, steps, servings).map((x) => el('li', {}, tight(x.text), x.written && el('small.small.soft', {}, T`Die Mengen in diesem Schritt sind für ${sizeText(r, baseOf(r))}.`))));
    const extra = lines.filter((l) => l.state === 'MISSING' && l.optional), buy = lines.filter((l) => l.state !== 'HAVE' && !extra.includes(l));
    // Auf der Liste steht etwas für dieses Gericht, wenn das reicht, was es davon braucht.
    const wanted = (l) => ({ ...l.buy, there: l.state === 'HAVE' });
    const cart = uses('SHOPPING'), listed = cart ? house.has(d, r.id, lines.map(wanted)) : [], isOn = (l) => listed[lines.indexOf(l)];
    const open = (ls) => (cart ? ls.filter((l) => !isOn(l) && !fromTheTap(l.buy.name)).map((l) => l.buy).filter((b, i, bs) => bs.findIndex((x) => x.name === b.name && x.text === b.text && x.need === b.need) === i) : []);
    const toggle = (l) => {
      changeWeek((x) => {
        if (isOn(l)) house.notFor(x, r.id, wanted(l));
        // Wer es trotzdem kauft, will es für sich: Dem Gericht fehlt nichts, und was nur dafür da steht, wäre mit der nächsten Änderung wieder weg.
        else if (l.state === 'HAVE') house.add(x, [l.buy.text]); else house.shopFor(x, r.id, [l.buy], forList());
      }, false);
      const now = [...box.querySelectorAll('.tocart')].find((b) => b.dataset.name === l.name); bump(now); now?.focus();
    };
    const button = (l) => { const on = isOn(l); return el('button.icon.tocart', { 'data-name': l.name, 'aria-pressed': String(on), 'aria-label': on ? T`${l.buy.name} von der Einkaufsliste nehmen` : T`${l.buy.name} auf die Einkaufsliste`, onclick: () => toggle(l) }, icon(on ? 'check' : 'addcart')); };
    // Wie es im Vorrat heisst, steht nur da, wenn es anders ist: «Pelati (400 g)» bei Tomaten.
    const there = ({ have, food }) => (!have || same(have.name, food) ? have?.amount : have.amount ? `${have.name} (${have.amount})` : have.name);
    const says = (l) => [l.wish && T`nach Wunsch`, l.state === 'HAVE' && el('span.there', {}, l.have?.bought ? T`gekauft` : there(l) ? T`da: ` + tight(there(l)) : T`im Vorrat`), l.state === 'SHORT' && T`da: ` + tight(l.there) + ', ' + T`fehlt: ` + tight(l.short)].filter(Boolean).flatMap((x, i) => (i ? [', ', x] : [x]));
    // Von manchem Beitrag ist nur der Link aufgehoben.
    box.hidden = !lines.length;
    box.replaceChildren(...[
      el('.card', {}, [...lines.filter((l) => !extra.includes(l)), ...extra].map((l) => el('.row.line', {}, el('.grow', {}, foodSign(l.name), el('span', {}, l.name, el('small.small.soft', {}, says(l))), el('span.amount', {}, tight(l.amount))), cart && !fromTheTap(l.buy.name) && button(l)))),
      el('p.soft.small', {}, (basics.length ? T`Dazu: ` + basics.map((l) => l.name).join(', ') + '. ' : '') + T`Mengen sind Richtwerte.`),
      open(buy).length > 0 && el('button.btn.tint', { onclick: () => shopFor(r.id, open(buy), forList()) }, icon('addcart'), T`Fehlendes auf die Einkaufsliste (${open(buy).length})`),
      open(extra).length > 0 && el('button.btn.text', { onclick: () => shopFor(r.id, open(extra), forList()) }, T`Weitere Zutaten auch auf die Einkaufsliste (${open(extra).length})`)].filter(Boolean));
  };
  const step = (n) => () => { servings = nextSize(r, servings, n > 0); roll($('sheet'), '.eaten span, .line .amount', () => { if (meal) changeWeek((d) => { house.cookFor(d, meal, servings); }); else fill(); }, n > 0); };
  fill();
  const kinds = versions(r, book, diet()[2]), fact = (sym, text, wrong) => el(wrong ? 'span.red' : 'span', {}, icon(sym), text);
  sheet(r.name,
    kinds.length > 1 && el('.chips.kinds', { role: 'group', 'aria-label': T`Fassung` }, kinds.map((v) => el('button', { 'aria-pressed': String(v === r), onclick: async () => { if (v === r) return; await recipeSheet(v.id, { servings, meal, usual }); $('sheet').querySelector('.kinds [aria-pressed=true]')?.focus({ preventScroll: true }); } }, v.id === v.of ? T`Original` : dietName(v.diet)))),
    el('.facts.soft.small', {}, r.minutes > 0 && fact('clock', T`${r.minutes} Min.`), r.tools.map((x) => (no.includes(x) ? fact('warn', T(x) + T` (hast du nicht)`, true) : el('span', {}, sign(TOOL_SIGNS[x] ?? 'blender', ''), T(x)))),
      el('span', {}, [r.own && T`Eigenes Rezept`, T(r.cuisine), r.own && !r.own.ingredients.length ? '' : r.diet === 'VEGAN' ? T`vegan` : r.diet === 'VEGETARIAN' ? T`vegetarisch` : r.diet === 'FISH' ? T`mit Fisch` : T`mit Fleisch`].filter(Boolean).join(' · '))),
    stove.starRow(r, () => render(), T`Deine Bewertung`),
    r.desc && el('p', {}, r.desc),
    isPage(r.own?.source ?? '') && el('a.small', { href: r.own.source, target: '_blank', rel: 'noopener' }, host(r.own.source)),
    // Jetzt oder an einem anderen Tag.
    el('.btns.now', {}, steps.length > 0 && el('button.btn', { onclick: () => { closeSheet(); stove.cook(r, servings, { meal: house.mealKey(meal) }); } }, icon('cook'), T`Kochen starten`), uses('WEEK') && el('button.btn.line', { onclick: () => planSheet(r, chosen()) }, icon('week'), T`Planen`)),
    counted && el('.head', {}, el('b.eaten', {}, icon(r.gives ? 'cake' : 'group'), people), el('.btns', {}, el('button.icon', { 'aria-label': r.gives ? T`Weniger` : T`Weniger Portionen`, onclick: step(-1) }, icon('minus')), el('button.icon', { 'aria-label': r.gives ? T`Mehr` : T`Mehr Portionen`, onclick: step(1) }, icon('plus')))),
    box, steps.length > 0 && el('h3', {}, T`Zubereitung`), steps.length > 0 && how,
    el('button.btn.text', { onclick: () => { closeSheet(); stove.cook(r, servings, { done: true, meal: house.mealKey(meal) }); } }, icon('done'), T`Schon gekocht`),
    r.own && el('.btns', {}, el('button.btn.line', { onclick: () => ownSheet(r.own, { servings, meal, usual }) }, T`Bearbeiten`), el('button.btn.danger', { onclick: () => { closeSheet(); dropRecipe(r.own); } }, T`Löschen`)));
  $('sheet').querySelector('.head').prepend(mealSign(r.name, r.id, { of: r.sign }));
  // Ändert sich der Vorrat oder die Liste, auch durch andere oder mit «Rückgängig», stimmt es hier weiterhin.
  redraw = () => { const on = document.activeElement?.closest?.('.tocart')?.dataset.name; fill(); if (on) [...box.querySelectorAll('.tocart')].find((b) => b.dataset.name === on)?.focus({ preventScroll: true }); };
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
/** Danach fragt der Vorrat, bis jemand sagt, was übrig ist; null: nach nichts. */
const noteCooked = (c) => { if (uses('LEFTOVERS')) { if (c) db.set('cooked', c); else db.del('cooked'); } };
/** Ein Rezept, auch ein eigenes aus einem anderen Haushalt: Es steht vielleicht schon auf dem Herd. */
const anyRecipe = (id) => recipeOf(id) ?? store.all().flatMap((h) => store.recipes(h.id)).map(ownRecipe).find((r) => r.id === id);
/** Wie viele Male das Rezept das ist. */
const timesOf = (r, people) => (baseOf(r) > 0 ? people / baseOf(r) : 1);
/** Was der Kochmodus (cook.js) vom Rest der App braucht. */
const forCooking = {
  recipe: anyRecipe, steps: stepsOf, lines: linesOf, book: needBook, home: () => store.load(homeId()), diet: () => diet()[0], toast, sheet: (...a) => sheet(...a), closeSheet: () => closeSheet(),
  /** Der Vorrat, samt dem, was für dieses Gericht gekauft und noch nicht eingeräumt ist. */
  stock: (r) => house.stockFor(store.load(homeId()), r.id),
  empty: markEmpty, asCooked, newLeft: (c) => newLeft(c), leftForm: (l, c) => leftForm(l, (p) => kitchen.leftUntil(p, c.days, c.day)), keepLeft: (l) => { db.del('cooked'); change((d) => kitchen.putLeft(d, l)); },
  /** Ob das, wofür auch immer, auf der Einkaufsliste steht. */
  listed: (names) => (uses('SHOPPING') ? house.lists(store.load(homeId()), names) : names.map(() => false)),
  /** Es ist gekocht: Das steht unter «Zuletzt gekocht», war es geplant, ist es das nicht mehr, und bis jemand antwortet, fragt der Vorrat nach Resten. of: für welche Mahlzeit im Plan es jemand öffnete. Zurück kommt, welche es war. */
  cooked: (r, people, of) => { noteCooked(asCooked(r, people)); return changeWeek((d) => house.cooked(d, r.id, r.name, of), false).meal; },
  /** Womit es gekocht wurde: [{name, amount: so viel ist da, left: so viel bleibt, less: Das lässt sich sagen, ohne zu fragen}]. */
  used: (r, people) => house.usedIn(store.load(homeId()), r.id, timesOf(r, people)),
  /**
   * Das verlässt den Vorrat. Was dafür gekauft ist und noch unter «Gekauft» liegt, kommt zuerst hinein: Wer es gekocht hat, hatte es zu Hause. first: Als gekocht zählt es erst damit (cooked), für die Mahlzeit of. left(u): so viel bleibt, null: nichts.
   * seen: Bei diesen hat jemand nachgesehen. {used: womit es gekocht wurde, meal: welche Mahlzeit im Plan es war, off: was es auf der Einkaufsliste nicht mehr braucht, back: der Weg von allem zurück, home: in diesem Haushalt, noted: Danach fragte der Vorrat vorher}.
   */
  takeOut: (r, people, { first, meal, of }, left, seen) => {
    const noted = first ? db.get('cooked') : undefined, all = changeWeek((d) => {
      const pack = house.unpack(d, r.id), was = first ? house.cooked(d, r.id, r.name, of) : { meal }, used = house.usedIn(d, r.id, timesOf(r, people));
      const less = used.map((u) => ({ ...u, left: left(u) })).filter((u) => u.left !== u.amount), { off, back } = house.takeOut(d, r.id, was.meal, less, less.map((u) => u.name).filter((n) => seen.includes(n)));
      return { used, meal: was.meal, off, back: (now) => { was.back?.(now); back(now); pack(now); } };
    }, false);
    if (first) noteCooked(asCooked(r, people));
    return { ...all, home: homeId(), noted };
  },
  /** true: Alles ist wieder, wie es war. */
  putBack: ({ back, home, noted }, again) => {
    if (home !== homeId()) return false;
    changeWeek([again.length > 0 && Object.assign((d) => { for (const n of again) house.want(d, n, false); }, { was: null }), back], false);
    if (noted !== undefined) noteCooked(noted); return true;
  },
  isHome: (home) => home === homeId(), homeId: () => homeId(), hasHome: (home) => !!store.one(home),
  /** Wechselt in diesen Haushalt und sagt, wie er heisst. */
  goHome: (home) => { db.set('current', home); render(); syncHome(home); return store.one(home).name; },
  wants: (names) => house.wants(store.load(homeId()), names), want: (name, on) => { change((d) => house.want(d, name, on)); },
  /** Ein Timer klingelt, und der Kochmodus ist gerade nicht zu sehen. */
  alarm: (text, still, ok) => { toast(`${T`Zeit ist um!`} ${text}`, ok, 'OK'); clearTimeout(toastTimer); const look = () => { if (toastBox.dataset.alarm !== text || toastBox.hidden) return; if (still()) toastTimer = setTimeout(look, 500); else toastBox.hidden = true; }; toastBox.dataset.alarm = text; look(); },
  closed: () => { if (toastBox.parentNode === $('cook')) inFront().append(toastBox); render(); },
};
// Was die Karten von «Schnell gekocht» (quick.js) vom Rest der App brauchen.
quick.setup({
  home: () => homeId(), stopped, render: () => render(), soon: () => soon(homeId()), save: (id, d) => write(id, d), change, changeWeek, byItself, gone, forgetGone, says: (how, names) => GONE[how](names.length, names[0], false, names), toast,
  sheet: (...a) => sheet(...a), closeSheet: () => closeSheet(), counter, plan: (r, people) => planSheet(r, people), toList: (names) => listing((d) => house.add(d, names, true)), eats: () => diet()[0],
  /** Was im offenen Dialog gilt: was sein Kreuz zuerst tut, ob etwas ungespeichert ist, und wie er nach einer Änderung neu gezeichnet wird. */
  askFirst: (f) => { askFirst = f; }, touched: (yes) => { changed = yes; }, redraw: (f) => { redraw = f; },
  saveLeft: (r, people) => saveLeft({ ...asCooked(r, people), portions: people }),
  isStart: () => tab === 'pantry' && !$('sheet').open && !$('cook').open && !guideOpen(), isFree: () => !$('sheet').open && !guideOpen() && !stove.isBusy(),
});
const host = (link) => { try { return new URL(link).hostname.replace(/^www\./, ''); } catch { return link.slice(0, 60); } };
/** Löscht ein eigenes Rezept für alle im Haushalt. Zurückholen lässt es sich, solange die Meldung dasteht. */
function dropRecipe(r) {
  const id = homeId();
  store.deleteRecipe(id, r.id); render(); soon(id);
  // Hat es inzwischen jemand anders geändert, ist es schon wieder da, und zwar in seiner Fassung.
  gone('DELETED', [r.name], () => { if (!store.recipes(id).some((x) => x.id === r.id)) store.putRecipe(id, r); });
}

/** Ein eigenes Rezept schreiben oder ändern. Es gehört dem Haushalt, alle darin sehen es. from: Wie recipeSheet offen war, wer von dort kommt. note: Es kommt aus einem Beitrag, und das ist daran zu prüfen. */
function ownSheet(r, from, note = null) {
  const isNew = !r || !store.recipes(homeId()).some((x) => x.id === r.id);
  const text = (value, rows, placeholder) => el('textarea', { value, rows, placeholder, oninput: (e) => { const t = forField(e.target.value, LONGEST); if (t !== e.target.value) e.target.value = t; } }), num = (value) => el('input', { type: 'text', inputMode: 'numeric', maxLength: 4, value });
  const name = el('input', { type: 'text', maxLength: 200, value: r?.name ?? '' }), minutes = num(r?.minutes || ''), servings = num(r ? r.servings || '' : store.load(homeId()).size || 2);
  const what = text(r?.ingredients.join('\n') ?? '', 6, T`400 g Kichererbsen\n1 Zwiebel`), how = text(r?.steps.join('\n') ?? '', 6, T`Zwiebel schneiden und andünsten.`), error = el('p.red', { role: 'alert', hidden: true });
  const lines = (t, strip = /^\s+|\s+$/g) => t.value.split('\n').map((l) => l.replace(strip, '').trim()).filter(Boolean);
  let waits = false;
  const save = async (e) => {
    e?.preventDefault(); if (waits) return;
    // Gleich nach dem Start sind die Wörter vielleicht noch nicht da, und ohne sie wäre nichts vegan.
    if (!foodReady()) { waits = true; await loadFood().catch(() => {}); waits = false; if (!form.isConnected) return; }
    // Vom Link allein lässt sich ein Rezept später ausfüllen.
    if (!name.value.trim() || (!lines(what).length && !r?.source)) { error.textContent = T`Es braucht einen Namen und mindestens eine Zutat.`; error.hidden = false; stay(); return; }
    const whole = (i, d) => parseInt(i.value, 10) || d, now = limited({ source: '', ...r, id: r?.id ?? crypto.randomUUID(), name: name.value.trim(), minutes: whole(minutes, 0), servings: whole(servings, 0), ingredients: lines(what, /^[\s•*-]+/), steps: lines(how) });
    now.vegan = ownRecipe(now).diet === 'VEGAN';
    // Vielleicht ist es geplant, und jemand hat dafür eingekauft.
    try { changeWeek(() => { store.putRecipe(homeId(), now); }); } catch { stay(); return toast(T`Der Speicher dieses Browsers ist voll.`); }
    recipeSheet('m:' + now.id, from);
  };
  const form = el('form.col', { onsubmit: save }, field(T`Name`, name), el('.two', {}, field(T`Minuten`, minutes), field(T`Portionen`, servings)), field(T`Zutaten, eine pro Zeile`, what), field(T`Zubereitung, ein Schritt pro Zeile`, how), error, el('button.btn', { type: 'submit' }, T`Speichern`));
  // Wer mit Ungespeichertem hinauswill, wird gefragt.
  const ask = el('.col', { hidden: true, role: 'alert' }, el('b', {}, !isNew ? T`Änderungen speichern?` : T`Rezept speichern?`),
    el('button.btn', { onclick: save }, T`Speichern`), el('button.btn.line', { onclick: () => stay() }, T`Weiter schreiben`), el('button.btn.danger', { onclick: closeSheet }, T`Verwerfen`));
  const stay = () => { ask.hidden = true; form.hidden = false; };
  const all = [name, minutes, servings, what, how], old = draftOf(r)?.values ?? []; all.forEach((x, i) => { if (typeof old[i] === 'string') x.value = old[i]; });
  const draft = () => { try { db.set('draft', { home: homeId(), recipe: r, note, values: all.map((x) => x.value) }); } catch { /* Speicher voll: Es steht ja noch da */ } };
  form.addEventListener('input', draft);
  sheet(!isNew ? T`Rezept bearbeiten` : T`Neues Rezept`, note && el('.card.pad', {}, el('p', {}, note)), form, ask);
  askFirst = () => { form.hidden = true; ask.hidden = false; $('sheet').scrollTop = 0; ask.querySelector('button').focus(); };
  // Gespeichert oder verworfen: Dann ist der Entwurf erledigt.
  onClose = () => db.del('draft'); changed = old.length > 0 || note !== null;
  if (note !== null) draft();
}
/** Was jemand an einem Rezept schrieb, als die Seite zuging: Das iPhone räumt sie weg, sobald man für eine Weile etwas anderes öffnet. r: nur an diesem, undefined: an einem neuen. */
function draftOf(r) { const d = db.get('draft'); return d?.home === homeId() && d.recipe?.id === r?.id && Array.isArray(d.values) ? d : null; }

/** people: für so viele, wenn das jemand gewählt hat. */
function planSheet(r, people = null) {
  let meal = 'dinner';
  const kinds = el('.chips', { role: 'group', 'aria-label': T`Mahlzeit` }, kitchen.meals(store.load(homeId())).map(([k, n]) => el('button', { 'aria-pressed': String(k === meal), onclick: (e) => { meal = k; for (const b of kinds.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, n)));
  const days = el('.col'), fill = () => days.replaceChildren(...[0, 1, 2, 3, 4, 5, 6].map(inDays).map((day) => el('button.btn.tint', { onclick: () => {
    closeSheet(); changeWeek((d) => { house.plan(d, day, meal, r.id, r.name, people); }); toast(T`Im Wochenplan`);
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
  s.setAttribute('aria-label', title); s.classList.remove('whole');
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
/** Ein Menü an einem Knopf: [Symbol, Text, was es tut, ob es gewählt ist]. Es schliesst sich, sobald jemand etwas wählt oder daneben tippt. */
function menu(at, items) {
  const r = at.getBoundingClientRect(), m = el('dialog.menu', { 'aria-label': at.getAttribute('aria-label') ?? at.textContent, onclick: (e) => { if (e.target === m) m.close(); }, onclose: () => m.remove() },
    el('div', { role: 'menu' }, items.filter(Boolean).map(([ic, text, act, on]) => el('button', { role: on === undefined ? 'menuitem' : 'menuitemradio', 'aria-checked': on === undefined ? null : String(on), onclick: () => { m.close(); act(); } }, on === undefined ? ic && icon(ic) : el('i.tickmark', {}, on && icon('check')), el('span', {}, text)))));
  document.body.append(m); m.showModal(); const w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w > 8 ? r.right - w : r.left)) + 'px'; m.style.top = Math.max(8, r.bottom + h + 8 > innerHeight ? r.top - h : r.bottom) + 'px';
}
/** Ein Dialog, in dem man etwas einstellt und dann speichert. */
function formSheet(title, ...kids) { sheet(title, ...kids); $('sheet').firstChild.dataset.form = ''; }
function confirmSheet(title, text, action, yes) {
  sheet(title, el('p', {}, text), el('button.btn.danger', { onclick: yes }, action), el('button.btn.line', { onclick: closeSheet }, T`Abbrechen`));
}

function editSheet(item) {
  const name = el('input', { type: 'text', value: item.name, maxLength: MAX }), amount = el('input', { type: 'text', value: item.amount, maxLength: 60, placeholder: T`z. B. 500 g` }), date = el('input', { type: 'date', value: item.expires });
  const usually = PLACES.find(([k]) => k === usualPlace(item.name).place)[1], place = el('select', {}, el('option', { value: '', selected: !item.place }, T`Wie üblich (${usually})`), PLACES.map(([k, n]) => el('option', { value: k, selected: k === item.place }, n)));
  // Was ausgeschaltet ist, steht nicht da und bleibt, wie es war.
  const dates = uses('DATES'), always = uses('MINIMUM');
  let opened = item.opened;
  const least = kitchen.minimum(store.load(homeId()), item.name), min = el('input', { type: 'text', value: least?.least ?? '', maxLength: 60, placeholder: T`z. B. 2 l` });
  const toggle = (label, on, set) => { const b = el('button', { type: 'button', 'aria-pressed': String(on), onclick: () => { on = !on; b.setAttribute('aria-pressed', String(on)); set(on); } }, label); return b; };
  const much = amountField(T`Menge`, amount), lowest = amountField(T`Mindestens (freiwillig)`, min, { instead: el('p.soft.small', {}, T`Geht es aus oder ist weniger da, kommt es von selbst auf die Einkaufsliste.`) });
  const until = el('div', { hidden: true }), enough = el('.col', { hidden: !least }, lowest.parts);
  const showOpen = () => { until.hidden = !opened || opened === NO_LIMIT; if (!until.hidden) until.replaceChildren(bestBy(opened, (day) => { opened = day; })); };
  let keep = !!least, justOpen = false; showOpen();
  // Im Tiefkühler hält Angebrochenes länger.
  place.addEventListener('change', () => { if (justOpen && opened) { opened = openUntil(name.value, place.value); showOpen(); } });
  const save = (e) => {
    e.preventDefault();
    if (!name.value.trim()) return;
    // «Rüebli 500 g», als neuer Name getippt, sind Rüebli, und zwar 500 g.
    const typed = name.value.trim(), split = typed !== item.name && !amount.value.trim() ? foods.typed(typed) : null, is = split?.name && split.amount ? split : null;
    const now = { opened, name: typed === item.name ? item.name : foods.proper(is?.name ?? typed), amount: is?.amount ?? amount.value.trim(), expires: date.value, place: place.value };
    // Was vorher schon dastand, ist nicht das, wofür jemand gekommen ist.
    const no = (f, input, before) => f.wrong(input.value.trim() !== before && !foods.fits(input.value, now.name)) && input;
    const wrong = [no(much, amount, item.amount), always && keep && no(lowest, min, least?.least ?? '')].find(Boolean);
    if (wrong) return toWrong(wrong);
    // Nur was hier geändert wurde: Andere haben vielleicht gerade etwas anderes daran geändert.
    const diff = Object.fromEntries(Object.entries(now).filter(([k, v]) => v !== item[k])), renamed = !same(now.name, item.name);
    closeSheet();
    // Der gewählte Ort gilt auch, wenn es wieder gekauft wird.
    if ('place' in diff) { const { [now.name.toLowerCase()]: _, ...rest } = db.get('places', {}); db.set('places', now.place ? { ...rest, [now.name.toLowerCase()]: now.place } : rest); }
    const other = always && (keep !== !!least || (keep && (renamed || min.value.trim() !== least.least)));
    if (Object.keys(diff).length || other) changeWeek((d) => {
      if (other && renamed) house.minimum(d, item.name, null);
      if (other) house.minimum(d, now.name, keep ? min.value : null);
      const i = d.pantry.find((x) => same(x.name, item.name)) ?? d.pantry.find((x) => alike(x.name, item.name));
      if (!i) house.put(d, [now]); else if (Object.keys(diff).length) house.edit(d, { ...i }, { ...i, ...diff });
    });
  };
  sheet(T`Zutat bearbeiten`, el('form.col', { onsubmit: save }, field(T`Name`, name), much.parts, dates && field(T`Haltbar bis`, date),
    (dates || always) && el('.chips', {}, dates && toggle(T`Angebrochen`, !!opened, (on) => { opened = on ? openUntil(name.value, place.value) : ''; justOpen = on; showOpen(); }), always && toggle(T`Immer da haben`, keep, (on) => { keep = on; enough.hidden = !on; })), dates && until, always && enough, field(T`Ort`, place),
    el('button.btn', { type: 'submit' }, T`Speichern`),
    el('button.btn.danger', { onclick: () => {
      closeSheet(); takeOut([item.name]);
    } }, T`Aus dem Vorrat löschen`)));
}

/** Ein Gericht für eine Mahlzeit: zuerst Karten und eigene Rezepte, dann was zum Vorrat passt, sonst jedes Rezept nach Namen und Zutaten oder einfach Text. */
const mealSheet = (day, meal, start = '') => {
  const put = (id, n) => { closeSheet(); planMeal(day, meal, id, n); };
  dishPicker({ title: `${dayName(day)}, ${mealName(meal)}`, hint: T`Rezept suchen oder eintippen`, says: T`Was gibt es?`, action: T`Eintragen`, start, head: () => wishes.pickerHead(day, meal), proposed: () => wishes.proposed(day, meal), take: (d) => { closeSheet(); wishes.take(day, meal, d); }, written: (n) => put('n:' + n, n), pick: put });
};
/** Von jetzt an gibt es das an dieser Mahlzeit. */
function planMeal(day, meal, id, n) { changeWeek((d) => { house.plan(d, day, meal, id, n); }); const row = document.querySelector(`main [data-key="${CSS.escape(`w:${day} ${meal} ${id}`)}"]`); presents(n, row?.querySelector('.sign') ?? row, { dish: true }); }
/**
 * Ein Gericht suchen oder hinschreiben. home: für diesen Haushalt; Karten gibt es nur in dem, der gerade zu sehen ist. head: was über dem Feld steht, proposed und take: was andere möchten (wishes.js),
 * written: was mit eingetipptem Text geschieht, action: der Knopf dafür neben dem Feld; ohne ihn steht es in der Liste zuoberst (offers sagt, wie). pick: mit einem Rezept. start: danach ist schon gesucht.
 */
function dishPicker({ home = homeId(), title, hint, says = hint, action = '', offers = null, start = '', most = MAX, head = () => null, proposed = () => [], take, written, pick }) {
  const name = el('input', { type: 'text', maxLength: most, placeholder: hint, 'aria-label': says, value: start, oninput: () => fill() }), top = el('.col'), liked = el('.col'), list = el('.col'), here = home === homeId();
  const own = () => (here ? ownRecipes() : store.recipes(home).map(ownRecipe)), eatsNow = (d) => { const k = stricter(d); return here ? diet()[2] : k ? DIETS.find(([x]) => x === k)[2] : homeDiet(d)[2]; };
  // Was zum Vorrat eines anderen Haushalts passt, rechnet sich einmal für diesen Dialog.
  let there = null; const fits = (d) => { if (here) return rateRecipes(d).book; const l = there ? [] : dishes(book, eatsNow(d)); there ??= checkBook(d.pantry, l).map((c, i) => ({ ...l[i], ...c, soon: 0 })); return there; };
  /** Was andere fragen und vorschlagen, kann sich ändern, während jemand sucht. */
  const say = () => {
    const wanted = searched(name.value).length ? [] : proposed(); top.replaceChildren(...[head()].flat(9).filter(Boolean)); top.hidden = !top.childElementCount; liked.hidden = !wanted.length;
    liked.replaceChildren(...(wanted.length ? [el('h3', {}, T`Vorgeschlagen`), el('.card', {}, wanted.map((x) => el('.row.dish.idea', {}, el('button.grow', { onclick: () => take(x.dish) }, dishSign(x.dish.recipe, dishName(x.dish)), el('span', {}, dishName(x.dish), x.by))))), el('h3', {}, T`Rezepte`)] : []));
  };
  const fill = () => {
    say(); const d = store.load(home), words = searched(name.value), no = missingTools(), has = (text) => { const t = plain(text); return words.every((w) => t.includes(w)); };
    // Beim Suchen zählt, was der Haushalt isst: Am Tisch sitzt nicht nur, wer plant.
    const eats = words.length ? homeDiet(d)[2] : eatsNow(d), few = (l) => l.filter((r) => eats.includes(r.diet)).slice(0, words.length ? 20 : 5), ok = (r) => eats.includes(r.diet) && !r.tools.some((t) => no.includes(t));
    // Was kein Rezept braucht, kommt zuerst: Es ist schnell gefunden, und zum Frühstück gibt es meistens so etwas.
    const cards = here ? few(quick.dishes(d).filter((c) => has(c.text))) : [], mine = uses('OWN_RECIPES') ? few(own().filter((r) => has(r.name))) : [];
    const all = !book ? [] : !words.length ? fits(d).filter(ok).sort(byNeed) : [...matching(words, dishes(book, eats), [])].filter(([r]) => ok(r)).sort(([a, x], [b, y]) => y - x || byName(a, b)).map(([r]) => r);
    const hits = [...cards, ...mine, ...all].slice(0, 40);
    const text = name.value.trim().replace(/\s+/g, ' ');
    list.replaceChildren(...(offers && text ? [el('.card', {}, el('.row', {}, el('button.grow', { onclick: () => written(text) }, mealSign(text), el('span', {}, el('b', {}, offers(text))))))] : []), ...(hits.length ? [el('.card', {}, hits.map((r) => el('.row', {}, el('button.grow', { onclick: () => pick(r.id, r.name) }, el('span', {}, r.name), r.text && el('span.soft.small', {}, T`Schnell gekocht`), r.minutes > 0 && el('span.amount.small', {}, T`${r.minutes} Min.`)))))] : []));
  };
  sheet(title, top, el('form.add', { onsubmit: (e) => { e.preventDefault(); const n = name.value.trim(); if (n) written(n); } }, name, action && el('button.btn', { type: 'submit' }, action)), liked, list);
  name.focus(); fill(); redraw = say;
  if (!book) loadBook().then((b) => { book = b; if (list.isConnected) fill(); }, () => {});
}

/** Was immer da sein soll, ob es gerade da ist oder nicht. */
function minimumsSheet() {
  const input = el('input', { type: 'text', maxLength: MAX, placeholder: T`z. B. 2 l Milch`, 'aria-label': T`Immer da haben` }), list = el('div');
  const fill = () => { const all = [...store.load(homeId()).minimums].sort((a, b) => a.food.localeCompare(b.food, locale)); list.replaceChildren(...(all.length ? [el('.card', {}, all.map((m) => el('.row', {}, el('.grow', {}, el('span', {}, m.food), m.least && el('span.amount', {}, m.least)), el('button.icon', { 'aria-label': T`${m.food} nicht mehr`, onclick: () => { change((d) => house.minimum(d, m.food, null)); fill(); } }, icon('close')))))] : [])); };
  const add = () => { const m = foods.typed(input.value); if (!m.name) return; input.value = ''; changed = false; change((d) => house.minimum(d, m.name, m.amount)); fill(); };
  fill();
  sheet(T`Immer da haben`, el('p.soft', {}, T`Geht davon etwas aus oder ist weniger da, kommt es von selbst auf die Einkaufsliste.`),
    el('form.add', { 'data-form': '', onsubmit: (e) => { e.preventDefault(); add(); } }, input, el('button.btn.square', { type: 'submit', 'aria-label': T`Hinzufügen` }, icon('plus'))),
    list, el('button.btn', { onclick: () => { add(); closeSheet(); } }, T`Fertig`));
}

/** Kassenzettel: Fotos lesen, kurz prüfen, dann in den Vorrat. Was unter «Gekauft» liegt oder schon eingeräumt ist, zählt nur einmal. */
async function receiptSheet() {
  // rows: {name, amount, food, on, show}. days: an diesen Tagen kann es gewesen sein. out: die Einträge unter «Gekauft», die nicht auf dem Zettel stehen und nicht mitsollen.
  let rows = [], working = false, out = [], till = null; const days = new Set();
  const lines = el('.card', { hidden: true }), rest = el('.col'), sum = el('.col'), n = el('span'), hint = el('p.soft', { role: 'status' }), file = el('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, 'aria-label': T`Foto vom Kassenzettel`, onchange: () => { const l = [...file.files]; file.value = ''; if (l.length) read(l); } });
  const shoot = el('button.btn', { onclick: () => file.click() }, icon('camera'), T`Foto aufnehmen oder auswählen`), put = el('button.btn', { hidden: true, onclick: () => putAway() }, icon('pantry'), n), box = el('.col', {}, lines, rest, sum, put);
  const plain = () => rows.map(({ name, amount, food, on }) => ({ name, amount, food, on })), compare = () => house.compare(store.load(homeId()), plain(), [...days]);
  const read = async (photos) => {
    if (working) return; working = true; shoot.disabled = true;
    let found = 0, failed = 0;
    for (const [i, photo] of photos.entries()) {
      hint.textContent = photos.length > 1 ? T`Foto ${i + 1} von ${photos.length} wird gelesen …` : T`Der Zettel wird gelesen. Das dauert ein paar Sekunden …`;
      try {
        await loadFood();
        const r = readReceipt(await receipt.readPhoto(photo)); if (!box.isConnected) return;
        r.days.forEach((x) => days.add(x)); found += r.items.length;
        // Steht da nur «2 x Eier», weiss vielleicht die Einkaufsliste oder die Kamera, wie viel in einer Packung ist.
        const bare = r.items.filter((x) => x.food && (x.bare || !x.amount));
        if (bare.length) house.paid(store.load(homeId()), bare, [...days]).forEach((much, k) => { bare[k].amount = much ?? T`${bare[k].amount} Packungen`; });
        // Fotos eines langen Zettels überschneiden sich: Gleiches mit gleicher Menge zählt einmal.
        const fresh = r.items.filter((x) => !rows.some((y) => same(y.name, x.name) && y.amount === x.amount)).map((x) => ({ ...x, of: x, name: x.name.slice(0, MAX), on: x.food, people: [] }));
        // Ein Rabatt auf ein einzelnes Ding ist dort abgezogen: Wer das Bier allein trinkt, bekommt auch, was es weniger kostete.
        if (r.bill.total !== null || r.items.some((x) => x.cents)) purse.more(till ??= purse.till(), r.bill, r.items.reduce((a, x) => a + (fresh.some((f) => f.of === x) ? x.cut : x.off), 0));
        rows.push(...fresh); if (rows.length) changed = true;
        // «Haushaltspapier» ist nichts zu essen, stand aber auf der Liste.
        if (fresh.some((x) => !x.food)) compare().lines.forEach((l, k) => { if (l.entry && fresh.includes(rows[k])) rows[k].on = true; });
        lines.append(...fresh.map(line)); if (rows.length) fill();
      } catch (e) { console.warn(e); failed++; if (!box.isConnected) return; }
    }
    working = false; shoot.disabled = false;
    hint.textContent = found ? T`Prüfe kurz, ob alles stimmt.` : failed ? T`Das hat nicht geklappt. Versuch es nochmals.` : T`Darauf war nichts zu erkennen. Geh näher heran oder sorge für mehr Licht.`;
    fill();
  };
  const box_ = (on) => el('i.box', {}, on ? icon('check') : null);
  /** Was es zu einer Zeile zu sagen gibt, soweit es nicht schon auf dem Zettel steht (wie Compared.Line.note). */
  const says = (r, { here, found, entry }) => {
    if (found) return T`Eben gescannt, zählt nur einmal`;
    if (!entry) return here ? T`Schon eingeräumt, zählt nur einmal` : r.food ? '' : T`Kein bekanntes Lebensmittel`;
    const food = parseAmount(entry.text), exact = same(food.name, r.name) && (!food.amount || food.amount === r.amount);
    return entry.done ? (exact ? T`Gekauft` : T`Gekauft: ${entry.text}`) : exact ? T`Auf der Liste` : T`Auf der Liste: ${entry.text}`;
  };
  // Eine Zeile bleibt stehen, wo sie ist: Wer von einem Feld ins nächste tippt, behält die Tastatur.
  const line = (r) => {
    const name = el('input', { type: 'text', maxLength: MAX, value: r.name, 'aria-label': T`Name`, onchange: () => { r.name = name.value.trim() || r.name; name.value = r.name; r.on = true; r.food = true; fill(); } });
    const amount = el('input', { type: 'text', maxLength: 60, value: r.amount, placeholder: T`Menge`, onchange: () => { r.amount = amount.value.trim(); fill(); } }), note = el('small.small.soft'), paid = el('.paid');
    const tick = el('button.icon', { role: 'checkbox', onclick: () => { r.on = !r.on; fill(); } }); let pic;
    r.show = (l) => { tick.setAttribute('aria-checked', String(r.on)); tick.setAttribute('aria-label', r.name); if (pic?.of !== r.name) { pic = foodSign(r.name); pic.of = r.name; } tick.replaceChildren(box_(r.on), pic); amount.setAttribute('aria-label', T`${r.name}, Menge`); note.textContent = says(r, l); note.hidden = !note.textContent; const p = money.line(r); paid.replaceChildren(...[p].flat(9).filter(Boolean)); paid.hidden = !p; };
    return el('.bill', {}, tick, name, amount, note, paid);
  };
  // Was der Zettel gekostet hat, falls es in die Haushaltskasse soll.
  let money = purse.onReceipt(null, [], [], () => {});
  const fill = () => {
    const at = sum.contains(document.activeElement) ? document.activeElement.className : null; money = purse.onReceipt(till, rows, [...days], fill);
    const c = rows.length ? compare() : { lines: [], left: [] }, active = rest.contains(document.activeElement) ? document.activeElement.dataset.text : null;
    // Derselbe Text kann mehrmals daliegen, und jeder zählt für sich.
    const not = [...out], left = c.left.map((e) => { const i = not.findIndex((o) => o.text === e.text); return { e, on: i < 0 || !not.splice(i, 1) }; }), count = rows.filter((r) => r.on).length + left.filter((x) => x.on).length;
    shoot.replaceChildren(icon('camera'), rows.length ? T`Noch ein Foto` : T`Foto aufnehmen oder auswählen`); shoot.classList.toggle('line', rows.length > 0);
    rows.forEach((r, i) => r.show(c.lines[i])); lines.hidden = put.hidden = !rows.length;
    rest.replaceChildren(...(c.left.length ? [el('h3.group', {}, T`Gekauft, aber nicht auf dem Zettel`), el('.card', {}, left.map(({ e, on }, i) => {
      const food = parseAmount(e.text);
      return el('.row', {}, el('button.grow', { role: 'checkbox', 'aria-checked': String(on), 'data-text': i + e.text, onclick: () => { if (on) out.push(e); else out.splice(out.findIndex((o) => o.text === e.text), 1); fill(); } }, box_(on), foodSign(food.name), el('span.plain', {}, food.name), food.amount && el('span.amount', {}, food.amount)));
    }))] : []));
    if (active) [...rest.querySelectorAll('[data-text]')].find((b) => b.dataset.text === active)?.focus({ preventScroll: true });
    sum.replaceChildren(...[money.extra, money.box].filter(Boolean)); if (at !== null) sum.querySelector('.' + at.split(' ').at(-1))?.focus({ preventScroll: true });
    n.textContent = !money.cost ? T`In den Vorrat (${count})` : count ? T`In Vorrat und Kasse (${count})` : T`In die Haushaltskasse`; put.disabled = !count && !money.cost; put.dataset.count = count;
  };
  const putAway = () => {
    const all = plain(), at = [...days], left = [...out], { cost } = money, back = cost && purse.bring(cost, rows), much = +put.dataset.count; closeSheet();
    // Nur für die Haushaltskasse: Es ist schon eingeräumt oder nichts für den Vorrat.
    if (cost && !much) { if (tab === 'shopping') openShop('money'); else { shopPage = 'money'; render(); } return toast(T`${purse.amount(cost.cents)} in der Haushaltskasse`); }
    const r = changeWeek((d) => house.receipt(d, all, at, left), false);
    if (r.names.length) gone('BOUGHT', r.names, r.back, false, back && (() => { back(); render(); })); else toast(T`Alles schon eingeräumt`);
  };
  const start = () => {
    hint.textContent = T`Leg den Zettel flach hin und geh nah heran. Einen langen Zettel nimmst du in mehreren Fotos auf.`; sheet(T`Kassenzettel`, hint, shoot, file, box, el('p.soft.small', {}, T`Die Fotos werden auf deinem Gerät gelesen und nicht gespeichert.`)); onClose = receipt.close;
    // Hakt inzwischen jemand auf der Liste etwas ab oder räumt es ein, stimmt es hier weiterhin.
    redraw = () => { if (rows.length) fill(); };
  };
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
  const bar = el('.busy', { role: 'progressbar', 'aria-label': T`Bitte warten` }, plays() && pan());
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

const joinSheet = (start = '', title = T`Haushalt beitreten`) => sheet(title, people.joinForm(start));
function scanQr(place, button, found, fail) {
  button.hidden = true;
  scan.camera(place, ['QRCode'], (t) => { const c = parseCode(t.split('#').pop()); if (c) found(c); return !!c; }, (t) => fail(t + T` Gib den Code unten ein.`), () => { button.hidden = false; });
}

posts.setup({ home: () => homeId(), sheet: (...a) => sheet(...a), onClose: (f) => { onClose = f; }, downloadCard, edit: (r, note) => ownSheet(r, undefined, note), toast: (...a) => toast(...a) });
scan.setup({
  home: () => homeId(), change, changeWeek, sheet: (...a) => sheet(...a), closeSheet: () => closeSheet(), onClose: (f) => (f === undefined ? onClose : (onClose = f)), downloadCard,
  /** «haltbar bis Freitag» meint meistens das, was gerade vor der Kamera war. */
  recent: (name) => { recent = { name, at: Date.now(), home: homeId() }; }, toShopping: () => { tab = 'shopping'; shopPage = 'list'; render(); scrollTo(0, 0); },
});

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
    el('.card.pad.col', {}, el('h2', {}, T`Haushalt beitreten`), el('p.soft.small', {}, T`Den Code bekommst du von der Person, die den Haushalt in der Android-App oder hier verwaltet: Haushalte öffnen, teilen, dann «Jemanden einladen».`), people.joinForm(code ? showCode(code) : '')),
    el('button.btn.text', { onclick: newHomeSheet }, T`Neuen Haushalt anlegen`),
    ...privacy()];
}
const privacy = () => [el('p.soft.small', {}, T`Nur geteilte Haushalte gehen online: Vorrat mit den Einkäufen der letzten Tage, Einkaufsliste mit gewählten Produkten, Wochenplan mit Einladungen und Antworten, Fragen und Vorschläge zum Essen, wer kocht und wann ihr esst, zuletzt gekochte Gerichte, Reste, Ausgaben, Zahlungen und Budget der Haushaltskasse, eigene Rezepte, Karten von «Schnell gekocht» und an welchen Tagen es sie gab, Personenzahl, die Ernährung des Haushalts und deine eigene, der Name des Haushalts, die Namen und Avatare der Personen, die Namen ihrer Geräte und die Nachrichten in Einladungen und Fragen. Alles wird auf deinem Gerät verschlüsselt und dann bei Google Firebase gespeichert. Lesen können es nur die Personen im Haushalt.`),
  el('p.soft.small', {}, T`Google sieht zufällige Kennungen, wer zu welchem Haushalt gehört und dort Admin ist, wer wen einlädt, wie abgestimmt wird, Zeitpunkte, auch wann ein Admin zuletzt da war, und deine IP-Adresse. Auch eine Einladung, die du öffnest, wird von Google geladen. Trittst du nicht bei und teilst nichts anderes, wird die Kennung wieder gelöscht.`),
  el('p.soft.small', {}, T`Schaltest du Benachrichtigungen ein, bringt sie der Hersteller deines Browsers auf dein Gerät: Apple, Google, Microsoft oder Mozilla. Er sieht, wann eine kommt und die IP-Adresse des Geräts, das sie schickt, aber nicht, was darin steht. Die Adresse, unter der er dein Gerät erreicht, kennen sonst nur die Personen im Haushalt.`)];
const licences = () => el('p.soft.small', {}, T`Enthält `, el('a', { href: 'vendor/zxing-LICENSE.txt', target: '_blank' }, 'zxing-wasm (MIT)'), T` mit ZXing-C++ (Apache 2.0), `, el('a', { href: 'model/LICENSE.txt', target: '_blank' }, T`SigLIP 2, PP-OCRv5 (Apache 2.0) und ONNX Runtime (MIT)`), T`, qrcode-generator (MIT, © Kazuhiko Arase), `, el('a', { href: 'data/signs/OFL.txt', target: '_blank' }, T`Zeichnungen aus Noto Emoji (OFL 1.1)`), T` und Daten von Open Food Facts (ODbL).`);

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
      try { await sync.share(h.id, name.value.trim()); await people.shared(h.id, name.value); } catch (x) { if (!sync.isShared(h.id)) { store.remove(h.id); throw x; } }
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
      el('button.to-look', { 'aria-label': T`${h.name}: Farbe und Symbol`, onclick: () => homeLookSheet(h.id) }, homeLook.badge(homeLook.looks()[h.id], h.id === now)),
      el('button.grow', { 'aria-current': h.id === now ? 'true' : null, onclick: () => { db.set('current', h.id); closeSheet(); render(); syncHome(h.id); } }, el('span', {}, el('b', {}, h.name), el('small.small', {}, statusText(h.id)))),
      el('button.icon', { 'aria-label': T`${h.name}: Personen und Einladung`, onclick: () => peopleSheet(h.id) }, icon('more'))))),
    el('button.btn.tint', { onclick: () => peopleSheet(now) }, T`Personen und Einladung`),
    el('button.btn.tint', { onclick: () => settingsSheet() }, T`Einstellungen`),
    el('button.btn.line', { onclick: () => joinSheet() }, T`Einem anderen beitreten`),
    el('button.btn.text', { onclick: newHomeSheet }, T`Neuer Haushalt`),
    isApple && !standalone && el('p.soft.small', {}, T`Du benutzt die App in Safari. Safari kann gespeicherte Daten löschen, wenn du die Seite länger nicht öffnest. Dann brauchst du einen neuen Code.`));
}

/** Farbe und Symbol eines Haushalts auf diesem Gerät. */
const homeLookSheet = (id) => sheet(T`Farbe und Symbol`, el('p.soft', {}, sync.isShared(id) ? T`Gilt nur auf diesem Gerät. Die anderen im Haushalt sehen davon nichts.` : T`Gilt nur auf diesem Gerät.`), ...homeLook.chooser(id, renderTop), el('button.btn', { onclick: homesSheet }, T`Fertig`));
const lookButton = (id) => el('button.btn.line', { onclick: () => homeLookSheet(id) }, icon('palette'), T`Farbe und Symbol`);

const choice = (label, value, options, set) => field(label, el('select', { onchange: (e) => set(e.target.value, e.target) }, options.map(([v, t]) => el('option', { value: v, selected: v === value }, t))));
const languageChoice = () => choice(T`Sprache`, chosen(), [['', T`Systemeinstellung`], ...LANGUAGES.map(([k, n]) => [k, n])], (k) => {
  // Ein Haushalt, den niemand benannt hat, heisst in der neuen Sprache «Zuhause».
  const all = store.all(); if (all.length === 1 && !sync.me(all[0].id) && all[0].name === T`Zuhause`) db.set('unnamed', all[0].id);
  choose(k); location.reload();
});
/** Was beim Laden schiefging, in Worten. */
const whyNot = (e) => (e?.message === 'OLD' ? T`Dafür braucht es iOS 16.4 oder neuer.` : e?.name === 'QuotaExceededError' ? T`Dafür ist auf diesem Gerät zu wenig Platz.` : T`Das Laden hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.`);
/** Aus welchem Land die Barcodes kommen; andere Länder als die Schweiz werden dafür geladen. all bietet auch alle auf einmal an. */
function landChoice() {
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
  return [choice(T`Barcodes aus`, country(), COUNTRIES, land), box];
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
/** Welche Karten der Einstellungen offen sind, ob die zweite Seite dasteht und wie weit jede hinuntergerollt ist, solange sie offen sind. */
let settingsOpen = new Set(), settingsDeep = false, settingsTops = [0, 0];
/**
 * Die Einstellungen, jede eine Karte: Zugeklappt sagt sie, was dort gewählt ist, ein Tipp klappt sie an ihrer Stelle auf (wie SettingsParts.kt).
 * Vorne steht nur, was die meisten brauchen. Alles, was man einmal wählt oder nie, ist auf einer zweiten Seite, den erweiterten Optionen. Eine Warnung gehört nie nur dorthin.
 * Was von «Funktionen» abhängt, steht darunter, damit sich unter dem Finger nichts verschiebt.
 * again: von anderswo zurück, alles steht, wie es war; oder die Kennung einer Karte, die gleich offen ist. turn: von der einen Seite zur anderen.
 */
function settingsSheet(again = false, turn = 0) {
  if (!again) { settingsOpen = new Set(); settingsDeep = false; settingsTops = [0, 0]; }
  if (typeof again === 'string') { settingsOpen = new Set([again]); settingsDeep = !!settingsParts(() => {}).find((p) => p.key === again)?.deep; settingsTops = [0, 0]; }
  const deep = settingsDeep, to = (d) => { settingsTops[+deep] = s.scrollTop; settingsDeep = d; settingsSheet(true, d ? 1 : -1); };
  const s = $('sheet'), cards = new Map();
  const line = (p) => { const c = cards.get(p); c.hidden = p.there?.() === false; const [name, now] = [p.name(), p.now()]; if (c.said !== name + now) { c.said = name + now; c.querySelector('summary b').textContent = name; c.querySelector('summary small').textContent = now; } };
  const lines = () => { for (const p of parts) line(p); };
  const fill = (p) => { const c = cards.get(p); c.lastChild.replaceChildren(...p.body(() => { const on = document.activeElement?.closest('label')?.firstChild?.textContent; fill(p); if (on) [...c.querySelectorAll('label')].find((l) => l.firstChild?.textContent === on)?.querySelector('select')?.focus({ preventScroll: true }); })
    .flat(9).filter(Boolean)); c.filled = true; };
  // Ist etwas aus- oder eingeschaltet worden, steht in den anderen Karten anderes.
  const switched = () => { const mine = cards.get(parts.find((p) => p.key === 'parts')), y = mine.getBoundingClientRect().top; lines(); for (const p of parts) if (p.key !== 'parts') { const c = cards.get(p); if (c.open && !c.hidden) fill(p); else { c.filled = false; } } s.scrollTop += mine.getBoundingClientRect().top - y; };
  const parts = settingsParts(switched).filter((p) => (homeId() || !p.home) && !!p.deep === deep);
  for (const p of parts) {
    const summary = el('summary', {}, icon(p.icon), el('span.says', {}, el('b'), el('small.small.soft')), el('span', {}, icon('down'))), c = el('details.card.setting', { 'data-part': p.key }, summary, el('.col'));
    cards.set(p, c); line(p);
    summary.addEventListener('click', () => {
      const closing = c.open && !c.dataset.closing; if (closing) return settingsOpen.delete(p.key);
      settingsOpen.add(p.key); if (!c.filled) fill(p);
      // Unten aufgeklappt, rollt die Karte so weit hinauf, dass man sieht, was darin steht.
      setTimeout(() => { if (!c.isConnected || !c.open) return; const r = c.getBoundingClientRect(), b = s.getBoundingClientRect(), top = r.top - b.top - s.querySelector('.fixed').offsetHeight - 6, over = r.bottom - b.bottom + 16; if (over > 0 && top > 0) s.scrollBy({ top: Math.min(over, top), behavior: isCalm() ? 'auto' : 'smooth' }); }, 260);
    });
    foldable(c); if (settingsOpen.has(p.key)) { fill(p); c.open = true; }
  }
  const others = settingsParts(() => {}).filter((p) => p.deep && (homeId() || !p.home) && p.there?.() !== false);
  sheet(deep ? T`Erweiterte Optionen` : T`Einstellungen`, ...cards.values(), !deep && el('.card.setting', {}, el('button.more', { onclick: () => to(true) }, icon('gear'), el('span.says', {}, el('b', {}, T`Erweiterte Optionen`), el('small.small.soft', {}, others.map((p) => p.name()).join(', '))), icon('next')))); s.classList.add('whole');
  // Der Titel bleibt stehen, wenn die Seite rollt.
  const head = s.querySelector('.head'), fixed = el('.fixed'); head.replaceWith(fixed); fixed.append(head); if (deep) head.prepend(el('button.icon.back', { 'aria-label': T`Zurück`, onclick: () => to(false) }, icon('back')));
  if (turn) { slide(s.firstChild, 24 * turn, 0); (deep ? head.querySelector('.back') : s.querySelector('.more')).focus({ preventScroll: true }); }
  s.scrollTop = settingsTops[+deep]; redraw = lines;
  // Was gewählt wird, steht gleich in der Zeile darunter.
  for (const k of ['click', 'change']) s.firstChild.addEventListener(k, () => setTimeout(() => { if (cards.get(parts[0]).isConnected) lines(); }));
}
/** Die Karten in der Reihenfolge der Android-App: [Kennung, Symbol, Name, was gewählt ist, ob es sie gibt, Inhalt]. home: nur mit einem Haushalt. */
function settingsParts(switched) {
  const id = homeId(), d = () => store.load(id), me = id && sync.me(id), cook = () => uses('COOK');
  return [
    { key: 'home', home: true, icon: 'house', name: () => T`Haushalt und Personen`,
      now: () => [store.one(id)?.name, cook() && d().size > 0 && (d().size === 1 ? T`1 Person` : T`${d().size} Personen`), sync.isShared(id) ? T`geteilt` : T`nicht geteilt`].filter(Boolean).join(' · '),
      body: () => {
        const many = el('p.soft.small'), told = (n) => { many.textContent = (uses('WEEK') ? T`Rezepte und Wochenplan werden für diese Personenzahl berechnet. Kinder und Personen ohne App zählen mit.` : T`Die Rezepte werden für diese Personenzahl berechnet. Kinder und Personen ohne App zählen mit.`) + (n ? '' : ' ' + T`Ohne Angabe gilt die Portionenzahl des Rezepts.`); }; told(d().size);
        return [cook() && [counter(T`Personen im Haushalt`, d().size || null, 1, (n) => { changeWeek((x) => { x.size = n; }); told(n); }, Math.min(MOST, Math.max(1, sync.known(id)?.length ?? 1))), many],
          el('button.btn.tint', { onclick: () => peopleSheet(id) }, icon('group'), T`Personen und Einladung`), el('button.btn.text', { onclick: homesSheet }, T`Alle Haushalte`),
          el('h3', {}, T`Dein Avatar`), faces.myAvatar(people.myName(id), () => settingsSheet(true))];
      } },
    ...(bell.isThere() ? [{ key: 'bell', icon: 'bell', name: () => T`Benachrichtigungen`, now: () => bell.now(), body: (again) => bell.part(() => { again(); redraw?.(); }) }] : []),
    { key: 'diet', home: true, icon: 'leaf', name: () => T`Ernährung`,
      now: () => dietName(homeDiet(d())[0]) + (stricter(d()) ? ' · ' + T`du` + ': ' + dietName(stricter(d())) : ''),
      body: (again) => {
        const more = diets().filter(([k]) => strict(k) > strict(homeDiet(d())[0])).map(([k, n]) => [k, n]);
        return [choice(T`Ernährungsweise des Haushalts`, homeDiet(d())[0], diets().map(([k, n]) => [k, n]), (k) => { setDiet(k); again(); }),
          more.length > 0 && (cook() || me || stricter(d())) && [choice(T`Deine Ernährungsweise`, stricter(d()) ?? '', [['', T`Wie der Haushalt`], ...more], (k) => setOwnDiet(k)),
            el('p.soft.small', {}, (cook() ? T`Isst du strenger, zeigen die Rezepte «Für mich» und «Für alle».` : T`Was die App dir vorschlägt, richtet sich nach dir.`) + (me ? T` Die anderen sehen im Wochenplan, was dir nicht passt.` : ''))]];
      } },
    { key: 'parts', deep: true, icon: 'toggle', name: () => T`Funktionen`, now: () => (!off().length ? T`Alles eingeschaltet` : T`${off().length} ausgeschaltet`),
      body: () => [el('p.soft', {}, T`Nicht benötigte Funktionen kannst du ausschalten, sie werden dann ausgeblendet. Gespeicherte Daten bleiben erhalten und sind nach dem Einschalten wieder verfügbar. Gilt nur für dieses Gerät.`), switches(switched)] },
    { key: 'kitchen', deep: true, home: true, icon: 'blender', name: () => T`Küche und Rezepte`, there: cook,
      now: () => { const n = missingTools().length; return !n ? T`Alle Küchengeräte vorhanden` : n === 1 ? T`1 Küchengerät fehlt` : T`${n} Küchengeräte fehlen`; },
      body: (again) => { if (book) return [toolsText(), toolRows()]; needBook().then((ok) => { if (ok) again(); }); return [el('p.soft', { role: 'status' }, T`Einen Moment …`)]; } },
    { key: 'look', icon: 'palette', name: () => T`Darstellung`, now: () => SHADES.find(([k]) => k === look().shade)[1] + ' · ' + TINTS.find(([k]) => k === look().tint)[1], body: () => lookParts() },
    { key: 'language', icon: 'languages', name: () => (uses('SCAN') ? T`Sprache und Land` : T`Sprache`), now: () => [LANGUAGES.find(([k]) => k === (chosen() || lang))?.[1], uses('SCAN') && COUNTRIES.find(([k]) => k === country())?.[1]].filter(Boolean).join(' · '),
      body: () => [languageChoice(), uses('SCAN') && landChoice()] },
    { key: 'money', deep: true, home: true, icon: 'purse', name: () => T`Haushaltskasse`, there: () => uses('MONEY') && uses('SHOPPING'), now: () => purse.brief(), body: (again) => purse.settings(switchCard, again) },
    { key: 'camera', deep: true, icon: 'camera', name: () => T`Kamera`, there: () => uses('SCAN'), now: () => T`Barcodes aller Länder`, body: () => everywhereChoice() },
    { key: 'motion', deep: true, icon: 'motion', name: () => T`Animationen`, now: () => speed()[1], body: () => motionParts() },
    { key: 'meals', deep: true, home: true, icon: 'clock', name: () => T`Essenszeiten`, there: () => uses('WEEK'), now: () => kitchen.meals(d()).map(([k, name]) => name + ' ' + mealtime.clockText(kitchen.usual(d(), k))).join(' · '), body: () => mealtime.mealTimes() },
    { key: 'about', icon: 'book', name: () => T`Hilfe und Info`, now: () => T`Anleitung, Datenschutz, Lizenzen`,
      body: () => [el('button.btn.tint', { onclick: () => { settingsTops[0] = $('sheet').scrollTop; closeSheet(); openGuide('AGAIN', { closed: () => settingsSheet(true) }); } }, icon('book'), T`Anleitung ansehen`),
        el('h3', {}, T`Datenschutz`), privacy(), el('h3', {}, T`Lizenzen`), licences(), el('p.soft.small', {}, T`Web-Version ${VERSION}`)] },
  ];
}
/** Ein einzelner Schalter auf einer Karte. */
function switchCard(text, on, set, why = '') { const b = el('button.switch', { role: 'switch', 'aria-checked': String(!!on), onclick: () => { on = !on; b.setAttribute('aria-checked', String(on)); set(on); } }, el('span.grow', {}, el('b', {}, text), why && el('small.small.soft', {}, why)), el('i.knob')); return el('.card', {}, b); }
/** Was sich ausschalten lässt, darunter eingerückt, was davon ein Teil ist, solange es an ist. Jeder Schalter gilt sofort, und told erfährt davon. */
function switches(told) {
  const box = el('.col.switches');
  const row = ([k, needs, sym, name, why]) => el(needs ? 'button.switch.part' : 'button.switch', { role: 'switch', 'aria-checked': String(uses(k)), 'data-act': k, onclick: () => flip(() => use(k, !uses(k))) }, icon(sym), el('span.grow', {}, el(needs ? 'span' : 'b', {}, name), el('small.small.soft', {}, why)), el('i.knob'));
  const fill = () => {
    const on = box.contains(document.activeElement) ? document.activeElement.dataset.act : null;
    box.replaceChildren(...FEATURES.filter(([, needs]) => !needs).map((f) => el('.card', {}, row(f), uses(f[0]) && partsOf(f[0]).map(row))), ...(off().length ? [el('button.btn.line', { 'data-act': 'all', onclick: () => flip(useAll) }, T`Alles einschalten`)] : []));
    if (on) (box.querySelector(`[data-act="${on}"]`) ?? box.querySelector('.switch'))?.focus({ preventScroll: true });
  };
  const flip = (f) => {
    const cards = uses('QUICK'); f();
    if (!uses('SHOPPING')) maybe = maybe.filter((g) => g.kind !== 'buy');
    if (uses('QUICK') !== cards) quick.switched();
    // Was immer da sein soll und fehlt, kommt gleich auf die Liste.
    if (homeId()) change(() => {}); else render();
    stove.bar(); fill(); told();
  };
  fill(); return box;
}
/** Eines von wenigen, nebeneinander. */
const segments = (label, options, value, set) => el('.tabs.few', { role: 'group', 'aria-label': label }, options.map(([k, n]) => el('button', { 'aria-pressed': String(k === value), onclick: (e) => { for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); set(k); } }, n)));
/** Hell oder dunkel, Farbe, Kontrast und Animationen. Alles gilt sofort und nur auf diesem Gerät. */
function lookParts() {
  const now = look(), name = el('h3', { role: 'status' });
  // Beim stärksten Kontrast sind alle Farben fast schwarz oder weiss: Hier bleiben sie, wie sie heissen.
  const dots = el('.swatches', { role: 'group', 'aria-label': T`Farbe` }, TINTS.map(([k, n]) => el('button', { 'aria-label': n, 'data-tint': k, onclick: () => spreads(() => { setLook({ tint: k }); fill(); }) }, icon('check'))));
  const fill = () => {
    const { tint } = look(); name.textContent = T`Farbe: ${TINTS.find(([k]) => k === tint)[1]}`;
    for (const b of dots.children) { const c = colours(isDark(), b.dataset.tint); b.style.backgroundColor = c['--main']; b.style.color = c['--on-main']; b.setAttribute('aria-pressed', String(b.dataset.tint === tint)); }
  };
  fill();
  return [segments(T`Hell oder dunkel`, SHADES, now.shade, (k) => spreads(() => { setLook({ shade: k }); fill(); })), name, dots, el('h3', {}, T`Kontrast`), segments(T`Kontrast`, CONTRASTS, now.contrast, (k) => { setLook({ contrast: k }); fill(); })];
}
/** Wie lebhaft sich die Seite bewegt. */
function motionParts() {
  const sample = sampleText();
  const playful = el('button.switch', { role: 'switch', 'aria-checked': String(isPlayful()), onclick: () => { setPlayful(!isPlayful()); playful.setAttribute('aria-checked', String(isPlayful())); sparks(playful.querySelector('i')); } }, el('span.grow', {}, el('b', {}, T`Verspielte Animationen`), el('small.small.soft', {}, T`Lebensmittel fliegen an ihren Platz, Zahlen rollen, und beim Warten schwenkt eine kleine Pfanne.`)), el('i.knob'));
  // Ohne Animationen gibt es daran nichts zu wählen.
  const extra = el('.card', {}, playful), mind = () => { extra.hidden = !speed()[2]; }; mind();
  return [choice(T`Animationen`, speed()[0], SPEEDS.map(([k, n]) => [k, n]), (k) => { setSpeed(k); applyPlay(); slide(sample, 0, 16, 250); mind(); }), extra, sample];
}
const sampleText = () => el('p.sample.soft.small', {}, isCalm() ? T`Auf diesem Gerät ist «Bewegung reduzieren» eingeschaltet, deshalb sind die Animationen aus, bis du hier etwas wählst.` : T`Aussehen und Tempo gelten nur für dieses Gerät.`);

// ---------------------------------------------------------------- Anleitung

/** Ob jemand hier noch keinen Haushalt hatte und die Anleitung nicht kennt. */
const newcomer = () => !homeId() && !db.get('guide');
/** Beim allerersten Start. Wer den Haushalt angelegt hat, wählt auch, wie dort gegessen wird, und lädt danach die anderen ein. */
function firstGuide(how = db.get('first')) {
  db.set('first', how); const id = homeId(), made = how === 'made';
  openGuide('FIRST', { without: made ? [] : ['you'], extra: { welcome: () => [languageChoice(), landChoice()], you: eatingChoices }, closed: (skipped) => {
    if (made && !store.load(id).diet) change((d) => { d.diet = homeDiet(d)[0]; });
    if (waitingCode()) return; if (made) return peopleSheet(id); people.askWho(homeId());
    if (skipped) toast(T`Die Anleitung findest du jederzeit in den Einstellungen.`);
  } });
}
function eatingChoices() {
  const d = store.load(homeId()), eats = el('.chips', { role: 'group', 'aria-label': T`Ernährung` }, diets().map(([k, n]) => el('button', { 'aria-pressed': String(k === homeDiet(d)[0]), onclick: (e) => { setDiet(k); for (const b of eats.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, n)));
  // Ohne «Kochen» geht es nur darum, was die App vorschlägt.
  return [el('b', {}, T`Ernährung`), eats, uses('COOK') && counter(T`Personen`, d.size || null, 1, (n) => changeWeek((x) => { x.size = n; }))];
}

/** Personen und Einladungen, oder warum es hier gerade keine gibt. */
function peopleSheet(id) {
  const h = store.one(id); if (!h) return closeSheet();
  if (sync.isShared(id) && !stopped(id)) return people.peopleSheet(id);
  const shared = sync.isShared(id), gone = status[id] === 'GONE', owned = sync.wasOwner(id);
  const again = async () => {
    const name = people.myName(id) || T`Ich`; if (!db.get('myName')) db.set('myName', name);
    // Zum ersten Mal geteilt beginnt er mit niemandem. Nach einem verlorenen Zugang bleibt, wer da war: Sie erkennen sich wieder.
    if (await online(async () => { if (shared) await sync.forget(id); else store.alone(id); await sync.share(id, name); await people.shared(id, name); return true; })) { delete status[id]; render(); syncHome(id); peopleSheet(id); }
  };
  sheet(h.name, !shared && scene('house'),
    el('p', {}, !shared ? T`Dieser Haushalt ist nur auf diesem Gerät.` : gone ? T`Dein Zugang ist abgelaufen, deshalb wird dieser Haushalt nicht mehr abgeglichen. Was auf diesem Gerät ist, bleibt erhalten.` : T`Du hast keinen Zugriff mehr auf diesen Haushalt. Er wurde online gelöscht, oder du wurdest entfernt. Was auf diesem Gerät ist, bleibt dir.`),
    (!shared || (gone && owned !== false)) && el('button.btn', { onclick: again }, shared ? T`Neu teilen` : T`Teilen`),
    shared && el('button.btn.tint', { onclick: () => joinSheet('', T`Wieder beitreten`) }, T`Mit neuem Code wieder beitreten`),
    shared && !gone && el('button.btn.text', { onclick: () => { delete status[id]; closeSheet(); render(); syncHome(id); } }, T`Nochmals versuchen`),
    el('button.btn.danger', { onclick: () => confirmSheet(T`«${h.name}» löschen?`, T`Die Kopie auf diesem Gerät wird gelöscht.`, T`Löschen`, async () => { if (await online(async () => { await sync.forget(id); return true; })) removeHere(id); }) }, T`Von diesem Gerät löschen`), lookButton(id));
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
try { const p = db.get('place'), ago = Date.now() - p.at; if (ago > -60000 && ago < 3600000 && p.home === homeId() && areas().some(([k]) => k === p.tab) && cookPages().some(([k]) => k === p.page)) { tab = p.tab; cookPage = p.page; shopPage = p.shop === 'money' ? 'money' : 'list'; tops = p.tops ?? {}; typed = p.typed ?? {}; Object.assign(find, p.find); } } catch { /* nichts gemerkt */ }
// Ginge beim Zeichnen etwas schief, soll der nächste Start woanders beginnen.
db.del('place');
const rememberPlace = () => { if (homeId() && drawn) try { db.set('place', { at: Date.now(), home: homeId(), tab, page: cookPage, shop: shopPage, tops: { ...tops, [pageName()]: scrollY }, typed, find }); } catch { /* dann eben nicht */ } };
addEventListener('pagehide', rememberPlace);
// Die Stelle merkt sich die App selbst. Der Browser stellte sonst eine her, die zu einer anderen Seite gehört.
history.scrollRestoration = 'manual';
render(); scrollTo(0, tops[pageName()] ?? 0); if (tab === 'week') whoIsThere(); stove.setup(forCooking);
// Danach noch einmal zeichnen: Erst mit dem Wörterbuch lassen sich alte, kaputte Einträge lesen.
// Und dann ist auch an der Reihe, was die Routinen inzwischen vom Vorrat nehmen.
setTimeout(() => loadFood().then(() => {
  whenFree(() => { if (homeId() && !$('sheet').open) render(); }); quick.begin(); if (homeId() && alone(homeId())) whenFree(followClock); catchUp();
  // Ändert jetzt jemand den Vorrat, folgt die Einkaufsliste den geplanten Gerichten sofort.
  if (homeId() && needsBook(store.load(homeId()))) loadBook().then((b) => { book ??= b; }, () => {});
}), 600);
/** Was jemand beim Kochen als leer antippte, bevor die Seite zuging. Zuerst kommt, was die anderen inzwischen geändert haben: Vielleicht ist es längst wieder da. */
async function catchUp() { if (stove.owes() && homeId()) await syncHome(homeId()); if (homeId()) whenFree(stove.catchUp); }
/** Eine Einladung geht vor: Die Anleitung kommt dann beim nächsten Start. */
function waitingCode() { const c = homeId() && linkedCode(); if (c) joinSheet(showCode(c)); return !!c; }
// Wer gerade etwas tat, als eine neue Version kam, bekommt die Anleitung erst beim nächsten Start.
const later = keep.getItem('later'); keep.removeItem('later');
if (homeId() && due() === 'FIRST') firstGuide();
else if (!waitingCode() && homeId()) {
  const draft = db.get('draft');
  if (due() && !later) openGuide('UPDATE'); else if (draft && draftOf(draft.recipe)) ownSheet(draft.recipe, undefined, typeof draft.note === 'string' ? draft.note : null);
}
tick(); bell.seen();
setInterval(tick, 20000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') { if (homeId() && !$('sheet').open) render(); quick.awake(); stove.tidy(); tick(); bell.seen(); return; }
  if (!homeId()) return;
  // Das iPhone räumt die Seite im Hintergrund vielleicht weg, ohne noch etwas zu sagen: Bis dahin muss alles geschrieben sein.
  rememberPlace(); stove.putAway(); followWeek(true); clearTimeout(soonTimer); syncHome(homeId());
});
addEventListener('online', tick);
addEventListener('hashchange', () => { const c = linkedCode(); if (!c) return; if (!homeId()) return render(); if (due() === 'FIRST' && guideOpen()) return; guideAside(); waitingCode(); });
// Ein zweiter Tab hat etwas geändert. Was nur er sich merkt, geht diesen nichts an.
addEventListener('storage', (e) => { if (!/\.(place|draft|quickDraft|quick\..*)$/.test(e.key ?? '')) whenFree(render); });
