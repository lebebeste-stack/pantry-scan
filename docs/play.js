// Verspielte Animationen (wie Playful.kt der App): Lebensmittel fliegen an ihren Platz, Funken, Wölkchen, rollende Zahlen. Alles nur Schmuck.
// Regeln: Was ein Tipp tut, ist getan, bevor sich etwas bewegt. Nichts nimmt einen Tipp weg, und nichts läuft ohne Ende, ausser solange wirklich gewartet wird.
// Bewegt werden nur transform und opacity. Ohne den Schalter unter «App» oder ohne Animationen passiert hier nichts.
import { el, icon, whenWrong } from './dom.js';
import { db, parseAmount } from './core.js';
import { move, speed } from './motion.js';
import { foodSign, mealSign } from './signs.js';

/** Der Schalter. Er gehört zum Gerät, nicht zum Haushalt. */
export const isPlayful = () => db.get('play', true) !== false;
export const plays = () => isPlayful() && speed()[2] > 0;
/** Sagt app.css, ob gespielt wird. Nach jeder Wahl in den Einstellungen und wenn das Gerät weniger Bewegung verlangt. */
export const applyPlay = () => document.documentElement.toggleAttribute('data-plays', plays());
export const setPlayful = (on) => { db.set('play', on); applyPlay(); };
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', () => setTimeout(applyPlay));
applyPlay();

// ---------------------------------------------------------------- worauf jemand tippte

let last = null;
/** Wovon etwas losfliegt: das Bild in der Zeile, sonst der Knopf. Gemerkt vor dem Tipp, denn danach ist die Zeile vielleicht weg. */
addEventListener('click', (e) => {
  last = null; const b = plays() && e.target.closest?.('button, summary'); if (!b || b.closest('#toast, #tabs')) return;
  const pic = b.querySelector('.sign') ?? b.closest('.row, .tile, .need, .used, li, .quick')?.querySelector('.sign'), at = (pic?.offsetParent ? pic : b).getBoundingClientRect();
  if (at.width) last = { at, time: performance.now() };
}, true);
/** Wo eben jemand tippte, sonst null. Was ein anderes Gerät oder die Uhr ändert, fliegt nicht. */
export const tapped = () => (last && performance.now() - last.time < 900 ? last.at : null);

// ---------------------------------------------------------------- Bühne

/** So viele Teile sind höchstens zugleich unterwegs. Wer schneller tippt, sieht weniger davon. */
const MOST = 90; let parts = 0;
/** Über der Seite und über einem offenen Blatt. Darunter wäre ein offener Dialog. */
const stage = () => { const root = [...document.querySelectorAll('dialog[open]')].at(-1) ?? document.body; return root.querySelector(':scope > .stage') ?? root.appendChild(el('.stage', { 'aria-hidden': 'true' })); };
/** Setzt e mit der Mitte auf x, y und bewegt es. Danach ist es wieder weg. */
function act(e, x, y, frames, ms, more = {}, then = null) {
  if (!plays() || parts >= MOST) { then?.(); return; }
  parts++; e.style.left = x + 'px'; e.style.top = y + 'px'; stage().append(e);
  const a = move(e, frames, ms, { fill: 'both', ...more }), end = () => { parts--; e.remove(); then?.(); };
  if (a) a.finished.then(end, end); else end();
}
const middle = (r) => [r.left + r.width / 2, r.top + r.height / 2];
const rect = (x) => (x instanceof Element ? x.getBoundingClientRect() : x);
const isSeen = (r) => !!r && r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
const near = 'translate(-50%, -50%)', to = (x, y, more = '') => `${near} translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) ${more}`;

/** Funken rund um x (ein Element oder wo es liegt). */
export function sparks(x, { many = 14, reach = 46, start = 10, wait = 0 } = {}) {
  const r = plays() && rect(x); if (!isSeen(r)) return; const [cx, cy] = middle(r), first = Math.random() * 6;
  for (let i = 0; i < many; i++) {
    const a = first + (i / many) * Math.PI * 2, far = reach * (0.7 + Math.random() * 0.5), dx = Math.cos(a), dy = Math.sin(a), turn = Math.random() * 180 - 90;
    act(el(`i.spark.c${i % 5}${i % 2 ? '.star' : ''}`), cx, cy, [{ transform: to(dx * start, dy * start, 'scale(.2)'), opacity: 1 }, { transform: to(dx * far * 0.8, dy * far * 0.8, `scale(1) rotate(${turn / 2}deg)`), opacity: 1, offset: 0.5 }, { transform: to(dx * far, dy * far + 8, `scale(0) rotate(${turn}deg)`), opacity: 0.6 }], 560 + Math.random() * 160, { delay: wait, easing: 'cubic-bezier(.1, .7, .4, 1)' });
  }
}
/** Etwas verpufft in einem Wölkchen, dort wo es lag. */
export function poof(at, wait = 0) {
  if (!plays() || !isSeen(at)) return; const w = Math.min(at.width, 120), x = at.left + Math.min(at.width, 170) / 2, y = at.top + at.height / 2;
  for (let i = 0; i < 6; i++) { const dx = (i / 5 - 0.5) * w, up = -8 - Math.random() * 16; act(el('i.puff'), x + dx * 0.6, y + (Math.random() - 0.5) * 14, [{ transform: to(0, 0, 'scale(.3)'), opacity: 0.75 }, { transform: to(dx * 0.4, up, 'scale(1.25)'), opacity: 0 }], 460 + i * 25, { delay: wait, easing: 'ease-out' }); }
}
/** Wo diese Zeilen liegen (data-key), bevor sie verschwinden. */
export const spots = (keys) => (plays() ? keys.map((k) => document.querySelector(`main [data-key="${CSS.escape(k)}"]`)?.getBoundingClientRect()).filter(isSeen).slice(0, 6) : []);

const flyer = (name, dish = false) => el('.flyer', {}, dish ? mealSign(name) : foodSign(name, parseAmount(name).name));
/** Fliegt im Bogen von from nach to. landed: was danach am Ziel geschieht. */
export function fly(name, from, goal, { wait = 0, dish = false, landed = null } = {}) {
  const a = rect(from), b = rect(goal); if (!plays() || !isSeen(a) || !isSeen(b)) return false;
  const [x, y] = middle(a), [gx, gy] = middle(b), dx = gx - x, dy = gy - y, high = Math.min(140, 40 + Math.hypot(dx, dy) * 0.25), side = dx < 0 ? -1 : 1, frames = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10, up = 4 * high * t * (1 - t); frames.push({ transform: to(dx * t, dy * t - up, `rotate(${(side * 24 * Math.sin(t * Math.PI)).toFixed(1)}deg) scale(${(t < 0.2 ? 0.7 + t * 2 : 1.1 - (t - 0.2) * 0.85).toFixed(2)})`), opacity: t > 0.92 ? 0.6 : 1 }); }
  act(flyer(name, dish), x, y, frames, Math.min(760, 480 + Math.hypot(dx, dy) * 0.35), { delay: wait, fill: 'both', easing: 'cubic-bezier(.45, .05, .6, 1)' }, landed); return true;
}
/** Ein Salto über der Stelle, wo der Weg zum Ziel nicht zu sehen ist: in einem offenen Blatt. */
export function toss(name, from, { wait = 0, aside = 0 } = {}) {
  const r = rect(from); if (!plays() || !isSeen(r)) return; const [x, y] = middle(r);
  act(flyer(name), x, y, [{ transform: to(0, 0, 'scale(.6)'), opacity: 1, easing: 'cubic-bezier(.1, .6, .5, 1)' }, { transform: to(aside / 2, -78, 'rotate(180deg) scale(1.1)'), opacity: 1, offset: 0.48, easing: 'cubic-bezier(.5, 0, .9, .5)' }, { transform: to(aside, 0, 'rotate(360deg) scale(.5)'), opacity: 0.4 }], 720, { delay: wait }, () => sparks({ left: x + aside - 5, right: x + aside + 5, top: y - 5, bottom: y + 5, width: 10, height: 10 }, { many: 5, reach: 24 }));
}
/** Erscheint gross und fällt an seinen Platz. */
export function presents(name, goal, { dish = false, from = null, wait = 0 } = {}) {
  const b = rect(goal); if (!plays() || !isSeen(b)) return; const s = from && isSeen(rect(from)) ? middle(rect(from)) : [innerWidth / 2, Math.max(120, Math.min(innerHeight * 0.4, middle(b)[1] - 90))], [gx, gy] = middle(b), dx = gx - s[0], dy = gy - s[1];
  // Ein Gericht sieht unterwegs aus wie dort, wo es hinfällt.
  const there = dish && goal.matches?.('.sign') && goal.childElementCount ? el('.flyer', {}, goal.cloneNode(true)) : flyer(name, dish);
  act(there, ...s, [{ transform: to(0, 0, 'scale(.4)'), opacity: 0, easing: 'cubic-bezier(.2, 1.4, .4, 1)' }, { transform: to(0, 0, 'scale(1.9)'), opacity: 1, offset: 0.35 }, { transform: to(0, 0, 'scale(1.8)'), opacity: 1, offset: 0.55, easing: 'cubic-bezier(.5, 0, .7, 1)' }, { transform: to(dx, dy, 'scale(.7)'), opacity: 0.9 }], 900, { delay: wait }, () => sparks({ left: gx - 5, right: gx + 5, top: gy - 5, bottom: gy + 5, width: 10, height: 10 }, { many: 8, reach: 30 }));
}
/** Alles gekauft: Ein Einkaufswagen fährt davon. */
export function driveOff(names) {
  if (!plays()) return; const cart = el('.cart-off', {}, el('span', {}, names.slice(-3).map((n) => foodSign(n))), icon('cart')), y = innerHeight - 150;
  act(cart, 0, y, [{ transform: to(-70, 0) }, { transform: to(innerWidth * 0.42, 0, 'rotate(-3deg)'), offset: 0.42, easing: 'ease-in-out' }, { transform: to(innerWidth * 0.46, 0, 'rotate(0deg)'), offset: 0.58, easing: 'cubic-bezier(.6, 0, .9, .6)' }, { transform: to(innerWidth + 90, 0, 'rotate(-8deg)') }], 1900, { easing: 'cubic-bezier(.2, .7, .4, 1)' });
}

// ---------------------------------------------------------------- einzelne Dinge

/** Wie sich die Symbole unten freuen, jedes auf seine Art. */
const GREETS = {
  pantry: [{ transform: 'perspective(90px) rotateY(0deg)' }, { transform: 'perspective(90px) rotateY(-42deg)' }, { transform: 'perspective(90px) rotateY(10deg)' }, { transform: 'none' }],
  cook: [{ transform: 'none' }, { transform: 'translateY(-7px) rotate(-14deg)' }, { transform: 'translateY(0) rotate(8deg)' }, { transform: 'translateY(-2px)' }, { transform: 'none' }],
  shopping: [{ transform: 'none' }, { transform: 'translateX(-4px) rotate(6deg)' }, { transform: 'translateX(8px) rotate(-9deg)' }, { transform: 'none' }],
  week: [{ transform: 'perspective(80px) rotateX(0deg)' }, { transform: 'perspective(80px) rotateX(-68deg)' }, { transform: 'perspective(80px) rotateX(14deg)' }, { transform: 'none' }],
};
export const tabIcon = (k) => document.querySelector(`#tabs [data-tab="${k}"] i`);
export const greet = (k, wait = 0) => { if (plays()) move(tabIcon(k)?.querySelector('svg'), GREETS[k], 520, { easing: 'ease-in-out', delay: wait }); };
/** Kommt neu in den Vorrat oder auf die Liste: Es fliegt von dort, wo jemand tippte, zum Symbol unten. In einem offenen Blatt macht es einen Salto. */
export function arrives(k, names, wait = 0) {
  const from = plays() && tapped(); if (!from || !names.length) return false; const some = names.slice(0, 6), open = document.querySelector('dialog[open]');
  if (open) { some.slice(0, 5).forEach((n, i) => toss(n, from, { wait: wait + i * 70, aside: (i - (Math.min(some.length, 5) - 1) / 2) * 26 })); return true; }
  return some.map((n, i) => fly(n, from, tabIcon(k), { wait: wait + i * 80, landed: () => { if (!i || i === some.length - 1) greet(k); } })).some(Boolean);
}
/** Ein Feld, in dem etwas Falsches steht, schüttelt den Kopf. */
export const shake = (e, by = 6) => { if (plays()) move(e, [0, -by, by * 0.8, -by * 0.5, by * 0.3, 0].map((x) => ({ transform: `translateX(${x}px)` })), 380, { easing: 'ease-in-out' }); };
whenWrong(shake);
/** Führt update aus. Texte unter sel, die danach anders lauten, rollen herein: nach oben, wenn es mehr wurde. */
export function roll(root, sel, update, more = true) {
  const texts = () => [...root.querySelectorAll(sel)], was = plays() ? texts().map((e) => e.textContent) : null, r = update(); if (!was) return r;
  const now = texts(); if (now.length === was.length) now.forEach((e, i) => { if (e.textContent !== was[i]) move(e, [{ transform: `translateY(${more ? 70 : -70}%)`, opacity: 0 }, { transform: `translateY(${more ? -8 : 8}%)`, opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], 280); });
  return r;
}
/** Kacheln eines eben geöffneten Regals fallen eine nach der anderen herein. */
export const dropIn = (tiles) => { if (plays()) [...tiles].slice(0, 24).forEach((e, i) => move(e, [{ transform: 'translateY(-14px) scale(.86)', opacity: 0 }, { transform: 'translateY(2px) scale(1.03)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], 260, { delay: i * 28, fill: 'backwards' })); };
/** Etwas hüpft und sprüht Funken. */
export const cheer = (e) => { if (!plays() || !e) return; move(e, [{ transform: 'none' }, { transform: 'translateY(-10px) scale(1.12) rotate(-6deg)' }, { transform: 'translateY(0) scale(.94, 1.04) rotate(3deg)' }, { transform: 'none' }], 460, { easing: 'ease-in-out' }); sparks(e); };
/** Unter dem Konfetti regnen die Zutaten des Gerichts. */
export const rain = (names) => { if (plays()) names.slice(0, 9).forEach((n, i) => { const x = innerWidth * (0.1 + 0.8 * ((i * 0.37 + 0.13) % 1)), turn = (i % 2 ? 1 : -1) * (120 + i * 22); act(flyer(n), x, -30, [{ transform: to(0, 0), opacity: 1 }, { transform: to((i % 3 - 1) * 26, innerHeight * 0.75, `rotate(${turn}deg)`), opacity: 1, offset: 0.8 }, { transform: to((i % 3 - 1) * 30, innerHeight + 40, `rotate(${turn * 1.2}deg)`), opacity: 0 }], 1500 + (i % 4) * 160, { delay: 120 + i * 70, easing: 'cubic-bezier(.4, .1, .8, .8)' }); }); };
let latest = null;
/** Neue Farben breiten sich im Kreis von dort aus, wo jemand tippte. Wo der Browser das nicht kann, wechseln sie einfach. */
export function spreads(update) {
  const at = tapped(); if (!at || !document.startViewTransition || document.querySelector('.stage > *')) return update();
  const [x, y] = middle(at), far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), root = document.documentElement; root.toggleAttribute('data-spreads', true);
  const t = latest = document.startViewTransition(update);
  t.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 520 * speed()[2], easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }), () => {});
  t.finished.catch(() => {}).then(() => { if (t === latest) root.toggleAttribute('data-spreads', false); });
}
/** Beim Warten schwenkt eine kleine Pfanne Gemüse. */
export const pan = () => el('.pan', { 'aria-hidden': 'true' }, el('i.c0'), el('i.c1'), el('i.c2'), el('b'));
