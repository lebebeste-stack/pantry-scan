// Animationen: kurz, nie im Weg. Jede Dauer wird mit dem gewählten Tempo malgenommen; 0 heisst aus.
import { db } from './core.js';
import { t as T } from './i18n.js';

export const SPEEDS = [['off', T`Aus`, 0], ['fast', T`Schnell`, 0.6], ['normal', T`Normal`, 1], ['slow', T`Langsam`, 1.6]];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
/** Verlangt das Gerät weniger Bewegung, ist es aus, bis hier jemand selbst wählt. */
export const isCalm = () => calm.matches && !db.get('motion');
export const speed = () => SPEEDS.find(([k]) => k === (db.get('motion') ?? (calm.matches ? 'off' : 'normal'))) ?? SPEEDS[2];
const factor = () => speed()[2];
export function applySpeed() {
  document.documentElement.style.setProperty('--f', String(factor()));
  document.documentElement.toggleAttribute('data-still', !factor());
}
export function setSpeed(k) { db.set('motion', k); applySpeed(); }
calm.addEventListener?.('change', applySpeed);
applySpeed();

/** Bewegt ein Element; ohne Animationen passiert nichts. */
export function move(e, frames, ms, more = {}) {
  const f = factor();
  return f && e?.animate ? e.animate(frames, { duration: ms * f, easing: 'cubic-bezier(.2, 0, 0, 1)', ...more, delay: (more.delay ?? 0) * f }) : null;
}
export const bump = (e) => move(e, [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 280);
export const pop = (e) => move(e, [{ transform: 'scale(.8)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], 200);
export const slide = (e, x, y, ms = 220) => move(e, [{ transform: `translate(${x}px, ${y}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], ms);

/** Kurzes Konfetti aus der Mitte von e. Liegt in root, weil ein offener Dialog alles andere verdeckt. */
export function confetti(root, e) {
  if (!factor()) return;
  const r = e.getBoundingClientRect(), box = document.createElement('div');
  box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  root.append(box);
  const all = Array.from({ length: 36 }, (_, n) => {
    const p = document.createElement('i'), angle = Math.PI * (1 + Math.random()), far = 70 + Math.random() * 130, x = Math.cos(angle) * far, y = Math.sin(angle) * far, turn = Math.random() * 720 - 360;
    p.className = 'c' + (n % 5);
    p.style.left = r.left + r.width / 2 + 'px'; p.style.top = r.top + r.height / 2 + 'px';
    box.append(p);
    return move(p, [{ transform: 'translate(0, 0) scale(.4)', opacity: 1 }, { transform: `translate(${x}px, ${y}px) rotate(${turn / 2}deg)`, opacity: 1, offset: 0.35, easing: 'ease-in' }, { transform: `translate(${x * 1.25}px, ${y + 260}px) rotate(${turn}deg)`, opacity: 0 }], 1300 + Math.random() * 500, { easing: 'ease-out', fill: 'forwards' })?.finished;
  });
  Promise.allSettled(all).then(() => box.remove());
}

const keyed = (root) => new Map([...root.querySelectorAll('[data-key]')].map((e) => [e.dataset.key, e]));
const inView = (r) => r.height > 0 && r.bottom > 0 && r.top < innerHeight;
/** Führt update aus und lässt Zeilen mit data-key an ihren neuen Platz gleiten, Neues erscheinen und Entferntes verblassen. */
export function glide(root, update) {
  if (!factor()) return update();
  const before = new Map([...keyed(root)].map(([k, e]) => [k, { e, r: e.getBoundingClientRect(), on: e.dataset.on }]));
  update();
  const after = keyed(root), ticked = [];
  let ghosts = 0;
  for (const [k, e] of after) { const o = before.get(k); if (o && o.on !== e.dataset.on) ticked.push(e); }
  // Abgehaktes wird zuerst durchgestrichen und rutscht erst dann nach unten.
  const delay = ticked.some((e) => e.dataset.on === 'true') ? 200 : 0;
  for (const e of ticked) if (e.dataset.on === 'true') {
    move(e.querySelector('.box svg'), [{ transform: 'scale(0)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], 200);
    move(e.querySelector('[role=checkbox] > span'), [{ textDecorationColor: 'transparent' }, { textDecorationColor: 'currentColor' }], 200);
  }
  for (const [k, e] of after) {
    const o = before.get(k), r = e.getBoundingClientRect();
    if (o) {
      const x = o.r.left - r.left, y = o.r.top - r.top;
      if ((x || y) && o.r.height && (inView(r) || inView(o.r))) move(e, [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], 250, { delay, fill: 'backwards' });
    } else if (inView(r)) move(e, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 250);
  }
  for (const [k, { e, r }] of before) if (!after.has(k) && inView(r) && ghosts++ < 20) {
    const g = e.cloneNode(true);
    g.classList.add('ghost'); g.inert = true; g.setAttribute('aria-hidden', 'true');
    Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.append(g);
    const a = move(g, [{ opacity: 1 }, { opacity: 0 }], 250);
    const done = () => g.remove();
    if (a) a.finished.then(done, done); else done();
  }
}

/** Klappt <details> weich auf und zu. Ein Tipp mittendrin gilt sofort. */
export function foldable(details) {
  const summary = details.querySelector('summary');
  let running = null;
  summary.addEventListener('click', (ev) => {
    if (!factor()) return;
    ev.preventDefault();
    running?.cancel();
    const body = summary.nextElementSibling, closing = details.open && !details.dataset.closing;
    delete details.dataset.closing;
    if (!closing) details.open = true;
    if (!body) { details.open = !closing; return; }
    const full = body.offsetHeight + 'px';
    body.style.overflow = 'hidden';
    if (closing) details.dataset.closing = '1';
    const a = running = move(body, closing ? [{ height: full, opacity: 1 }, { height: '0px', opacity: 0 }] : [{ height: '0px', opacity: 0 }, { height: full, opacity: 1 }], 220);
    a.onfinish = () => { running = null; body.style.overflow = ''; if (closing) { details.open = false; delete details.dataset.closing; } };
  });
  return details;
}
