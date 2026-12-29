// Wie jemand aussieht: ein gezeichneter Avatar, aus Teilen zusammengestellt (wie Avatar.kt und AvatarScreens.kt der App).
// Gespeichert und geteilt wird nur, was gewählt ist, nie ein Bild. Gezeichnet wird es in avatar.js, die Teile und ihre Namen stehen in looks.js.
import { $, el, icon } from './dom.js';
import { db, store, sync } from './core.js';
import Avatar from './avatar.js';
import { STYLES, SLOTS, EXTRAS, PAINTS } from './looks.js';
import { t as T } from './i18n.js';

let page = null;
/** {sheet, soon(id), render, confirm} */
export const setup = (p) => { page = p; };

// ---------------------------------------------------------------- zeichnen

let ready = false, loading = null; const waiting = new Set();
/** Die Formen aller Teile. Es gibt sie erst, wenn jemand einen Avatar hat oder sich einen macht. */
const load = () => (loading ||= fetch('data/avatar.txt').then((r) => { if (!r.ok) throw new Error('avatar.txt'); return r.text(); }).then((t) => { Avatar.read(t); ready = true; for (const f of waiting) f(); waiting.clear(); }).catch((e) => { loading = null; throw e; }));
const isStyle = (k) => STYLES.some(([x]) => x === k);
/** Ob das ein Avatar ist. Andere schicken vielleicht irgendetwas. */
const isOne = (text) => typeof text === 'string' && text.length <= 600 && isStyle(/(?:^|;)style=([a-z]+)(?=;|$)/.exec(text)?.[1]);
const DISC = 184, WHOLE = 208, painted = new Map();
/** Gezeichnetes hebt sie auf: Dieselben Gesichter stehen an vielen Stellen und werden bei jeder Änderung neu gebaut. */
function picture(text, px, zoom) {
  const key = [px, zoom, text].join('|'); let c = painted.get(key);
  if (!c) {
    c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d'), a = Avatar.parse(text);
    if (a) { if (zoom) { const k = (px * zoom[0]) / DISC; x.translate(px / 2 - zoom[1] * k, px / 2 - zoom[2] * k); Avatar.draw(x, a, 200 * k); } else { const k = px / WHOLE; x.translate(4 * k, 4 * k); Avatar.draw(x, a, 200 * k); } }
    if (painted.size > 200) painted.delete(painted.keys().next().value);
  } else painted.delete(key);
  painted.set(key, c); return c;
}
/** Ein Avatar, dessen Scheibe size gross ist; ein Hut ragt ein wenig darüber hinaus. zoom: [wie viel näher, Mitte] zeigt eine Stelle davon. Vorlesen muss man ihn nicht, der Name steht daneben. */
function draws(text, size, zoom = null) {
  const wide = zoom ? size : (size * WHOLE) / DISC, px = Math.round(wide * Math.min(3, devicePixelRatio || 1)), c = el(zoom ? 'canvas.avatar.near' : 'canvas.avatar', { 'aria-hidden': 'true', width: px, height: px });
  c.style.width = c.style.height = wide + 'px'; if (!zoom) c.style.margin = (size - wide) / 2 + 'px';
  const paint = () => { const x = c.getContext('2d'); x.clearRect(0, 0, px, px); x.drawImage(picture(text, px, zoom), 0, 0); };
  if (ready) paint(); else {
    // Bis die Teile da sind, steht dort eine Scheibe in seiner Farbe.
    const x = c.getContext('2d'); x.fillStyle = '#' + (/(?:^|;)ground=([0-9a-f]{6})(?=;|$)/.exec(text)?.[1] ?? PAINTS.ground[1][0][0]); x.arc(px / 2, px / 2, (size / wide) * (px / 2), 0, 7); x.fill();
    waiting.add(paint); load().catch((e) => console.warn(e));
  }
  return c;
}
/** Der Anfangsbuchstabe von jemandem, in einem Kreis. */
export const letter = (name) => el('i.letter', { 'aria-hidden': 'true' }, /^\p{L}/u.test(name.trim()) || name.codePointAt(0) > 0xffff ? String.fromCodePoint(name.trim().codePointAt(0)).toUpperCase() : icon('person'));

// ---------------------------------------------------------------- im Haushalt

const FACE = 'face|';
/** Der Eintrag, der sagt, wie jemand aussieht. Er hat kein Feld «name»: Bis App 3.9 benennt das den Haushalt um. look leer: Diese Person will keinen Avatar. Auch das steht da, sonst brächte ein anderes ihrer Geräte den alten zurück. */
const noteFace = (person, look) => ({ [FACE + person.toLowerCase()]: { id: person, look } });
export const goneFace = (person) => ({ [FACE + person.toLowerCase()]: null });
/** Wie alle aussehen, die es gesagt haben: Person → ihr Avatar, leer, wenn sie keinen will. */
const all = (id) => store.once(id, 'faces', () => new Map(store.raw(id).filter((o) => o.type === 'home' && !o.deleted && typeof o.id === 'string' && o.id.trim() && o.key === FACE + o.id.toLowerCase()).map((o) => [o.id, isOne(o.look) ? o.look : ''])));
/** Dein Avatar auf diesem Gerät, leer ohne. null: Danach hat noch niemand gefragt. */
const mine = () => { const l = db.get('avatar', null); return l === null ? null : isOne(l) ? l : ''; };
const lookOf = (id, person) => all(id).get(person) ?? (person && (person === sync.me(id) || !sync.isShared(id)) ? mine() : null) ?? '';
/** Der Avatar einer Person, oder ohne ihren Anfangsbuchstaben. */
export const face = (id, person, name, size = 40) => { const l = lookOf(id, person); return l ? draws(l, size) : letter(name); };
/** Dasselbe, wo ohne Avatar nichts steht. */
export const faceIfAny = (id, person, size) => { const l = lookOf(id, person); return l ? draws(l, size) : null; };
export const hasLook = (id, person) => !!lookOf(id, person);

/** Ob in diesem Haushalt feststeht, wer du bist. */
const known = (id) => sync.isShared(id) && sync.asks(id) === null && store.who(id).names.has(sync.me(id));
const seen = {};
/** Nach dem Abgleich: Wer noch nicht gesagt hat, wie er aussieht, tut es jetzt, und was du auf einem anderen Gerät gewählt hast, gilt auch hier. Nur, was neu ist: Sonst wechselten sich zwei Haushalte mit verschiedenen ab. */
export function take(id) {
  const before = seen[id], now = all(id); seen[id] = now; if (!known(id)) return;
  const me = sync.me(id), look = now.get(me), own = mine();
  if (look === undefined) { if (own && store.note(id, noteFace(me, own))) { seen[id] = all(id); page.soon(id); } } else if (look !== own && (own === null || (before?.has(me) && before.get(me) !== look))) db.set('avatar', look);
}
/** So siehst du ab jetzt aus, hier und für die anderen in allen Haushalten, die du teilst. */
function wear(look) {
  db.set('avatar', look);
  for (const h of store.all()) if (known(h.id) && store.note(h.id, noteFace(sync.me(h.id), look))) { seen[h.id] = all(h.id); page.soon(h.id); }
  page.render();
}

// ---------------------------------------------------------------- dein eigener

/** Dein Avatar mit dem Weg, ihn zu ändern. back: wohin es danach geht. */
export function myAvatar(name, back) {
  const look = mine();
  return [el('.me', {}, look ? draws(look, 64) : letter(name), el('p', {}, store.all().some((h) => sync.isShared(h.id)) ? T`So sehen dich die anderen in deinen geteilten Haushalten.` : T`Stell dir eine gezeichnete Figur zusammen. Teilst du einen Haushalt, sehen dich die anderen so.`)),
    el('.btns', {}, el('button.btn.tint', { onclick: () => editor(back) }, icon('edit'), look ? T`Avatar ändern` : T`Avatar gestalten`),
      look && el('button.btn.text', { onclick: () => page.confirm(T`Avatar entfernen?`, T`Statt der Figur erscheint dann der erste Buchstabe deines Namens.`, T`Entfernen`, () => { wear(''); back(); }) }, T`Avatar entfernen`))];
}
/** Der Knopf dazu allein, für den Dialog über dich. */
export const dressing = (back) => el('button.btn.tint', { 'data-key': 'x:avatar', onclick: () => editor(back) }, icon('edit'), mine() ? T`Avatar ändern` : T`Avatar gestalten`);

const pick = (l) => l[Math.floor(Math.random() * l.length)];
/** Irgendeiner, aber mit Bart, Brille oder Hut nur hin und wieder und meistens mit einer Haarfarbe, die Haare von selbst haben. */
function any(style = 'colour') {
  const rarely = { beard: 25, glasses: 35, hat: 40 }, less = (n) => Math.random() * 100 < n;
  const parts = Object.entries(SLOTS).map(([k, [, l]]) => `${k}=${k in rarely ? (less(rarely[k]) ? pick(l.slice(1))[0] : l[0][0]) : pick(l)[0]}`), extra = new Set(['cheeks', less(40) && pick(EXTRAS)[0]].filter(Boolean));
  return [`style=${style}`, ...parts, `extra=${EXTRAS.map(([k]) => k).filter((k) => extra.has(k)).join(',')}`, ...Object.entries(PAINTS).map(([k, [, l]]) => `${k}=${pick(k === 'haircolour' && less(80) ? l.slice(0, 9) : l)[0]}`)].join(';');
}
/** Die Seiten: [Kennung, Teil, Farbe, was man davon aus der Nähe sieht]. */
const PAGES = [['style'], ['hair', 'hair', 'haircolour'], ['head', 'head', 'skin'], ['eyes', 'eyes', 'iris', [2.1, 100, 102]], ['brows', 'brows', null, [2.1, 100, 97]], ['nose', 'nose', null, [2.6, 100, 111]], ['mouth', 'mouth', null, [2.2, 100, 124]],
  ['beard', 'beard', null, [1.2, 100, 122]], ['glasses', 'glasses', null, [1.5, 100, 108]], ['hat', 'hat', 'hatcolour'], ['clothes', 'clothes', 'cloth'], ['extras', null, null, [1.35, 100, 110]], ['ground', null, 'ground']];
const titleOf = (k) => (k === 'style' ? T`Stil` : k === 'extras' ? T`Dazu` : k === 'ground' ? T`Hintergrund` : SLOTS[k][0]);
/** Stellt einen Avatar zusammen. Jeder Tipp zeigt sich gleich oben; es gilt, sobald der Dialog zugeht, damit die anderen nicht jeden Schritt bekommen. Wer nur schaut und wieder schliesst, hat danach keinen. */
async function editor(back) {
  const before = mine(); let now = before || any(), touched = false, at = 'style'; const past = [];
  const wait = el('p.soft', { role: 'status' }, T`Einen Moment …`), stage = el('.mirror'), tabs = el('.chips.slides', { role: 'tablist', 'aria-label': T`Avatar` }), body = el('.col', { role: 'tabpanel' });
  const keep = () => { if (touched && now !== before) wear(now); touched = false; };
  const again = page.sheet(T`Avatar gestalten`, wait); page.onClose(keep);
  try { await load(); } catch { if (wait.isConnected) wait.textContent = T`Das Laden hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.`; return again; }
  if (!wait.isConnected) return;
  const get = () => Avatar.parse(now), to = (a) => Avatar.write(a);
  const change = (next) => { if (next === now) return; if (past.length >= 50) past.shift(); past.push(now); now = next; touched = true; draw(); };
  const undo = el('button.icon', { 'aria-label': T`Letzte Änderung zurücknehmen`, onclick: () => { if (past.length) { now = past.pop(); draw(); } } }, icon('undo'));
  const side = el('.col.does', {}, el('.btns', {}, el('button.icon', { 'aria-label': T`Zufällig zusammenstellen`, onclick: () => change(any(get().style)) }, icon('dice')), undo), el('button.btn', { onclick: () => { touched = false; if (now !== before) wear(now); back(); } }, T`Fertig`));
  const tile = (name, chosen, several, look, zoom, choose) => el('button.part-tile', { type: 'button', role: several ? 'checkbox' : 'radio', 'aria-checked': String(chosen), 'data-key': 'a:' + name, onclick: choose }, draws(look, 64, zoom), el('span', {}, name));
  const draw = () => {
    const a = get(), [k, slot, paint, zoom] = PAGES.find(([k]) => k === at), focus = body.contains(document.activeElement) ? document.activeElement.dataset.key : null;
    stage.replaceChildren(draws(now, 152)); undo.disabled = !past.length;
    const colours = paint && el('.col.tight', {}, el('h3', {}, PAINTS[paint][0]), el('.colours', { role: 'radiogroup', 'aria-label': PAINTS[paint][0] }, PAINTS[paint][1].map(([hex, name]) => {
      const on = a[paint] === '#' + hex, dot = el('i', {}, on && icon('check')); dot.style.background = '#' + hex; dot.style.color = (parseInt(hex.slice(0, 2), 16) * 0.3 + parseInt(hex.slice(2, 4), 16) * 0.59 + parseInt(hex.slice(4), 16) * 0.11) > 140 ? '#000' : '#fff';
      return el('button', { type: 'button', role: 'radio', 'aria-checked': String(on), 'aria-label': name, title: name, 'data-key': 'c:' + hex, onclick: () => change(to({ ...a, [paint]: '#' + hex })) }, dot);
    })), paint === 'iris' && el('p.soft.small', {}, T`Sichtbar bei Gross, Mandel, Wimpern und Müde.`));
    // Ein Hut oder eine Brille verdeckte, was man gerade wählt.
    const bare = (x) => (slot === 'hair' ? (a.hat === 'band' ? x : { ...x, hat: 'none' }) : ['eyes', 'brows', 'nose'].includes(slot) ? { ...x, glasses: 'none' } : x);
    const tiles = k === 'style' ? STYLES.map(([s, name]) => tile(name, a.style === s, false, to({ ...a, style: s }), null, () => change(to({ ...a, style: s }))))
      : k === 'extras' ? EXTRAS.map(([x, name]) => { const on = a.extra.includes(x), more = [...new Set([...a.extra, x])]; return tile(name, on, true, to({ ...a, extra: more }), zoom, () => change(to({ ...a, extra: on ? a.extra.filter((y) => y !== x) : more }))); })
        : slot ? SLOTS[slot][1].map(([p, name]) => { const next = { ...a, [slot]: p }; return tile(name, a[slot] === p, false, to(bare(next)), zoom, () => change(to(next))); }) : null;
    body.replaceChildren(...[colours, tiles && el('.part-tiles', { role: k === 'extras' ? 'group' : 'radiogroup', 'aria-label': titleOf(k) }, tiles)].filter(Boolean)); body.setAttribute('aria-label', titleOf(k));
    if (focus) [...body.querySelectorAll('[data-key]')].find((e) => e.dataset.key === focus)?.focus({ preventScroll: true });
  };
  const choose = (k) => { at = k; for (const b of tabs.children) { const on = b.dataset.k === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on) tabs.scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' }); } draw(); };
  tabs.append(...PAGES.map(([k]) => el('button', { type: 'button', role: 'tab', 'data-k': k, onclick: () => choose(k) }, titleOf(k))));
  tabs.addEventListener('keydown', (e) => { const i = PAGES.findIndex(([k]) => k === at), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: PAGES.length - 1 }[e.key]; if (n === undefined || !PAGES[n]) return; e.preventDefault(); choose(PAGES[n][0]); tabs.children[n].focus({ preventScroll: true }); });
  const s = $('sheet'); page.sheet(T`Avatar gestalten`, el('.fixed.wears', {}, el('.dresser', {}, stage, side), tabs), body); page.onClose(keep);
  choose(at); if (s.open) s.scrollTop = 0;
}
