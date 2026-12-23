// Findet und liest Text in einem Foto (PP-OCRv5), abseits der Oberfläche. Der Ablauf entspricht dem von PaddleOCR.
importScripts('model/ort.wasm.min.js');
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = { mjs: new URL('model/ort-loader.js', location.href).href, wasm: new URL('model/ort-wasm-simd-threaded.wasm', location.href).href };
/** Längere Seite fürs Suchen; Höhe einer Zeile fürs Lesen. */
const SEARCH = 1280, HEIGHT = 48;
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

/** Das kleinste gedrehte Rechteck um Punkte: {x, y (Mitte), w, h, a (Winkel)}, w ist die längere Seite. */
function around(points) {
  points.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const half = (ps) => { const s = []; for (const p of ps) { while (s.length > 1 && (s.at(-1)[0] - s.at(-2)[0]) * (p[1] - s.at(-2)[1]) - (s.at(-1)[1] - s.at(-2)[1]) * (p[0] - s.at(-2)[0]) <= 0) s.pop(); s.push(p); } s.pop(); return s; };
  const hull = [...half(points), ...half([...points].reverse())]; let best = null;
  for (let i = 0; i < hull.length; i++) {
    const [ax, ay] = hull[i], [bx, by] = hull[(i + 1) % hull.length], a = Math.atan2(by - ay, bx - ax), c = Math.cos(a), s = Math.sin(a);
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const [x, y] of hull) { const u = x * c + y * s, v = y * c - x * s; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    if (!best || (u1 - u0) * (v1 - v0) < best.area) { const u = (u0 + u1) / 2, v = (v0 + v1) / 2; best = { area: (u1 - u0) * (v1 - v0), x: u * c - v * s, y: u * s + v * c, w: u1 - u0 + 1, h: v1 - v0 + 1, a }; }
  }
  if (!best) return null;
  let { x, y, w, h, a } = best;
  if (h > w) { [w, h] = [h, w]; a += Math.PI / 2; }
  while (a > Math.PI / 2) a -= Math.PI; while (a <= -Math.PI / 2) a += Math.PI;
  return { x, y, w, h, a };
}
/** Wo Text steht. */
async function find(m, image) {
  const f = Math.min(1, SEARCH / Math.max(image.w, image.h)), w = Math.max(32, Math.round((image.w * f) / 32) * 32), h = Math.max(32, Math.round((image.h * f) / 32) * 32);
  const input = shrink(image, w, h), n = w * h;
  for (let c = 0; c < 3; c++) for (let i = 0; i < n; i++) input[c * n + i] = (input[c * n + i] / 255 - MEAN[c]) / SPREAD[c];
  const map = (await m.find.run({ [m.find.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, h, w]) }))[m.find.outputNames[0]].data;
  const seen = new Uint8Array(n), stack = new Int32Array(n), found = [], sx = image.w / w, sy = image.h / h;
  for (let i = 0; i < n; i++) {
    if (seen[i] || map[i] <= 0.3) continue;
    let top = 0, sum = 0, count = 0; const left = new Map(), right = new Map(); stack[top++] = i; seen[i] = 1;
    while (top) {
      const k = stack[--top], x = k % w, y = (k / w) | 0; sum += map[k]; count++;
      if (!(left.get(y) <= x)) left.set(y, x); if (!(right.get(y) >= x)) right.set(y, x);
      for (let b = Math.max(0, y - 1); b <= Math.min(h - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(w - 1, x + 1); a++) { const q = b * w + a; if (!seen[q] && map[q] > 0.3) { seen[q] = 1; stack[top++] = q; } }
    }
    if (count < 12 || sum / count < 0.55) continue;
    const box = around([...left].map(([y, x]) => [x * sx, y * sy]).concat([...right].map(([y, x]) => [x * sx, y * sy])));
    if (!box) continue;
    // Das Modell markiert nur den Kern der Zeile.
    const grow = (box.w * box.h * 1.6) / (2 * (box.w + box.h)); box.w += 2 * grow; box.h += 2 * grow;
    if (box.h > 6 && box.w > 6) found.push(box);
  }
  return found;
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
/** Alle Textstücke eines Bildes: [{text, x, y (Mitte des linken Randes), height, angle}]. */
async function all(m, image) {
  let boxes = await find(m, image);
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
    const a = b.a + turn; out.push({ text, x: b.x - (Math.cos(a) * b.w) / 2, y: b.y - (Math.sin(a) * b.w) / 2, height: b.h, angle: (a * 180) / Math.PI });
  }
  return out;
}
onmessage = async ({ data }) => {
  try { ready ||= start(); const m = await ready; postMessage({ pieces: data.image ? await all(m, data.image) : [] }); } catch (e) { ready = null; postMessage({ error: String(e) }); }
};
