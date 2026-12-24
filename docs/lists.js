// Die Produktlisten anderer Länder. Jede wird einmal geladen und liegt dann in kleinen gepackten Stücken auf dem Gerät:
// Zum Nachschlagen kommt nur ein Stück in den Speicher, auch wenn alle Länder da sind (ausgepackt wären das 180 MB).

/** So viel Text steht ungefähr in einem Stück. */
const PIECE = 1 << 16;
let base = null;
const answer = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
function open() {
  return base ||= new Promise((ok, no) => {
    const r = indexedDB.open('lists', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('pieces'); r.result.createObjectStore('lists'); };
    r.onsuccess = () => { const d = r.result; d.onclose = () => { base = null; }; d.onversionchange = () => { d.close(); base = null; }; ok(d); };
    r.onerror = () => no(r.error);
  }).catch((e) => { base = null; throw e; });
}
/** Führt f mit beiden Ablagen aus. War das iPhone lange im Hintergrund, ist die Verbindung manchmal weg; dann hilft ein zweiter Versuch. */
async function use(mode, f) {
  for (let again = true; ; again = false) {
    try {
      const t = (await open()).transaction(['pieces', 'lists'], mode), end = new Promise((ok, no) => { t.oncomplete = ok; t.onabort = () => no(t.error ?? new Error('Speicher')); });
      end.catch(() => {});
      const r = await f(t.objectStore('pieces'), t.objectStore('lists')); await end; return r;
    } catch (e) { base = null; if (!again || e?.name === 'QuotaExceededError') throw e; }
  }
}
/** Schickt die Bytes häppchenweise durch den Packer oder Entpacker. Ohne Blob: Safari liest den nach langer Pause manchmal nicht mehr. */
function through(bytes, stream) {
  const all = new Uint8Array(bytes), to = stream.writable.getWriter();
  (async () => { for (let i = 0; i < all.length; i += 1 << 18) await to.write(all.subarray(i, i + (1 << 18))); await to.close(); })().catch(() => {}); // Den Fehler meldet das Lesen.
  return new Response(stream.readable);
}
/** Alles zu einer Liste: Ihre Schlüssel beginnen mit dem Dateinamen. */
const of = (file, to = '￿') => IDBKeyRange.bound(file + '|', file + '|' + to);

/** Die vollständig geladenen Listen: [Dateiname, …]. */
export const have = () => use('readonly', (_, lists) => answer(lists.getAllKeys()));
/** Die Zeile zu einem Barcode oder null. Die Listen sind nach Barcode sortiert, also steht sie im letzten Stück, das nicht nach ihm beginnt. */
export async function find(file, code) {
  const piece = await use('readonly', async (pieces) => (await answer(pieces.openCursor(of(file, code), 'prev')))?.value);
  if (!piece) return null;
  const text = '\n' + await through(piece, new DecompressionStream('gzip')).text() + '\n', at = text.indexOf(`\n${code}\t`);
  return at < 0 ? null : text.slice(at + 1, text.indexOf('\n', at + 1));
}
/** Legt eine geladene Liste (gepackt) ab. Sie zählt erst, wenn alles da ist. */
export async function put(file, zipped) {
  await drop(file);
  const from = through(zipped, new DecompressionStream('gzip')).body.getReader(), text = new TextDecoder();
  let rest = new Uint8Array(0), some = [];
  const cut = async (bytes) => { const tab = bytes.indexOf(9); some.push([`${file}|${text.decode(bytes.subarray(0, tab))}`, await through(bytes, new CompressionStream('gzip')).arrayBuffer()]); };
  const write = (last) => use('readwrite', (pieces, lists) => { for (const [k, v] of some) pieces.put(v, k); if (last) lists.put(1, file); }).then(() => { some = []; });
  for (;;) {
    const { done, value } = await from.read(); if (done) break;
    const all = new Uint8Array(rest.length + value.length); all.set(rest); all.set(value, rest.length);
    let start = 0;
    while (all.length - start > PIECE) {
      let end = all.lastIndexOf(10, start + PIECE); if (end <= start) end = all.indexOf(10, start + PIECE); if (end < 0) break;
      await cut(all.slice(start, end)); start = end + 1;
      if (some.length >= 32) await write(false);
    }
    rest = all.slice(start);
  }
  while (rest.length && rest.at(-1) === 10) rest = rest.subarray(0, -1);
  if (rest.length) await cut(rest);
  await write(true);
}
const wipe = (file, pieces, lists) => { lists.delete(file); pieces.delete(of(file)); };
export const drop = (file) => use('readwrite', (pieces, lists) => wipe(file, pieces, lists));
/** Löscht alle Listen ausser diesen, in einem Zug. */
export const keep = (files) => use('readwrite', async (pieces, lists) => { for (const f of await answer(lists.getAllKeys())) if (!files.includes(f)) wipe(f, pieces, lists); });
