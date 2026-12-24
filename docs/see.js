// Erkennt eine lose Zutat auf einem Foto, ganz auf dem Gerät. Das Bildmodell wird erst auf Wunsch geladen.
const STORE = 'sight-1', SIZE = 224, DIM = 768, ZOOMS = [1, 0.7];
const FILES = [['model/sight-1.onnx', 54630849], ['model/ort-wasm-simd-threaded.wasm', 14848852], ['model/ort-loader.js', 24738], ['model/ort.wasm.min.js', 53755]];
/** Unter diesen Oberbegriffen stehen ganz verschiedene Dinge, nicht nur Sorten (wie MIXED in der Android-App). */
const MIXED = new Set(['fruit', 'berries', 'nuts', 'spices', 'herbs', 'vegmix', 'rootveg', 'pasta', 'cheese', 'beans', 'cabbage', 'mushroom', 'pickles', 'lemon', 'baking', 'juice', 'cream']);

/** Ob diese Dateien ([Name, Grösse]) schon auf dem Gerät sind. */
export async function has(files) {
  try { const c = await caches.open(STORE); return (await Promise.all(files.map(([f]) => c.match(f)))).every(Boolean); } catch { return false; }
}
export const isReady = () => has(FILES);
/** Ob der Browser schnell genug rechnen kann (WebAssembly mit SIMD). Auf dem iPhone geht das ab iOS 16.4, älteren nützt auch das Laden nichts. */
export const able = () => { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch { return false; } };
/** Lädt das Modell und meldet den Fortschritt von 0 bis 1. */
export const download = (progress) => fetchAll(FILES, progress);
export async function fetchAll(files, progress) {
  const c = await caches.open(STORE), all = files.reduce((n, f) => n + f[1], 0); let got = 0;
  for (const [f, size] of files) {
    if (!await c.match(f)) {
      const r = await fetch(f); if (!r.ok) throw new Error(f);
      const parts = [], from = r.body.getReader(); let n = 0;
      for (;;) { const { done, value } = await from.read(); if (done) break; parts.push(value); n += value.length; progress((got + n) / all); }
      if (n !== size) throw new Error('unvollständig: ' + f);
      await c.put(f, new Response(new Blob(parts), { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } }));
    }
    got += size; progress(got / all);
  }
}

let labels = null;
export const parseLabels = (txt, bytes) => ({ rows: txt.trim().split('\n').map((l) => l.split('|')), vectors: new Int8Array(bytes) });
async function loadLabels() {
  const [t, b] = await Promise.all([fetch('data/looks.txt').then((r) => r.text()), fetch('data/looks.bin').then((r) => r.arrayBuffer())]);
  return labels = parseLabels(t, b);
}
/** Die wahrscheinlichsten Zutaten zu den Bildvektoren, beste zuerst; leer, wenn kein Essen zu sehen ist. */
export function suggest({ rows, vectors }, images, max = 4) {
  const p = new Float64Array(rows.length);
  for (const e of images) {
    const z = rows.map((_, i) => {
      let dot = 0, a = 0, b = 0;
      for (let d = 0, o = i * DIM; d < DIM; d++) { const l = vectors[o + d]; dot += e[d] * l; a += e[d] * e[d]; b += l * l; }
      return 100 * dot / Math.sqrt(a * b);
    });
    const top = Math.max(...z), x = z.map((v) => Math.exp(v - top)), sum = x.reduce((s, v) => s + v, 0);
    x.forEach((v, i) => { p[i] += v / sum / images.length; });
  }
  const groups = new Map(); let background = 0;
  rows.forEach(([key, label, kind], i) => {
    if (key === '_bg') { background += p[i]; return; }
    const id = kind && MIXED.has(key) ? key + '|' + kind : key;
    const g = groups.get(id) ?? { key, label, p: 0, kinds: new Map() }; groups.set(id, g);
    g.p += p[i]; if (kind) g.kinds.set(kind, (g.kinds.get(kind) ?? 0) + p[i]);
  });
  const best = [...groups.values()].sort((a, b) => b.p - a.p);
  if (background > best[0].p) return [];
  const names = new Set();
  for (const g of best) {
    if (names.size >= max || (names.size && g.p < 0.01)) break;
    // Die Sorte nennen, wenn eine klar heraussticht.
    const all = [...g.kinds].sort((a, b) => b[1] - a[1]), kind = all[0];
    names.add(kind && kind[1] >= 0.6 * g.p ? kind[0] : g.label);
  }
  return [...names];
}

let worker = null, waiting = null;
function run(message, transfer = []) {
  return new Promise((ok, no) => {
    if (!worker) {
      worker = new Worker('see-worker.js');
      worker.onmessage = ({ data }) => { const w = waiting; waiting = null; data.error ? w?.no(new Error(data.error)) : w?.ok(data.vectors); };
      worker.onerror = (e) => { const w = waiting; close(); w?.no(new Error(e.message || 'Worker')); };
    }
    waiting = { ok, no }; worker.postMessage(message, transfer);
  });
}
/** Gibt den Speicher wieder frei. */
export function close() { worker?.terminate(); worker = null; waiting?.no(new Error('geschlossen')); waiting = null; }

/** Was in der Mitte des Bildes (Video oder Canvas) zu sehen ist. */
export async function look(image, width, height) {
  const input = new Float32Array(ZOOMS.length * 3 * SIZE * SIZE), canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const g = canvas.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high';
  ZOOMS.forEach((zoom, n) => {
    const side = Math.min(width, height) * zoom;
    g.drawImage(image, (width - side) / 2, (height - side) / 2, side, side, 0, 0, SIZE, SIZE);
    const px = g.getImageData(0, 0, SIZE, SIZE).data, plane = SIZE * SIZE;
    for (let i = 0; i < plane; i++) for (let c = 0; c < 3; c++) input[(n * 3 + c) * plane + i] = px[i * 4 + c] / 127.5 - 1;
  });
  if (!labels) await loadLabels();
  return suggest(labels, await run({ input, count: ZOOMS.length, size: SIZE }, [input.buffer]));
}
