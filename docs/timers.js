// Timer für die Küche: mehrere zugleich, auch für mehrere Gerichte (wie CookTimers.kt).
// Sie gehen nach der Uhr weiter, auch wenn die Seite zu ist. Klingeln können sie nur, solange sie offen ist:
// Im Hintergrund hält das iPhone jede Webseite an.
import { db } from './core.js';
import { t as T } from './i18n.js';

/** «4:05», «1:20:00». */
export const clock = (s) => { const two = (n) => String(n).padStart(2, '0'); return s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}` : `${Math.floor(s / 60)}:${two(s % 60)}`; };
/** «25 Min.», «1 Std. 30 Min.», «90 Sek.». */
export function lasts(seconds) {
  const h = Math.floor(seconds / 3600), m = Math.floor(seconds / 60) % 60, s = seconds % 60;
  if (h) return `${h} ${T`Std.`}` + (m ? ' ' + T`${m} Min.` : '');
  return !s ? T`${m} Min.` : m ? T`${m}:${String(s).padStart(2, '0')} Min.` : `${s} ${T`Sek.`}`;
}

/**
 * Alle Timer: {id, step, slot (welche Zeit eines Schritts), label, dish und desk (Name und Kennung des Gerichts), total, first (Sekunden),
 * endAt (Uhrzeit, 0 solange er steht), rest (Sekunden, solange er steht), done, doneAt, reminders, reminded, reminder (was gerade zu tun ist)}.
 */
export const timers = [];
let nextId = 1;
const told = { changed: [], ticked: [] };
/** changed: Ein Timer kam dazu, ist weg, steht oder ist fertig. ticked: Nur die Zeit ging weiter. */
export function onTimers(changed, ticked) { told.changed.push(changed); told.ticked.push(ticked); }
export const running = (t) => t.endAt > 0;
export const anyRunning = () => timers.some(running);
/** Noch so viele Sekunden. Wird die Uhr des Geräts zurückgestellt, bleibt es bei der ganzen Dauer. */
export const left = (t, now = Date.now()) => (t.endAt > 0 ? Math.min(t.total, Math.max(0, Math.ceil((t.endAt - now) / 1000))) : t.rest);
/** Vor so vielen Sekunden war er fertig. */
export const over = (t) => (t.done && t.doneAt ? Math.max(0, Math.floor((Date.now() - t.doneAt) / 1000)) : 0);

function changed() {
  save(); beat();
  for (const f of told.changed) f();
}
/** Dasselbe Gericht, derselbe Schritt, dieselbe Zeit: Der neue ersetzt den alten. */
export function start({ seconds, step = 0, slot = 0, label, dish = '', desk = '', reminders = [] }) {
  wake();
  for (const old of timers.filter((t) => t.step === step && t.slot === slot && t.desk === desk)) drop(old);
  timers.push({ id: nextId++, step, slot, label, dish, desk, total: seconds, first: seconds, endAt: Date.now() + seconds * 1000, rest: seconds, done: false, doneAt: 0, reminders, reminded: 0, reminder: '' });
  changed();
}
/** Ein Timer, der zu keinem Schritt gehört. */
export const startFree = (t) => start({ ...t, step: 0, slot: Math.max(0, ...timers.filter((x) => !x.step).map((x) => x.slot)) + 1 });
export function toggle(t) {
  if (t.done) return;
  wake();
  if (running(t)) { t.rest = left(t); t.endAt = 0; } else t.endAt = Date.now() + t.rest * 1000;
  changed();
}
export function addMinutes(t, minutes) {
  wake(); const now = Date.now();
  if (t.done) { hush(t); const s = Math.max(1, minutes) * 60; Object.assign(t, { done: false, doneAt: 0, total: s, endAt: now + s * 1000 }); return changed(); }
  const rest = Math.max(1, left(t, now) + minutes * 60);
  t.total = Math.max(t.total + minutes * 60, rest);
  if (running(t)) t.endAt = now + rest * 1000; else t.rest = rest;
  changed();
}
/** Von vorne, für die andere Seite oder das nächste Blech. */
export function again(t) { wake(); hush(t); Object.assign(t, { done: false, doneAt: 0, total: t.first, reminded: 0, reminder: '', endAt: Date.now() + t.first * 1000 }); changed(); }
/** Die Erinnerung unterwegs hat jemand gesehen, der Timer läuft weiter. */
export function wave(t) { t.reminder = ''; changed(); }
function drop(t) { const i = timers.indexOf(t); if (i >= 0) timers.splice(i, 1); hush(t); }
export function clear(t) { drop(t); changed(); }
export function clearDish(desk) { const mine = timers.filter((t) => t.desk === desk); if (!mine.length) return; mine.forEach(drop); changed(); }

// ---------------------------------------------------------------- die Zeit

let loop = 0, metronome = null;
/** Schaut nach, was fertig ist. */
function look() {
  const now = Date.now(); let news = false;
  for (const t of timers) {
    if (!running(t)) continue;
    const rest = left(t, now);
    if (rest <= 0) {
      Object.assign(t, { done: true, doneAt: t.endAt, endAt: 0, rest: 0, reminder: '' }); news = true;
      // Wer nach langer Zeit zurückkommt, sieht es; klingeln muss es dann nicht mehr.
      if (now - t.doneAt < RINGS * 2) ring(t);
    } else {
      const r = t.reminders[t.reminded];
      if (r && (r.last > 0 ? rest <= r.last : t.total - rest >= r.after)) { t.reminded++; t.reminder = r.said; news = true; sign(); }
    }
  }
  if (news) changed(); else for (const f of told.ticked) f();
}
/** Der Taktgeber läuft nur, solange es etwas zu zählen gibt. In einem Hintergrund-Tab zählt ein Browser sonst nur jede Minute, ein Worker aber weiter. */
function beat() {
  const on = anyRunning() || timers.some((t) => t.done);
  if (on && !loop) loop = setInterval(look, 250); else if (!on && loop) { clearInterval(loop); loop = 0; }
  const hidden = document.visibilityState !== 'visible' && anyRunning();
  if (hidden && !metronome) { try { metronome = new Worker('beat.js'); metronome.onmessage = look; } catch { /* dann eben langsamer */ } } else if (!hidden && metronome) { metronome.terminate(); metronome = null; }
}

// ---------------------------------------------------------------- der Ton

/** So lange klingelt es höchstens (ms): Danach ist niemand da. */
const RINGS = 60000;
const Sound = window.AudioContext ?? window.webkitAudioContext;
let ctx = null, stale = false, ringing = new Map(), bell = 0;
/** Macht den Ton bereit. Das geht nur, während jemand etwas antippt. Nach einer Pause im Hintergrund bleibt der alte Kanal auf dem iPhone manchmal stumm, dann hilft ein neuer. */
function wake() {
  if (!Sound) return;
  try {
    if (!ctx || stale || ctx.state === 'closed') { ctx?.close().catch(() => {}); ctx = new Sound(); stale = false; }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    const quiet = ctx.createBufferSource(); quiet.buffer = ctx.createBuffer(1, 1, 22050); quiet.connect(ctx.destination); quiet.start();
  } catch (e) { console.warn('Ton', e); ctx = null; }
}
/** Sonst schweigt das iPhone, wenn der Schalter an der Seite auf lautlos steht. Nur während es klingelt: So bleibt Musik ungestört. */
function loud(on) { try { if (navigator.audioSession) navigator.audioSession.type = on ? 'playback' : 'auto'; } catch { /* dann eben nicht */ } }
function tones(list) {
  if (!ctx) return;
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  for (const [at, pitch, long] of list) {
    const from = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = pitch;
    g.gain.setValueAtTime(0, from); g.gain.linearRampToValueAtTime(0.7, from + 0.01); g.gain.setValueAtTime(0.7, from + long - 0.03); g.gain.linearRampToValueAtTime(0, from + long);
    o.connect(g).connect(ctx.destination); o.start(from); o.stop(from + long);
  }
}
const chime = () => tones([[0, 1319, 0.14], [0.2, 1760, 0.14], [0.4, 1319, 0.14], [0.6, 1760, 0.2]]);
/** Erlaubt ist es erst, wenn jemand auf der Seite etwas angetippt hat. */
const vibrate = (pattern) => { if (navigator.userActivation?.hasBeenActive !== false) try { navigator.vibrate?.(pattern); } catch { /* dann ohne */ } };
function ring(t) {
  ringing.set(t.id, Date.now()); loud(true); vibrate([400, 300, 400, 300, 400]);
  if (bell) return;
  chime();
  bell = setInterval(() => { for (const [id, since] of ringing) if (Date.now() - since >= RINGS) ringing.delete(id); if (ringing.size) chime(); else silence(); }, 1500);
}
/** Etwas ist zu tun, während der Timer weiterläuft: ein kurzes Zeichen. */
function sign() { loud(true); vibrate([250, 200, 250]); tones([[0, 1047, 0.15], [0.22, 1319, 0.2]]); if (!bell) setTimeout(() => { if (!bell) loud(false); }, 1000); }
function silence() { clearInterval(bell); bell = 0; ringing.clear(); loud(false); }
/** Jemand hat gesehen, dass er fertig ist. */
function hush(t) { ringing.delete(t.id); if (bell && !ringing.size) silence(); }
/** Es klingelt gerade. */
export const isRinging = () => bell > 0;

// ---------------------------------------------------------------- auch nach dem Schliessen

const KEY = 'timers', FORGET = 30 * 60000;
function save() { try { if (timers.length) db.set(KEY, timers.map(({ id, ...t }) => t)); else db.del(KEY); } catch { /* Speicher voll: Sie laufen trotzdem */ } }
/** Holt sie zurück. Was lange vorbei ist, zählt nicht mehr. */
export function restore() {
  const before = timers.splice(0), now = Date.now(), saved = db.get(KEY), ended = [];
  for (const o of Array.isArray(saved) ? saved : []) {
    if (!o || typeof o.label !== 'string' || !(o.total > 0)) continue;
    const t = { step: 0, slot: 0, dish: '', desk: '', first: o.total, endAt: 0, rest: 0, done: false, doneAt: 0, reminders: [], reminded: 0, reminder: '', ...o };
    // Derselbe wie zuvor behält seine Nummer.
    const old = before.find((x) => x.desk === t.desk && x.step === t.step && x.slot === t.slot); t.id = old?.id ?? nextId++;
    if (now - (t.done ? t.doneAt : t.endAt || now) > FORGET) continue;
    // Spätestens so lange, wie er dauern sollte: Vielleicht wurde die Uhr verstellt.
    if (t.endAt) t.endAt = Math.min(t.endAt, now + t.total * 1000);
    timers.push(t);
    if (t.done && old && running(old) && now - t.doneAt < RINGS) ended.push(t);
  }
  // Wer ihn anderswo ausgeschaltet hat, will ihn auch hier nicht mehr hören.
  for (const id of ringing.keys()) if (!timers.some((t) => t.id === id && t.done)) hush({ id });
  save(); beat();
  // Ein anderes Fenster hat zuerst gemerkt, dass er fertig ist. Vielleicht hat dort noch niemand getippt, dann bleibt es stumm.
  ended.forEach(ring);
  for (const f of told.changed) f();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') stale = true; beat(); if (loop) look(); });
// Nach einer Pause schaltet der nächste Tipp den Ton wieder frei.
for (const e of ['pointerup', 'keydown']) addEventListener(e, () => { if (anyRunning() && (!ctx || stale || ctx.state !== 'running')) wake(); }, { capture: true, passive: true });
// Ein zweiter Tab hat etwas geändert.
addEventListener('storage', (e) => { if (e.key?.endsWith('.' + KEY)) restore(); });
