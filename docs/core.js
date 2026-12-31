// Haushalte, Verschlüsselung und Abgleich. Format und Regeln sind dieselben wie in der
// Android-App (HouseholdStore.kt, HouseholdSync.kt, CloudApi.kt) und müssen es bleiben.
import config from './config.js';
import { t as T } from './i18n.js';
import { NOBODY, REST, LONGEST_NAME, LONGEST_NOTE, short, people, personOf, whoIn, knocksIn, isPerson, isKnock, isLast, mayEnd } from './group.js';

// ---------------------------------------------------------------- Speicher im Browser

const PRE = 'ps.';
export const db = {
  get(k, fallback = null) {
    try { const t = localStorage.getItem(PRE + k); return t === null ? fallback : JSON.parse(t); } catch { return fallback; }
  },
  set(k, v) { localStorage.setItem(PRE + k, JSON.stringify(v)); },
  del(k) { localStorage.removeItem(PRE + k); },
};

// ---------------------------------------------------------------- Verschlüsselung

const enc = new TextEncoder();
const dec = new TextDecoder('utf-8', { fatal: true });
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const random = (n) => crypto.getRandomValues(new Uint8Array(n));
export const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
export const toB64 = (b) => { let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s); };
export const fromB64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));

async function hmac(key, data) {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, data));
}
export async function derive(secret, purpose) {
  return hmac(await hmac(enc.encode('pantry-scan'), secret), enc.encode(purpose + '\u0001'));
}
export async function encrypt(key, text, place) {
  const iv = random(12);
  const k = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['encrypt']);
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(place) }, k, enc.encode(text)));
  const out = new Uint8Array(12 + c.length);
  out.set(iv); out.set(c, 12);
  return toB64(out);
}
/** null, wenn der Text verändert wurde oder an eine andere Stelle gehört. */
export async function decrypt(key, text, place) {
  try {
    const b = fromB64(text);
    const k = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['decrypt']);
    return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12), additionalData: enc.encode(place) }, k, b.slice(12)));
  } catch { return null; }
}
const newCode = () => Array.from(random(16), (x) => ALPHABET[x % 32]).join('');
export const showCode = (c) => c.match(/.{1,4}/g).join('-');
/** Der Code aus Getipptem, Gescanntem oder einer ganzen eingefügten Nachricht, sonst null. */
export function parseCode(text) {
  const ok = (c) => c.length === 16 && [...c].every((x) => ALPHABET.includes(x));
  const last = text.trim().split('/').pop().toUpperCase().replace(/[^\p{L}\p{N}]/gu, '');
  if (ok(last)) return last;
  const inside = text.toUpperCase().split(/[^A-Z0-9-]+/).filter((w) => /^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/.test(w));
  return inside.map((c) => c.replaceAll('-', '')).filter(ok).pop() ?? null;
}

// ---------------------------------------------------------------- Firebase über HTTPS

/** kind: GONE (Konto gelöscht), OFFLINE, DENIED, LIMIT, NOT_FOUND, OTHER */
export class CloudError extends Error { constructor(kind, message) { super(message); this.kind = kind; } }

const root = `projects/${config.project}/databases/(default)/documents`;
const base = `${config.firestore}/v1/${root}`;
let idToken = '', validUntil = 0;

async function http(method, url, body, bearer) {
  let r, text;
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 25000);
  try {
    r = await fetch(url, {
      method, signal: stop.signal, cache: 'no-store', referrerPolicy: 'no-referrer',
      headers: { ...(bearer && { Authorization: 'Bearer ' + bearer }), ...(body && { 'Content-Type': 'application/json' }) },
      body: body ? JSON.stringify(body) : undefined,
    });
    text = await r.text();
  } catch (e) { throw new CloudError('OFFLINE', String(e)); } finally { clearTimeout(timer); }
  if (r.ok) return text.trim() ? JSON.parse(text) : {};
  if (r.status === 401 && bearer) idToken = '';
  const gone = ['USER_NOT_FOUND', 'TOKEN_EXPIRED', 'INVALID_REFRESH_TOKEN', 'USER_DISABLED'];
  throw new CloudError(
    r.status === 400 && gone.some((g) => text.includes(g)) ? 'GONE'
      : r.status === 403 || text.includes('PERMISSION_DENIED') ? 'DENIED'
      : r.status === 429 || text.includes('RESOURCE_EXHAUSTED') ? 'LIMIT'
      : r.status === 404 ? 'NOT_FOUND' : r.status >= 500 ? 'OFFLINE' : 'OTHER',
    r.status + ' ' + text.slice(0, 300));
}

async function token() {
  if (idToken && Date.now() < validUntil) return idToken;
  const known = db.get('account');
  let o;
  if (!known) {
    o = await http('POST', `${config.signUp}/v1/accounts:signUp?key=${config.apiKey}`, { returnSecureToken: true });
    db.set('account', { refresh: o.refreshToken, uid: o.localId });
  } else {
    o = await http('POST', `${config.token}/v1/token?key=${config.apiKey}`, { grant_type: 'refresh_token', refresh_token: known.refresh });
    db.set('account', { refresh: o.refresh_token, uid: known.uid });
  }
  idToken = o.idToken || o.id_token;
  validUntil = Date.now() + ((Number(o.expiresIn || o.expires_in) || 3600) - 120) * 1000;
  return idToken;
}
async function myUid() { await token(); return db.get('account').uid; }

async function replaceLostAccount() {
  idToken = '';
  try { await token(); } catch (e) { if (e.kind !== 'GONE') throw e; db.del('account'); }
}
async function deleteAccount() {
  if (!db.get('account')) return;
  try {
    await http('POST', `${config.signUp}/v1/accounts:delete?key=${config.apiKey}`, { idToken: await token() });
  } catch (e) { if (e.kind !== 'GONE') throw e; }
  db.del('account'); idToken = '';
}

const read = (v) => v.stringValue ?? v.timestampValue ?? v.booleanValue ?? (v.integerValue !== undefined ? Number(v.integerValue) : v.arrayValue ? (v.arrayValue.values || []).map(read) : v.mapValue ? readAll(v.mapValue.fields) : '');
const readAll = (f) => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, read(v)]));
const wrap = (v) => (typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? { integerValue: String(v) } : Array.isArray(v) ? { arrayValue: { values: v.map(wrap) } } : typeof v === 'object' ? { mapValue: { fields: wrapAll(v) } } : { stringValue: v });
const wrapAll = (f) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, wrap(v)]));
const doc = (o) => ({ id: o.name.split('/').pop(), fields: readAll(o.fields) });
const getDoc = async (path) => doc(await http('GET', `${base}/${path}`, null, await token()));
async function listDocs(path) {
  const out = [];
  let page = '';
  do {
    const o = await http('GET', `${base}/${path}?pageSize=300${page && '&pageToken=' + encodeURIComponent(page)}`, null, await token());
    out.push(...(o.documents || []).map(doc));
    page = o.nextPageToken || '';
  } while (page);
  return out;
}
async function changedSince(parent, since, last, limit) {
  const order = (f) => ({ field: { fieldPath: f }, direction: 'ASCENDING' });
  const q = {
    from: [{ collectionId: 'entries' }],
    where: { fieldFilter: { field: { fieldPath: 't' }, op: 'GREATER_THAN', value: { timestampValue: since } } },
    orderBy: [order('t'), order('__name__')], limit,
  };
  if (last) q.startAt = { before: false, values: [{ timestampValue: last.fields.t }, { referenceValue: `${root}/${parent}/entries/${last.id}` }] };
  const rows = await http('POST', `${base}/${parent}:runQuery`, { structuredQuery: q }, await token());
  return rows.filter((r) => r.document).map((r) => doc(r.document));
}
/** writes: {path, fields?, stamps?, times?, exists?, only?}; ohne fields wird gelöscht. stamps bekommen die Zeit des Servers, times sind Zeitpunkte. only: Nur diese Felder ändern sich, und was davon keinen Wert hat, kommt weg. Alles oder nichts. */
async function commit(writes) {
  await http('POST', `${base}:commit`, {
    writes: writes.map((w) => {
      const name = `${root}/${w.path}`;
      const o = {};
      if (!w.fields) o.delete = name;
      else {
        o.update = { name, fields: Object.fromEntries(Object.entries(w.fields).map(([k, v]) => [k, w.times?.includes(k) ? { timestampValue: v } : wrap(v)])) };
        if (w.stamps?.length) o.updateTransforms = w.stamps.map((f) => ({ fieldPath: f, setToServerValue: 'REQUEST_TIME' }));
        if (w.only) o.updateMask = { fieldPaths: w.only };
      }
      if (w.exists !== undefined) o.currentDocument = { exists: w.exists };
      return o;
    }),
  }, await token());
}

// ---------------------------------------------------------------- Haushalte in diesem Browser

const KEEP_DELETED = 180 * 24 * 3600 * 1000;
const plain = (o) => Object.keys(o).sort().map((k) => `${k}=${o[k] && typeof o[k] === 'object' ? JSON.stringify(o[k]) : o[k]}`).join('|');
/** Das Jahr 5138. Auch ein Gerät mit falscher Uhr liegt noch davor. */
const LATEST = 1e14;
export const whole = (v) => (typeof v === 'number' || (typeof v === 'string' && v.trim()) ? Math.trunc(Number(v)) || 0 : 0);
/** Wann sich ein Eintrag geändert hat. Eine Zeit, die keine Uhr zeigt, gilt als lange her, sonst könnte ihn niemand je wieder ändern. */
export const changedAt = (o) => { const n = whole(o.changed); return n >= 0 && n <= LATEST ? n : 0; };
const isEntry = (o) => typeof o?.type === 'string' && o.type !== '' && typeof o.key === 'string';
/** Ob das, was ein anderes Gerät geschickt hat, überhaupt ein Eintrag sein kann, von dieser oder einer neueren Version. */
export function sound(o) {
  const shallow = (v, depth) => v === null || typeof v !== 'object' || (depth < 4 && Object.values(v).every((x) => shallow(x, depth + 1)));
  return isEntry(o) && whole(o.changed) >= 0 && whole(o.changed) <= LATEST && shallow(o, 0);
}
/** Ob a gegen b gewinnt. Bei gleicher Zeit müssen alle Geräte dasselbe wählen. */
export function newer(a, b) {
  const x = changedAt(a), y = changedAt(b);
  return x !== y ? x > y : plain(a) > plain(b);
}
/** Was diese Version kennt. Alles andere stammt von neueren und bleibt unverändert stehen. */
const TYPES = ['pantry', 'shopping', 'plan', 'cooked'];
const META = ['type', 'key', 'changed', 'deleted'];
/** Was Routinen an einem Vorratseintrag notieren (auto: sein Tagebuch, gone: wann sie ihn aufgebraucht haben) und hide: Niemand will ihn unter «Zuletzt verwendet» sehen. Es bleibt bei diesem Eintrag, auch wenn die Zutat umbenannt wird. */
const NOTES = ['auto', 'gone', 'hide', 'brought'];
/** Dazu brought: wie viel davon eben gekauft wurde und was das aus dem Eintrag machte (Basket.kt der App). Daran merkt jedes Gerät im Haushalt, wenn derselbe Einkauf auf einem anderen Weg noch einmal kommt, zum Beispiel mit dem Kassenzettel.
 *  Nach einer Woche ist es nicht mehr von Nutzen, und länger als das hat es niemand von uns geschrieben. */
const LONGEST_BROUGHT = 300;
const isRecent = (note, time) => { const at = time - whole(note?.at); return at >= -864e5 && at <= 7 * 864e5; };
const fitsNote = (note) => new TextEncoder().encode(JSON.stringify(note)).length <= LONGEST_BROUGHT;
const unknown = (o, known) => Object.fromEntries(Object.entries(o).filter(([k]) => !META.includes(k) && !known.includes(k)));
/** Einträge vom Typ «home», die eine Liste bilden: Was darin fehlt, wurde entfernt. */
const LISTS = ['meal|', 'answer|', 'min|', 'eats|', 'left|', 'quick|', 'ate|', 'cook|', 'time|'];
/** «Was soll ich kochen?»: eine Frage oder ein Vorschlag (wishes.js). */
const isAsk = (o) => o.type === 'home' && /^(wish|idea)\|/.test(str(o.key));
/** Mehr Personen an einem Tisch sind ein Versehen. */
export const MOST = 30;
export const MEALS = [['breakfast', T`Morgenessen`], ['lunch', T`Mittagessen`], ['dinner', T`Abendessen`]];
/** Einträge aus der Zeit mit nur einer Mahlzeit gelten als Abendessen, ebenso was erst eine neuere Version kennt. */
/** Um diese Zeit wird gegessen, solange es im Haushalt niemand anders sagt (wie Meal.at). */
export const USUAL = { breakfast: '08:00', lunch: '12:00', dinner: '19:00' };
/** «18:30»; was sonst dort steht, sagt nichts. */
const timeOf = (v) => (/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(str(v)) ? str(v) : '');
export const mealOf = (m) => (MEALS.some(([k]) => k === m) ? m : 'dinner');
/** Eine Einladung oder Antwort, die diese Version nicht zeigen kann: Ihre Mahlzeit kennt erst eine neuere, oder sie steht nicht dort, wo sie hingehört. Dasselbe gilt für eine Karte ohne Namen und für Notizen zu einer Karte. Sie bleibt, wie sie ist. */
function strange(o) {
  const key = str(o.key), list = LISTS.find((l) => key.startsWith(l));
  if (o.type !== 'home' || o.deleted) return false;
  if (list === 'time|') return !MEALS.some(([k]) => k === str(o.meal)) || key !== list + str(o.meal) || !timeOf(o.at);
  if (list === 'meal|' || list === 'answer|' || list === 'cook|') return !MEALS.some(([k]) => k === str(o.meal)) || key !== `${list}${str(o.day)}|${str(o.meal)}${list === 'answer|' ? '|' + str(o.uid) : ''}`.trim().toLowerCase();
  if (list === 'quick|') return key === list || !str(o.dish).trim() || key !== key.trim().toLowerCase();
  if (list === 'ate|') { const a = ateOf(o); return !a || ateKey(a) !== key || key !== key.trim().toLowerCase(); }
  return false;
}
/** Was auf einer Karte für «Schnell gekocht» steht, ausser wie viele davon essen (wie QuickCard in Quick.kt). */
const ON_CARDS = ['dish', 'foods', 'art', 'auto', 'part', 'zone', 'from', 'runs', 'gap'];
/** Was jemand zu einer Karte an einem Tag notiert hat, in Tagen seit 1970: so viele Male gemacht, für so viele, oder off: Die Routine lässt den Tag aus. Jeder Tag steht dort, wo der vor vier Wochen stand, darum werden es nie mehr. */
export const ateKey = (a) => `ate|${a.card}|${((a.day % 28) + 28) % 28}`;
function ateOf(o) {
  const card = o.key.slice(4, Math.max(4, o.key.lastIndexOf('|'))), day = str(o.day).trim() && Number.isFinite(Number(o.day)) ? whole(o.day) : -1, least = (v, most) => Math.min(most, Math.max(0, whole(v)));
  return card && day >= 0 && day <= 100000 ? { card, day, times: least(o.times, 99), people: least(o.people, MOST), off: o.off === 'yes' } : null;
}
/** Wann etwas Gelöschtes wegkam. Was Routinen aufbrauchen, ändert die Zeit des Eintrags kaum, darum steht es dort extra. */
/**
 * Wie sich zwei Geräte über die Einkaufsliste einig werden (wie HouseholdStore ab App 4.7): Was die App von selbst schreibt, weil sich der Plan geändert hat, gibt dem nach, was jemand von Hand tut. Sonst wäre wieder
 * offen, was jemand ohne Empfang im Laden abgehakt hat, während zu Hause jemand umplante. Ein offener Eintrag, der verschwindet, gilt so viel später als weg (ms), und gone sagt, wann es wirklich war; ein Haken kommt immer danach.
 */
const GIVES = 1000;
/** So lange (ms) kauft niemand ein, ohne vom anderen Gerät zu hören. */
const APART = 24 * 3600000;
const isToBuy = (o) => o.type === 'shopping' && !o.deleted && o.done !== true;
const isBought = (o) => o.type === 'shopping' && !o.deleted && o.done === true;
/** Wofür ein Eintrag ist, aus zwei Fassungen zusammen: {Gericht: so viel}, wie in ListAmounts.kt. */
function forBoth(a, b) {
  const read = (t) => { try { const o = t.length <= 20000 ? JSON.parse(t) : null; return o && typeof o === 'object' && !Array.isArray(o) ? Object.entries(o).filter(([k, v]) => k.length <= 300 && typeof v === 'string' && v.length <= 60) : []; } catch { return []; } };
  let all = Object.entries({ ...Object.fromEntries(read(str(a))), ...Object.fromEntries(read(str(b))) }).sort(([x], [y]) => (x < y ? -1 : x > y ? 1 : 0));
  for (;; all = all.slice(1)) { const text = all.length ? JSON.stringify(Object.fromEntries(all)) : ''; if (enc.encode(JSON.stringify(text)).length <= 3000) return text; }
}
const goneAt = (o) => { const n = whole(o.gone); return n >= 1 && n <= LATEST ? n : changedAt(o); };
/** Vor App 4.1 wurde nicht notiert, wann etwas dazukam: Dann gilt die letzte Änderung. */
const sinceOf = (o) => str(o.since) || (changedAt(o) > 0 ? isoDay(new Date(changedAt(o))) : '');
const recipeId = (o) => (o.type === 'home' && str(o.key).startsWith('recipe|') ? o.key.slice(7, o.key.lastIndexOf('|')) : null);
/** Was alle Zutaten oder alle Schritte eines Rezepts zusammen höchstens haben, in Zeichen. Eine neue Zeile zählt wie 20 (wie MyRecipe.limited). */
export const LONGEST = 20000;
const MOST_LINES = 200, MOST_PARTS = 100;
/** So viel von einem Text, wie ein mehrzeiliges Feld zeigen kann: Aus Versehen fügt jemand eine ganze Datei ein (wie forField). */
export function forField(text, longest) { let room = longest; for (let i = 0; i < text.length; i++) { room -= text[i] === '\n' ? 20 : 1; if (room < 0) return text.slice(0, i); } return text; }
export const isPage = (link) => /^https?:\/\//i.test(link);
/** Gekürzt auf das, was ein Rezept sein kann. Ein anderes Gerät im Haushalt kann alles Mögliche schicken, zum Beispiel einen «Link», der etwas anderes als eine Seite öffnet. */
export function limited(r) {
  const line = (t, most) => { const cut = t.slice(0, most), plain = cut.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, ' '); return plain === cut ? cut : plain.trim(); };
  const few = (l) => { let room = LONGEST; const out = []; for (const t of l.slice(0, MOST_LINES).map((x) => line(x, 5000))) { room -= t.length + 20; if (room < 0) break; out.push(t); } return out; };
  const between = (n, least, most) => Math.min(most, Math.max(least, n));
  return { ...r, name: line(r.name, 200), minutes: between(r.minutes, 0, 99999), servings: between(r.servings, 0, 999), ingredients: few(r.ingredients), steps: few(r.steps), source: r.source.length < 2000 && isPage(r.source) ? r.source : '' };
}
/** Das Rezept oder null, solange Teile fehlen oder zu verschiedenen Fassungen gehören. */
function readParts(entries) {
  const newest = Math.max(...entries.map((o) => whole(o.changed))), parts = entries.filter((o) => whole(o.changed) === newest).sort((a, b) => whole(a.part) - whole(b.part));
  if (parts.length > MOST_PARTS || parts.length !== whole(parts[0].of) || parts.some((o, i) => whole(o.part) !== i + 1)) return null;
  try {
    const r = JSON.parse(parts.map((o) => str(o.text)).join('')), list = (l) => l.filter((x) => x !== null).map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x)));
    if (r.id === undefined || r.name === undefined || !Array.isArray(r.ingredients) || !Array.isArray(r.steps)) return null;
    return limited({ id: String(r.id), name: String(r.name), minutes: whole(r.minutes), servings: r.servings === undefined ? 2 : whole(r.servings), vegan: r.vegan === true, ingredients: list(r.ingredients), steps: list(r.steps), source: str(r.source) });
  } catch { return null; }
}
function cutText(text) {
  const out = []; let part = '', bytes = 0;
  for (const c of text) { const n = enc.encode(c).length; if (bytes + n > 3000) { out.push(part); part = ''; bytes = 0; } part += c; bytes += n; }
  return [...out, part];
}
/** Als Text; Verschachteltes so, wie es dasteht: An {"toString":1} scheitert String(). */
export const str = (v) => (v === undefined || v === null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v));
const num = (v) => (typeof v === 'number' || typeof v === 'string' ? Number(v) || 0 : 0);
/** Für so viele ist ein geplantes Gericht, wenn das jemand dafür gewählt hat, sonst 0. */
const portionsOf = (o) => { const s = str(o.people), n = /^[-+]?\d+$/.test(s) ? Number(s) : 0; return Math.abs(n) < 2 ** 31 ? Math.min(2 * MOST, Math.max(0, n)) : 0; };

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
/** Was das Wörterbuch über Namen und Mengen weiss (wie FoodNames.kt). Bis es geladen ist, gilt alles so, wie es dasteht.
 *  amount(Text): eine Menge, oder leer, wenn es keine ist («Rüebli», «im Keller»). amountOf(Text, Zutat): Auch «3 Rüebli» ist keine von einem Haferdrink. fits(Text, Zutat): So kann es bleiben, wenn es jemand in das Feld für die Menge schreibt. */
export const foods = { ready: false, proper: (name) => name, same: () => false, amount: (text) => text, amountOf: (text) => text, fits: () => true, line: (text) => text, typed: (text) => parseAmount(text, true), diary: null, settle: null };
/** Ob zwei Namen dieselbe Zutat sind: «Möhren» und «Rüebli» sind es. */
export const alike = (a, b) => same(a, b) || foods.same(a.trim(), b.trim());
/** Ein Eintrag der Einkaufsliste, richtig geschrieben: «5 Rübel» ist «5 Rüebli», «Eier 6» sind «6 Eier», und «2 Avocados» bleiben so viele (wie Kitchen.named). */
export const namedLine = (text) => foods.line(text);
/** Aus zwei Einträgen einer Zutat wird einer: beide Mengen, das frühere Datum (wie Ingredient.with). */
export function mergeInto(i, twin) {
  i.amount = addAmounts(i.amount, twin.amount) ?? (i.amount || twin.amount); i.place ||= twin.place;
  for (const k of ['expires', 'opened', 'since']) i[k] = [i[k], twin[k]].filter(Boolean).sort()[0] ?? '';
}

/** Das Produkt, das jemand für einen Eintrag gewählt hat, wie es im Laden heisst. Der Eintrag bleibt die Zutat: Rezepte und Vorrat richten sich danach. Ein anderes Gerät kann dort alles hinschreiben. */
const packOf = (o) => str(o.pack).slice(0, 120);
const by = (...of) => (a, b) => { for (const f of of) { const x = f(a), y = f(b); if (x !== y) return x < y ? -1 : 1; } return 0; };
const groups = (l, key) => { const m = new Map(); l.forEach((x, at) => { const k = key(x, at); if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); return [...m.values()]; };
/** Einträge eines Haushalts, die da sind (wie HouseholdStore.live). */
const live = (all, type) => all.filter((o) => o.type === type && !o.deleted && !strange(o) && (type !== 'pantry' || str(o.name).trim()));
/**
 * Was die Seite aus den Einträgen macht, je {i: so steht es da, of: aus diesen Einträgen}: Was eine frühere Version oder ein anderes Handy als «Rübel» speicherte, heisst hier «Rüebli», und zwei Einträge, die dasselbe meinen,
 * werden einer. In der Datei bleiben sie, wie sie sind, bis jemand etwas daran ändert (save). Jedes Gerät führt seine Einträge in einer eigenen Reihenfolge. Was einer wird und wie er heisst, darf darum nicht von ihr abhängen,
 * sonst zeigen zwei Geräte für dasselbe einen anderen Vorrat (wie foods, listed und always in HouseholdStore.kt).
 */
const shown = {
  pantry(entries) {
    const all = entries.map((o) => { const r = store.repaired(str(o.name)); return { of: [o], i: { name: r?.name ?? str(o.name), amount: str(o.amount) || (r?.amount ?? ''), expires: str(o.expires), place: str(o.place), opened: str(o.opened), since: sinceOf(o), good: str(o.good), more: unknown(o, ['name', 'amount', 'expires', 'place', 'opened', 'since', 'good', ...NOTES]) } }; });
    if (!foods.ready) return all;
    const renamed = new Set(), out = [];
    all.forEach((x, at) => { const name = foods.proper(x.i.name); if (name !== x.i.name) renamed.add(name); Object.assign(x, { at, i: { ...x.i, name, amount: foods.amount(x.i.amount) } }); });
    for (const x of [...all].sort(by((x) => x.i.name, (x) => x.i.amount, (x) => x.i.expires, (x) => x.i.since, (x) => x.i.opened, (x) => x.i.place))) {
      const twin = out.find((y) => (renamed.has(x.i.name) || renamed.has(y.i.name)) && alike(y.i.name, x.i.name));
      if (twin) { twin.at = Math.min(twin.at, x.at); twin.of.push(...x.of); mergeInto(twin.i, x.i); } else out.push(x);
    }
    return out.sort((a, b) => a.at - b.at);
  },
  shopping(entries) {
    const all = [];
    for (const o of entries) {
      const r = store.repaired(str(o.text)), x = { of: [o], fixed: !!r, raw: r ? `${r.amount} ${r.name}`.trim() : str(o.text) };
      // Ein reparierter Eintrag, der schon richtig dasteht, wäre doppelt.
      const twin = all.find((y) => (x.fixed || y.fixed) && y.raw.toLowerCase() === x.raw.toLowerCase());
      if (twin?.fixed && !x.fixed) { all[all.indexOf(twin)] = { ...x, of: [...twin.of, o], i: { text: x.raw, done: o.done === true, for: str(o.for), pack: packOf(o) } }; continue; }
      if (twin) { twin.of.push(o); continue; }
      all.push({ ...x, i: { text: x.raw, done: o.done === true, for: str(o.for), pack: packOf(o) } });
    }
    const lines = all.map(({ of, raw, i }) => ({ of, raw, i: { ...i, text: namedLine(raw) } }));
    if (lines.every((x) => x.i.text === x.raw)) return lines;
    // Zu kaufen ist es einmal, solange es einer der Einträge noch ist. Was unter «Gekauft» liegt, ist jedes für sich.
    return groups(lines, (x, at) => (x.i.done ? at : x.i.text.toLowerCase())).map((same) => ({ of: same.flatMap((x) => x.of), i: { text: same.map((x) => x.i.text).sort(by((t) => t))[0], done: same.every((x) => x.i.done), for: same.map((x) => x.i.for).sort(by((t) => t)).at(-1), pack: same.map((x) => x.i.pack).sort(by((t) => t)).at(-1) } }));
  },
  minimums(entries) {
    const all = entries.map((o) => ({ of: [o], i: { food: str(o.food), least: str(o.least), asked: o.asked === true } })); if (!foods.ready) return all;
    for (const x of all) x.i = { ...x.i, food: foods.proper(x.i.food), least: foods.amount(x.i.least) };
    return groups(all, (x) => x.i.food.toLowerCase()).map((same) => ({ of: same.flatMap((x) => x.of), i: same.map((x) => x.i).sort(by((m) => m.food, (m) => m.least, (m) => m.asked))[0] }));
  },
};
/** So viele vom selben sucht die Liste: für ein Gericht nach dem anderen gekauft, und einmal noch zu kaufen. */
const MOST_TWINS = 9;

const known = new Map();
export const store = {
  all: () => db.get('homes', []),
  one(id) { return this.all().find((h) => h.id === id); },
  create(name, changed = Date.now()) {
    const h = { id: crypto.randomUUID(), name: name.trim(), changed };
    db.set('data.' + h.id, []);
    db.set('homes', [...this.all(), h]);
    return h;
  },
  rename(id, name, changed = Date.now()) {
    if (name.trim()) db.set('homes', this.all().map((h) => (h.id === id ? { ...h, name: name.trim(), changed } : h)));
  },
  remove(id) {
    db.set('homes', this.all().filter((h) => h.id !== id));
    db.del('data.' + id); db.del('sync.' + id); known.delete(id);
  },
  raw: (id) => db.get('data.' + id, []).filter(isEntry),
  /** Bringt einen Zutatennamen in die übliche Form; steht bereit, sobald das Wörterbuch geladen ist. */
  tidy: null,
  /** Bis App 3.7 konnte Gesprochenes als {"name":"Rübel","amount":"5"} gespeichert werden: was gemeint war, sonst null (wie Kitchen.repaired). */
  repaired(text) {
    if (!this.tidy || !text.trimStart().startsWith('{')) return null;
    try { const o = JSON.parse(text), name = String(o.name ?? '').trim(); return name ? { name: this.tidy(name), amount: foods.amount(String(o.amount ?? '').trim()) } : null; } catch { return null; }
  },
  load(id) {
    const all = this.raw(id), today = isoDay();
    const of = (t) => live(all, t), home = of('home'), value = (k) => str(home.find((o) => o.key === k)?.value);
    const many = (prefix) => home.filter((o) => str(o.key).startsWith(prefix)), count = (n, least) => Math.min(MOST, Math.max(least, Math.round(num(n))));
    // Vergangene Tage fallen aus dem Plan.
    const ahead = (o) => str(o.day) >= today;
    return {
      pantry: shown.pantry(of('pantry')).map((x) => x.i),
      /** Derselbe Text steht höchstens einmal offen da und beliebig oft unter «Gekauft» (done). for: für welche Gerichte es ist. */
      shopping: shown.shopping(of('shopping')).map((x) => x.i),
      /** shop: Was es dafür braucht und niemand hat, gehört auf die Einkaufsliste, auch wenn es erst später ausgeht. people: für so viele, wenn das jemand für dieses Gericht gewählt hat; 0: für alle, die mitessen. */
      plan: of('plan').filter(ahead).map((o) => ({ day: str(o.day), recipe: str(o.recipe), name: str(o.name), meal: mealOf(o.meal), shop: str(o.shop) !== '', people: portionsOf(o), more: unknown(o, ['day', 'recipe', 'name', 'meal', 'shop', 'people']) })),
      /** Etwas war für einen Tag geplant, der vorbei ist. Mit dem nächsten Speichern verschwindet es. */
      over: of('plan').some((o) => !ahead(o)),
      cooked: of('cooked').map((o) => ({ recipe: str(o.recipe), name: str(o.name), date: str(o.date) })),
      /** Wie dieser Haushalt isst; leer, solange es niemand gewählt hat. */
      diet: value('diet'),
      /** Wie viele hier wohnen; 0, solange es niemand gesagt hat. */
      size: count(value('size'), 0), breakfast: value('breakfast') === 'yes',
      /** to: Nur diese Personen sind eingeladen, mit Leerzeichen dazwischen, leer: alle. note: ein Wort dazu. */
      invites: many('meal|').filter(ahead).map((o) => ({ day: str(o.day), meal: mealOf(o.meal), people: count(o.people ?? 1, 0), guests: count(o.guests, 0), by: str(o.by), who: str(o.who), to: str(o.to).split(' ').filter(Boolean).join(' '), note: str(o.note).slice(0, LONGEST_NOTE) })),
      answers: many('answer|').filter(ahead).map((o) => ({ day: str(o.day), meal: mealOf(o.meal), uid: str(o.uid), who: str(o.who), yes: o.answer === 'yes' })),
      /** Wer eine Mahlzeit kocht (uid, who), wer das gesagt hat (by), und wann sie gegessen wird, wenn es nicht die übliche Zeit ist (at). Leer: Das weiss niemand. */
      cooks: many('cook|').filter(ahead).map((o) => ({ day: str(o.day), meal: mealOf(o.meal), uid: str(o.uid), who: short(o.who), by: str(o.by), at: timeOf(o.at) })),
      /** Wann hier üblicherweise gegessen wird: {dinner: '18:30'}. */
      times: Object.fromEntries(many('time|').map((o) => [str(o.meal), timeOf(o.at)])),
      /** Was immer da sein soll; asked: steht deswegen schon auf der Einkaufsliste. */
      minimums: shown.minimums(many('min|').filter((o) => str(o.food).trim())).map((x) => x.i),
      /** Wer strenger isst als der Haushalt. */
      eats: many('eats|').filter((o) => ['VEGETARIAN', 'VEGAN', 'FISH', 'MEAT'].includes(o.diet)).map((o) => ({ uid: str(o.uid), who: str(o.who), diet: o.diet })),
      /** Reste gekochter Gerichte, das Dringendste zuerst. Zutaten sind sie keine: Rezepte, Einkauf und Mindestvorrat beachten sie nicht. */
      leftovers: many('left|').filter((o) => str(o.dish).trim()).map((o) => ({ id: o.key.slice(5), dish: str(o.dish), recipe: str(o.recipe), portions: count(o.portions ?? 1, 1), place: str(o.place) || 'FRIDGE', cooked: str(o.cooked), until: str(o.until) }))
        .sort((a, b) => { const x = [a.until, a.dish.toLowerCase(), a.id], y = [b.until, b.dish.toLowerCase(), b.id], i = x.findIndex((v, k) => v !== y[k]); return i < 0 ? 0 : x[i] < y[i] ? -1 : 1; }),
      /** Karten für das, was es hier ohne Rezept gibt, und was in den letzten Wochen damit gemacht wurde. */
      cards: many('quick|').map((o) => ({ id: o.key.slice(6), people: Math.min(MOST, Math.max(1, whole(o.people ?? 1))), ...Object.fromEntries(ON_CARDS.map((k) => [k, str(o[k])])) })),
      ate: many('ate|').map(ateOf),
      /** Was eben gekauft wurde und schon im Vorrat ist, auch wenn es inzwischen aufgebraucht ist: {food: der Eintrag, name: So hiess es, amount: so viel, was: so viel war vorher da, null: nichts, now: so viel wurde daraus, at, told}. */
      brought: all.filter((o) => o.brought && o.type === 'pantry' && str(o.name).trim() && str(o.brought.name).trim() && fitsNote(o.brought))
        .map(({ name, brought: n }) => ({ food: str(name), name: str(n.name), amount: str(n.amount), was: n.was === undefined ? null : str(n.was), now: str(n.now), at: whole(n.at), told: str(n.told) })),
    };
  },
  /** Was im Vorrat nach diesem Zeitpunkt eingetragen oder geändert wurde. */
  pantrySince(id, time) { return this.raw(id).filter((o) => o.type === 'pantry' && !o.deleted && !strange(o) && changedAt(o) > time).map((o) => str(o.name)); },
  /** Nur was sich wirklich geändert hat, bekommt eine neue Zeit; Entferntes bleibt als gelöscht stehen. Was hier nur anders gezeigt wird, als es dasteht (shown), hat niemand geändert: Mit einer neuen Zeit überschriebe es, was jemand
   *  anderes im Haushalt inzwischen damit getan hat.
   *  data.counted: Zutaten, deren Menge jemand so gesagt hat, wie sie ist, statt etwas dazuzulegen oder davon zu nehmen. data.bought: Was von der Einkaufsliste verschwindet, weil es gekauft ist, in kleinen Buchstaben.
   *  data.noted: [{food, note}], was brought bei diesen Lebensmitteln jetzt sagt; null: nichts mehr. */
  save(id, data) {
    const time = Date.now(), before = this.raw(id);
    const known = new Map(before.map((o) => [o.type + '|' + o.key, o]));
    const used = new Set(), out = [], isIn = (list, name) => (list ?? []).some((x) => same(x, name));
    let eaten;
    /** Ändert jemand eine Menge im Vorrat, notiert das Tagebuch es: Danach zählt sie, und nicht mehr, was Routinen vorher genommen haben (wie HouseholdStore.diary). */
    const diary = (old, o) => {
      // Auch was schon aufgebraucht war und wieder da ist: Sonst zählte der Kassenzettel es noch einmal, und «Rückgängig» wüsste nichts mehr davon.
      if (isRecent(old.brought, time)) o.brought = old.brought;
      if (!old.deleted && str(old.amount) === o.amount) { for (const k of NOTES) if (old[k] !== undefined && k !== 'brought') o[k] = old[k]; return; }
      // Ohne Wörterbuch bleibt es, wie es ist: Es passt dann nicht zur Menge und beginnt neu, weiss aber noch, was schon genommen ist.
      if (!foods.diary) { o.auto = old.auto; return; }
      o.auto = foods.diary(old, o.amount, o.changed, isIn(data.counted, o.name), () => (eaten ??= foods.eaten(before)).some((x) => foods.kin(x, o.name))) ?? undefined;
    };
    // more: Felder neuerer Versionen, die beim Eintrag bleiben, auch wenn er einen anderen Schlüssel bekommt.
    // means: was ein Feld des alten Eintrags hier bedeutet. Bedeutet es noch dasselbe, bleibt es, wie es dasteht.
    // kept: der Schlüssel, den es behält. asShown: die Einträge, wenn es genau so dasteht, wie die Seite sie gelesen hat.
    const put = (type, name, fields, more, means = (f, old) => old[f], notes = null, kept_ = null, asShown = null) => {
      const plainKey = name.trim().toLowerCase();
      let key = kept_ ?? plainKey;
      if (kept_ === null) for (let n = 2; used.has(type + '|' + key); n++) key = plainKey + '#' + n;
      const k = type + '|' + key;
      used.add(k);
      // In jedem Fall gefragt: Zwei als einer gezeigte Einträge können gleich lauten wie der erste davon, und den zweiten hat niemand weggenommen. Was für einen anderen bestimmt ist, bleibt bei ihm.
      const of = asShown?.();
      if (of?.every((o) => o.key === key || !used.has(type + '|' + o.key))) {
        used.delete(k);
        for (const o of of) { used.add(type + '|' + o.key); known.delete(type + '|' + o.key); }
        out.push(...of); return;
      }
      const old = known.get(k);
      if (more) fields = { ...(old && !old.deleted ? Object.fromEntries(Object.keys(unknown(old, notes ? NOTES : [])).map((k) => [k, undefined])) : {}), ...more, ...fields };
      else if (old && !old.deleted) fields = { ...(notes ? Object.fromEntries(Object.entries(old).filter(([k]) => !NOTES.includes(k))) : old), ...fields };
      known.delete(k);
      if (old && !old.deleted) {
        const kept = Object.keys(fields).filter((f) => JSON.stringify(means(f, old)) === JSON.stringify(fields[f]));
        if (kept.length === Object.keys(fields).length) { out.push(old); return; }
        // Seit wann etwas da ist, steht bei alten Einträgen nirgends: Dann ist es der Tag der letzten Änderung, und die ist jetzt.
        for (const f of kept) if (f !== 'since') fields[f] = old[f];
      }
      const at = old ? changedAt(old) : 0, ticked = type === 'shopping' && fields.done === true && !!old && isToBuy(old);
      const gives = type === 'shopping' && !!old && (old.deleted ? fields.done !== true && old.done !== true && time - goneAt(old) < APART : Object.keys(fields).every((f) => f === 'for' || JSON.stringify(means(f, old)) === JSON.stringify(fields[f])));
      const now = { ...fields, type, key, ...(ticked && { seen: at }), changed: gives ? at + 1 : Math.max(time, at + (ticked ? GIVES + 1 : 1)) };
      if (old) notes?.(old, now);
      out.push(now);
    };
    const maybe = (v) => v || undefined;
    /** Gibt es für eine Mahlzeit etwas, fragt niemand mehr, was es geben soll. Die Vorschläge bleiben stehen: Vielleicht entscheidet sich jemand um. */
    const asked = (o) => {
      if (!o.deleted && o.key.startsWith('wish|') && data.plan.some(at(str(o.day), str(o.meal)))) return { type: 'home', key: o.key, deleted: true, changed: Math.max(time, changedAt(o) + 1) };
      return o.deleted && time - changedAt(o) >= KEEP_DELETED ? null : o;
    };
    /** Welche Einträge etwas ist, das genau so dasteht, wie es gelesen wurde. Jeder ist es einmal. */
    const asRead = (type, entries, fields) => {
      const text = (i) => JSON.stringify(fields.map((f) => i[f])); let all = null;
      return (i) => () => {
        all ??= shown[type](entries).map((x) => ({ is: text(x.i), of: x.of }));
        const is = text(i), at = all.findIndex((x) => x.is === is && x.of.every((o) => known.get(o.type + '|' + o.key) === o));
        return at < 0 ? null : all.splice(at, 1)[0].of;
      };
    };
    const foodsRead = asRead('pantry', live(before, 'pantry'), ['name', 'amount', 'expires', 'place', 'opened', 'since', 'good', 'more']), listRead = asRead('shopping', live(before, 'shopping'), ['text', 'done', 'for', 'pack']);
    const leastRead = asRead('minimums', live(before, 'home').filter((o) => str(o.key).startsWith('min|') && str(o.food).trim()), ['food', 'least', 'asked']);
    for (const i of data.pantry) put('pantry', i.name, { name: i.name, amount: i.amount, expires: i.expires, place: maybe(i.place), opened: maybe(i.opened), since: maybe(i.since), good: maybe(i.good) }, i.more, (f, old) => (f === 'since' ? maybe(sinceOf(old)) : old[f]), diary, null, foodsRead(i));
    const home = (key, fields, means) => put('home', key, fields, null, means);
    if (data.diet) home('diet', { value: data.diet });
    if (data.size > 0) home('size', { value: String(data.size) });
    if (data.breakfast || known.has('home|breakfast')) home('breakfast', { value: data.breakfast ? 'yes' : 'no' });
    // Keines davon darf ein Feld «name» haben: Bis App 3.9 würde das den Haushalt umbenennen.
    for (const i of data.invites) home(`meal|${i.day}|${i.meal}`, { day: i.day, meal: i.meal, people: i.people, guests: i.guests, by: i.by, who: i.who, to: maybe(i.to), note: maybe(i.note) }, (f, old) => (f === 'to' || f === 'note' ? maybe(str(old[f])) : old[f]));
    for (const i of data.answers) home(`answer|${i.day}|${i.meal}|${i.uid}`, { day: i.day, meal: i.meal, uid: i.uid, who: i.who, answer: i.yes ? 'yes' : 'no' });
    for (const i of data.cooks) home(`cook|${i.day}|${i.meal}`, { day: i.day, meal: i.meal, uid: i.uid, who: i.who, by: i.by, at: i.at }, (f, old) => (f === 'who' ? short(old.who) : f === 'at' ? timeOf(old.at) : f === 'uid' || f === 'by' ? str(old[f]) : old[f]));
    for (const [meal, at] of Object.entries(data.times)) home('time|' + meal, { meal, at });
    for (const i of data.minimums) put('home', 'min|' + i.food, { food: i.food, least: i.least, asked: i.asked }, null, undefined, null, null, leastRead(i));
    for (const i of data.eats) home('eats|' + i.uid, { uid: i.uid, who: i.who, diet: i.diet });
    for (const i of data.leftovers) home('left|' + i.id, { id: i.id, dish: i.dish, recipe: i.recipe, portions: i.portions, place: i.place, cooked: i.cooked, until: i.until });
    // Was hier fehlt, heisst dasselbe wie leer.
    const empty = (f, old) => old[f] ?? '';
    for (const i of data.cards) home('quick|' + i.id, { id: i.id, people: i.people, ...Object.fromEntries(ON_CARDS.map((k) => [k, i[k]])) }, empty);
    for (const i of data.ate) home(ateKey(i), { id: i.card, day: i.day, times: i.times, people: i.people, off: i.off ? 'yes' : '' }, empty);
    // Dasselbe kann zweimal dastehen, gekauft und noch zu kaufen. Was niemand angefasst hat, behält seinen Schlüssel, auch wenn das andere eben von der Liste ging: Sonst sähe es für die anderen aus, als hätte jemand beide geändert.
    const line = (i) => ({ text: i.text, done: i.done, for: maybe(i.for), pack: maybe(i.pack) }), meant = (f, old) => (f === 'for' ? maybe(str(old.for)) : f === 'pack' ? maybe(packOf(old)) : old[f]);
    const keys = data.shopping.map((i) => {
      for (let n = 1, plain = i.text.trim().toLowerCase(), is = line(i); n <= MOST_TWINS; n++) {
        const key = n === 1 ? plain : `${plain}#${n}`, old = known.get('shopping|' + key);
        if (old && !old.deleted && !used.has('shopping|' + key) && Object.keys(is).every((f) => meant(f, old) === is[f])) { used.add('shopping|' + key); return key; }
      }
      return null;
    });
    data.shopping.forEach((i, n) => put('shopping', i.text, line(i), null, meant, null, keys[n], listRead(i)));
    for (const i of data.plan) put('plan', i.day + ' ' + i.recipe, { day: i.day, recipe: i.recipe, name: i.name, meal: i.meal, shop: i.shop ? 'yes' : undefined, people: i.people > 0 ? String(i.people) : undefined }, i.more,
      (f, old) => (f === 'meal' ? mealOf(old.meal) : f === 'shop' ? (str(old.shop) ? 'yes' : undefined) : f === 'people' ? (portionsOf(old) ? String(portionsOf(old)) : undefined) : old[f]));
    for (const i of data.cooked) put('cooked', i.recipe, { recipe: i.recipe, name: i.name, date: i.date });
    for (const g of known.values()) {
      if (isAsk(g)) { const x = asked(g); if (x) out.push(x); continue; }
      // Rezepte und was neuere Versionen kennen, bleibt unangetastet.
      if (!TYPES.includes(g.type) && !(g.type === 'home' && !strange(g) && LISTS.some((l) => str(g.key).startsWith(l)))) { out.push(g); continue; }
      const isDone = g.type === 'shopping' && isIn(data.bought, str(g.text));
      const o = g.deleted ? g : isToBuy(g) && !isDone ? { ...g, deleted: true, gone: time, changed: changedAt(g) + GIVES } : { ...g, ...(isDone && { done: true }), deleted: true, changed: Math.max(time, changedAt(g) + 1) };
      if (!g.deleted && !isRecent(o.brought, time)) delete o.brought;
      // Was eine Routine aufgebraucht hat, sagt selbst, seit wann.
      if (time - Math.max(changedAt(o), Math.min(time, Math.max(0, whole(o.gone)))) < KEEP_DELETED) out.push(o);
    }
    for (const { food, note } of data.noted ?? []) {
      const all = out.map((o, i) => [o, i]).filter(([o]) => o.type === 'pantry' && same(str(o.name), food)), i = (all.find(([o]) => o.brought !== undefined || (note && !o.deleted)) ?? (note && all[0]) ?? [0, -1])[1];
      if (i < 0) continue;
      const { brought: old, ...o } = out[i], { name, amount, was, now, at, told } = note ?? {}, new_ = note ? { at, name, amount, now, told, ...(was !== null && { was }) } : null;
      const now_ = new_ && fitsNote(new_) ? new_ : undefined;
      // Am Lebensmittel selbst hat niemand etwas geändert: Was jemand anderes zur selben Zeit damit tut, zählt mehr.
      if (JSON.stringify(old) !== JSON.stringify(now_)) out[i] = { ...o, ...(now_ && { brought: now_ }), changed: changedAt(o) + 1 };
    }
    db.set('data.' + id, out);
  },

  /** Ob es hier je Karten gab, auch gelöschte: Nur dann können Routinen etwas zu tun haben. */
  hasCards(id) { return this.raw(id).some((o) => o.key.startsWith('quick|')); },
  /** Lässt die Routinen eines Haushalts vom Vorrat nehmen, was fällig ist (Routines.kt); was vor after fällig war, wartet. true, wenn sich dadurch etwas geändert hat. */
  settle(id, after = 0) {
    if (!foods.settle || !this.hasCards(id)) return false;
    const all = this.raw(id), new_ = foods.settle(all, Date.now(), after);
    if (!new_?.length) return false;
    const by = new Map(new_.map((o) => [o.type + '|' + o.key, o]));
    db.set('data.' + id, all.map((o) => by.get(o.type + '|' + o.key) ?? o));
    return true;
  },

  // ------------------------------------------------ was gekauft oder aufgebraucht ist

  /** Was nicht mehr auf der Einkaufsliste (listed) oder im Vorrat steht, das Neuste zuerst: {text, sure: wirklich gekauft oder gebraucht und kein Versehen, at, listed}.
   *  Es steht in den Einträgen, die ein halbes Jahr als gelöscht stehen bleiben: Alle im Haushalt sehen dasselbe (wie HouseholdStore.past). */
  past(id) {
    return this.raw(id).filter((o) => o.deleted && !o.hide).map((o) => {
      const at = goneAt(o);
      if (o.type === 'shopping') return str(o.text).trim() ? { text: str(o.text), sure: o.done === true, at, listed: true } : null;
      // Was am selben Tag wieder wegkam, kann aus Versehen dort gewesen sein. Seine Menge ist, was am Schluss übrig war, und hilft niemandem.
      return o.type === 'pantry' && str(o.name).trim() && str(o.since) && str(o.since) < isoDay(new Date(at)) ? { text: str(o.name), sure: true, at, listed: false } : null;
    }).filter(Boolean).sort((a, b) => b.at - a.at);
  },
  /** Lässt aus past weg, wozu these(text) ja sagt, bis es wieder einmal auf der Liste oder im Vorrat war. onlySlips: nur was auf der Liste stand und nie gekauft wurde. */
  hidePast(id, these, onlySlips = false) {
    const all = this.raw(id), time = Date.now();
    const hide = (o) => o.deleted && !o.hide && (o.type === 'shopping' ? !(onlySlips && o.done === true) && these(str(o.text)) : o.type === 'pantry' && !onlySlips && these(str(o.name)));
    if (all.some(hide)) db.set('data.' + id, all.map((o) => (hide(o) ? { ...o, hide: true, changed: Math.max(time, changedAt(o) + 1) } : o)));
  },
  /** Was Routinen aufgebraucht haben: wie es im Vorrat stand, ohne Menge, unter seinem Namen in kleinen Buchstaben. */
  usedUp(id) {
    return new Map(this.raw(id).filter((o) => o.type === 'pantry' && o.deleted && o.gone !== undefined && str(o.name).trim()).map((o) => [str(o.name).toLowerCase(), { name: str(o.name), amount: '', expires: str(o.expires), place: str(o.place), opened: str(o.opened), since: sinceOf(o), good: str(o.good) }]));
  },
  /** Was seit after (ms) aus dem Vorrat verschwunden ist, wer oder was es auch nahm. */
  leftSince(id, after) { return this.raw(id).filter((o) => o.type === 'pantry' && o.deleted && str(o.name).trim() && Math.max(changedAt(o), whole(o.gone)) >= after).map((o) => str(o.name)); },

  // Eigene Rezepte im Haushalt. Ein Eintrag muss klein bleiben, darum liegen sie in Teilen mit derselben Zeit (wie RecipeParts in Meals.kt).
  recipes(id) {
    const by = new Map();
    for (const o of this.raw(id)) { const r = recipeId(o); if (r !== null && !o.deleted) by.set(r, [...(by.get(r) ?? []), o]); }
    // Nur was sich wieder löschen lässt: Ein Rezept muss das sein, was seine Einträge sagen.
    return [...by].map(([rid, parts]) => { const r = readParts(parts); return r?.id === rid ? r : null; }).filter(Boolean);
  },
  putRecipe(id, r) {
    const text = JSON.stringify({ id: r.id, name: r.name, minutes: r.minutes, servings: r.servings, vegan: r.vegan, ingredients: r.ingredients, steps: r.steps, source: r.source ?? '' });
    this.replaceRecipe(id, r.id, cutText(text));
  },
  deleteRecipe(id, recipe) { this.replaceRecipe(id, recipe, []); },
  replaceRecipe(id, recipe, texts) {
    const all = this.raw(id), old = all.filter((o) => recipeId(o) === recipe), changed = Math.max(Date.now(), ...old.map((o) => changedAt(o) + 1));
    const parts = texts.map((text, i) => ({ type: 'home', key: `recipe|${recipe}|${i + 1}`, part: i + 1, of: texts.length, text, changed }));
    const rest = old.filter((o) => !parts.some((p) => p.key === o.key)).map((o) => ({ type: 'home', key: o.key, deleted: true, changed }));
    db.set('data.' + id, [...all.filter((o) => recipeId(o) !== recipe), ...parts, ...rest]);
  },
  /** Ob zwei Geräte an der Einkaufsliste waren, ohne voneinander zu wissen: Dann muss sie sich nach beiden richten (followClock). */
  apart(id, is) {
    const all = db.get('apart', []); if (is === undefined || all.includes(id) === is) return all.includes(id);
    const now = is ? [...all, id] : all.filter((x) => x !== id && this.one(x)); if (now.length) db.set('apart', now); else db.del('apart'); return is;
  },
  // ------------------------------------------------ Personen

  /** Was die Seiten ständig fragen, gemerkt, solange sich im Haushalt nichts ändert. */
  once(id, what, f) {
    let text = null; try { text = localStorage.getItem(PRE + 'data.' + id); } catch { /* dann eben jedes Mal */ }
    let m = known.get(id); if (!m || text === null || m.text !== text) known.set(id, m = { text });
    return m[what] ??= f();
  },
  /** Wer wer ist (whoIn). */
  who(id) { return this.once(id, 'who', () => whoIn(this.raw(id))); },
  /** Einladungen in andere Haushalte, die hier liegen (knocksIn). */
  knocks(id) { return this.once(id, 'knocks', () => knocksIn(this.raw(id))); },
  /** Nur was geplant ist, wer dazu eingeladen ist, was sie sagen, wer kocht und wann: {plan, invites, answers, cooks, times}. */
  table(id) { return this.once(id, 'table ' + isoDay(), () => { const { plan, invites, answers, cooks, times } = this.load(id); return { plan, invites, answers, cooks, times }; }); },
  /** Schreibt Einträge vom Typ «home» mit diesen Schlüsseln oder nimmt sie weg (null). Was schon so dasteht, behält seine Zeit. true, wenn sich etwas geändert hat. */
  note(id, notes) {
    const all = new Map(this.raw(id).map((o) => [o.type + '|' + o.key, o])), time = Date.now(), says = (v) => (v === undefined ? 'null' : str(v)); let changed = false;
    for (const [key, fields] of Object.entries(notes)) {
      const old = all.get('home|' + key), there = !!old && !old.deleted;
      if (fields ? there && Object.entries(fields).every(([k, v]) => says(old[k]) === says(v)) : !there) continue;
      // Felder, die eine neuere Version dazuschrieb, bleiben.
      all.set('home|' + key, { ...(fields && there ? old : { type: 'home', key }), ...(fields ?? { deleted: true }), changed: Math.max(time, (old ? changedAt(old) : 0) + 1) }); changed = true;
    }
    if (changed) db.set('data.' + id, [...all.values()]); return changed;
  },
  /** Ein Haushalt, der neu geteilt wird, beginnt mit niemandem: Wer vorher dabei war, was sie sagten und wie sie essen, ist vorbei. Was geplant ist, bleibt. */
  alone(id) {
    return this.note(id, Object.fromEntries(this.raw(id).filter((o) => o.type === 'home' && !o.deleted).map((o) => (isPerson(o) || isKnock(o) || o.key.startsWith('bell|') || o.key.startsWith('answer|') || o.key.startsWith('eats|') || o.key.startsWith('face|') || isAsk(o) ? [o.key, null] : o.key.startsWith('meal|') ? [o.key, { by: '', who: '', to: '', note: '' }] : null)).filter(Boolean)));
  },
  records(id) {
    const h = this.one(id);
    if (!h) return [];
    return [...(h.changed ? [{ type: 'home', key: 'name', name: h.name, changed: h.changed }] : []), ...this.raw(id)];
  },
  /** Übernimmt, was in incoming neuer ist; true, wenn sich hier etwas geändert hat. */
  merge(id, incoming) {
    const mine = new Map(this.raw(id).map((o) => [o.type + '|' + o.key, o]));
    let changed = false;
    for (const o of incoming) {
      if (o.type === 'home' && o.key === 'name') {
        const h = this.one(id);
        if (h && str(o.name).trim() && newer(o, { type: 'home', key: 'name', name: h.name, changed: h.changed })) { this.rename(id, str(o.name), changedAt(o)); changed = true; }
        continue;
      }
      const k = o.type + '|' + o.key, old = mine.get(k);
      let [now, was] = !old || newer(o, old) ? [o, old] : [old, o];
      // Auf einem Gerät gekauft, und auf dem anderen ging die Liste weiter, ohne davon zu wissen: Dann ist es gekauft, und für alles, was das andere sagt.
      if (was && isBought(now) && was.done !== true && (was.deleted || str(was.for) !== str(now.for))) {
        const seen = now.seen === undefined ? -1 : whole(now.seen), late = changedAt(was) > seen;
        if (late) this.apart(id, true);
        if (seen >= 0 && late && !was.deleted) now = { ...now, for: forBoth(now.for, was.for), seen: changedAt(was), changed: changedAt(now) + 1 };
      }
      if (now !== old) { mine.set(k, now); changed = true; }
    }
    if (changed) db.set('data.' + id, [...mine.values()]);
    return changed;
  },
};

// ---------------------------------------------------------------- Abgleich

const PAGE = 300;
const EPOCH = '1970-01-01T00:00:00Z';
/** Zeitstempel des Servers haben bis zu 9 Nachkommastellen; so lassen sie sich als Text vergleichen. */
const sortable = (t) => { const [a, f = ''] = t.replace('Z', '').split('.'); return a + '.' + f.padEnd(9, '0'); };
const state = (id) => db.get('sync.' + id);
const saveState = (id, s) => db.set('sync.' + id, s);
const placeOf = async (placeKey, o) => hex(await hmac(placeKey, enc.encode(str(o.type) + '|' + str(o.key)))).slice(0, 32);

/** Immer nur eine Sache gleichzeitig online, auch über mehrere Tabs hinweg. */
let chain = Promise.resolve();
export function locked(f) {
  const run = navigator.locks ? () => navigator.locks.request('pantry-cloud', f) : f;
  const p = chain.then(run, run);
  chain = p.catch(() => {});
  return p;
}

async function openCode(code) {
  return [hex(await derive(enc.encode(code), 'place')).slice(0, 32), await derive(enc.encode(code), 'key')];
}
/** Eine Einladung liegt nicht mehr auf dem Server. Ist sie schon verbraucht, gibt es nichts mehr zu löschen. */
async function drop(place) { try { await commit([{ path: 'invites/' + place }]); } catch (e) { if (e.kind !== 'DENIED' && e.kind !== 'NOT_FOUND') throw e; } }
/** Einladungen von diesem Gerät, die neuste zuletzt: {place, code, who, note, until, to: nur für diese Geräte, state: OPEN, DECLINED oder VOID (zurückgezogen, oder seither wurde jemand entfernt)}. Bis 1.15 stand nur ihr Platz da. */
const sentOf = (s) => (s?.invites ?? []).map((i) => (typeof i === 'string' ? { place: i, code: '', who: '', note: '', until: 0, to: [], state: 'OPEN' } : i));
function keepSent(id, s, all) { s.invites = all; saveState(id, s); }
async function dropInvites(id, s) { for (const i of sentOf(s)) await drop(i.place); keepSent(id, s, []); }
/** Der Server kann noch die Regeln von vor App 4.8 haben, die ablehnen, was sie nicht kennen: Dann geht es wie bis 1.15. */
async function orAsBefore(now, before) { try { return await now(); } catch (e) { if (e.kind !== 'DENIED') throw e; return before(e); } }
const sealed = async (s, uid, name) => encrypt(fromB64(s.key), name.slice(0, LONGEST_NAME), `${s.remote}/${uid}`);
const homeOf = (s) => 'households/' + s.remote;
/** Eine Änderung am Haushalt, die nur die Zeit notiert. */
const stamped = (s, ...stamps) => ({ path: homeOf(s), fields: {}, exists: true, only: [], stamps });
/** Admin, oder ab jetzt nicht mehr: Wer später mit allen anderen Admin wird, ist damit nicht ausgenommen. */
const right = (s, uid, admin) => ({ path: `${homeOf(s)}/members/${uid}`, fields: admin ? { admin: true } : {}, exists: true, only: admin ? ['admin', 'user'] : ['admin'], stamps: admin ? [] : ['user'] });
/** Was der Server zu einer offenen Einladung sagt. */
async function stateNow(i, g) {
  let f = null; try { f = (await getDoc('invites/' + i.place)).fields; } catch (e) { if (e.kind !== 'NOT_FOUND' && e.kind !== 'DENIED') throw e; }
  return !f || (f.made && Date.parse(f.made) <= g.shut) ? 'VOID' : 'no' in f ? 'DECLINED' : 'OPEN';
}
/** Was hinter einem Code liegt, oder null, wenn er nicht (mehr) gilt. */
async function letter(code) {
  const [place, codeKey] = await openCode(code); let f;
  try { f = (await getDoc('invites/' + place)).fields; } catch (e) { if (e.kind === 'NOT_FOUND' || e.kind === 'DENIED') return null; throw e; }
  // Wer die Einladung schreibt, kann dort alles hinschreiben, und es wird Teil von Adressen auf dem Server.
  return /^[0-9a-f]{32}$/.test(f.h ?? '') ? { place, codeKey, remote: f.h, fields: f } : null;
}
const isInside = async (remote) => { try { await getDoc('households/' + remote); return true; } catch (e) { if (e.kind === 'DENIED') return false; throw e; } };
/** Der Haushalt hier, der online dieser ist. */
const hereOf = (remote) => store.all().find((h) => state(h.id)?.remote === remote);

async function push(id, s, seen = new Map()) {
  if (!store.one(id)) return;
  const key = fromB64(s.key), placeKey = await derive(key, 'place');
  const changed = [];
  for (const o of store.records(id)) {
    const p = await placeOf(placeKey, o);
    if (s.sent[p] !== changedAt(o) || (seen.has(p) && newer(o, seen.get(p)))) changed.push([p, o]);
  }
  for (let i = 0; i < changed.length; i += 200) {
    const part = changed.slice(i, i + 200);
    const writes = [];
    for (const [p, o] of part) {
      const c = await encrypt(key, JSON.stringify(o), `${s.remote}/${p}`);
      // Zu Grosses lehnt der Server ab, und damit alles, was im selben Schritt geschickt wird.
      if (c.length < 6000) writes.push({ path: `households/${s.remote}/entries/${p}`, fields: { c }, stamps: ['t'] }); else console.warn('Zu gross zum Teilen:', o.type, o.key);
    }
    if (writes.length) await commit(writes);
    for (const [p, o] of part) s.sent[p] = changedAt(o);
    saveState(id, s);
  }
}

export const sync = {
  isShared: (id) => !!state(id),
  /** Wo ein Haushalt online liegt und womit er sich lesen lässt, für sw.js (bell.js). */
  lock: (id) => ({ remote: state(id).remote, key: state(id).key }),
  /** Der Haushalt hier, der online so heisst. */
  here: (remote) => hereOf(remote)?.id,
  /** Dieses Gerät im Haushalt, leer, wenn er nicht geteilt ist. */
  uid: (id) => (state(id) ? db.get('account')?.uid ?? '' : ''),
  /** Du im Haushalt, auf allen deinen Geräten dieselbe Kennung; leer, wenn er nicht geteilt ist. */
  me(id) { const uid = this.uid(id); return uid && personOf(store.who(id), uid); },
  /** Was der Server zuletzt über die Leute sagte (group.js), null, wenn noch niemand gefragt hat. */
  groupOf: (id) => state(id)?.group ?? null,
  people(id) { return people(this.groupOf(id) ?? NOBODY, store.who(id)); },
  /** Wer zuletzt im Haushalt war (Personen), oder null, wenn das niemand weiss. */
  known(id) { const s = state(id); return !s ? null : s.group ? this.people(id).map((p) => p.id) : s.members ? [...new Set(s.members.map((uid) => personOf(store.who(id), uid)))] : null; },
  wasOwner: (id) => state(id)?.owner ?? null,
  /** Was von hier verschickt wurde und sich noch zeigen lässt, das Neuste zuerst. */
  sent: (id) => sentOf(state(id)).filter((i) => i.code).reverse(),
  /** Hier ist jemand beigetreten und hat noch nicht gesagt, wer es ist: So nannte ihn die Einladung, vielleicht leer. null: Es ist gesagt. */
  asks: (id) => state(id)?.ask ?? null,
  knowsWho(id) { const s = state(id); if (s?.ask !== undefined) { delete s.ask; saveState(id, s); } },

  async share(id, myName) {
    if (state(id)) return;
    await replaceLostAccount();
    const key = random(32), remote = hex(random(16)), me = await myUid();
    const s = { remote, key: toB64(key), owner: true, sent: {}, invites: [] };
    await commit([
      { path: homeOf(s), fields: { owner: me }, stamps: ['created'], exists: false },
      { path: `${homeOf(s)}/members/${me}`, fields: { name: await sealed(s, me, myName) }, stamps: ['joined'], exists: false },
    ]);
    saveState(id, s);
    await push(id, s);
  },

  // ------------------------------------------------ einladen

  /** Lässt eine Person innert einer Woche beitreten. by: wer einlädt, who: wen, note: ein Wort dazu; das reist mit dem Code verschlossen, wie der Name des Haushalts. to: Nur diese Geräte können sie benutzen. */
  async invite(id, { by = '', who = '', note = '', to = [] } = {}) {
    const s = state(id), code = newCode(), [place, key] = await openCode(code), until = (days) => Date.now() + days * 864e5;
    const lock = { h: s.remote, k: await encrypt(key, s.key, `${place}/${s.remote}`) };
    const write = (time, more, stamps) => commit([{ path: 'invites/' + place, fields: { ...lock, exp: new Date(time).toISOString(), ...more }, stamps, times: ['exp'], exists: false }]);
    const about = { home: short(store.one(id)?.name), by: short(by), who: short(who), note: note.trim().slice(0, LONGEST_NOTE) }; let time = until(7);
    await orAsBefore(async () => write(time, { by: await myUid(), i: await encrypt(key, JSON.stringify(about), `${place}/${s.remote}/i`), ...(to.length && { to }) }, ['made']),
      (e) => { if (to.length) throw e; time = until(1); return write(time, {}, []); });
    const i = { place, code, who: about.who, note: about.note, until: time, to, state: 'OPEN' }, now = state(id) ?? s;
    keepSent(id, now, [...sentOf(now), i]); return i;
  },
  /** Zieht eine Einladung zurück, oder nimmt eine von der Liste, die vorbei ist. */
  async withdraw(id, place) { await drop(place); const s = state(id); if (s) keepSent(id, s, sentOf(s).filter((i) => i.place !== place)); },
  /** Was aus den Einladungen von hier wurde: [{invite, joined: das Gerät, das damit beitrat, oder null: abgelehnt}]. Wer beigetreten ist, steht jetzt bei den Personen, darum geht diese von der Liste. */
  async checkInvites(id, g) {
    const s = state(id), news = [], left = [];
    for (const i of sentOf(s)) {
      const joined = g.members.find((m) => m.invite === i.place); if (joined) { news.push({ invite: i, joined }); continue; }
      if (i.state !== 'OPEN') { left.push(i); continue; }
      const now = await stateNow(i, g); if (now === 'DECLINED') news.push({ invite: i, joined: null });
      // Endgültig vorbei: Dann muss sie nicht länger auf dem Server liegen.
      if (now !== 'OPEN' || i.until < Date.now() - 864e5) await drop(i.place);
      if (i.code) left.push({ ...i, state: now });
    }
    if (JSON.stringify(left) !== JSON.stringify(sentOf(s))) keepSent(id, state(id) ?? s, left);
    return news;
  },

  // ------------------------------------------------ eingeladen werden

  /** Liest eine Einladung, ohne beizutreten: {code, home, by, who, note, here: der Haushalt auf diesem Gerät, in den sie führt, oder null}; leer, was sie nicht sagt. null, wenn der Code nicht (mehr) gilt. */
  async look(code) {
    await replaceLostAccount();
    const l = await letter(code); if (!l) return null;
    let about = {}; try { about = JSON.parse(await decrypt(l.codeKey, l.fields.i || '', `${l.place}/${l.remote}/i`)) ?? {}; } catch { /* eine von früher */ }
    const here = hereOf(l.remote);
    return { code, home: short(about.home), by: short(about.by), who: short(about.who), note: str(about.note).slice(0, LONGEST_NOTE), here: here && await isInside(l.remote) ? here.id : null };
  },
  /** Sagt, wer eingeladen hat, dass niemand kommt. Der Code gilt weiter, falls es sich jemand anders überlegt. */
  async decline(code) {
    const [place] = await openCode(code);
    // Inzwischen weg, oder der Server hat noch die alten Regeln: Dann erfährt es eben niemand.
    try { await commit([{ path: 'invites/' + place, fields: {}, stamps: ['no'], exists: true, only: [] }]); } catch (e) { if (e.kind !== 'DENIED' && e.kind !== 'NOT_FOUND') throw e; }
  },
  /** Tritt bei und gibt den Haushalt zurück; null, wenn der Code nicht (mehr) gilt. who: wie die Einladung die Person nennt. Wer den Zugriff verloren hatte, kommt in den Haushalt zurück, den es hier schon gibt. */
  async join(code, myName, who = '') {
    await replaceLostAccount();
    const me = await myUid(), l = await letter(code); if (!l) return null;
    const { place, remote } = l, here = hereOf(remote);
    if (here && await isInside(remote)) return here;
    const text = await decrypt(l.codeKey, l.fields.k || '', `${place}/${remote}`);
    if (!text) return null;
    let key; try { key = fromB64(text); } catch { return null; }
    if (key.length !== 32) return null;
    const s = { remote, key: text, sent: {}, invites: [], ask: who };
    try {
      await commit([
        { path: `${homeOf(s)}/members/${me}`, fields: { name: await sealed(s, me, myName), invite: place }, stamps: ['joined'], exists: false },
        { path: 'invites/' + place },
      ]);
    } catch (e) {
      if (e.kind === 'DENIED') return null;
      // Vielleicht ging nur die Antwort verloren: Dann ist der Code verbraucht, wir sind aber drin.
      if (e.kind !== 'OFFLINE' || !(await isInside(remote).catch(() => false))) throw e;
    }
    // changed 0: Der gemeinsame Name gewinnt gegen diesen Platzhalter.
    const h = here || store.create(T`Haushalt`, 0);
    saveState(h.id, s);
    return h;
  },

  /** Holt, was andere geändert haben, und schickt, was hier geändert wurde. */
  async sync(id) {
    const s = state(id);
    if (!s) return false;
    s.sent ||= {};
    // Bis 1.5 wurden unbekannte Einträge übersprungen: einmal alles neu holen.
    if (!s.complete) { s.complete = true; delete s.since; }
    const key = fromB64(s.key), placeKey = await derive(key, 'place');
    const start = s.since || EPOCH;
    // Kurz zurückschauen: Eine Änderung kann etwas später sichtbar werden als eine jüngere.
    const recent = Date.now() - (s.sinceSet || 0) < 60000;
    const from = recent && Date.parse(start) > 60000 ? new Date(Date.parse(start) - 30000).toISOString() : start;
    let newest = start, last = null, page;
    const fetched = [], seen = new Map();
    do {
      page = await changedSince('households/' + s.remote, from, last, PAGE);
      for (const d of page) {
        if (sortable(d.fields.t) > sortable(newest)) newest = d.fields.t;
        const text = await decrypt(key, d.fields.c || '', `${s.remote}/${d.id}`);
        if (text === null) continue;
        let o; try { o = JSON.parse(text); } catch { continue; }
        if (!sound(o) || await placeOf(placeKey, o) !== d.id) continue;
        fetched.push(o); seen.set(d.id, o);
        s.sent[d.id] = changedAt(o);
      }
      last = page.at(-1);
    } while (page.length === PAGE);
    if (!store.one(id)) return false;
    const changed = fetched.length > 0 && store.merge(id, fetched);
    if (sortable(newest) > sortable(start)) { s.since = newest; s.sinceSet = Date.now(); }
    saveState(id, s);
    await push(id, s, seen);
    return changed;
  },

  // ------------------------------------------------ Leute

  /** Fragt, wer dabei ist und was gilt (group.js). */
  async group(id) {
    const s = state(id), f = (await getDoc(homeOf(s))).fields, me = await myUid(), key = fromB64(s.key), owner = str(f.owner), at = (t) => (t ? Date.parse(t) || 0 : 0), all = f.all ? sortable(f.all) : '';
    const docs = (await listDocs(homeOf(s) + '/members')).sort((a, b) => (sortable(a.fields.joined || EPOCH) < sortable(b.fields.joined || EPOCH) ? -1 : 1));
    const members = await Promise.all(docs.map(async ({ id: uid, fields: m }) => ({
      uid, name: short(await decrypt(key, m.name || '', `${s.remote}/${uid}`)) || '?', owner: uid === owner, me: uid === me, joined: at(m.joined), invite: str(m.invite),
      // Wie in den Regeln des Servers: dazu gemacht, oder schon dabei, als es alle wurden.
      admin: uid === owner || 'admin' in m || (!!all && !!(m.user ?? m.joined) && sortable(m.user ?? m.joined) < all),
    })));
    const votes = f.votes && typeof f.votes === 'object' && !Array.isArray(f.votes) ? Object.fromEntries(Object.entries(f.votes).map(([k, v]) => [k, v === true])) : null;
    const g = { members, ownerless: !owner, open: f.open !== false, rest: Number.isInteger(f.rest) ? f.rest : REST, seen: at(f.seen), shut: at(f.shut), poll: votes && { since: at(f.vote), votes } };
    const now = state(id); if (now) { delete now.members; now.owner = owner === me; now.group = g; saveState(id, now); }
    return g;
  },
  async members(id) { return (await this.group(id)).members; },
  /** Ein anderer Name für dieses Gerät, wie ihn auch ältere Versionen zeigen. */
  async rename(id, name) { const s = state(id), me = await myUid(); await commit([{ path: `${homeOf(s)}/members/${me}`, fields: { name: await sealed(s, me, name) }, exists: true, only: ['name'] }]); },
  /** Diese Geräte behalten, was sie haben, bekommen aber nichts Neues, und mit einer Einladung von vorher kommt niemand zurück. */
  async remove(id, uids) {
    const s = state(id), gone = uids.map((uid) => ({ path: `${homeOf(s)}/members/${uid}` }));
    await orAsBefore(() => commit([...gone, stamped(s, 'shut')]), async () => { await dropInvites(id, s); await commit(gone); });
  },
  async appoint(id, uids, admin) { const s = state(id); await commit(uids.map((uid) => right(s, uid, admin))); },
  /** Der Haushalt gehört ab jetzt diesem Gerät, und dieses hier ist Admin wie andere. */
  async handOver(id, uid) { const s = state(id); await commit([{ path: homeOf(s), fields: { owner: uid }, exists: true, only: ['owner'] }, right(s, await myUid(), true)]); },
  /** Ob alle einladen dürfen, und nach wie vielen Tagen die anderen abstimmen können. Dürfen es nur noch Admins, gilt nicht mehr, was andere bisher verschickt haben. */
  async agree(id, open, rest) { const s = state(id); await commit([{ path: homeOf(s), fields: { open, rest }, exists: true, only: ['open', 'rest'], stamps: open ? [] : ['shut'] }]); },
  /** Wer den Haushalt verwaltet, war da. Das beendet auch eine Abstimmung darüber. */
  async showUp(id) { await commit([stamped(state(id), 'seen')]); },
  /** Fragt alle, ob alle anderen Admins werden sollen, und sagt ja dazu. */
  async callVote(id) { await commit([{ path: homeOf(state(id)), fields: { votes: { [await myUid()]: true } }, exists: true, only: ['votes'], stamps: ['vote'] }]); },
  async vote(id, yes) { const me = await myUid(); await commit([{ path: homeOf(state(id)), fields: { votes: { [me]: yes } }, exists: true, only: ['votes.`' + me + '`'] }]); },
  /** Nach einer Woche mit mehr Ja als Nein: Alle, die dabei waren, werden Admins, ausser wer es bisher allein war. */
  async countVotes(id, g) {
    const s = state(id), owner = g.members.find((m) => m.owner);
    await commit([{ path: homeOf(s), fields: { owner: '' }, exists: true, only: ['owner', 'vote', 'votes'], stamps: ['all', 'seen'] }, ...(owner ? [right(s, owner.uid, false)] : [])]);
  },

  /** Geht; die anderen machen weiter. Bleibt kein Admin, werden es alle. Wer zuletzt geht, löscht alles, was online ist. */
  async leave(id) {
    const s = state(id), g = await this.group(id), me = g.members.find((m) => m.me), others = g.members.filter((m) => !m.me);
    // Allein und doch kein Admin, wenn der letzte mit einer älteren Version ging: Dann bleibt online, was dort ist, und lesen kann es niemand.
    if (!others.length && mayEnd(g)) return this.deleteOnline(id);
    await dropInvites(id, state(id) ?? s);
    const out = { path: `${homeOf(s)}/members/${me.uid}` }, all = isLast(g, me) ? ['all'] : [];
    await orAsBefore(() => commit([...(me.owner ? [{ path: homeOf(s), fields: { owner: '' }, exists: true, only: ['owner'], stamps: all }] : all.length ? [stamped(s, 'all')] : []), out]),
      () => commit([...(me.owner ? [{ path: homeOf(s), fields: { owner: others[0].uid }, only: ['owner'], exists: true }] : []), out]));
    await this.forget(id);
  },

  async deleteOnline(id) {
    const s = state(id), home = homeOf(s), me = await myUid();
    await dropInvites(id, s);
    for (const m of await listDocs(home + '/members')) if (m.id !== me) await commit([{ path: `${home}/members/${m.id}` }]);
    const entries = await listDocs(home + '/entries');
    for (let i = 0; i < entries.length; i += 200) await commit(entries.slice(i, i + 200).map((e) => ({ path: `${home}/entries/${e.id}` })));
    await commit([{ path: `${home}/members/${me}` }, { path: home }]);
    await this.forget(id);
  },

  /** Der Haushalt gehört ab jetzt nur noch zu diesem Gerät. */
  async forget(id) { db.del('sync.' + id); await this.dropAccount(); },
  /** Wer nichts teilt, braucht kein Konto. Auch das Lesen einer Einladung legt eines an. */
  async dropAccount() { if (!store.all().some((h) => state(h.id))) await deleteAccount().catch(() => {}); },
};

// ---------------------------------------------------------------- Mengen und Daten

// Bis zum Ende dieses Blocks aus der App (MainViewModel.kt), erzeugt von units.py.
const NUMBERS = { __proto__: null }; for (const [n, words] of [['1', 'ein eine einen one a an un une una uno'], ['2', 'zwei two deux due dos'], ['3', 'drei three trois tre tres'], ['4', 'vier four quatre quattro cuatro'], ['5', 'fünf five cinq cinque cinco'], ['6', 'sechs six sei seis'], ['7', 'sieben seven sept sette siete'], ['8', 'acht eight huit otto ocho'], ['9', 'neun nine neuf nove nueve'], ['10', 'zehn ten dix dieci diez'], ['12', 'zwölf twelve douze dodici doce']]) for (const w of words.split(' ')) NUMBERS[w] = n;
const ANY_NUMBER = '(?:' + Object.keys(NUMBERS).join('|') + ')';
const UNITS = String.raw`g|gr|gramm|kg|kilo|kilogramm|mg|ml|l|liter|litre|cl|dl|stück|stk|st|stueck|pieces?|pcs|dosen?|cans?|packung(?:en)?|packs?|pck|päckchen|bund|bunch(?:es)?|tl|el|tsp|tbsp|tassen?|cups?|scheiben?|slices?|zehen?|cloves?(?! oil)|becher|gläser|glas|jars?|flaschen?|bottles?|prisen?|handvoll|stangen?|köpfe|kopf|heads?|oz|lb|lbs|grammes?|kilos|litres?|boîtes?|paquets?|sachets?|bouteilles?|bocal|bocaux|bottes?|tranches?(?! de bœuf pour roulades)|gousses?|pots?(?! (?:barley|roast|noodle|sticker))|briques?|tasses?|pincées?|poignées?|c\. à soupe|c\. à café|cuillères? à soupe|cuillères? à café|grammi|etti|etto|chilo|chili(?! (?:pepper|flake|oil|sauce|powder|paste|con|sin|mayo|hummus|cheese|bean|garlic|crisp|crunch|öl|flocken|pulver|schote))|litr[oi]|scatol[ae]|scatolett[ae]|pacc(?:o|hi)|confezion[ei]|sacchett[oi]|bottigli[ae]|vasett[oi]|mazz[oi]|fett[ae](?! biscottat)|spicchi[o]?|cucchiai[oni]*|tazz[ae]|pizzic[oi]|gramos?|litros?|latas?|paquetes?|bolsas?|botellas?|tarros?|manojos?|rebanadas?|lonchas?|dientes?|cucharad(?:it)?as?|tazas?|pizcas?|puñados?|briks?|rollen?|kugeln?|würfel|kistchen|beutel|knollen?|cans?|tins?|bags?|cubes?|balls?|punnets?|rolls?|bulbs?|boules?|barquettes?|rouleaux?(?! de printemps)|têtes?(?! de moine)|cubes?|palline?|pallina|cestin[oi]|rotol[oi]|cesp[oi]|dad[oi]|bandejas?|bolas?|láminas?|cabezas?|cubitos?|milligramm|pfund|milliliter|zentiliter|deziliter|lt|esslöffel|essl|suppenlöffel|teelöffel|kaffeelöffel|kl|schuss|schluck|messerspitzen?|msp|spritzer|tropfen|cm|pakete?|pckg|pkg|schachteln?|box(?:en)?|päckli|pkt|büchsen?|kartons?|tüten?|sack|säcke|säckli|säckchen|topf|töpfe|töpfchen|schalen?|schälchen|kistli|körbchen|tafeln?|netze?|tuben|bünde|büschel|laibe?|tranchen|rädchen|blatt|blätter|blättchen|zweige?|zweiglein|stängel|stengel|stiele?|schoten?|riegel|kapseln?|paar|dutzend|grams?|kilograms?|ounces?|pounds?(?! cake)|millilit(?:re|er)s?|decilit(?:re|er)s?|centilit(?:re|er)s?|liters|tbsps|tbs|tsps|tablespoons?|teaspoons?|splash(?:es)?|pinch(?:es)?|dash(?:es)?|drops?|packets?(?! soup)|packages?|boxes|glass(?:es)?(?! noodle)|cartons?|tubs?|trays?|bars?|nets?|tubes?(?! (?:de|di) cal)|lo(?:af|aves)|scoops?|rashers?|leaf|leaves|sheets?|sprigs?|sticks?|stalks?|pods?|handfuls?|dozen|kilogrammes?|livres?|onces?|décilitres?|c\. à [sc]\.|c à [sct]|cuill[eè]r(?:e|ée)s? à (?:soupe|café|thé)|gouttes?|traits?|emballages?|boites?|canettes?|verres?|sacs?|tablettes?|plaquettes?|bulbes?|miches?|brins?|branches?|tiges?|bâtons?|pièces?|paires?|douzaines?|grammo|chilogramm[oi]|libbr[ae]|once|oncia|(?:milli|centi|deci)litr[oi]|cucchiaiat[ae]|tazzin[ae]|goccio|pizzichi|pacchett[oi]|lattin[ae]|barattol[oi]|bicchier[ei]|carton[ei]|bustin[ae]|sacc(?:o|hi)|vaschett[ae]|tavolett[ae]|ret[ei]|tubett[oi]|cubett[oi](?! di pancetta)|mazzett[oi]|bulb[oi]|pagnott[ae]|ramett[oi]|gamb[oi]|stecc(?:a|he)|manciat[ae]|pezz[oi]|paio|paia|dozzin[ae]|kilogramos?|onzas?|libras?|(?:mi|centi|deci)litros?|mililitros?|cdt?as?|chorr(?:it)?os?|cajas?|envases?|botes?|frascos?|vasos?|cart(?:ón|ones)|sobres?|bolsitas?|tarrinas?|tabletas?|mallas?|rollos?(?! de primavera)|bulbos?|hogazas?|barras?|rodajas?|ramitas?|tallos?|gotas?|piezas?|unidad(?:es)?|docenas?|mödeli|kisten?|harass(?:e|en)?|sixpacks?|multipacks?|träger|kübel|eimer|fläschli|fläschchen|becherli|gläsli|gläschen|bündeli|schächteli|dösli|döschen|stückli|portion(?:en|s)?|porzion[ei]|porci(?:ón|ones)|crates?`;
const NUMBER_WORDS = String.raw`(?:ein|a|une?|un[oa])\s(?:wenig|bisschen|bissel|bitzeli|peu|po['’]|poco|few|little|bit|couple)|ein|eine|einen|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|halbe?|one|two|three|four|five|six|seven|eight|nine|ten|twelve|half|a|une?|deux|trois|quatre|cinq|sept|huit|neuf|dix|douze|demi|un[oa]?|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|mezz[oa]|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|doce|medi[oa]`;
const DIGITS = String.raw`(?:\d{1,9}\s?[½¼¾⅓⅔⅛]|[½¼¾⅓⅔⅛]|(?:\d{1,9}\s)?\d{1,3}/\d{1,3}|\d{1,9}(?:[.,]\d{1,9})?)`;
const ABOUT = String.raw`(?:ca|circa|zirka|etwa|ungefähr|rund|knapp|about|approx|around|env|environ|aprox|unos|unas)\b\.?\s?`;
const AMOUNT = new RegExp(String.raw`^((?:~\s?|${ABOUT})?(?:${DIGITS}(?:(?:\s?[-–x×]\s?|\s(?:bis|to|à|oder|or|ou|o)\s)${DIGITS})?|${NUMBER_WORDS})\s*(?:${UNITS})?\.?(?:\s\([^()]{0,30}\d[^()]{0,30}\))?(?:\s(?:oder|or|ou|o|oppure)\s${DIGITS}\s*(?:${UNITS})\.?)?)\s+(?:(?:of|de|di)\s+|d['’])?((?!\([^()]*\d).+)$`, 'iu');
const WORDED = new RegExp(String.raw`^((?:~\s?|${ABOUT})?)(${ANY_NUMBER})(?:(\s(?:bis|oder|to|or|à|ou|o)\s)(${ANY_NUMBER}))?(?=\s(?!(?:paar|wenig|bisschen|bissel|bitzeli|peu|poco|few|little|bit|couple)\b|po['’]))`, 'iu');
const PART_OF = new RegExp(String.raw`^((?:~\s?|${ABOUT})?)(?:(anderthalb|eineinhalb)|(dreiviertel)|(?:(?:eine?n?|an?|une?|un[oa])\s)?(?:(halb(?:e[nrs]?)?|half(?:\san?|\sof\san?)?|demie?|mezz[oa]|medi[oa])|(viertel|quarto\sdi|quart\sde|cuarto\sde)))(?:\s(?!and\b)|-)(?=\p{L})`, 'iu');
const TIMES = new RegExp(String.raw`^(\d{1,3})(?:\s?[x×]|er[- ]?(?:pack(?:ung)?|karton|schachtel|träger|set))\s+(?=\p{L})`, 'iu');
const NO_FOOD = new RegExp(String.raw`^(?:%|and half$|(?:g|gr|gramm|kg|kilo|mg|ml|cl|dl|l|liter|litres?|litr[oi]|el|tl|stück|stk)\.?$)`, 'iu');
const CALLED_SO = new RegExp(String.raw`^(?:(?:minuten|min\.|minutes?|korn[- ]\p{L}+|jahreszeiten|grain|in 1|in one|peppercorn|counties|cheese pizzas?|saisons|stagioni|estaciones)\b|kräuter tee|up$|(?:gewürze?|spices?|épices|spezie|especias|fromages|formaggi|quesos)(?:\s(?:pulver|mischung|powder|mix|blend|(?:en )?poudre|(?:in )?polvere|(?:en )?polvo|chinois(?:es)?|cinesi|chinas))?$)`, 'iu');
const SEVERAL = new RegExp(String.raw`^(?:(?!(?:1|a|one|ein|eine|einen|une?|un[oa])$)(?:${DIGITS}|${NUMBER_WORDS}))$`, 'iu');
const ONE_OF = new RegExp(String.raw`^(bund|bündeli|packung|pack|päckli|päckchen|paket|schachtel|dose|büchse|flasche|fläschli|glas|becher|beutel|tüte|sack|säckli|tube|netz|schale|kistchen|kistli|kiste|harass|karton|sixpack|tafel|stück|laib|kopf|knolle|mödeli|kilo|pfund|liter|dutzend|(?:bunch|pack|packet|pound|bottle|can|tin|jar|bag|box|carton|tub|tube|loaf|head|bar|dozen|kilo|litre|liter)(?= of ))\s(?:of\s)?((?!(?:für|mit|ohne|zum|zur|aus|von|und|oder|for|with|and|or)\s)\p{L}.*)$`, 'iu');
const BEHIND = new RegExp(String.raw`^((?:~\s?|${ABOUT})?(?:${DIGITS}(?:(?:\s?[-–x×]\s?|\s(?:bis|to|à|oder|or|ou|o)\s)${DIGITS})?)\s*(?:${UNITS})\.?(?:\s\([^()]{0,30}\d[^()]{0,30}\))?|\d{1,3}(?=\s?[x×]$))(?:\s?[x×])?$`, 'iu');
const TIMES_BEHIND = new RegExp(String.raw`^(.*\p{L}.*)\s[x×]\s?(\d{1,3})$`, 'iu');
const STARTS = new RegExp(String.raw`(?:[\d½¼¾⅓⅔⅛~]|${ABOUT})`, 'iuy');
const EACH = new RegExp(String.raw`(?:\s(?:à|a|je|zu|each|de|di|da)){1,2}$`, 'iu');
const ONE_SIZE = String.raw`((?:${ABOUT})?\d{1,6}(?:[.,]\d{1,3})?\s?(?:g|gr|gramm|kg|ml|cl|dl|l|oz))\.?`;
const SIZE_FIRST = new RegExp(String.raw`^(?:(?:à|je|zu|de|di|da)\s){0,2}${ONE_SIZE}\s(?:de\s|di\s|d['’])?(\p{L}.*)$`, 'iu');
const SIZE_LAST = new RegExp(String.raw`^(\p{L}[^(]*?),?\s\(?(?:(?:(?:à|je|zu)\s){1,2}${ONE_SIZE}|${ONE_SIZE}\s(?:each|je|chacune?|ciascun[oa]))\)?$`, 'iu');
const GOES_ON = new RegExp(String.raw`(?:^|\s)(?:für|mit|ohne|pro|per|ab|bis|von|und|oder|plus|for|with|without|and|or|from|pour|avec|sans|et|ou|con|senza|sin|para|por|e|o|y|typ|type|nr|no|nummer|number|stufe|gr[öo]sse|größe|size|omega|vitamin|vitamine|vitamina)\.?$`, 'iu');
const COUNT = new RegExp(String.raw`^(\d{1,3})(?:\s(?!(?:g|gr|gramm|kg|kilo|mg|ml|cl|dl|l|liter|litres?|el|tl|oz|lbs?)\b)(\p{L}+))?$`, 'iu');
const SIZE = new RegExp(String.raw`^(?:~\s?|${ABOUT})?(\d{1,6}(?:[.,]\d{1,3})?\s?(?:g|gr|gramm|kg|ml|cl|dl|l|liter|oz|lb)\.?)$`, 'iu');
// Ende des erzeugten Blocks.
/** Länger ist keine Zeile, die jemand schreibt. */
const LONGEST_LINE = 200;
/**
 * «500 g Mehl» ist Mehl, 500 g davon; «Reis» nur Reis. Die Menge darf auch dahinter stehen, wie viele schreiben: «Mehl 500 g», «Milch, 2 l». In Klammern («Milch (2 l)») zählt sie nur,
 * wenn das eben getippt wurde (inBrackets). Gleich wie MainViewModel.parseAmount in der App.
 */
export function parseAmount(text, inBrackets = false) { const i = split(text, inBrackets), amount = apart(i.amount); return amount === i.amount ? i : { ...i, amount }; }
/** «100g» heisst «100 g», wie überall in der App (HowMuch.apart). */
const GLUED = /([\d½¼¾⅓⅔⅛])(?=(?:[km]?g|[cdm]?l|liter|gramm|kilo|el|tl|stk|stück)(?![\p{L}\p{N}_]))/giu;
const apart = (amount) => (/[^\p{L} ]\p{L}/u.test(amount) ? amount.replace(GLUED, '$1 ') : amount);
function split(text, inBrackets) {
  // Tausende Leerzeichen hintereinander kann jemand im Haushalt schicken: Das Muster probierte minutenlang, welches wozu gehört.
  const t = text.trim().replace(/\s+/g, ' '), m = AMOUNT.exec(inDigits(t).replace(TIMES, '$1 ')), name = m?.[2].trim();
  if (!m || isCalledSo(m[1].trim(), name)) { const o = behind(t, inBrackets), one = o ? null : ONE_OF.exec(t); return o ?? (one ? { name: one[2], amount: '1 ' + one[1] } : { name: t, amount: '' }); }
  // «un po’» mit dem gebogenen Zeichen der iPhone-Tastatur kennen die Regeln der App nicht.
  const amount = m[1].trim().replace('’', "'"), first = SIZE_FIRST.exec(name), last = first ? null : SIZE_LAST.exec(name);
  // «2 Pelati 400 g», «2 Dosen à 400 g Pelati»: so viele von dieser Grösse.
  const sized = first ? { name: first[2], amount: first[1] } : last ? { name: last[1].trim(), amount: (last[2] ?? '') + (last[3] ?? '') } : behind(name, true), each = sized && eachOf(amount, sized.amount);
  return each ? { name: sized.name, amount: each } : { name, amount };
}
/** «zwei Eier», «eine halbe Zitrone»: mit Ziffern, denn nur damit lässt sich für mehr Leute rechnen. «Ein paar» bleibt. */
function inDigits(line) {
  const p = PART_OF.exec(line); // Ein Bindestrich gehört nur zu «demi-citron» dazu.
  if (p && (!p[0].endsWith('-') || /demi-$/i.test(p[0]))) return `${p[1]}${['1½', '¾', '½', '¼'][p.slice(2).findIndex(Boolean)]} ${line.slice(p[0].length)}`;
  const m = WORDED.exec(line), digits = (w = '') => NUMBERS[w.toLowerCase()] ?? w;
  return m ? m[1] + digits(m[2]) + (m[3] ?? '') + digits(m[4]) + line.slice(m[0].length) : line;
}
/** Wozu eine Zahl gehört, obwohl sie davor steht: «3,5 % Milch», «5 Minuten Reis». Und «500 g» allein ist kein Lebensmittel. */
const isCalledSo = (number, name) => NO_FOOD.test(name) || (SEVERAL.test(number) && CALLED_SO.test(name));
function behind(t, inBrackets) {
  if (t.length > LONGEST_LINE || !/[\p{Nd}½¼¾⅓⅔⅛]/u.test(t)) return null;
  const x = TIMES_BEHIND.exec(t); if (x) return { name: x[1].replace(/^[ ,:;]+|[ ,:;]+$/g, ''), amount: x[2] };
  for (let i = 2; i < t.length; i++) {
    if (!' (,:;'.includes(t[i - 1])) continue;
    STARTS.lastIndex = i; if (!STARTS.test(t)) continue;
    let rest = t.slice(i); if (t[i - 1] === '(') { if (!inBrackets || !rest.endsWith(')')) continue; rest = rest.slice(0, -1); }
    const amount = BEHIND.exec(rest)?.[1]; if (amount == null) continue;
    const name = t.slice(0, i).replace(/[ (,:;\-–=]+$/, '').replace(EACH, '');
    return (name.match(/\p{L}/gu) ?? []).length < 2 || GOES_ON.test(name) ? null : { name, amount };
  }
  return null;
}
/** each von etwas, wovon es count gibt, in einer Menge; null, wenn beides nicht zusammenpasst. */
function eachOf(count, each) {
  const m = COUNT.exec(count), size = m && SIZE.exec(each)?.[1];
  return !size ? null : m[1] !== '1' ? `${m[1]} × ${size}` : !m[2] ? each : `${count} (${each})`;
}
/** Ein Eintrag für die Einkaufsliste. Was keine Menge ist, kommt in Klammern hinter den Namen: «Käse (viel)». */
export function listed(name, amount) { const n = name.trim(), a = amount.trim(); return !a ? n : parseAmount(`${a} ${n}`).name === n ? `${a} ${n}` : `${n} (${a})`; }
const UNIT = { __proto__: null, g: ['g', 1], gramm: ['g', 1], gr: ['g', 1], kg: ['g', 1000], kilo: ['g', 1000], ml: ['ml', 1], dl: ['ml', 100], cl: ['ml', 10], l: ['ml', 1000], liter: ['ml', 1000], '': ['', 1], stück: ['', 1], stk: ['', 1], pcs: ['', 1] };
function quantity(text) {
  // Länger ist keine Menge, und eine Zahl mit Hunderten von Ziffern wäre unendlich (wie Amounts.parse).
  const t = text.trim(), m = t.length <= 40 && /^(\d+(?:[.,]\d+)?)\s*(.*)$/.exec(t), u = m && UNIT[m[2].toLowerCase()];
  return u ? [Number(m[1].replace(',', '.')) * u[1], u[0]] : null;
}
function format(v, u) {
  if (u && v >= 1000) { v /= 1000; u = u === 'g' ? 'kg' : 'l'; }
  // 1,75 kg gibt es oft, 2,25 Stück nicht. Gerundet wird die Zahl, wie sie dasteht, sonst wird 1,005 zu 1.
  const d = u === 'kg' || u === 'l' ? 2 : 1, n = String(Math.round(Number(v.toFixed(9) + 'e' + d)) / 10 ** d).replace('.', ',');
  return u ? `${n} ${u}` : n;
}
/** Zusammengezählt oder null, wenn das nicht geht («1 Bund» und «20 g»). */
export function addAmounts(a, b) {
  const x = quantity(a), y = quantity(b);
  return !x || !y || x[1] !== y[1] ? null : format(x[0] + y[0], x[1]);
}
const pad = (n) => String(n).padStart(2, '0');
export const isoDay = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const plusDays = (iso, n) => { const t = new Date(iso + 'T12:00'); t.setDate(t.getDate() + n); return isoDay(t); };
/** Gleicher Tag n Monate später; gibt es ihn dort nicht, der letzte des Monats. */
const plusMonths = (iso, n) => { const [y, m, d] = iso.split('-').map(Number), last = new Date(y, m - 1 + n + 1, 0).getDate(); return isoDay(new Date(y, m - 1 + n, Math.min(d, last), 12)); };
export function daysLeft(iso, today = isoDay()) {
  if (!/^\d{4}-\d\d-\d\d$/.test(iso)) return null;
  const n = Math.round((Date.parse(iso + 'T00:00Z') - Date.parse(today + 'T00:00Z')) / 86400000);
  return Number.isNaN(n) ? null : n;
}

// ---------------------------------------------------------------- Mahlzeiten und Vorräte im Haushalt (wie Kitchen.kt)

const at = (day, meal) => (x) => x.day === day && x.meal === meal;
/** Was mit einem geladenen Haushalt d geschieht. here sind die Personen, die noch dabei sind, null heisst unbekannt. */
export const kitchen = {
  meals: (d) => MEALS.filter(([k]) => k !== 'breakfast' || d.breakfast),
  /** people: für so viele, wenn das jemand gewählt hat. uid und who: wer es plant, in einem geteilten Haushalt. */
  plan(d, day, meal, recipe, name, people = null, uid = '', who = '') {
    this.planned(d, day, meal, uid, who);
    if (!d.plan.some((p) => at(day, meal)(p) && p.recipe === recipe)) {
      d.plan.push({ day, recipe, name, meal, people: 0 });
      const order = (p) => p.day + MEALS.findIndex(([k]) => k === p.meal);
      d.plan.sort((a, b) => (order(a) < order(b) ? -1 : order(a) > order(b) ? 1 : 0));
    }
    if (people) this.cookFor(d, { day, meal, recipe }, people);
  },
  /** Gibt es an dieser Mahlzeit noch nichts, kocht sie, wer jetzt etwas dafür plant, bis jemand etwas anderes sagt. Was zu einem früheren Plan gesagt wurde, gilt nicht mehr. */
  planned(d, day, meal, uid, who) {
    if (d.plan.some(at(day, meal))) return;
    d.cooks = d.cooks.filter((c) => !at(day, meal)(c)); if (uid) d.cooks.push({ day, meal, uid, who, by: uid, at: '' });
  },
  /** Ein geplantes Gericht ist ab jetzt für so viele. Sind das alle, die mitessen, geht es mit ihnen, wenn sich das ändert. */
  cookFor(d, p, people, here) { const i = d.plan.find((x) => at(p.day, p.meal)(x) && x.recipe === p.recipe); if (i) i.people = people === this.eaters(d, p.day, p.meal, here) ? 0 : Math.min(2 * MOST, Math.max(1, people)); },
  /** Für wie viele ein geplantes Gericht ist: wie es jemand dafür gewählt hat, sonst für alle, die mitessen. null, wenn das nie jemand gesagt hat. */
  portions(d, p, here) { return p.people || this.eaters(d, p.day, p.meal, here); },
  /** Nimmt ein Gericht aus dem Plan. Was zurückkommt, plant es wieder, samt Einladung und Antworten. */
  unplan(d, p) {
    const invited = this.invite(d, p.day, p.meal), said = this.answers(d, p.day, p.meal), cook = this.cook(d, p.day, p.meal);
    const i = d.plan.findIndex((x) => at(p.day, p.meal)(x) && x.recipe === p.recipe);
    if (i >= 0) d.plan.splice(i, 1);
    // Gibt es nichts mehr zu essen, ist auch niemand mehr eingeladen.
    if (!d.plan.some(at(p.day, p.meal))) { this.forget(d, p.day, p.meal); d.cooks = d.cooks.filter((c) => !at(p.day, p.meal)(c)); }
    return (now) => { this.plan(now, p.day, p.meal, p.recipe, p.name, p.people); if (invited && !this.invite(now, p.day, p.meal)) { now.invites.push(invited); now.answers.push(...said); } if (cook && !this.cook(now, p.day, p.meal)) now.cooks.push(cook); };
  },
  /** Nimmt Einträge von der Einkaufsliste. Was zurückkommt, stellt sie wieder an ihren Platz, ausser was dann schon wieder draufsteht. */
  unlist(d, items) {
    const off = [...items], gone = d.shopping.map((s, i) => [i, s]).filter(([, s]) => { const i = off.findIndex((x) => x.text === s.text && x.done === s.done); if (i >= 0) off.splice(i, 1); return i >= 0; }), asked = d.minimums.filter((m) => m.asked).map((m) => m.food);
    d.shopping = d.shopping.filter((s) => !gone.some(([, g]) => g === s));
    return (now) => {
      for (const [i, s] of gone) if (s.done || !now.shopping.some((x) => !x.done && same(x.text, s.text))) now.shopping.splice(Math.min(i, now.shopping.length), 0, { ...s });
      // Was ausgegangen ist, steht damit wieder drauf und muss nicht noch einmal dazukommen.
      for (const m of now.minimums) if (asked.includes(m.food)) m.asked = true;
    };
  },
  /** Was dazu gesagt ist, wer kocht und wann gegessen wird, wenn überhaupt. */
  cook: (d, day, meal) => d.cooks.find(at(day, meal)),
  /** Wer diese Mahlzeit kocht: wie es jemand gesagt hat, sonst wer die anderen dazu eingeladen hat. Leer, wenn das niemand weiss oder diese Person nicht mehr dabei ist. */
  cookOf(d, day, meal, here) { const c = this.cook(d, day, meal), uid = (c && (c.uid || c.by) ? c.uid : this.invite(d, day, meal)?.by) || ''; return !here || here.includes(uid) ? uid : ''; },
  /** Wann sie gegessen wird; leer, solange das niemand gesagt hat. */
  saidTime(d, day, meal) { return this.cook(d, day, meal)?.at || d.times[meal] || ''; },
  usual: (d, meal) => d.times[meal] || USUAL[meal],
  /** Jemand sagt, wer kocht oder wann gegessen wird. */
  cooks(d, c) { d.cooks = d.cooks.filter((x) => !at(c.day, c.meal)(x)); if (c.by || c.at) d.cooks.push(c); },
  /** Ab jetzt ist der Haushalt mit anderen geteilt: Was schon geplant ist und niemand kocht, der noch da ist, hat diese Person geplant. */
  allMine(d, uid, who, here) {
    for (const p of d.plan) if (!this.cookOf(d, p.day, p.meal, here)) this.cooks(d, { day: p.day, meal: p.meal, at: '', ...this.cook(d, p.day, p.meal), uid, who, by: uid });
  },
  invite: (d, day, meal) => d.invites.find(at(day, meal)),
  /** Ob jemand zu dieser Mahlzeit eingeladen ist. */
  isFor: (i, uid) => !i?.to || i.to.split(' ').includes(uid) || uid === i.by,
  /** Was die Eingeladenen sagen. Wer es nicht ist oder nicht mehr zum Haushalt gehört, zählt nicht. */
  answers(d, day, meal, here) { const i = this.invite(d, day, meal); return d.answers.filter((a) => at(day, meal)(a) && (!here || here.includes(a.uid)) && this.isFor(i, a.uid)); },
  /** Legt fest, für wie viele eine Mahlzeit ist, und damit alle ihre Gerichte. Wer es zuerst tut, ist dabei; Antworten bleiben, wenn sich die Zahl ändert. */
  ask(d, day, meal, people, guests, uid, who, to = '', note = '') {
    for (const p of d.plan) if (at(day, meal)(p)) p.people = 0;
    const i = this.invite(d, day, meal), n = (x) => Math.min(MOST, Math.max(0, x));
    if (i) { Object.assign(i, { people: n(people), guests: n(guests), to, note }); return; }
    d.answers = d.answers.filter((a) => !at(day, meal)(a));
    d.invites.push({ day, meal, people: n(people), guests: n(guests), by: uid, who, to, note });
    if (uid) d.answers.push({ day, meal, uid, who, yes: true });
  },
  answer(d, day, meal, uid, who, yes) { d.answers = [...d.answers.filter((a) => !(at(day, meal)(a) && a.uid === uid)), { day, meal, uid, who, yes }]; },
  /** Die Einladung gilt nicht mehr. Gekocht wird trotzdem, und zwar von derselben Person. */
  withdraw(d, day, meal) {
    const i = this.invite(d, day, meal), c = this.cook(d, day, meal);
    if (i?.by && !c?.uid && !c?.by) this.cooks(d, { day, meal, uid: i.by, who: i.who, by: i.by, at: c?.at ?? '' });
    this.forget(d, day, meal);
  },
  forget(d, day, meal) { d.invites = d.invites.filter((x) => !at(day, meal)(x)); d.answers = d.answers.filter((x) => !at(day, meal)(x)); },
  /** Wie viele essen: die Eingeladenen ohne die, die abgesagt haben. Ohne Einladung alle zu Hause oder null, wenn das niemand gesagt hat. */
  eaters(d, day, meal, here) {
    const i = this.invite(d, day, meal);
    return i ? Math.max(1, i.people + i.guests - this.answers(d, day, meal, here).filter((a) => !a.yes).length) : d.size || null;
  },
  /** Einladungen von anderen, auf die uid noch nicht geantwortet hat. */
  open: (d, uid) => (uid ? d.invites.filter((i) => i.by && i.by !== uid && kitchen.isFor(i, uid) && !d.answers.some((a) => at(i.day, i.meal)(a) && a.uid === uid)) : []),
  /** Wer mitisst und strenger isst als der Haushalt. */
  picky(d, day, meal, here) {
    const no = this.answers(d, day, meal, here).filter((a) => !a.yes).map((a) => a.uid), i = this.invite(d, day, meal);
    return d.eats.filter((e) => (!here || here.includes(e.uid)) && !no.includes(e.uid) && this.isFor(i, e.uid));
  },
  noteEats(d, uid, who, diet) { const i = d.eats.findIndex((e) => e.uid === uid); if (!diet) { if (i >= 0) d.eats.splice(i, 1); } else if (i < 0) d.eats.push({ uid, who, diet }); else d.eats[i] = { uid, who, diet }; },
  minimum: (d, food) => d.minimums.find((m) => alike(m.food, food)),
  /** least null: kein Mindestvorrat mehr. */
  setMinimum(d, food, least) {
    const old = this.minimum(d, food), name = namedLine(food.trim()); if (!name) return;
    if (least === null) d.minimums = d.minimums.filter((m) => m !== old);
    else if (!old) d.minimums.push({ food: name, least: least.trim(), asked: false });
    else if (old.least !== least.trim()) { old.least = least.trim(); old.asked = false; }
  },
  /** Was ausgeht, kommt einmal auf die Einkaufsliste: Wer es dort streicht, wird nicht nochmals gefragt. */
  restock(d, allowed) {
    for (const m of d.minimums) {
      const missing = this.missing(m, d.pantry);
      if (missing === null) { m.asked = false; continue; }
      if (m.asked || !allowed(m.food)) continue;
      m.asked = true;
      if (d.shopping.some((s) => !s.done && alike(parseAmount(s.text).name, m.food))) continue;
      // Dieselbe Zeile, schon abgehakt: Sie gilt wieder, statt doppelt dazustehen.
      const text = `${missing} ${m.food}`.trim(), old = d.shopping.find((s) => same(s.text, text));
      if (old) old.done = false; else d.shopping.push({ text, done: false });
    }
  },
  missing(m, pantry) {
    const have = pantry.filter((p) => alike(p.name, m.food));
    if (!have.length) return m.least;
    const least = m.least && quantity(m.least), all = have.map((p) => p.amount && quantity(p.amount));
    if (!least || all.some((q) => !q || q[1] !== least[1])) return null;
    const sum = all.reduce((n, q) => n + q[0], 0);
    return sum + 0.0001 >= least[0] ? null : format(least[0] - sum, least[1]);
  },
  /** Bis wann Reste gut sind, die heute an einen Ort kommen (wie Leftover.until). days: wie lange das Gericht im Kühlschrank hält. */
  leftUntil(place, days, cooked, today = isoDay()) { if (place === 'FREEZER') return plusMonths(today, 3); const until = plusDays(cooked, days); return until > today ? until : today; },
  /** Umgelagert: Tiefgekühlt halten sie Monate, aufgetaut sollten sie bis morgen weg sein. */
  leftMoved: (place, today = isoDay()) => (place === 'FREEZER' ? plusMonths(today, 3) : plusDays(today, 1)),
  /** Neue Reste oder geänderte mit derselben Kennung. */
  putLeft(d, l) { d.leftovers = [...d.leftovers.filter((x) => x.id !== l.id), { ...l, portions: Math.min(MOST, Math.max(1, l.portions)) }]; },
  /** Eine Portion gegessen; war es die letzte, kommt der Eintrag zurück, sonst null. */
  eatLeft(d, id) {
    const l = d.leftovers.find((x) => x.id === id); if (!l) return null;
    if (l.portions > 1) { l.portions--; return null; }
    d.leftovers = d.leftovers.filter((x) => x !== l); return l;
  },
  /** Frisch gekauft: Es zählt ab heute, und ein abgelaufenes Datum gehörte zur alten Packung. */
  boughtAgain(p) { p.since = isoDay(); p.good = p.opened = ''; if ((daysLeft(p.expires) ?? 0) < 0) p.expires = ''; },
};
