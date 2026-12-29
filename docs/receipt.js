// Liest einen fotografierten Kassenzettel, ganz auf dem Gerät. Die Texterkennung wird erst auf Wunsch geladen.
import { has, fetchAll } from './see.js';
export { able } from './see.js';

const ORT = [['model/ort-wasm-simd-threaded.wasm', 14848852], ['model/ort-loader.js', 24738], ['model/ort.wasm.min.js', 53755]];
const FILES = [...ORT, ['read/find-1.onnx', 4826518], ['read/read-1.onnx', 8042023], ['read/letters.txt', 2615]];
/** So gross wird ein Foto höchstens gelesen, längere Seite in Pixeln. */
const MOST = 3000;
export const isReady = () => has(FILES);
export const download = (progress) => fetchAll(FILES, progress);

/** So lange braucht auch ein altes iPhone nicht für ein Foto (Millisekunden): Dann ist etwas stecken geblieben. Steckt nur die zweite Lesung, zählt die erste. */
const LIMIT = 120000, SECOND = 45000;
let worker = null, waiting = null;
function run(message, transfer = []) {
  return new Promise((ok, no) => {
    if (!worker) {
      worker = new Worker('read-worker.js');
      worker.onmessage = ({ data }) => { const w = waiting; if (data.first) return w?.first(data.first); waiting = null; data.error ? w?.no(new Error(data.error)) : w?.ok(data.pieces); };
      worker.onerror = (e) => { const w = waiting; waiting = null; close(); w?.no(new Error(e.message || 'Worker')); };
    }
    let clock = setTimeout(close, LIMIT); const end = (f) => (x) => { clearTimeout(clock); f(x); };
    waiting = { ok: end(ok), no: end(no), first: (pieces) => { clearTimeout(clock); clock = setTimeout(() => { waiting = null; close(); ok(pieces); }, SECOND); } };
    worker.postMessage(message, transfer);
  });
}
/** Gibt den Speicher wieder frei. */
export function close() { worker?.terminate(); worker = null; waiting?.no(new Error('geschlossen')); waiting = null; }

/** Die Textstücke auf einem Foto (Blob): [{text, x, y (Mitte des linken Randes), height, angle, width}], dazu tall: wie hoch das Bild ist. */
export async function readPhoto(photo) {
  const image = await createImageBitmap(photo), f = Math.min(1, MOST / Math.max(image.width, image.height)), canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * f); canvas.height = Math.round(image.height * f);
  const g = canvas.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high';
  g.drawImage(image, 0, 0, canvas.width, canvas.height); image.close();
  const px = g.getImageData(0, 0, canvas.width, canvas.height).data, size = { w: canvas.width, h: canvas.height };
  canvas.width = canvas.height = 0; // Safari gibt den Speicher sonst erst spät frei.
  return Object.assign(await run({ image: { px, ...size } }, [px.buffer]), { tall: size.h });
}
