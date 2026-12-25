// Die Bilder der Anleitung: kleine Szenen aus der App (wie GuidePictures.kt), ohne das, was ausgeschaltet ist. Jede spielt einmal von 0 bis 1 ab und steht dann still.
import { el, icon } from './dom.js';
import { t as T, locale } from './i18n.js';
import { speed } from './motion.js';
import { uses } from './features.js';
import { sign as drawing } from './signs.js';

const WIDE = 340, HIGH = 220, HIT = '#43b26b';
function draw(tag, attrs, ...kids) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...kids); return e;
}
const style = (e, s) => { Object.assign(e.style, s); return e; };

// ---------------------------------------------------------------- Lebensmittel, auf 48 mal 48 gezeichnet (wie FoodArt.kt)

const oval = (cx, cy, rx, ry, fill, more = {}) => draw('ellipse', { cx, cy, rx, ry, fill, ...more }), shape = (d, fill) => draw('path', { d, fill });
const block = (x, y, width, height, rx, fill) => draw('rect', { x, y, width, height, rx, fill }), turn = (deg, x, y) => ({ transform: `rotate(${deg} ${x} ${y})` });
const stroke = (d, color, w) => draw('path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
const slice = (n) => { const l = 6 + n, r = 42 - n, t = 8 + n, b = 42 - n; return `M${l + 3} 23C${l - 3} 16 ${l + 3} ${t} 24 ${t}C${r - 3} ${t} ${r + 3} 16 ${r - 3} 23L${r - 3} ${b - 2}Q${r - 3} ${b} ${r - 5} ${b}L${l + 5} ${b}Q${l + 3} ${b} ${l + 3} ${b - 2}Z`; };
const FOODS = {
  tomato: () => [oval(24, 28, 20, 16, '#d93f3c'), oval(22.5, 26, 16.5, 13, '#eb5b50'), oval(14, 21.5, 4.5, 2.5, '#fff', { opacity: 0.35, ...turn(-28, 14, 22) }), ...[0, 1, 2, 3, 4].map((i) => oval(24, 10.5, 2, 5, '#3e9b4f', turn(i * 72 - 8, 24, 14.5))), stroke('M24 14L25.5 5', '#2f7d3d', 2.4)],
  milk: () => [shape('M12 17L17 8H31L36 17Z', '#c9dbf5'), block(16, 4, 16, 5, 1.5, '#4f83d1'), block(12, 16, 24, 29, 2, '#f4f8ff'), shape('M12 32Q18 27 24 31.5Q30 36 36 31V43Q36 45 34 45H14Q12 45 12 43Z', '#6c9de4'), shape('M24 18.5Q28 23.5 28 25.2A4 4 0 0 1 20 25.2Q20 23.5 24 18.5Z', '#6c9de4')],
  egg: () => [shape('M24 4C33 4 39.5 18 39.5 28C39.5 38 32.5 44 24 44C15.5 44 8.5 38 8.5 28C8.5 18 15 4 24 4Z', '#e7b98c'), shape('M23 6C31 6 36.5 18.5 36.5 27C36.5 35.5 30.5 40.5 23 40.5C15.5 40.5 10 35.5 10 27.5C10 18.5 15 6 23 6Z', '#f3cfa7'), oval(17, 17, 2.5, 5, '#fff', { opacity: 0.5, ...turn(20, 17, 17) })],
  carrot: () => [draw('g', turn(38, 24, 24), ...[-24, 0, 24].map((a) => oval(24, 5, 2.2, 7.5, '#4caf50', turn(a, 24, 13))), shape('M15 16C15 9.5 33 9.5 33 16C33 27 28 41 24 47C20 41 15 27 15 16Z', '#f28c38'), stroke('M16 20h6M25 26h6M19 32h6', '#d87322', 1.7))],
  cheese: () => [shape('M4 27L34 11C41 14 44 20 44 27Z', '#ffe08f'), block(4, 27, 40, 13, 1.5, '#f6c244'), oval(14, 34, 3, 3, '#dfa32b'), oval(25, 32, 2.2, 2.2, '#dfa32b'), oval(35, 35, 3.4, 3.4, '#dfa32b'), oval(30.5, 20.5, 3.5, 2, '#f0c95c')],
  bread: () => [shape(slice(0), '#c67f3d'), shape(slice(3), '#f6dbae'), ...[[17, 22], [28, 19], [24, 29], [32, 31], [16, 34]].map(([x, y]) => oval(x, y, 1.5, 1.5, '#e8c48d'))],
  apple: () => [shape('M24 14.5C18 9 6 12 6 25C6 35 14 44.5 20 44.5C22 44.5 22.5 43.5 24 43.5C25.5 43.5 26 44.5 28 44.5C34 44.5 42 35 42 25C42 12 30 9 24 14.5Z', '#8bc34a'), stroke('M24 15L25.5 7', '#7a5230', 2.4), oval(33, 9, 6, 3, '#4e9a3b', turn(-32, 27, 9)), oval(13, 22, 2.5, 5, '#fff', { opacity: 0.4, ...turn(25, 13, 22) })],
  yogurt: () => [shape('M9 13H39L35.5 41Q35 44 32 44H16Q13 44 12.5 41Z', '#f7f3f6'), shape('M10.2 22H37.8L36.1 36H11.9Z', '#e88ba8'), oval(21.5, 29.5, 4.6, 4.6, '#c94f74'), oval(28, 28, 3.8, 3.8, '#d9668a'), block(7, 9, 34, 5, 2.5, '#c7ccd6')],
  bowl: () => [oval(24, 23.5, 19, 6.5, '#f7e3b5'), ...[[14, 21.6], [24, 20.1], [33, 22.1], [19, 25.1]].map(([x, y]) => oval(x, y, 3, 1.7, '#b98a5b')), ...[[19, 20.5], [29, 24.5], [28, 20.2]].map(([x, y]) => oval(x, y, 1.3, 1.3, '#5ba55a')), shape('M4 24C12 31 36 31 44 24C44 36 35 43 24 43C13 43 4 36 4 24Z', '#e07a5f'), block(17, 42, 14, 3, 1.5, '#c9644a')],
};
const sized = (s, w, h = w) => style(s, { width: w + 'px', height: h + 'px' });
const food = (name, size) => sized(draw('svg', { viewBox: '0 0 48 48' }, ...FOODS[name]()), size);
const sign = (name, size) => sized(icon(name), size);

// ---------------------------------------------------------------- Bewegung

const part = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from))), ease = (p) => p * p * (3 - 2 * p), mix = (a, b, p) => a + (b - a) * p;
/** Was sich in der Szene bewegt, die gerade gebaut wird: Funktionen von t. */
let acts = [];
/** Erscheint ab from und gleitet dabei etwas nach oben. */
const come = (e, from, by = 10) => { acts.push((t) => { const p = ease(part(t, from, from + 0.07)); style(e, { opacity: p, transform: p < 1 ? `translateY(${(1 - p) * by}px)` : '' }); }); return e; };
/** Springt ab from auf, kurz etwas zu gross. */
const pops = (e, from) => { acts.push((t) => { const p = part(t, from, from + 0.08), k = p < 0.6 ? mix(0.4, 1.12, ease(p / 0.6)) : mix(1.12, 1, ease((p - 0.6) / 0.4)); style(e, { opacity: Math.min(1, p * 2.5), transform: p < 1 ? `scale(${k})` : '' }); }); return e; };
/** Zeigt ab from etwas anderes, zum Beispiel eine neue Menge. */
const becomes = (e, from, before, after) => { acts.push((t) => { const v = t < from ? before : after; if (e.textContent !== v) e.textContent = v; }); return e; };

const label = (text, size = 12, more = {}) => style(el('span.lab', {}, text), { fontSize: size + 'px', ...more });
const BOLD = { fontWeight: 600 }, SOFT = { color: 'var(--soft)' };
const paper = (...kids) => el('.paper', {}, kids), row = (cls, ...kids) => el('.line' + cls, {}, kids);
const dot = (name, size, back, front) => style(el('.dot', {}, sign(name, size * 0.6)), { width: size + 'px', height: size + 'px', background: back, color: front });
/** Die vier Ecken des Suchrahmens der Kamera um die Mitte (x, y). */
function corners(e, x, y, w, h, color) {
  const l = w * 0.24, a = x - w / 2, b = x + w / 2, c = y - h / 2, d = y + h / 2;
  e.setAttribute('d', `M${a + l} ${c}H${a}V${c + l}M${b - l} ${c}H${b}V${c + l}M${a + l} ${d}H${a}V${d - l}M${b - l} ${d}H${b}V${d - l}`); e.setAttribute('stroke', color);
}
/** Kästchen, das bei t = at abgehakt wird; der Name daneben wird durchgestrichen. */
function tick(size, at) {
  const box = draw('rect', { x: 1, y: 1, width: 18, height: 18, rx: 4.5, fill: 'none', stroke: 'var(--rim)', 'stroke-width': 2 }), full = draw('g', {}, draw('rect', { width: 20, height: 20, rx: 5, fill: 'var(--main)' }), stroke('M4.8 10.4L8.6 14L15.4 6.4', 'var(--on-main)', 2.4));
  acts.push((t) => { const p = part(t, at, at + 0.05); box.setAttribute('opacity', 1 - p); full.setAttribute('opacity', p); });
  return sized(draw('svg', { viewBox: '0 0 20 20' }, box, full), size);
}
function crossed(text, size, at) {
  const line = el('i'), e = label([text, line], size, { position: 'relative' });
  acts.push((t) => { line.style.transform = `scaleX(${part(t, at, at + 0.07)})`; });
  return el('span.crossed', {}, e);
}
const entry = (art, name, amount, { note, urgent, high = 36 } = {}) => style(row('', urgent && style(el('i.edge'), { background: urgent }), food(art, 24), el('span.grow', {}, label(name, 13), note && label(note, 10, { color: urgent ?? 'var(--soft)' })), amount instanceof Node ? amount : amount && label(amount, 12, SOFT)), { height: high + 'px' });

// ---------------------------------------------------------------- Szenen

const TOMATOES = T`Tomaten`, EGGS = T`Eier`, MILK = T`Milch`, BREAD = T`Brot`, YOGURT = T`Joghurt`, APPLES = T`Äpfel`, CHEESE = T`Käse`;

/** Die Lebensmittel kommen um das Zeichen der App zusammen. */
function logo() {
  const mark = sized(draw('svg', { viewBox: '0 0 24 24' }, oval(12, 12, 12, 12, '#2e7d5b'), draw('path', { d: 'M12 2C9 5 7 8 7 12a5 5 0 0 0 10 0c0-4-2-7-5-10zM12 15a2 2 0 1 1 0-4 2 2 0 0 1 0 4z', fill: '#fff', transform: 'translate(4.56 4.56) scale(.62)' })), 72);
  acts.push((t) => style(mark, { opacity: part(t, 0, 0.1), transform: `scale(${mix(0.7, 1, ease(part(t, 0, 0.14)))})` }));
  const view = draw('path', { fill: 'none', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  acts.push((t) => { const p = ease(part(t, 0.72, 0.9)); view.setAttribute('opacity', p); const w = 2 * mix(68, 49, p); corners(view, WIDE / 2, HIGH / 2, w, w, 'var(--main)'); });
  return [...[['tomato', 52, 78], ['milk', 288, 80], ['carrot', 58, 158], ['cheese', 282, 158], ['bread', 124, 190], ['egg', 216, 191], ['apple', 122, 28], ['bowl', 220, 30]].map(([n, x, y], i) => {
    const f = style(food(n, 42), { position: 'absolute', left: x - 21 + 'px', top: y - 21 + 'px' }), from = 0.08 + i * 0.07;
    // Von aussen zur Mitte hin.
    acts.push((t) => { const p = ease(part(t, from, from + 0.28)), q = (1 - p) * 0.9; style(f, { opacity: p, transform: p < 1 ? `translate(${q * (x - WIDE / 2)}px, ${q * (y - HIGH / 2)}px) rotate(${(1 - p) * (i % 2 ? 50 : -50)}deg)` : '' }); });
    return f;
  }), style(mark, { position: 'absolute', left: WIDE / 2 - 36 + 'px', top: HIGH / 2 - 36 + 'px' }), draw('svg', { viewBox: `0 0 ${WIDE} ${HIGH}`, class: 'over' }, view)];
}

/** Kamera, Stimme und Kassenzettel, und was davon in den Vorrat kommt. */
function record() {
  const camera = uses('SCAN'), receipt = uses('RECEIPT');
  const frame = draw('path', { fill: 'none', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  acts.push((t) => { const p = ease(part(t, 0.04, 0.16)), w = mix(74, 50, p); corners(frame, mix(76, 48, p), mix(42, 53, p), w, w, t >= 0.17 ? HIT : '#fff'); });
  const bars = [0, 1, 2, 3, 4].map((i) => draw('path', { stroke: 'var(--main)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }));
  acts.push((t) => { const loud = part(t, 0.32, 0.36) * (1 - part(t, 0.5, 0.56)); bars.forEach((b, i) => { const h = 18 * mix(0.22, 0.4 + 0.5 * Math.abs(Math.sin(t * 60 + i * 1.7)), loud); b.setAttribute('d', `M${2.6 + 5.2 * i} ${9 - h / 2}v${h}`); }); });
  const light = el('i.scan'); acts.push((t) => { const p = part(t, 0.66, 0.78); style(light, { opacity: t >= 0.66 && t <= 0.78 ? 1 : 0, height: 46 * p + 'px' }); });
  const print = { color: '#3a3a3a' }, line = (a, b) => row('', label(a, 10.5, { ...print, flex: 1 }), label(b, 10.5, print));
  return [el('.cols', {}, style(el('.col.middle', {},
    camera && el('.lens', {}, el('i'), style(food('tomato', 40), { position: 'absolute', left: '28px', bottom: '10px' }), style(food('cheese', 40), { position: 'absolute', right: '18px', bottom: '10px' }), draw('svg', { viewBox: '0 0 153 84', class: 'over', preserveAspectRatio: 'xMidYMax' }, frame), pops(el('.tag', {}, sign('check', 12), label(TOMATOES, 11, BOLD)), 0.18)),
    come(row('.voice', dot('mic', 30, 'var(--main)', 'var(--on-main)'), label(T`«6 ${EGGS}»`, 13, { flex: 1 }), sized(draw('svg', { viewBox: '0 0 26 18' }, ...bars), 26, 18)), 0.3),
    receipt && come(el('.slip', {}, light, line(MILK.toUpperCase() + ' 1L', '1.80'), line(BREAD.toUpperCase(), '3.20')), 0.6, 24)), { flex: 1.06 }),
  paper(style(label(T`Vorrat`, 14, BOLD), { marginBottom: '8px' }), camera && come(entry('tomato', TOMATOES, '3'), 0.24), come(entry('egg', EGGS, '6'), 0.52), receipt && [come(entry('milk', MILK, '1 l'), 0.8), come(entry('bread', BREAD), 0.86)]))];
}

const leftovers = () => paper(label(T`Reste`, 13, BOLD), entry('bowl', T`Pilz-Risotto`, '', { note: T`${2} Portionen`, high: 38 }));
/** Was da ist, nach dem Ort, wo es liegt. */
function shelf() {
  const place = (name, ...list) => paper(style(label(name, 13, BOLD), { marginBottom: '4px' }), list);
  return [style(el('.cols', {}, come(place(T`Kühlschrank`, come(entry('milk', MILK, '1 l'), 0.16), come(entry('egg', EGGS, '6'), 0.26), come(entry('cheese', CHEESE), 0.36)), 0.05),
    come(uses('LEFTOVERS') ? leftovers() : place(T`Obst & Brot`, come(entry('bread', BREAD), 0.6), come(entry('apple', APPLES, '4'), 0.7)), 0.5)), { alignItems: 'center' })];
}
/** Das Datum auf der Packung, und was zuerst weg muss. */
function pantry() {
  if (!uses('DATES')) return shelf();
  const date = new Date(); date.setDate(date.getDate() + 4);
  const pack = food('milk', 168); acts.push((t) => { const p = ease(part(t, 0, 0.1)); style(pack, { opacity: p, transform: `translateY(${(1 - p) * 20}px)` }); });
  return [el('.cols', {}, style(el('.pack', {}, pack, pops(label(date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }), 12, { ...BOLD, color: '#27364d', background: '#f9fbff', padding: '3px 7px', borderRadius: '4px' }), 0.2)), { flex: 0.78 }),
    el('.col.middle', {}, paper(label(T`Bald aufbrauchen`, 13, BOLD), come(entry('yogurt', YOGURT, '', { note: T`noch 1 Tag`, urgent: 'var(--red)', high: 38 }), 0.1), come(entry('milk', MILK, '', { note: T`noch ${4} Tage`, urgent: 'var(--gold)', high: 38 }), 0.4)),
      uses('LEFTOVERS') && come(leftovers(), 0.66)))];
}

/** Ein Gericht, für das alles da ist, und seine Mengen für mehr Leute. */
function cook() {
  const lines = [0, 1, 2].map(() => draw('path', { fill: 'none', 'stroke-width': 2.7, 'stroke-linecap': 'round', stroke: 'url(#steam)' })), steam = sized(draw('svg', { viewBox: '0 0 60 34' }, draw('linearGradient', { id: 'steam', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 0, y2: 34 }, draw('stop', { offset: 0, 'stop-color': 'var(--on-tint)', 'stop-opacity': 0 }), draw('stop', { offset: 1, 'stop-color': 'var(--on-tint)' })), ...lines), 60, 34);
  acts.push((t) => { steam.style.opacity = 0.25 * part(t, 0.1, 0.25); lines.forEach((l, i) => { const x = 60 * (0.25 + 0.25 * i), s = Math.sin((t * 4 + i * 0.35) * 2 * Math.PI) * 3; l.setAttribute('d', `M${x} 34C${x - 6 + s} 22.4 ${x + 6 + s} 11.2 ${x + s} 0`); }); });
  const more = 0.6;
  // Bis more steht die kleine Menge da, danach springt die grosse auf.
  const both = (a, b, at) => { const one = label(a, 12, SOFT), two = pops(label(b, 12, { ...BOLD, color: 'var(--main)' }), at); acts.push((t) => { one.hidden = t >= at; two.hidden = t < at; }); return el('span', {}, one, two); };
  const people = becomes(label('', 11.5, BOLD), more, T`${2} Portionen`, T`${4} Portionen`), press = dot('plus', 22, 'var(--tint)', 'var(--on-tint)');
  acts.push((t) => { press.style.transform = `scale(${1 - 0.2 * part(t, more - 0.05, more - 0.02) * (1 - part(t, more, more + 0.04))})`; });
  const have = (art, name, a, b, at) => come(style(row('', pops(style(sign('done', 15), { color: 'var(--main)' }), at + 0.05), food(art, 21), label(name, 12.5, { flex: 1 }), both(a, b, more + at / 5)), { height: '40px', gap: '4px' }), at);
  return [el('.cols', {}, come(paper(el('.dish', {}, steam, food('bowl', 84)), style(label(T`Tomaten-Omelett`, 14, BOLD), { marginTop: '8px' }), label(T`${20} Min.`, 11, SOFT), come(row('.here', sign('done', 15), label(T`Alles Wichtige da`, 11)), 0.16)), 0),
    come(paper(style(row('', style(people, { flex: 1 }), dot('minus', 22, 'var(--tint)', 'var(--on-tint)'), press), { gap: '5px', marginBottom: '8px' }), have('egg', EGGS, '4', '8', 0.3), have('tomato', TOMATOES, '2', '4', 0.37), have('cheese', CHEESE, '60 g', '120 g', 0.44)), 0.22, 20))];
}

/** Eine Kachel der Einkaufsliste: kräftig, solange etwas fehlt, blass und mit Haken, sobald es gekauft ist. */
function tile(id, name, at) {
  const open = el('span', {}, drawing(id, name), label(name, 11)), box = el('.tilelet', {}, el('span', {}, sign('check', 34), label(name, 11, SOFT)), open);
  acts.push((t) => { open.style.opacity = 1 - ease(part(t, at, at + 0.05)); }); return box;
}
/** Die Liste wird im Laden Kachel für Kachel abgehakt, und die Woche füllt sich. Eines allein steht in der Mitte. */
function shop() {
  const monday = new Date(2026, 0, 5, 12), day = (i) => { const d = new Date(monday); d.setDate(d.getDate() + i); return d.toLocaleDateString(locale, { weekday: 'short' }).replace(/\.$/, '').replace(/^./, (c) => c.toUpperCase()); };
  const title = (sym, text) => style(row('', style(sign(sym, 17), { color: 'var(--main)' }), label(text, 14, BOLD)), { gap: '6px', marginBottom: '6px' });
  // Die ersten zwei sind gefunden, die letzte kam eben erst auf die Liste.
  const tiles = () => [['milk', MILK], ['apple', APPLES], ['cheese', CHEESE], ['egg', EGGS]].map(([id, name], i) => { const e = tile(id, name, i < 2 ? 0.24 + 0.16 * i : 2); return i === 3 ? pops(e, 0.08) : e; });
  return [style(el('.cols', {}, uses('SHOPPING') && style(paper(title('cart', T`Einkaufen`), el('.tilelets', {}, tiles())), { flex: 1.08 }),
    uses('WEEK') && paper(title('week', T`Woche`), ...[86, 62, 0, 74, 92].map((w, i) => style(row('', label(day(i), 11, { ...SOFT, width: '32px' }), el('.bar', {}, w ? come(style(el(i % 2 ? '.plan.odd' : '.plan', {}, food('bowl', 16), el('i')), { width: w + '%' }), 0.56 + 0.08 * i, 4) : null)), { flex: 1 })))), uses('SHOPPING') && uses('WEEK') ? {} : { paddingInline: '72px' })];
}

/** Was jemand hinzufügt, sehen die anderen: zwei Handys mit derselben Liste oder demselben Vorrat, unterwegs verschlüsselt. */
function together() {
  const list = uses('SHOPPING');
  const y = 192 * 0.55, a = 124, b = 300 - 124, ball = draw('circle', { r: 5.5, cy: y, fill: 'var(--main)' });
  acts.push((t) => { const there = part(t, 0.24, 0.4), back = part(t, 0.68, 0.84), on = (p) => p > 0 && p < 1; ball.setAttribute('opacity', on(there) || on(back) ? 1 : 0); ball.setAttribute('cx', on(back) ? mix(b, a, ease(back)) : mix(a, b, ease(there))); });
  const mini = (art, name, at) => style(row('', list && tick(13, at), food(art, 19), list ? crossed(name, 12, at) : label(name, 12)), { height: '33px', gap: '5px' });
  const phone = (left) => el('.phone', {}, el('.glass', {}, style(row('', dot('person', 20, left ? 'var(--main)' : 'var(--third)', left ? 'var(--on-main)' : 'var(--on-third)'), label(T`Zuhause`, 12, BOLD)), { gap: '6px', marginBottom: '8px' }),
    mini('milk', MILK, 2), mini('egg', EGGS, -1), mini('bread', BREAD, left ? 0.86 : 0.62), come(mini('yogurt', YOGURT, 2), left ? 0.12 : 0.42)));
  return [el('.pair', {}, phone(true), phone(false), draw('svg', { viewBox: '0 0 300 192', class: 'over' }, draw('path', { d: `M${a} ${y}H${b}`, stroke: 'var(--main)', opacity: 0.55, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-dasharray': '1 7' }), ball), dot('lock', 30, 'var(--bg)', 'var(--main)'))];
}
const SCENES = { logo: [logo, 2200], record: [record, 6500], pantry: [pantry, 6500], cook: [cook, 6500], shop: [shop, 6500], together: [together, 6500] };

/** Ein Bild: {view, play(), rest(), stop(), show(t)}. Es ist immer 340 × 220 gross und wird als Ganzes auf den Platz verkleinert oder vergrössert. */
export function picture(name) {
  const [build, ms] = SCENES[name];
  acts = []; const scene = el('.scene', {}, build()), mine = acts, view = el('.picture', { 'aria-hidden': 'true' }, scene);
  let at = 0; const show = (t) => { at = t; mine.forEach((f) => f(t)); };
  const fit = () => {
    const k = Math.min(view.clientWidth / WIDE, view.clientHeight / HIGH); if (!k) return;
    scene.style.transform = `translate(-50%, -50%) scale(${k})`;
    // Lange Wörter mancher Sprachen werden etwas kleiner geschrieben statt abgeschnitten; gemessen wird am Ende, da steht am meisten.
    const now = at; show(1);
    for (const e of scene.querySelectorAll('.lab')) if (e.scrollWidth > e.clientWidth && e.clientWidth && !e.dataset.small) { e.dataset.small = '1'; style(e, { fontSize: Math.max(0.74, (e.clientWidth / e.scrollWidth) * 0.98) * parseFloat(e.style.fontSize) + 'px' }); }
    show(now);
  };
  new ResizeObserver(fit).observe(view);
  // Vor und nach dem Abspielen liegt die Szene bereit, sonst sähe man beim Blättern kurz schon das Ende.
  const rest = () => { cancelAnimationFrame(frame); show(speed()[2] ? 0 : 1); };
  let frame = 0; rest();
  return { view, show, rest, stop: () => cancelAnimationFrame(frame), play: () => {
    rest(); const f = speed()[2]; if (!f) return;
    let start = 0;
    const step = (now) => { start ||= now + 150 * f; const t = Math.min(1, Math.max(0, (now - start) / (ms * f))); show(t); if (t < 1 && view.isConnected) frame = requestAnimationFrame(step); };
    frame = requestAnimationFrame(step);
  } };
}
