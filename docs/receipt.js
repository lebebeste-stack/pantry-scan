// Liest einen fotografierten Kassenzettel, ganz auf dem Gerät. Die Texterkennung wird erst auf Wunsch geladen.
import { has, fetchAll } from './see.js';

const ORT = [['model/ort-wasm-simd-threaded.wasm', 14848852], ['model/ort-loader.js', 24738], ['model/ort.wasm.min.js', 53755]];
const FILES = [...ORT, ['read/find-1.onnx', 4826518], ['read/read-1.onnx', 8042023], ['read/letters.txt', 2615]];
/** So gross wird ein Foto höchstens gelesen, längere Seite in Pixeln. */
const MOST = 3000;
export const isReady = () => has(FILES);
export const download = (progress) => fetchAll(FILES, progress);

let worker = null, waiting = null;
function run(message, transfer = []) {
  return new Promise((ok, no) => {
    if (!worker) {
      worker = new Worker('read-worker.js');
      worker.onmessage = ({ data }) => { const w = waiting; waiting = null; data.error ? w?.no(new Error(data.error)) : w?.ok(data.pieces); };
      worker.onerror = (e) => { const w = waiting; waiting = null; close(); w?.no(new Error(e.message || 'Worker')); };
    }
    waiting = { ok, no }; worker.postMessage(message, transfer);
  });
}
/** Gibt den Speicher wieder frei. */
export function close() { worker?.terminate(); worker = null; waiting?.no(new Error('geschlossen')); waiting = null; }

/** Die Textstücke auf einem Foto (Blob), nach Zeilen geordnet: [{text, x, y, height, angle}]. */
export async function readPhoto(photo) {
  const image = await createImageBitmap(photo), f = Math.min(1, MOST / Math.max(image.width, image.height)), canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * f); canvas.height = Math.round(image.height * f);
  const g = canvas.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high';
  g.drawImage(image, 0, 0, canvas.width, canvas.height); image.close();
  const px = g.getImageData(0, 0, canvas.width, canvas.height).data, size = { w: canvas.width, h: canvas.height };
  canvas.width = canvas.height = 0; // Safari gibt den Speicher sonst erst spät frei.
  return inRows(await run({ image: { px, ...size } }, [px.buffer]));
}

/** Grade der Fläche, mit der die Neigung der Schrift über den Zettel beschrieben wird: gedreht, schräg von der Seite, gewölbt. */
const SURFACE = (u, v) => [1, u, v, u * u, u * v, v * v];
/**
 * Bringt Name und Preis zusammen. Kassenzettel wölben sich und liegen selten gerade, darum hat jede Stelle ihre eigene Neigung.
 * Sie wird aus allen Stücken geschätzt, und jedes Stück wandert ihr entlang an den linken Rand. Was dort auf gleicher Höhe ankommt, ist eine Zeile.
 */
export function inRows(pieces) {
  if (!pieces.length) return [];
  const middle = (a) => [...a].sort((x, y) => x - y)[a.length >> 1], turn = (-middle(pieces.map((p) => p.angle)) * Math.PI) / 180, c = Math.cos(turn), s = Math.sin(turn);
  const all = pieces.map((p) => { const a = (p.angle * Math.PI) / 180 + turn; return { p, x: p.x * c - p.y * s, y: p.x * s + p.y * c, h: p.height, w: p.width, slope: Math.tan(Math.atan2(Math.sin(a), Math.cos(a))) }; });
  const x0 = Math.min(...all.map((q) => q.x)), y0 = Math.min(...all.map((q) => q.y)), W = Math.max(...all.map((q) => q.x + q.w)) - x0 || 1, H = Math.max(...all.map((q) => q.y)) - y0 || 1;
  const at = (x, y) => SURFACE((2 * (x - x0)) / W - 1, (2 * (y - y0)) / H - 1), n = SURFACE(0, 0).length, long = all.filter((q) => q.w > 3 * q.h).map((q) => ({ t: at(q.x + q.w / 2, q.y), slope: q.slope, weight: q.w / q.h }));
  // Kleinste Quadrate; Ausreisser zählen in jeder Runde weniger.
  let k = Array(n).fill(0); const slope = (t) => t.reduce((z, v, i) => z + v * k[i], 0);
  if (long.length > n) for (let round = 0; round < 5; round++) {
    const m = k.map(() => Array(n + 1).fill(0));
    for (const q of long) { const g = q.weight / (1 + (round && ((q.slope - slope(q.t)) / 0.02) ** 2)); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) m[i][j] += g * q.t[i] * q.t[j]; m[i][n] += g * q.t[i] * q.slope; } }
    const calm = m[0][0] * 5e-4; for (let i = 1; i < n; i++) m[i][i] += calm;
    for (let i = 0; i < n; i++) { const d = m[i][i] || 1; for (let j = i; j <= n; j++) m[i][j] /= d; for (let r = 0; r < n; r++) if (r !== i) { const e = m[r][i]; for (let j = i; j <= n; j++) m[r][j] -= e * m[i][j]; } }
    k = m.map((r) => r[n]);
  }
  for (const q of all) { let { x, y } = q; const d = (x0 - x) / 16; for (let i = 0; i < 16; i++) { y += d * slope(at(x + d / 2, y)); x += d; } q.row = y; }
  const rows = [], mean = (r) => r.reduce((z, q) => z + q.row, 0) / r.length, over = (a, b) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) - Math.min(a.h, b.h) > 0.3 * Math.min(a.w, b.w);
  for (const q of all.sort((a, b) => a.row - b.row)) {
    const fit = rows.slice(-3).filter((r) => Math.abs(mean(r) - q.row) < 0.5 * Math.min(q.h, Math.max(...r.map((o) => o.h))) && !r.some((o) => over(o, q)));
    if (fit.length) fit.reduce((a, b) => (Math.abs(mean(b) - q.row) < Math.abs(mean(a) - q.row) ? b : a)).push(q); else rows.push([q]);
  }
  const far = 2 * Math.max(...all.map((q) => q.h));
  return rows.sort((a, b) => mean(a) - mean(b)).flatMap((r, i) => r.sort((a, b) => a.x - b.x).map((q) => ({ text: q.p.text, x: q.x, y: i * far, height: q.h, angle: 0 })));
}
