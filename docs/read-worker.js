// Findet und liest Text in einem Foto (PP-OCRv5), abseits der Oberfläche. Der Ablauf entspricht dem von PaddleOCR.
importScripts('model/ort.wasm.min.js');
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = { mjs: new URL('model/ort-loader.js', location.href).href, wasm: new URL('model/ort-wasm-simd-threaded.wasm', location.href).href };
/** Längere Seite fürs Suchen; Höhe einer Zeile fürs Lesen. */
const SEARCH = 1280, HEIGHT = 48;
/** Zeilenhöhe beim Suchen: darunter wird es unsicher, so hoch soll sie dann sein, und höchstens so viele Punkte. */
const SMALL = 19, CLEAR = 26, MOST = 2.6e6;
let ready = null;
async function start() {
  const get = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error('Modell fehlt'); return r; };
  const [a, b, t] = await Promise.all([get('read/find-1.onnx').then((r) => r.arrayBuffer()), get('read/read-1.onnx').then((r) => r.arrayBuffer()), get('read/letters.txt').then((r) => r.text())]);
  const open = (m) => ort.InferenceSession.create(new Uint8Array(m), { executionProviders: ['wasm'], logSeverityLevel: 3 });
  return { find: await open(a), read: await open(b), letters: ['', ...t.split('\n'), ' '] };
}

/** Bild als {px: RGBA, w, h}, auf w × h verkleinert. Beim Verkleinern zählen alle Punkte, sonst zerfällt dünne Schrift. */
function shrink({ px, w, h }, nw, nh) {
  const out = new Float32Array(3 * nw * nh), fx = w / nw, fy = h / nh, sx = Math.max(1, Math.round(fx)), sy = Math.max(1, Math.round(fy));
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
    let r = 0, g = 0, b = 0;
    for (let j = 0; j < sy; j++) for (let i = 0; i < sx; i++) { const k = 4 * (Math.min(h - 1, ((y + (j + 0.5) / sy) * fy) | 0) * w + Math.min(w - 1, ((x + (i + 0.5) / sx) * fx) | 0)); r += px[k]; g += px[k + 1]; b += px[k + 2]; }
    const n = sx * sy, at = y * nw + x;
    out[at] = b / n; out[nw * nh + at] = g / n; out[2 * nw * nh + at] = r / n;
  }
  return out;
}
const MEAN = [0.485, 0.456, 0.406], SPREAD = [0.229, 0.224, 0.225];

/** Das kleinste gedrehte Rechteck um Punkte: {x, y (Mitte), w, h, a (Winkel)}, w ist die längere Seite. Mit along liegt w in dieser Richtung. */
function around(points, along) {
  points.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const half = (ps) => { const s = []; for (const p of ps) { while (s.length > 1 && (s.at(-1)[0] - s.at(-2)[0]) * (p[1] - s.at(-2)[1]) - (s.at(-1)[1] - s.at(-2)[1]) * (p[0] - s.at(-2)[0]) <= 0) s.pop(); s.push(p); } s.pop(); return s; };
  const hull = [...half(points), ...half([...points].reverse())]; let best = null;
  for (let i = 0; i < hull.length && !(best && along !== undefined); i++) {
    const [ax, ay] = hull[i], [bx, by] = hull[(i + 1) % hull.length], a = along ?? Math.atan2(by - ay, bx - ax), c = Math.cos(a), s = Math.sin(a);
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const [x, y] of hull) { const u = x * c + y * s, v = y * c - x * s; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    if (!best || (u1 - u0) * (v1 - v0) < best.area) { const u = (u0 + u1) / 2, v = (v0 + v1) / 2; best = { area: (u1 - u0) * (v1 - v0), x: u * c - v * s, y: u * s + v * c, w: u1 - u0 + 1, h: v1 - v0 + 1, a }; }
  }
  if (!best) return null;
  let { x, y, w, h, a } = best;
  if (h > w && along === undefined) { [w, h] = [h, w]; a += Math.PI / 2; }
  while (a > Math.PI / 2) a -= Math.PI; while (a <= -Math.PI / 2) a += Math.PI;
  return { x, y, w, h, a };
}
const middle = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
/** Wie weit zwei Richtungen auseinanderliegen; hin und zurück gilt als gleich. */
const off = (a, b) => { const d = Math.abs(a - b) % Math.PI; return Math.min(d, Math.PI - d); };
/** Wo Text steht. Ist die Schrift auf einem langen Zettel dafür zu klein, wird grösser nochmals gesucht: Sonst fehlen zuerst die kurzen Preise. */
async function find(m, image) {
  const f = Math.min(1, SEARCH / Math.max(image.w, image.h)), first = await search(m, image, f), tall = middle(first.map((b) => b.h * f));
  const g = Math.min(1, (f * CLEAR) / tall, Math.sqrt(MOST / (image.w * image.h)));
  return tall < SMALL && g > 1.15 * f ? search(m, image, g) : first;
}
async function search(m, image, f) {
  const w = Math.max(32, Math.round((image.w * f) / 32) * 32), h = Math.max(32, Math.round((image.h * f) / 32) * 32);
  const input = shrink(image, w, h), n = w * h;
  for (let c = 0; c < 3; c++) for (let i = 0; i < n; i++) input[c * n + i] = (input[c * n + i] / 255 - MEAN[c]) / SPREAD[c];
  const map = (await m.find.run({ [m.find.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, h, w]) }))[m.find.outputNames[0]].data;
  const stack = new Int32Array(n), seen = new Uint8Array(n), sx = image.w / w, sy = image.h / h;
  /** Zusammenhängende Flecken unter den Punkten from, die über der Schwelle liegen. */
  const spots = (from, above) => {
    const out = []; for (const i of from) seen[i] = 0;
    for (const i of from) {
      if (seen[i] || map[i] <= above) continue;
      let top = 0, sum = 0; const all = [], left = new Map(), right = new Map(); stack[top++] = i; seen[i] = 1;
      while (top) {
        const k = stack[--top], x = k % w, y = (k / w) | 0; sum += map[k]; all.push(k);
        if (!(left.get(y) <= x)) left.set(y, x); if (!(right.get(y) >= x)) right.set(y, x);
        for (let b = Math.max(0, y - 1); b <= Math.min(h - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(w - 1, x + 1); a++) { const q = b * w + a; if (!seen[q] && map[q] > above) { seen[q] = 1; stack[top++] = q; } }
      }
      if (all.length < 12 || sum / all.length < 0.55) continue;
      out.push({ all, edge: [...left].map(([y, x]) => [x * sx, y * sy]).concat([...right].map(([y, x]) => [x * sx, y * sy])) });
    }
    return out;
  };
  const box = (spot, along) => {
    const b = around(spot.edge, along); if (!b) return null;
    // Das Modell markiert nur den Kern der Zeile.
    const grow = (b.w * b.h * 1.6) / (2 * (b.w + b.h)); b.w += 2 * grow; b.h += 2 * grow;
    return b;
  };
  const bright = []; for (let i = 0; i < n; i++) if (map[i] > 0.3) bright.push(i);
  const found = spots(bright, 0.3).map((s) => ({ s, b: box(s) })).filter((q) => q.b); if (!found.length) return [];
  // In welche Richtung die meiste Schrift läuft, und wie hoch eine Zeile ist.
  const main = found.map(({ b }) => [b.a, found.reduce((z, o) => z + (off(o.b.a, b.a) < 0.26 ? o.b.w : 0), 0) + b.w / 1e3]).reduce((a, b) => (b[1] > a[1] ? b : a))[0];
  const lines = found.filter(({ b }) => off(b.a, main) < 0.26 && b.w > 2 * b.h), tall = lines.length > 3 ? middle(lines.map((q) => q.b.h)) : Infinity;
  /** Dicht untereinander stehende Preise laufen zu einem Fleck zusammen: mit strengerer Schwelle trennen, bis jede Zeile für sich steht. */
  const split = (spot, above) => {
    if (above > 0.9) return null;
    const parts = spots(spot.all, above); if (parts.length < 2) return parts.length ? split(parts[0], above + 0.1) : null;
    const flat = parts.map((p) => ({ p, b: box(p, main) })).filter((q) => q.b).map((q) => ({ ...q, v: q.b.y * Math.cos(main) - q.b.x * Math.sin(main) }));
    if (!flat.some((a) => flat.some((b) => Math.abs(a.v - b.v) > 0.6 * tall))) return null;
    return flat.flatMap(({ p, b }) => { const more = b.h > 1.5 * tall && split(p, above + 0.1); if (more) return more; const d = Math.max(0, tall - b.h); b.h += d; b.w += d; return [b]; });
  };
  return join(found.flatMap(({ s, b }) => {
    // Eine einzelne Ziffer ist fast quadratisch, ihre Richtung ist Zufall.
    if (off(b.a, main) > 0.6 || (b.w < 1.7 * b.h && off(b.a, main) > 0.15)) b = box(s, main);
    return (b.h > 1.5 * tall && split(s, 0.4)) || [b];
  }).filter((b) => b.h > 6 && b.w > 6 && b.w > 0.3 * b.h));
}
/** Hängt kurze Stücke an ihren Nachbarn, wenn dazwischen kaum Platz ist: "2" und ".59". Lange bleiben getrennt, sonst färbt eine Artikelnummer auf den Namen davor ab. */
function join(boxes) {
  const left = [...boxes].sort((a, b) => a.x * Math.cos(a.a) + a.y * Math.sin(a.a) - a.w / 2 - (b.x * Math.cos(b.a) + b.y * Math.sin(b.a) - b.w / 2)), out = [];
  while (left.length) {
    let box = left.shift();
    for (let i = 0; i < left.length; i++) {
      // Lage des anderen Stücks von diesem aus gesehen; die Richtung gibt das längere vor.
      const o = left[i], a = o.w > box.w ? o.a : box.a, c = Math.cos(a), s = Math.sin(a), dx = o.x - box.x, dy = o.y - box.y, u = dx * c + dy * s, v = dy * c - dx * s, h = Math.min(box.h, o.h);
      if (Math.min(box.w, o.w) > 2.2 * h || Math.max(box.h, o.h) > 1.7 * h || Math.abs(v) > 0.35 * h || off(o.a, box.a) > 0.35) continue;
      const gap = Math.abs(u) - (box.w + o.w) / 2; if (gap > 0.1 * h || gap < -0.9 * h) continue;
      const from = Math.min(-box.w / 2, u - o.w / 2), to = Math.max(box.w / 2, u + o.w / 2), up = Math.min(-box.h / 2, v - o.h / 2), down = Math.max(box.h / 2, v + o.h / 2), mu = (from + to) / 2, mv = (up + down) / 2;
      box = { x: box.x + mu * c - mv * s, y: box.y + mu * s + mv * c, w: to - from, h: down - up, a }; left.splice(i, 1); i = -1;
    }
    out.push(box);
  }
  return out;
}
/** Liest eine Stelle: {text, sure}. turn dreht sie zusätzlich. */
async function read(m, { px, w, h }, box, turn = 0) {
  const nw = Math.max(16, Math.min(3200, Math.round((box.w / box.h) * HEIGHT))), wide = Math.ceil(nw / 32) * 32, n = wide * HEIGHT, input = new Float32Array(3 * n), a = box.a + turn, c = Math.cos(a), s = Math.sin(a);
  const dx = box.w / nw, dy = box.h / HEIGHT, some = Math.max(1, Math.min(3, Math.round(dy)));
  for (let y = 0; y < HEIGHT; y++) for (let x = 0; x < nw; x++) {
    let r = 0, g = 0, b = 0;
    for (let j = 0; j < some; j++) for (let i = 0; i < some; i++) {
      const u = (x + (i + 0.5) / some) * dx - box.w / 2, v = (y + (j + 0.5) / some) * dy - box.h / 2;
      const X = Math.min(w - 1.001, Math.max(0, box.x + u * c - v * s - 0.5)), Y = Math.min(h - 1.001, Math.max(0, box.y + u * s + v * c - 0.5)), k = 4 * ((Y | 0) * w + (X | 0)), p = X - (X | 0), q = Y - (Y | 0);
      const at = (o) => (px[k + o] * (1 - p) + px[k + 4 + o] * p) * (1 - q) + (px[k + 4 * w + o] * (1 - p) + px[k + 4 * w + 4 + o] * p) * q;
      r += at(0); g += at(1); b += at(2);
    }
    const z = some * some * 127.5, at = y * wide + x; input[at] = b / z - 1; input[n + at] = g / z - 1; input[2 * n + at] = r / z - 1;
  }
  const out = (await m.read.run({ [m.read.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, HEIGHT, wide]) }))[m.read.outputNames[0]], [, steps, letters] = out.dims;
  let text = '', sure = 0, count = 0, last = 0;
  for (let t = 0; t < steps; t++) {
    let best = 0, p = -1; for (let l = 0; l < letters; l++) { const v = out.data[t * letters + l]; if (v > p) { p = v; best = l; } }
    if (best && best !== last) { text += m.letters[best]; sure += p; count++; } last = best;
  }
  return { text: text.trim(), sure: count ? sure / count : 0 };
}
/** Alle Textstücke eines Bildes: [{text, x, y (Mitte des linken Randes), height, angle, width, sure}]. */
async function all(m, image) {
  const boxes = await find(m, image);
  if (!boxes.length) return [];
  // Bei hochkant liegenden Zeilen springt der Winkel zwischen 90 und −90 Grad: alle wie die längste ausrichten.
  const main = boxes.reduce((a, b) => (b.w > a.w ? b : a)).a;
  for (const b of boxes) { while (b.a - main > Math.PI / 2) b.a -= Math.PI; while (b.a - main < -Math.PI / 2) b.a += Math.PI; }
  // Flach über dem Tisch weiss das Handy oft nicht, wo oben ist: an den längsten Zeilen ausprobieren.
  const long = [...boxes].sort((a, b) => b.w - a.w).slice(0, 5); let turn = 0, up = 0, down = 0;
  for (const b of long) { up += (await read(m, image, b)).sure; down += (await read(m, image, b, Math.PI)).sure; }
  if (down > up) turn = Math.PI;
  const out = [];
  for (const b of boxes) {
    const { text, sure } = await read(m, image, b, turn); if (!text || sure < 0.5) continue;
    const a = b.a + turn; out.push({ text, x: b.x - (Math.cos(a) * b.w) / 2, y: b.y - (Math.sin(a) * b.w) / 2, height: b.h, angle: (a * 180) / Math.PI, width: b.w, sure });
  }
  return out;
}
/** Wie ReceiptImage.kt der App: nimmt Rauschen, Licht und Schatten weg und macht blassen Druck schwarz auf weiss. Überschreibt das Bild, das spart auf dem Handy viel Speicher. */
function even({ px, w, h }) {
  const B = 4, R = 8, n = w * h, gray = new Uint8Array(n), across = new Uint16Array(n), soft = new Float32Array(n);
  for (let i = 0; i < n; i++) gray[i] = (px[4 * i] * 77 + px[4 * i + 1] * 150 + px[4 * i + 2] * 29) >> 8;
  for (let y = 0; y < h; y++) for (let x = 0, r = y * w; x < w; x++) across[r + x] = gray[r + Math.max(0, x - 1)] + gray[r + x] + gray[r + Math.min(w - 1, x + 1)];
  for (let y = 0; y < h; y++) { const a = Math.max(0, y - 2) * w, b = Math.max(0, y - 1) * w, c = y * w, d = Math.min(h - 1, y + 1) * w, e = Math.min(h - 1, y + 2) * w; for (let x = 0; x < w; x++) soft[c + x] = (across[b + x] + across[c + x] + across[d + x]) / 9; }
  const bw = Math.ceil(w / B), bh = Math.ceil(h / B), light = new Float32Array(bw * bh), ink = new Float32Array(bw * bh), line = new Float32Array(Math.max(bw, bh));
  const share = (a) => { for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) a[y * bw + x] /= Math.min(B, w - x * B) * Math.min(B, h - y * B); };
  const pass = (a, from, step, n) => { let sum = 0; for (let k = -R; k <= R; k++) sum += a[from + step * Math.min(n - 1, Math.max(0, k))]; for (let i = 0; i < n; i++) { line[i] = sum / (2 * R + 1); sum += a[from + step * Math.min(n - 1, i + R + 1)] - a[from + step * Math.max(0, i - R)]; } for (let i = 0; i < n; i++) a[from + step * i] = line[i]; };
  const blur = (a) => { for (let y = 0; y < bh; y++) pass(a, y * bw, 1, bw); for (let x = 0; x < bw; x++) pass(a, x, bw, bh); };
  for (let y = 0; y < h; y++) for (let x = 0, b = ((y / B) | 0) * bw; x < w; x++) light[b + ((x / B) | 0)] += soft[y * w + x]; share(light); blur(light);
  for (let y = 0; y < h; y++) for (let x = 0, b = ((y / B) | 0) * bw; x < w; x++) { const k = b + ((x / B) | 0), d = soft[y * w + x] / Math.max(1, light[k]) - 1; ink[k] += d * d; } share(ink); blur(ink);
  for (let i = 0; i < ink.length; i++) ink[i] = Math.min(600, 55 / Math.max(0.02, Math.sqrt(ink[i])));
  const paper = new Float32Array(bw), force = new Float32Array(bw);
  for (let y = 0; y < h; y++) {
    const fy = Math.min(bh - 1, Math.max(0, (y + 0.5) / B - 0.5)), y0 = (fy | 0) * bw, y1 = Math.min((fy | 0) + 1, bh - 1) * bw, ty = fy - (fy | 0);
    for (let x = 0; x < bw; x++) { paper[x] = light[y0 + x] * (1 - ty) + light[y1 + x] * ty; force[x] = ink[y0 + x] * (1 - ty) + ink[y1 + x] * ty; }
    for (let x = 0; x < w; x++) { const fx = Math.min(bw - 1, Math.max(0, (x + 0.5) / B - 0.5)), x0 = fx | 0, x1 = Math.min(x0 + 1, bw - 1), tx = fx - x0, d = soft[y * w + x] / Math.max(1, paper[x0] * (1 - tx) + paper[x1] * tx) - 1, v = 235 + d * (force[x0] * (1 - tx) + force[x1] * tx), k = 4 * (y * w + x); px[k] = px[k + 1] = px[k + 2] = v; px[k + 3] = 255; }
  }
  return { px, w, h };
}
/** Unter dieser mittleren Sicherheit oder mit weniger Stücken lohnt sich eine zweite Lesung mit kräftigerem Druck (reading: 1). In dunklen und blassen Fotos findet sie anderthalbmal so viele Namen, sonst bringt sie nichts und dauert nur. */
const SURE = 0.93, FEW = 12;
async function pieces(m, image) {
  const first = await all(m, image);
  if (first.length >= FEW && first.reduce((n, p) => n + p.sure, 0) / first.length >= SURE) return first;
  if (first.length) postMessage({ first });
  try { return [...first, ...(await all(m, even(image))).map((p) => ({ ...p, reading: 1 }))]; } catch (e) { if (!first.length) throw e; console.warn(e); return first; }
}
onmessage = async ({ data }) => {
  try { ready ||= start(); const m = await ready; postMessage({ pieces: data.image ? await pieces(m, data.image) : [] }); } catch (e) { ready = null; postMessage({ error: String(e) }); }
};
