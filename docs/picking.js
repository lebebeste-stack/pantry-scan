// Vorrat: einen Eintrag lange antippen, weitere dazutippen und alle zusammen löschen (wie Picking.kt).
import { $, el, icon } from './dom.js';
import { t as T } from './i18n.js';
import { move, speed } from './motion.js';

/** So lange liegt der Finger, bis es zählt, und so weit darf er dabei wandern. Android meldet sich nach 500 ms selbst (contextmenu). */
const HOLD = 450, SLOP = 10;
/** Ausgewählt sind Zeilen nach ihrem data-key: p:Name für Zutaten, l:Kennung für Reste. */
let picked = new Set(), press = null, swallow = false;
export const picking = () => picked.size > 0;
export function clearPicked() { picked.clear(); showPicked(); }
/** Vergisst, was nicht mehr da ist: Vielleicht hat es inzwischen jemand anderes aufgebraucht. */
export function keepPicked(keys) { if (picking()) { const there = new Set(keys); picked = new Set([...picked].filter((k) => there.has(k))); } }

const count = el('b', { role: 'status' }), remove = el('button.btn.stop', {}, icon('trash'), T`Löschen`);
const bar = el('.pickbar', { hidden: true, role: 'group' }, el('button.icon', { 'aria-label': T`Auswahl beenden`, onclick: clearPicked }, icon('close')), count, remove);
const hint = el('span', { id: 'hold', hidden: true }, T`Lange antippen, um mehrere auszuwählen und zu löschen`);
/** Hängt die Leiste in die Seite. onDelete bekommt, was gelöscht werden soll: Namen (klein geschrieben) und Kennungen von Resten. */
export function pickBar(onDelete) {
  $('main').after(bar, hint);
  remove.addEventListener('click', () => { const of = (p) => [...picked].filter((k) => k.startsWith(p)).map((k) => k.slice(2)), names = of('p:'), left = of('l:'); clearPicked(); onDelete(names, left); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && picking() && !document.querySelector('dialog[open]')) clearPicked(); });
  addEventListener('pointerdown', () => { swallow = false; }, true);
}

function toggle(key) {
  const row = [...$('main').querySelectorAll('.holds')].find((r) => r.dataset.key === key); if (!row) return;
  // Die Tastatur läge über der Leiste.
  if (!picking() && document.activeElement?.matches('input')) document.activeElement.blur();
  if (!picked.delete(key)) picked.add(key);
  showPicked();
  // Die Leiste soll nicht verdecken, was gerade ausgewählt wurde.
  const under = row.getBoundingClientRect().bottom - bar.offsetTop + 8;
  if (picked.has(key) && under > 0) scrollBy({ top: under, behavior: speed()[2] ? 'smooth' : 'instant' });
}
/** Zeigt in jeder Zeile, ob sie ausgewählt ist, und unten, wie viele es sind. */
export function showPicked() {
  const on = picking();
  document.body.toggleAttribute('data-picking', on);
  for (const row of $('main').querySelectorAll('.holds')) {
    const yes = picked.has(row.dataset.key), open = row.querySelector('.grow'), mark = row.querySelector('.pick');
    if (on && !mark) row.append(el('i.pick', {}, icon('done'))); else if (!on) mark?.remove();
    row.toggleAttribute('data-picked', yes);
    if (on) open.setAttribute('aria-pressed', String(yes)); else open.removeAttribute('aria-pressed');
  }
  if (on) count.textContent = T`${picked.size} ausgewählt`;
  if (on === bar.hidden) {
    bar.hidden = !on;
    if (on) move(bar, [{ transform: 'translateY(50%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 200);
  }
}

/** Macht eine Zeile haltbar. Ist schon etwas ausgewählt, wählt auch ein Tipp aus oder ab, statt zu öffnen. */
export function pickable(row) {
  const key = row.dataset.key, stop = () => { clearTimeout(press?.timer); press = null; }, hold = () => { stop(); swallow = true; toggle(key); };
  /** Einkaufswagen, «Noch gut» und «Gegessen» gehören nicht dazu. */
  const own = (e) => { const b = e.target.closest('button'); return !b || b.classList.contains('grow'); };
  row.classList.add('holds'); row.querySelector('.grow').setAttribute('aria-describedby', 'hold');
  row.addEventListener('pointerdown', (e) => { stop(); if (e.isPrimary && !e.button && own(e)) press = { x: e.clientX, y: e.clientY, timer: setTimeout(hold, HOLD) }; });
  row.addEventListener('pointermove', (e) => { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > SLOP) stop(); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) row.addEventListener(n, () => {
    stop();
    // Der Tipp zum Halten kommt gleich danach oder gar nicht. Was später kommt, ist ein neuer.
    if (swallow) setTimeout(() => { swallow = false; }, 400);
  });
  // Rechte Maustaste, Menütaste und Vorlesehilfen; auf Android auch das lange Antippen selbst.
  row.addEventListener('contextmenu', (e) => {
    if (!own(e)) return;
    e.preventDefault(); if (swallow) return;
    if (press) hold(); else toggle(key);
  });
  row.addEventListener('click', (e) => {
    if (!swallow && !picking()) return;
    e.stopPropagation(); e.preventDefault();
    if (swallow) swallow = false; else toggle(key);
  }, true);
  return row;
}
