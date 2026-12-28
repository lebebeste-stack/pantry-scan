// Farbe und Symbol pro Haushalt, damit man mehrere auf einen Blick auseinanderhält (wie HomeLook.kt der App). Das gilt nur auf diesem Gerät und geht nie an die anderen im Haushalt.
import { db, store } from './core.js';
import { el, icon, shape } from './dom.js';
import { setTitle } from './look.js';
import { t as T } from './i18n.js';

/** Kennung und Name. Nachbarn liegen auf dem Farbkreis weit auseinander: In dieser Reihenfolge bekommen Haushalte von selbst eine. Die Kennungen sind gespeichert und bleiben. */
const COLOURS = [['BLUE', T`Blau`], ['ORANGE', T`Orange`], ['GREEN', T`Grün`], ['VIOLET', T`Violett`], ['MUSTARD', T`Senfgelb`], ['BERRY', T`Beere`], ['TEAL', T`Türkis`], ['GREY', T`Grau`]];
/** Kennung, Name und Zeichnung (Material Icons, Apache 2.0). */
const SIGNS = [
  ['HOUSE', T`Haus`, 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z'],
  ['COTTAGE', T`Häuschen`, 'M12 3 6 7.58V6H4v3.11L1 11.4l1.21 1.59L4 11.62V21h7v-6h2v6h7v-9.38l1.79 1.36L23 11.4 12 3zm-2-2c0 1.66-1.34 3-3 3-.55 0-1 .45-1 1H4c0-1.66 1.34-3 3-3 .55 0 1-.45 1-1h2z'],
  ['FLATS', T`Wohnblock`, 'M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm4 4H9v-2h2v2zm0-4H9V9h2v2zm0-4H9V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 12h-2v-2h2v2zm0-4h-2v-2h2v2z'],
  ['CABIN', T`Hütte`, 'M10 1c0 1.66-1.34 3-3 3-.55 0-1 .45-1 1H4c0-1.66 1.34-3 3-3 .55 0 1-.45 1-1h2zm2 2L6 7.58V6H4v3.11L1 11.4l1.21 1.59L4 11.62V21h16v-9.38l1.79 1.36L23 11.4 12 3zm1.94 4h-3.89L12 5.52 13.94 7zm-6.5 2h9.12L18 10.1v.9H6v-.9L7.44 9zM18 13v2H6v-2h12zM6 19v-2h12v2H6z'],
  ['MOUNTAINS', T`Berge`, 'm14 6-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22L14 6z'],
  ['BEACH', T`Strand`, 'm13.127 14.56 1.43-1.43 6.44 6.443L19.57 21zm4.293-5.73 2.86-2.86c-3.95-3.95-10.35-3.96-14.3-.02 3.93-1.3 8.31-.25 11.44 2.88zM5.95 5.98c-3.94 3.95-3.93 10.35.02 14.3l2.86-2.86C5.7 14.29 4.65 9.91 5.95 5.98zm.02-.02-.01.01c-.38 3.01 1.17 6.88 4.3 10.02l5.73-5.73c-3.13-3.13-7.01-4.68-10.02-4.3z'],
  ['BOAT', T`Boot`, 'M11 13.5V2L3 13.5h8zm10 0C21 6.5 14.5 1 12.5 1c0 0 1 3 1 6.5s-1 6-1 6H21zm1 1.5H2a6.233 6.233 0 0 0 2.33 3.73c.65-.27 1.22-.72 1.67-1.23.73.84 1.8 1.5 3 1.5s2.27-.66 3-1.5c.73.84 1.8 1.5 3 1.5s2.26-.66 3-1.5c.45.51 1.02.96 1.67 1.23 1.17-.89 2.02-2.2 2.33-3.73zm0 8v-2h-1c-1.04 0-2.08-.35-3-1-1.83 1.3-4.17 1.3-6 0-1.83 1.3-4.17 1.3-6 0-.91.65-1.96 1-3 1H2v2h1c1.03 0 2.05-.25 3-.75 1.89 1 4.11 1 6 0 1.89 1 4.11 1 6 0 .95.5 1.97.75 3 .75h1z'],
  ['CAMPER', T`Camper`, 'M17 5H3a2 2 0 0 0-2 2v9h2c0 1.65 1.34 3 3 3s3-1.35 3-3h5.5c0 1.65 1.34 3 3 3s3-1.35 3-3H23v-5l-6-6zM3 11V7h4v4H3zm3 6.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm7-6.5H9V7h4v4zm4.5 6.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM15 11V7h1l4 4h-5z'],
  ['GARDEN', T`Blume`, 'M12 22a9 9 0 0 0 9-9 9 9 0 0 0-9 9zM5.6 10.25a2.5 2.5 0 0 0 3.92 2.06l-.02.19a2.5 2.5 0 0 0 5 0l-.02-.19c.4.28.89.44 1.42.44a2.5 2.5 0 0 0 2.5-2.5c0-1-.59-1.85-1.43-2.25.84-.4 1.43-1.25 1.43-2.25a2.5 2.5 0 0 0-3.92-2.06l.02-.19a2.5 2.5 0 0 0-5 0l.02.19c-.4-.28-.89-.44-1.42-.44a2.5 2.5 0 0 0-2.5 2.5c0 1 .59 1.85 1.43 2.25-.84.4-1.43 1.25-1.43 2.25zM12 5.5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5zM3 13a9 9 0 0 0 9 9 9 9 0 0 0-9-9z'],
  ['WORK', T`Arbeit`, 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z'],
  ['SCHOOL', T`Ausbildung`, 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z'],
  ['PEOPLE', T`Gruppe`, 'M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.61c0-1.18.68-2.26 1.76-2.73 1.17-.52 2.61-.91 4.24-.91zM4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58A2.01 2.01 0 0 0 0 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29zM20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4 3.43c0-.81-.48-1.53-1.22-1.85A6.95 6.95 0 0 0 20 14c-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24v-1.57zM12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z'],
  ['HEART', T`Herz`, 'm12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'],
  ['STAR', T`Stern`, 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'],
  ['PAW', T`Pfote`, 'M4.5 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM9 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM15 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM19.5 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.34 14.86c-.87-1.02-1.6-1.89-2.48-2.91-.46-.54-1.05-1.08-1.75-1.32-.11-.04-.22-.07-.33-.09-.25-.04-.52-.04-.78-.04s-.53 0-.79.05c-.11.02-.22.05-.33.09-.7.24-1.28.78-1.75 1.32-.87 1.02-1.6 1.89-2.48 2.91-1.31 1.31-2.92 2.76-2.62 4.79.29 1.02 1.02 2.03 2.33 2.32.73.15 3.06-.44 5.54-.44h.18c2.48 0 4.81.58 5.54.44 1.31-.29 2.04-1.31 2.33-2.32.31-2.04-1.3-3.49-2.61-4.8z'],
];
const known = (list, k) => list.some(([x]) => x === k);
/** Das Aussehen jedes Haushalts, {id: {colour, sign}}. Solange es nur einen gibt und niemand etwas gewählt hat, hat er keines. Sobald es mehrere sind, bekommt jeder von selbst, was die wenigsten haben. */
export function looks() {
  const ids = store.all().map((h) => h.id), was = db.get('homeLooks') ?? {}, out = {};
  // Was diese Fassung nicht kennt, bekommt ein neues.
  for (const id of ids) { const l = Object.hasOwn(was, id) ? was[id] : null; if (known(COLOURS, l?.colour) && known(SIGNS, l?.sign)) out[id] = { colour: l.colour, sign: l.sign }; }
  const rarest = (list, k) => { const n = (x) => Object.values(out).filter((l) => l[k] === x).length; return list.reduce((a, b) => (n(b[0]) < n(a[0]) ? b : a))[0]; };
  if (ids.length > 1) for (const id of ids) out[id] ??= { colour: rarest(COLOURS, 'colour'), sign: rarest(SIGNS, 'sign') };
  if (JSON.stringify(out) !== JSON.stringify(was)) try { db.set('homeLooks', out); } catch { /* Speicher voll: Es gilt, bis die Seite zugeht. */ }
  return out;
}
const choose = (id, l) => db.set('homeLooks', { ...looks(), [id]: l });
/** Das Symbol auf seiner Farbe. Vorgelesen wird es nicht: Der Name steht daneben. now: mit Häkchen, dieser Haushalt ist offen. */
export function badge(l, now = false) {
  const e = el('i.homemark', { 'aria-hidden': 'true' }, shape(SIGNS.find(([k]) => k === (l?.sign ?? 'HOUSE'))[2]), now && el('i.open-one', {}, icon('done')));
  if (l) { e.style.setProperty('--at', `var(--home-${l.colour})`); e.style.setProperty('--on', `var(--on-home-${l.colour})`); }
  return e;
}
/** Hinter dem Namen oben auf jeder Seite: nur ein Hauch der Farbe. */
export function title(l) { setTitle(l?.colour ?? null); }
/** Farbe und Symbol wählen. Beides gilt sofort; changed zeichnet neu, was dahinter liegt. */
export function chooser(id, changed) {
  const now = () => looks()[id] ?? { colour: 'BLUE', sign: 'HOUSE' }, top = el('.row.whose');
  const pick = (k, x) => () => { choose(id, { ...now(), [k]: x }); fill(); changed(); };
  const colours = el('.swatches', { role: 'group', 'aria-label': T`Farbe` }, COLOURS.map(([k, n]) => { const b = el('button', { 'aria-label': n, 'data-k': k, onclick: pick('colour', k) }, icon('check')); b.style.backgroundColor = `var(--home-${k})`; b.style.color = `var(--on-home-${k})`; return b; }));
  const signs = el('.swatches.symbols', { role: 'group', 'aria-label': T`Symbol` }, SIGNS.map(([k, n, d]) => el('button', { 'aria-label': n, 'data-k': k, onclick: pick('sign', k) }, shape(d))));
  const fill = () => {
    const l = now(); top.replaceChildren(badge(looks()[id]), el('b.grow', {}, store.one(id).name));
    for (const [box, k] of [[colours, l.colour], [signs, l.sign]]) for (const b of box.children) b.setAttribute('aria-pressed', String(b.dataset.k === k));
  };
  fill(); return [top, colours, signs];
}
