// Seiten nebeneinander: antippen, wischen oder mit den Pfeiltasten wechseln.
// Es steht immer nur eine da. Beim Wischen kommt die Nachbarin dazu und bleibt am Finger.
import { el } from './dom.js';
import { move, speed } from './motion.js';

let held = 0, missed = null;
/** Ob gerade ein Finger wischt. Neu gezeichnet wird dann erst danach, sonst verschwände die Seite unter dem Finger; dafür ist later da. */
export function swiping(later) {
  if (held && performance.now() - held > 5000) held = 0; // Kam das Ende nie an, soll nicht alles stehen bleiben.
  if (held) missed = later;
  return held > 0;
}

// Wird ein Knopf ersetzt, während jemand darauf tippt, vergisst der Browser den Tipp.
let finger = false, lifted; const waiting = new Set();
const lift = (ms) => { clearTimeout(lifted); lifted = setTimeout(() => { finger = false; const all = [...waiting]; waiting.clear(); if (all.length) shift(() => { for (const f of all) f(); }); }, ms); };
// Der Klick kommt kurz nach dem Loslassen, manchmal auch keiner. Kommt das Ende nie an, geht es nach fünf Sekunden weiter.
addEventListener('pointerdown', () => { finger = true; lift(5000); }, true);
for (const e of ['pointerup', 'pointercancel']) addEventListener(e, () => lift(300), true);
addEventListener('click', () => lift(0), true);
/** Für alles, was sich im Hintergrund ergibt und neu zeichnet: gleich, oder sobald der Finger weg ist. */
export function whenFree(f) { if (finger) waiting.add(f); else shift(f); }

// Rückt etwas nach, kurz bevor der Finger ankommt, gilt der Tipp dem, was dort eben noch lag. So schnell sieht niemand, dass da jetzt etwas anderes steht, und in der Einkaufsliste wäre das Falsche abgehakt.
const SEEN = 300;
let seen = [], meant = null, tapped = 0;
const BUTTONS = 'button, a, summary', label = (b) => b.getAttribute('aria-label') ?? b.textContent;
/** Die Knöpfe eines Eintrags ohne die der Einträge darin, bei einem leeren Schlüssel die, die zu keinem gehören. Eine Kachel ist selbst ihr Knopf. */
const buttonsOf = (key) => { const root = document.querySelector(key ? `#main [data-key="${CSS.escape(key)}"]` : '#main'); return [root?.matches(BUTTONS) && root, ...root?.querySelectorAll(BUTTONS) ?? []].filter((b) => b && (b.closest('[data-key]')?.dataset.key ?? '') === key); };
function shift(f) {
  const count = {}, was = [...document.querySelectorAll('#main :is(button, a, summary)')].map((b) => { const key = b.closest('[data-key]')?.dataset.key ?? '', n = count[key] = (count[key] ?? -1) + 1; return { key, n, label: label(b), r: b.getBoundingClientRect() }; });
  f();
  const at = performance.now(); seen = [...seen.filter((s) => at - s.at < SEEN), { at, was, y: scrollY }];
}
addEventListener('pointerdown', (e) => {
  meant = null; tapped = 0; seen = seen.filter((s) => performance.now() - s.at < SEEN);
  // Was über der Seite liegt, bleibt, wo es ist.
  if (!seen.length || e.button || !e.isPrimary || !e.target.closest?.('#main') || e.target.closest('.sides')) return;
  const mean = (b) => { meant = { b, x: e.clientX, y: e.clientY, at: e.timeStamp }; };
  // Wer dazwischen gerollt hat, sieht, was jetzt da steht, auch wenn es noch gleitet.
  if (scrollY !== seen[0].y) { const b = e.target.closest(BUTTONS); return void (b && mean(b)); }
  const o = seen[0].was.find(({ r }) => e.clientX >= r.left && e.clientX < r.right && e.clientY >= r.top && e.clientY < r.bottom); if (!o) return;
  const all = buttonsOf(o.key); mean(all.find((x) => label(x) === o.label) ?? (o.key ? all[o.n] : null));
}, true);
addEventListener('pointercancel', () => { meant = null; }, true);
// Was jemand selbst tippt oder auswählt, ändert die Seite auch: Wer gleich danach das Gefundene antippt, meint nicht mehr, was davor dort lag.
for (const e of ['input', 'change', 'keydown']) addEventListener(e, () => { seen = []; }, true);
// Der Knopf gleitet vielleicht noch, und dann käme vom Browser gar kein Klick. Darum löst ihn das Loslassen selbst aus, und kommt doch noch einer, gilt der nicht mehr.
addEventListener('pointerup', (e) => {
  if (!meant) return; const { b, x, y, at } = meant; meant = null;
  if (e.timeStamp - at < 400 && Math.hypot(e.clientX - x, e.clientY - y) < 10) { tapped = performance.now(); b?.click(); }
}, true);
addEventListener('click', (e) => { seen = []; if (tapped && e.isTrusted && e.detail) { if (performance.now() - tapped < 700) { e.preventDefault(); e.stopImmediatePropagation(); } tapped = 0; } }, true);

// Wer schnell zweimal tippt, meint beide Male dasselbe. Steht nach dem ersten Tipp dort etwas anderes, «Abziehen» statt «Rückgängig» oder was eben noch unter dem Dialog lag, hat das noch niemand gesehen, und der zweite gilt nicht mehr.
const TWICE = 350, NEAR = 20; let before = null, byFinger = false;
// Rechnet die Seite nach dem ersten Tipp noch, sieht so lange niemand, was er bewirkt hat, und der zweite kommt vielleicht erst danach an: Die Zeit zählt von da an. Der Zeitstempel eines Ereignisses geht nach derselben Uhr wie der eines Tipps.
const settled = new MessageChannel(); settled.port1.onmessage = () => { if (before) before.at = Math.max(before.at, new Event('now').timeStamp - 50); };
addEventListener('pointerdown', (e) => { byFinger = e.pointerType === 'touch'; }, true);
addEventListener('click', (e) => {
  // Von der Tastatur und von Vorlesehilfen kommt nie ein Tipp zu viel.
  if (!e.isTrusted || !e.detail) return;
  const b = e.target.closest?.(BUTTONS), root = e.target.closest?.('dialog, #main'), beside = e.target === root;
  const was = before, now = before = { at: e.timeStamp, x: e.clientX, y: e.clientY, what: [root?.id, root?.id === 'sheet' && root.getAttribute('aria-label'), b ? label(b) : beside].join('|') };
  settled.port2.postMessage(0);
  // Bei der Maus weiss der Browser selbst, was ein Doppelklick ist.
  if (!was || !(b || beside) || now.what === was.what || !(byFinger ? now.at - was.at < TWICE : e.detail > 1) || Math.hypot(now.x - was.x, now.y - was.y) > NEAR) return;
  now.what = was.what; e.preventDefault(); e.stopImmediatePropagation();
}, true);

/** So lange liegt der Finger, bis es kein Tipp mehr ist, und so weit darf er dabei wandern. Android meldet sich nach 500 ms selbst (contextmenu). */
const HOLD = 450, WOBBLE = 10;
/** Länger drücken tut etwas anderes als antippen. Mit der rechten Maustaste, der Menütaste und Vorlesehilfen geht es auch. */
export function holdable(b, hold) {
  let press = null, held = false;
  // Rückte gerade etwas nach, gilt auch das dem, was dort eben noch lag.
  const stop = () => { clearTimeout(press?.timer); press = null; }, fire = () => { stop(); held = true; const m = meant?.b; meant = null; if (m && m !== b && m.matches('.hold')) m.dispatchEvent(new MouseEvent('contextmenu', { cancelable: true })); else hold(); };
  b.classList.add('hold');
  b.addEventListener('pointerdown', (e) => { stop(); held = false; if (e.isPrimary && !e.button) press = { x: e.clientX, y: e.clientY, timer: setTimeout(fire, HOLD) }; });
  b.addEventListener('pointermove', (e) => { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > WOBBLE) stop(); });
  // Der Klick zum Halten kommt gleich danach oder gar nicht. Was später kommt, ist ein neuer.
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => { stop(); if (held) setTimeout(() => { held = false; }, 400); });
  b.addEventListener('contextmenu', (e) => { e.preventDefault(); if (!held) fire(); });
  b.addEventListener('click', (e) => { if (held) { held = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  return b;
}

/** So weit muss der Finger, bis klar ist, dass er wischt und nicht rollt, so viel Luft ist zwischen zwei Seiten, und so breit ist der Rand, der dem Browser gehört. */
const SLOP = 8, GAP = 24, EDGE = 24;

/**
 * Baut die Reiter und die offene Seite.
 * names: [[Schlüssel, Name], …], at: der Schlüssel der offenen. view(k) baut den Inhalt einer Seite, top(k) sagt, wie weit
 * hinuntergerollt sie nach dem Wechsel dasteht, go(k, swiped) wechselt.
 */
/** Wie hoch die Reihe mit den Seiten ist: Darunter bleibt stehen, was auf einer Seite beim Scrollen stehen bleibt. */
const high = new ResizeObserver(([e]) => { if (e.target.isConnected) document.documentElement.style.setProperty('--sides', e.target.offsetHeight + 8 + 'px'); });
export function sidePages(label, names, at, { view, top, go }) {
  const i = names.findIndex(([k]) => k === at), last = names.length - 1;
  const mark = el('i', { 'aria-hidden': 'true' }), put = (p) => { mark.style.transform = `translateX(${p * 100}%)`; };
  mark.style.width = `calc((100% - 8px) / ${names.length})`; put(i);
  const tabs = el('.tabs.sides', { role: 'tablist', 'aria-label': label, onkeydown: (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last }[e.key];
    if (to === undefined || !names[to]) return;
    e.preventDefault(); go(names[to][0]);
  } }, mark, names.map(([k, name], j) => el('button', { role: 'tab', id: 'side-' + k, 'data-page': k, 'aria-selected': String(j === i), tabIndex: j === i ? 0 : -1, onclick: () => { if (!held) go(k); } }, name)));
  high.disconnect(); high.observe(tabs);
  const area = el('.side', {}, el('.col', { role: 'tabpanel', 'aria-labelledby': 'side-' + at }, view(at)));

  const beside = new Map(); let from = null, x = 0, width = 0;
  /** Stellt die Nachbarin so hin, wie sie nach dem Wechsel stehen wird. */
  const invite = (j) => {
    if (!names[j] || beside.has(j)) return;
    const e = el('.col.beside', { inert: true, 'aria-hidden': 'true' }, view(names[j][0]));
    e.style.left = (j - i) * width + 'px'; e.style.top = scrollY - top(names[j][0]) + 'px';
    beside.set(j, e); area.append(e);
  };
  const pull = (dx) => {
    held = performance.now();
    const free = names[dx < 0 ? i + 1 : i - 1]; x = free ? Math.max(-width, Math.min(width, dx)) : dx / 4;
    if (dx) invite(dx < 0 ? i + 1 : i - 1);
    area.style.transform = `translateX(${x}px)`; if (free) put(i - x / width);
  };
  const settle = (to) => {
    const goal = (i - to) * width, way = Math.abs(goal - x) / width, a = move(area, [{ transform: `translateX(${x}px)` }, { transform: `translateX(${goal}px)` }], 120 + 160 * way, { fill: 'forwards' });
    move(mark, [{ transform: mark.style.transform }, { transform: `translateX(${to * 100}%)` }], 120 + 160 * way);
    put(to);
    let over = false;
    const done = () => {
      if (over) return; over = true;
      a?.cancel(); area.style.transform = ''; for (const e of beside.values()) e.remove(); beside.clear();
      held = 0; const later = missed; missed = null;
      if (to !== i) go(names[to][0], true);
      // Wer wechselt, zeichnet die Seite ohnehin neu.
      if (to === i) later?.();
    };
    // Im Hintergrund stehen Animationen still; die Seite soll trotzdem nie hängen bleiben.
    if (a) { a.finished.then(done, done); setTimeout(done, 1000); } else done();
  };
  const touch = (e) => [...e.changedTouches].find((t) => t.identifier === from?.id);
  area.addEventListener('touchstart', (e) => {
    // Ein zweiter Finger will vergrössern. Im Textfeld verschiebt der Finger die Schreibmarke, und was selbst seitwärts rollt, tut das auch hier.
    if (e.touches.length > 1) { if (from?.on) settle(i); from = null; return; }
    if (held || e.target.closest('input, textarea, .slides')) return;
    const t = e.changedTouches[0];
    // Vom linken Rand her geht es im Browser zurück.
    if (t.clientX < EDGE) return;
    from = { id: t.identifier, x: t.clientX, y: t.clientY, was: t.clientX, at: e.timeStamp, fast: 0, on: false };
  }, { passive: true });
  area.addEventListener('touchmove', (e) => {
    const t = from && touch(e); if (!t) return;
    // Auch wenn der zweite Finger neben der Seite liegt.
    if (e.touches.length > 1) { if (from.on) settle(i); from = null; return; }
    if (!from.on) {
      const dx = t.clientX - from.x, dy = t.clientY - from.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < SLOP) return;
      if (Math.abs(dx) < 1.2 * Math.abs(dy) || !e.cancelable) { from = null; return; }
      from.on = true; from.x = t.clientX - Math.sign(dx); width = area.clientWidth + GAP;
    }
    if (e.cancelable) e.preventDefault();
    const time = Math.max(1, e.timeStamp - from.at); from.fast = 0.6 * from.fast + (0.4 * (t.clientX - from.was)) / time; from.was = t.clientX; from.at = e.timeStamp;
    pull(t.clientX - from.x);
  }, { passive: false });
  const release = (e) => {
    if (!from || !touch(e)) return;
    const { on, fast, at: when } = from; from = null; if (!on) return;
    // Es zählt, wie weit die Seite ist, oder ein kurzer Schwung. Wer vor dem Loslassen innehält, hat keinen.
    const swing = e.timeStamp - when < 80 && Math.abs(fast) > 0.3 && Math.sign(fast) === Math.sign(x) && Math.abs(x) > 16;
    const to = e.type === 'touchend' && (Math.abs(x) > 0.4 * width || swing) ? i - Math.sign(x) : i;
    settle(names[to] ? to : i);
  };
  area.addEventListener('touchend', release); area.addEventListener('touchcancel', release);
  return [tabs, area];
}
/** Lässt die Markierung vom alten Reiter zum neuen gleiten. */
export function glideMark(tabs, from) {
  const mark = tabs?.querySelector('i'); if (mark && speed()[2]) move(mark, [{ transform: `translateX(${from * 100}%)` }, { transform: mark.style.transform }], 220);
}
