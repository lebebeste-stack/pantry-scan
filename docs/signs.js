// Zeichnungen von Lebensmitteln, fertigen Gerichten, Geräten und dem, was man sonst noch einkauft: farbig wie kleine Aufkleber, mit hellem Rand und braunen Linien.
// Die Dateien in data/signs sind dieselben wie in der App: own.txt und noto.txt haben die Linien (je Zeile ein Name und ein SVG-Pfad in einem Kasten von 960 × 960),
// colours.txt sagt, welcher Teil welche Farbe hat, scenes.txt enthält die grossen Zeichnungen mit Gesicht. Die Farben von Linie und Rand stehen in look.js und app.css.
import { el } from './dom.js';
import { loadFood, foodReady, signOf, knownSign, dishSign, knownDishSign } from './understand.js';

const NS = 'http://www.w3.org/2000/svg';
export function svg(tag, attrs, ...kids) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.append(...kids); return e; }
const file = async (n) => { const r = await fetch(`data/signs/${n}.txt`); if (!r.ok) throw new Error(n); return (await r.text()).split('\n').filter((l) => l && l[0] !== '#'); };
const pair = (l, by) => { const at = l.indexOf(by); return at < 0 ? [l, ''] : [l.slice(0, at), l.slice(at + 1)]; };

let shapes = null, parts = null, colours = null, loading = null; const waiting = [];
/** Zusammen 390 kB, unterwegs ein Drittel davon, darum erst, wenn eine zu sehen ist. */
const load = () => (loading ||= Promise.all(['own', 'noto', 'colours'].map(file)).then(([own, noto, paint]) => {
  const all = new Map([...own, ...noto].map((l) => pair(l, ' ')));
  // «lime =lemon»: dieselbe Form, nur in anderen Farben.
  for (const [id, d] of all) if (d[0] === '=') all.set(id, all.get(d.slice(1)));
  parts = new Map(paint.map((l) => pair(l, '|'))); colours = new Map(parts.get('colours').split('|').map((x) => pair(x, '=')).map(([k, hex]) => [k, '#' + hex])); shapes = all;
}).catch((e) => { loading = null; console.warn('Zeichnungen fehlen', e); }).then(() => { for (const w of waiting.splice(0)) fill(...w); }));

/** Jede Zeichnung steht nur einmal im Dokument, hier. Wo sie zu sehen ist, zeigt ein <use> auf sie. */
const defs = svg('svg', { class: 'drawings', 'aria-hidden': 'true', focusable: 'false' }), there = new Set();
document.body.append(defs);
function drawn(id) {
  if (there.has(id)) return; there.add(id);
  const d = shapes.get(id), lines = d.split('M').slice(1).map((x) => 'M' + x), below = [], inside = [], above = [];
  for (const p of (parts.get(id) ?? '').split('|')) {
    const [name, what] = pair(p, '='), fill = colours.get(name.replace(/^[<>]/, '')); if (!fill) continue;
    if (p[0] === '<') below.push(svg('path', { d: what, fill })); else if (p[0] === '>') above.push(svg('path', { d: what, fill }));
    // Etwas breiter als der Platz zwischen den Linien, damit zwischen Farbe und Linie nichts durchscheint.
    else inside.push(svg('path', { d: what.split(',').map((i) => lines[+i]).join(''), fill, stroke: fill, 'stroke-width': 12, 'stroke-linejoin': 'round' }));
  }
  defs.append(svg('g', { id: 'drawing-' + id }, svg('path', { d, class: 'd-edge' }), ...below, ...inside, svg('path', { d, class: 'd-ink' }), ...above));
}
function fill(e, id, name) {
  if (!id || !shapes?.has(id)) { const c = [...name].find((x) => /[\p{L}\p{N}]/u.test(x)); if (c) e.dataset.letter = c.toUpperCase(); return; }
  drawn(id); e.replaceChildren(svg('svg', { viewBox: '0 0 960 960', focusable: 'false' }, svg('use', { href: '#drawing-' + id })));
}
const place = () => el('i.sign', { 'aria-hidden': 'true' });
const into = (e, id, name) => { if (id && !shapes) { waiting.push([e, id, name]); load(); } else fill(e, id, name); return e; };
/** Die Zeichnung mit dieser Kennung, sonst der erste Buchstabe des Namens. Vorlesehilfen übergehen sie: Der Name steht daneben. Wie gross sie ist, sagt --s in app.css. */
export const sign = (id, name) => into(place(), id, name);
/** Ob es diese Zeichnung hier gibt. Eine Karte aus einer neueren Version kann eine haben, die noch fehlt; vor dem Laden weiss das niemand. */
export const hasSign = (id) => !!id && (!shapes || shapes.has(id));

/** Ob vor einem Text in einer Liste Platz für eine Zeichnung ist: auf einem schmalen Handy mit grosser Schrift nicht (wie roomForSigns der App, app.css blendet sie dann aus). */
const room = () => document.documentElement.toggleAttribute('data-tight', innerWidth < 300 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 17) / 17);
room(); addEventListener('resize', room); document.addEventListener('visibilitychange', room);

// Danach zu suchen dauert einen Moment. Was noch nicht gemerkt ist, wird darum nach dem Zeichnen der Seite gesucht, immer nur ein paar Hundertstel lang.
const open = []; let busy = false;
function search() {
  if (busy || !open.length) return; busy = true;
  setTimeout(async () => {
    if (!foodReady()) await loadFood(); const until = performance.now() + 12;
    // Ohne Wörterbuch (kein Netz beim ersten Mal) steht dort der erste Buchstabe.
    while (open.length && performance.now() < until) { const [e, find, name] = open.shift(); if (e.isConnected || open.length < 200) into(e, find() ?? '', name); }
    busy = false; search();
  });
}
const later = (known, find, name) => { const e = place(), id = known(); if (id !== undefined) return into(e, id, name); open.push([e, find, name]); search(); return e; };
/** Die Zeichnung eines Lebensmittels, wie es im Vorrat oder auf der Liste steht. */
export const foodSign = (entry, name = entry) => later(() => knownSign(entry), () => signOf(entry), name);
/** Die eines Gerichts: art, was jemand für die Karte gewählt hat, sonst was sein Rezept (id) oder sein Name sagt. of ist die aus dem Rezeptbuch (loadBook), wenn sie schon bekannt ist. */
export const mealSign = (name, id = '', { art = '', of } = {}) => (hasSign(art) ? sign(art, name) : of ? sign(of, name) : later(() => knownDishSign(name, id), () => dishSign(name, id), name));

// ---------------------------------------------------------------- Grosse Zeichnungen mit Gesicht

let scenes = null;
/** {name: {size: [Breite, Höhe], shapes: [{part, colour, line, d}]}}, die Reihenfolge ist die des Malens. */
const loadScenes = () => (scenes ||= Promise.all([load(), file('scenes')]).then(([, all]) => {
  const out = {}; let now;
  for (const l of all) if (l[0] === '[') { const [name, w, h] = l.slice(1, -1).split(' '); now = out[name] = { size: [+w, +h], shapes: [] }; }
    else { const [part, colour, line] = l.split(' '); now.shapes.push({ part, colour, line: +line, d: l.slice(part.length + colour.length + line.length + 3) }); }
  return out;
}).catch((e) => { scenes = null; console.warn('Zeichnung fehlt', e); return {}; }));
/**
 * Eine grosse Zeichnung für eine Seite, auf der noch nichts ist: Kühlschrank (fridge), Einkaufstasche (bag), Kochbuch (book), Topf (pot), Lupe (lens), Haus (house) oder Ei (egg).
 * Beim Erscheinen und wenn jemand sie antippt, hüpft und blinzelt sie. Nur Schmuck: Vorlesehilfen lesen den Text darunter.
 */
export function scene(name) {
  const e = el('.sketch', { 'data-scene': name, 'aria-hidden': 'true', onclick: () => hello() });
  const hello = () => { e.classList.remove('hello'); void e.offsetWidth; e.classList.add('hello'); };
  loadScenes().then((all) => {
    const s = all[name]; if (!s) return; const [w, h] = s.size;
    // Teile, die sich zusammen bewegen und im Bild aufeinander folgen, liegen in einer Gruppe. So dreht sich jeder um seine eigene Mitte.
    const groups = (paint) => { const out = []; let part; for (const x of s.shapes) { if (x.part !== part) out.push(svg('g', { class: 'of-' + (part = x.part) })); out.at(-1).append(paint(x)); } return out; };
    e.append(svg('svg', { viewBox: `0 0 ${w} ${h}`, focusable: 'false' },
      ...groups((x) => svg('path', { d: x.d, class: x.colour === '-' ? 'd-halo open' : 'd-halo', 'stroke-width': x.line + 52 })),
      ...groups((x) => svg('path', { d: x.d, class: [x.line && 'd-line', x.colour === 'ink' && 'd-ink'].filter(Boolean).join(' '), 'stroke-width': x.line, fill: colours?.get(x.colour) ?? 'none' }))));
    setTimeout(() => { if (e.isConnected) hello(); }, 420);
  });
  return e;
}
/** Anstelle einer leeren Liste: eine Zeichnung mit Gesicht, was hier stünde und wie es dahin kommt, dazu vielleicht ein Ausweg. text: [Titel, Text], oder beides in einem, dann ist der erste Satz der Titel. */
export function nothing(name, text, ...more) {
  const at = typeof text === 'string' ? text.search(/\.\s/) : -1, [title, rest] = typeof text !== 'string' ? text : at < 0 ? [text.replace(/\.$/, ''), ''] : [text.slice(0, at), text.slice(at + 2)];
  return el('.empty.soft', {}, scene(name), el('b', {}, title), rest && el('p', {}, rest), ...more);
}
