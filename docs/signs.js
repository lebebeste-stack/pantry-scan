// Zeichnungen von Lebensmitteln, fertigen Gerichten und dem, was man sonst noch einkauft. Es sind dieselben wie in der App: je Zeile ein Name und ein SVG-Pfad in einem Kasten von 960 × 960.
import { el } from './dom.js';

let shapes = null, loading = null; const waiting = [];
/** Zusammen 280 kB, darum erst, wenn eine zu sehen ist. */
const load = () => (loading ||= Promise.all(['own', 'noto'].map(async (n) => { const r = await fetch(`data/signs/${n}.txt`); if (!r.ok) throw new Error(n); return r.text(); })).then((all) => {
  shapes = new Map(all.join('\n').split('\n').filter((l) => l && l[0] !== '#').map((l) => { const at = l.indexOf(' '); return [l.slice(0, at), l.slice(at + 1)]; }));
}).catch((e) => { loading = null; console.warn('Zeichnungen fehlen', e); }).then(() => { for (const w of waiting.splice(0)) fill(...w); }));

function fill(e, id, name) {
  const d = shapes?.get(id);
  if (!d) { e.textContent = [...name].find((c) => /[\p{L}\p{N}]/u.test(c))?.toUpperCase() ?? ''; return; }
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path');
  s.setAttribute('viewBox', '0 0 960 960'); p.setAttribute('d', d); s.append(p); e.replaceChildren(s);
}
/** Die Zeichnung mit dieser Kennung, sonst der erste Buchstabe des Namens. Vorlesehilfen übergehen sie: Der Name steht daneben. */
export function sign(id, name) {
  const e = el('i.sign', { 'aria-hidden': 'true' });
  if (id && !shapes) { waiting.push([e, id, name]); load(); } else fill(e, id, name);
  return e;
}
/** Ob es diese Zeichnung hier gibt. Eine Karte aus einer neueren Version kann eine haben, die noch fehlt; vor dem Laden weiss das niemand. */
export const hasSign = (id) => !!id && (!shapes || shapes.has(id));
