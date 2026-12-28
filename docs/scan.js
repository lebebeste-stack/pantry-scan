// Scannen: Barcodes liest die Kamera laufend, Loses erkennt sie auf Knopfdruck. Der Schalter oben sagt, wohin alles kommt: in den Vorrat oder auf die Einkaufsliste (wie ScanTarget.kt und ScanOverview.kt der App).
import { $, el, icon, field, tight } from './dom.js';
import { store, alike, parseAmount, addAmounts, foods } from './core.js';
import { loadFood, loadProducts, findProduct, saveProduct, weighed, nameHere } from './understand.js';
import * as house from './home.js';
import * as shop from './shop.js';
import * as sight from './see.js';
import { uses } from './features.js';
import { whenFree } from './pages.js';
import { move, bump, pop, isCalm } from './motion.js';
import { foodSign } from './signs.js';
import { presents, plays } from './play.js';
import { t as T } from './i18n.js';

let page = null;
/** Was das Scannen vom Rest der Seite braucht (scan.setup in app.js). */
export const setup = (p) => { page = p; };
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
/** Lange Namen würde der Server ablehnen. */
const MAX = 120;

// ---------------------------------------------------------------- Kamera

export const loadScript = (src) => new Promise((ok, no) => document.head.append(el('script', { src, onload: ok, onerror: no })));
let reader = null;
const loadReader = () => reader ||= loadScript('vendor/zxing.js').then(() => window.ZXingWASM.prepareZXingModule({ overrides: { locateFile: () => 'vendor/zxing.wasm' }, fireImmediately: true })).catch((e) => { reader = null; throw e; });

/** Kamerabild in place; found bekommt jeden gelesenen Code und gibt true zurück, wenn es genug ist. closed: danach. shuts: Der Knopf zum Schliessen steht schon anderswo (shut). */
export async function camera(place, formats, found, fail, closed = () => {}, shuts = false) {
  let stream, on = true;
  const stop = () => { if (!on) return; on = false; stream?.getTracks().forEach((t) => t.stop()); place.replaceChildren(); document.removeEventListener('visibilitychange', hidden); if (page.onClose() === stop) page.onClose(null); closed(); };
  // Im Hintergrund braucht niemand die Kamera, und das iPhone hält das Bild dort ohnehin an.
  const hidden = () => { if (document.visibilityState !== 'visible') stop(); };
  document.addEventListener('visibilitychange', hidden);
  if ($('sheet').open) page.onClose(stop);
  try {
    await Promise.all([navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } }).then((s) => { stream = s; }), loadReader()]);
  } catch (e) {
    stop(); return fail(e?.name === 'NotAllowedError' ? T`Die Kamera ist für diese Seite nicht erlaubt.` : T`Die Kamera lässt sich nicht öffnen.`);
  }
  if (!on || !place.isConnected) { stream.getTracks().forEach((t) => t.stop()); return stop(); }
  const video = el('video', { playsInline: true, muted: true, 'aria-label': T`Kamerabild` });
  video.setAttribute('playsinline', '');
  video.srcObject = stream;
  place.replaceChildren(...[video, !shuts && el('button.btn.line', { onclick: stop }, T`Kamera schliessen`)].filter(Boolean));
  video.play().catch(() => {});
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d', { willReadFrequently: true });
  while (on) {
    if (!place.isConnected) return stop();
    if (video.videoWidth) {
      const f = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
      canvas.width = video.videoWidth * f; canvas.height = video.videoHeight * f;
      g.drawImage(video, 0, 0, canvas.width, canvas.height);
      const codes = await window.ZXingWASM.readBarcodes(g.getImageData(0, 0, canvas.width, canvas.height), { formats, tryInvert: false, maxNumberOfSymbols: 4 }).catch(() => []);
      for (const c of codes) if (on && c.isValid && found(c.text)) return stop();
    }
    await new Promise((r) => setTimeout(r, 120));
  }
}

// ---------------------------------------------------------------- was gescannt wurde

/**
 * Was gerade gescannt wurde, das Neueste zuerst: {name, amount: wie viel es danach davon gibt, product, what, list: Es ging auf die Einkaufsliste, line: Es kam von dort, item: was vor der Kamera war {name, amount},
 * seen: Wie viel, hat niemand gesagt, one: So viel ist in einer Packung, at: wann es kam, wenn nur der Schalter sagte, wohin, sonst 0, backs: die Wege zurück, der letzte zuerst}. Gespeichert ist es schon.
 * Nach einer längeren Pause beginnt es neu, und in einem anderen Haushalt auch: «rückgängig» nähme dort etwas weg, das niemand gescannt hat.
 */
let session = [], sessionAt = 0, sessionHome = '';
function anew() { if (sessionHome !== page.home() || Date.now() - sessionAt > 30 * 60000) session = []; sessionHome = page.home(); }
/** Schreibt e in die Übersicht und gibt zurück, was dort davor über dieses Lebensmittel stand. */
function note(e) {
  anew(); sessionAt = Date.now();
  const old = session.find((x) => same(x.name, e.name)) ?? null;
  // Dasselbe noch einmal vor der Kamera: Das bringt nichts durcheinander.
  if (old && old.list === e.list && (e.what === 'THERE' || e.what === 'LISTED')) return old;
  // Ging es seither an den anderen Ort, gilt nur noch das.
  if (old && old.list === e.list) {
    Object.assign(e, { product: e.product || old.product, line: e.line || old.line, backs: [...e.backs, ...old.backs], item: { ...e.item, amount: old.item.amount && e.item.amount ? addAmounts(old.item.amount, e.item.amount) ?? e.item.amount : e.item.amount || old.item.amount } });
    if (old.what === 'NEW' && e.what === 'CHANGED') e.what = 'NEW';
  }
  session = [e, ...session.filter((x) => x !== old)];
  return old;
}
/** Sagt über ein Lebensmittel wieder, was davor dastand. */
function restore(name, before) { const i = session.findIndex((x) => same(x.name, name)); if (i >= 0) session.splice(i, 1, ...(before ? [before] : [])); else if (before) session = [before, ...session]; }
const undoes = (e) => e.what !== 'THERE' && e.what !== 'LISTED';
/** Wie es jetzt dasteht, dort, wohin es ging: {amount, until, item: der Eintrag im Vorrat}, oder null, wenn es dort nicht mehr ist. */
function standing(d, e, listed) {
  if (e.list) return listed ? { amount: e.what === 'EMPTY' ? '' : parseAmount(listed).amount } : null;
  const item = d.pantry.find((x) => same(x.name, e.name)); return item ? { amount: item.amount, item } : null;
}
const WHAT = { NEW: T`Neu im Vorrat`, CHANGED: T`Menge im Vorrat angepasst`, THERE: T`War schon im Vorrat`, BUY: T`Auf der Einkaufsliste`, LISTED: T`War schon auf der Einkaufsliste`, EMPTY: T`Leer, auf der Einkaufsliste` };
const SIGN = { NEW: 'done', CHANGED: 'edit', THERE: 'pantry', BUY: 'cart', LISTED: 'cart', EMPTY: 'cart' };
/** «Vorrat: Haferdrink (1 l)»: Jede Zeile nennt den Ort, wo es zwei gibt. */
function words(e) {
  const what = e.amount ? `${e.name} (${tight(e.amount)})` : e.name;
  return e.what === 'THERE' ? T`Schon im Vorrat: ` + what : e.what === 'LISTED' ? T`Schon auf der Einkaufsliste: ` + what : e.what === 'EMPTY' ? T`Aus dem Vorrat genommen: ` + what
    : e.list ? T`Einkaufsliste: ` + what : (uses('SHOPPING') ? T`Vorrat: ` : '') + what;
}
/** So lange nach dem Umschalten kann noch vor der Kamera liegen, was eben an den anderen Ort ging. */
const LIES = 45000;

/** unpacking: Jemand packt den Einkauf aus. Dann geht es auch von der Liste, und wohin es kommt, ist klar. list: Es beginnt mit der Einkaufsliste, sonst mit dem Vorrat. */
export function open({ unpacking = false, list = false } = {}) {
  anew();
  const choice = uses('SHOPPING') && !unpacking; let onto = choice && list, switchedAt = 0;
  const place = el('.col'), cards = el('.col'), error = el('p.red', { role: 'alert', hidden: true }), seen = new Map(), overview = el('.col'), rest = el('p.soft', { role: 'status', hidden: !unpacking });
  const again = el('button.btn.tint', { hidden: true, onclick: () => start() }, icon('camera'), T`Weiter scannen`);

  // -------------------------------------------------------------- wohin

  const sides = [[T`In den Vorrat`, T`Vorrat`, 'pantry'], [T`Auf die Einkaufsliste`, T`Einkaufsliste`, 'cart']].map(([long, short, sign], i) => el('button', { role: 'radio', 'aria-label': long, onclick: () => turn(i === 1) }, icon(sign), el('span.long', {}, long), el('span.short', {}, short)));
  const target = choice && el('.onto', { role: 'radiogroup', 'aria-label': T`Wohin damit?`, onkeydown: (e) => { if (!/^Arrow/.test(e.key)) return; e.preventDefault(); turn(!onto); sides[+onto].focus(); } }, el('i'), sides);
  const box = el('.scanner', choice ? { 'data-onto': '' } : {});
  /** Beide Knöpfe gleich lang: «Vorrat» neben «Auf die Einkaufsliste» sähe aus, als wäre es etwas anderes. Reicht der Platz auch dafür nicht, stehen die Zeichen darüber, und danach werden die Buchstaben kleiner. */
  function fit() {
    if (!target.clientWidth) return;
    const texts = (c) => [...target.querySelectorAll(c)], fits = (l) => Math.min(1, ...l.map((s) => s.clientWidth / Math.max(1, s.scrollWidth)));
    target.style.fontSize = ''; target.dataset.long = ''; delete target.dataset.high;
    if (fits(texts('.long')) === 1) return;
    delete target.dataset.long; if (fits(texts('.short')) < 0.85) target.dataset.high = '';
    const k = fits(texts('.short')); if (k < 1) target.style.fontSize = `${(0.882 * Math.max(0.5, k - 0.02)).toFixed(3)}rem`;
  }
  /** Knöpfe, auf denen der Ort steht. */
  const named = new Set(), goThere = () => { const b = el('button.btn.here', { type: 'submit' }); named.add(b); return b; };
  function show() {
    if (choice) box.dataset.onto = onto ? 'list' : 'pantry';
    sides.forEach((b, i) => { const on = onto === (i === 1); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    for (const b of named) b.textContent = onto ? T`Auf die Einkaufsliste` : T`In den Vorrat`;
    tell();
  }
  function turn(l) {
    if (l === onto) return;
    onto = l; switchedAt = Date.now(); hint = '';
    // Was noch daliegt, war für diesen Ort noch nicht da.
    seen.clear(); show();
    // Der Schalter dehnt sich auf seinem Weg.
    const knob = plays() && box.querySelector('.onto > i'); if (knob) move(knob, [{ scale: '1 1' }, { scale: '1.3 .88' }, { scale: '1 1' }], 300);
  }

  // -------------------------------------------------------------- was eben geschah

  /** Wovon die Zeile spricht: {now: der Eintrag, before: was davor über dieses Lebensmittel dastand, backs, item: was es diesmal war, here: der Eintrag im Vorrat, der vielleicht leer ist}. Darunter sind der Weg zurück und der an den anderen Ort. */
  let placed = null, hint = '';
  const line = el('p', { role: 'status', tabIndex: -1 }), ways = el('.back-ways');
  const usual = () => (onto ? T`Halte eine leere Packung mit dem Barcode vor die Kamera. Für Loses wie Gemüse tippe auf «Ohne Barcode erkennen».` : T`Halte einen Barcode vor die Kamera. Für Loses wie Gemüse tippe auf «Ohne Barcode erkennen».`);
  function tell() {
    const e = placed?.now, at = performance.now(), n = onto ? store.load(page.home()).shopping.filter((s) => !s.done).length : 0;
    // Wo eben ein anderer Knopf war, kann niemand schon den neuen gemeint haben.
    const way = (sign, name, f, cls = '') => el('button' + cls, { onclick: () => { if (performance.now() - at > 350) f(); } }, icon(sign), el('span', {}, name));
    line.className = e && !hint ? '' : 'soft';
    line.replaceChildren(...(hint || !e ? [hint || usual()] : [undoes(e) && icon('check'), el('span', {}, words(e))].filter(Boolean)));
    const had = ways.contains(document.activeElement);
    ways.replaceChildren(...(e ? [undoes(e) && way('undo', T`Rückgängig`, () => { takeBack(placed); say(T`Rückgängig gemacht`); fill(); }),
      choice && e.what !== 'EMPTY' && (e.list ? way('pantry', T`Doch in den Vorrat`, () => over(placed), '.pantry') : way('cart', T`Doch auf die Liste`, () => over(placed), '.list')), placed.here && way('gone', T`${placed.here} leer?`, empty)]
      : onto ? [el('button', { onclick: () => { page.closeSheet(); page.toShopping(); } }, icon('cart'), el('span', {}, n ? T`${n} auf der Einkaufsliste` : T`Zur Einkaufsliste`), icon('next'))] : []).filter(Boolean));
    if (had) line.focus({ preventScroll: true });
  }
  /** Sagt etwas anderes als, was eben geschah. Leer: wieder das. */
  const say = (text) => { hint = text; if (text) placed = null; tell(); };
  /** Alles, was hier mit einem Lebensmittel geschah. */
  const whole = (e) => ({ now: e, before: null, backs: undoes(e) ? e.backs : [], item: e.item });
  function takeBack(p) {
    if (placed && same(placed.now.name, p.now.name)) placed = null;
    if (p.backs.length) shop.slipped(() => page.changeWeek(p.backs, false));
    restore(p.now.name, p.before);
  }
  /** Es gehört an den anderen Ort. Was schon vorher dort oder hier war, bleibt, wie es ist. */
  function over(p) { takeBack(p); put(p.item, !p.now.list, { product: p.now.product, seen: p.now.seen, bare: false, moved: true, one: p.now.one }); }
  /** Was eben an den anderen Ort ging, weil der Schalter noch dort stand, und noch dort ist. */
  const went = (name) => session.find((e) => e.list !== onto && undoes(e) && e.at && e.at < switchedAt && Date.now() - e.at < LIES && alike(e.name, name));
  function done(now, r, item, here) { placed = { now, before: note(now), backs: undoes(now) ? [r.back] : [], item, here }; hint = ''; tell(); fill(); }
  function empty() {
    const name = placed.here, item = { name, amount: '' }, r = page.changeWeek((d) => ({ back: house.empty(d, [name]) }), false);
    done({ name, amount: '', product: '', what: 'EMPTY', list: true, line: false, item, seen: false, at: 0, backs: [r.back] }, r, item, null);
  }
  /** Legt es in den Vorrat oder setzt es auf die Liste. seen: Wie viel, hat niemand gesagt. bare: Nur der Schalter sagt, wohin. moved: Es war am anderen Ort. one: So viel ist in einer Packung; niemand hat gezählt, was da liegt. */
  function put(what, list, { product = '', seen = false, bare = true, moved = false, one = seen || !/^\d+$/.test(what.amount) } = {}) {
    if (list) shop.knowPast();
    const r = page.changeWeek((d) => (list ? house.toBuy(d, what, seen) : house.pack(d, what, unpacking, one)), false); if (!r) return false;
    const item = { name: r.name, amount: what.amount }, now = { name: r.name, amount: r.amount, product, what: r.what, list, line: !!r.listed, item, seen, one, at: bare && choice ? Date.now() : 0, backs: [r.back] };
    if (!list) page.recent(r.name);
    // Ob eine Packung, die noch im Vorrat steht, leer ist, muss jemand sagen.
    done(now, r, item, list && !moved && r.what === 'BUY' ? r.here : null);
    if (undoes(now)) { pop(overview.querySelector('.scanned')); bump(overview.querySelector('h3')); }
    const video = place.querySelector('video');
    if (video) presents(r.name, overview.querySelector('.found-sign') ?? overview, { from: video });
    if (video) move(video, [{ boxShadow: '0 0 0 5px ' + getComputedStyle(box).getPropertyValue('--here').trim() }, { boxShadow: '0 0 0 5px transparent' }], 600);
    return true;
  }

  // -------------------------------------------------------------- Übersicht

  let late = false;
  function fill() {
    // Wer gerade ein Datum wählt, behält sein Feld.
    if (overview.querySelector('input:focus')) { late = true; return; }
    late = false;
    const d = store.load(page.home()), listed = house.listedAs(d, session.map((e) => e.name)), rows = session.map((e, i) => [e, standing(d, e, listed[i])]).filter(([, s]) => s);
    if (unpacking) {
      const texts = (done) => d.shopping.filter((x) => x.done === done).map((x) => x.text).join(', '), away = session.filter((e) => e.line).length, bought = texts(true), open = texts(false);
      // Was unter «Gekauft» liegt, wartet darauf, eingeräumt zu werden.
      rest.replaceChildren(...(away ? [el('b', {}, T`${away} eingeräumt`), ' · '] : []), bought ? T`Noch unter «Gekauft»: ` + bought : open ? T`Noch offen: ` + open : away ? T`Die Liste ist erledigt` : T`Alles kommt in den Vorrat`);
    }
    overview.replaceChildren(...(rows.length ? [
      el('.head', {}, el('h3', {}, T`Gerade gescannt` + ` (${rows.length})`), el('button.btn.text', { onclick: () => { session = []; placed = null; hint = ''; tell(); fill(); } }, T`Neu beginnen`)),
      el('.card', {}, rows.map(([e, s]) => el('.row.scanned', { 'data-place': e.list ? 'list' : 'pantry', 'data-quiet': !undoes(e) },
        el('.found-sign', {}, foodSign(e.name), icon(SIGN[e.what])), el('.grow', {}, el('span', {}, e.name, el('small.soft.small', {}, [tight(s.amount), WHAT[e.what] + (e.line ? T`, von der Liste genommen` : ''), e.product].filter(Boolean).join(' · ')))),
        el('.acts', {}, choice && e.what !== 'EMPTY' && el('button.icon', { 'aria-label': e.list ? T`${e.name} doch in den Vorrat` : T`${e.name} doch auf die Einkaufsliste`, onclick: () => over(whole(e)) }, icon('swap')),
          undoes(e) && el('button.icon', { 'aria-label': e.what === 'NEW' || e.what === 'BUY' ? T`${e.name} wieder entfernen` : T`${e.name}: rückgängig machen`, onclick: () => { takeBack(whole(e)); say(T`Rückgängig gemacht`); fill(); } }, icon(e.what === 'NEW' || e.what === 'BUY' ? 'close' : 'undo'))),
        s.item && uses('DATES') && el('label.until', {}, T`Haltbar bis`, el('input', { type: 'date', value: s.item.expires, 'aria-label': T`${e.name}, haltbar bis`, onchange: (ev) => { const v = ev.target.value; page.change((x) => { const i = x.pantry.find((y) => same(y.name, e.name)); if (i) i.expires = v; }); } }))))),
      el('p.soft.small', {}, T`Alles ist schon gespeichert.`)] : []));
  }
  overview.addEventListener('focusout', () => setTimeout(() => { if (late && overview.isConnected) whenFree(fill); }));

  // -------------------------------------------------------------- was die Kamera findet

  /** Jemand hat es angetippt oder geschrieben. Ging es eben an den anderen Ort, war von Anfang an dieser gemeint. */
  function pick(card, item, isSeen) { const e = went(item.name); if (e) takeBack(whole(e)); if (put(item, onto, { seen: isSeen })) card.remove(); }
  const card = (e) => { cards.prepend(e); e.scrollIntoView({ block: 'nearest', behavior: isCalm() ? 'auto' : 'smooth' }); };
  /** Ein Produkt, das noch niemand kennt: Wer sagt, was es ist, hat es das nächste Mal gleich. */
  function unknown(row, code) {
    const name = el('input', { type: 'text', maxLength: MAX, placeholder: T`z. B. 500 g Mehl` });
    row.replaceChildren(el('form.pad.col', { onsubmit: (e) => {
      e.preventDefault(); if (!name.value.trim()) return;
      const p = { ...foods.typed(name.value), product: '' };
      saveProduct(code, p); if (put(p, onto, { one: true })) row.remove();
    } }, field(T`Unbekanntes Produkt. Was ist das?`, name), el('.btns', {}, goThere(), el('button.btn.text', { type: 'button', onclick: () => { row.remove(); say(''); } }, T`Verwerfen`))));
    show(); say(T`Dieses Produkt kenne ich noch nicht.`); card(row);
  }
  /** Schliesst nur die Kamera. */
  const shut = el('button.btn.text', { hidden: true, onclick: () => page.onClose()?.() }, T`Kamera schliessen`);
  const look = el('button.btn.here', { hidden: true, onclick: async () => {
    if (!await sight.isReady()) return offer();
    const video = place.querySelector('video'); if (!video?.videoWidth) return;
    const shot = el('canvas.shot'); shot.width = 320; shot.height = 320;
    const side = Math.min(video.videoWidth, video.videoHeight), whole = document.createElement('canvas');
    whole.width = whole.height = side;
    whole.getContext('2d').drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, side, side);
    shot.getContext('2d').drawImage(whole, 0, 0, 320, 320);
    look.disabled = true; say(T`Ich schaue es mir an …`);
    let names = [];
    try { names = await sight.look(whole, side, side); } catch (e) { console.warn(e); if (place.isConnected) say(T`Das hat nicht geklappt. Versuch es nochmals.`); return; } finally { look.disabled = false; }
    if (!place.isConnected) return;
    if (!names.length) { say(T`Ich sehe keine Zutat. Geh näher heran, sodass sie in der Mitte ist.`); return; }
    names = names.map(nameHere);
    // Was unter «Gekauft» liegt, räumt gerade jemand ein. Sieht das Bild danach aus, muss niemand fragen.
    const bought = onto ? null : house.boughtOf(store.load(page.home()), names, unpacking);
    if (bought && put({ name: bought, amount: '' }, false, { seen: true })) return;
    const row = el('.card'), other = el('input', { type: 'text', maxLength: MAX, placeholder: T`z. B. 3 Pastinaken` });
    row.append(el('form.pad.col', { onsubmit: (e) => { e.preventDefault(); if (other.value.trim()) pick(row, foods.typed(other.value), false); } },
      el('.look', {}, shot, el('.chips', { role: 'group', 'aria-label': T`Vorschläge` }, names.map((n) => el('button', { type: 'button', onclick: () => pick(row, { name: n, amount: '' }, true) }, n)))),
      field(T`Etwas anderes`, other),
      el('.btns', {}, goThere(), el('button.btn.text', { type: 'button', onclick: () => { row.remove(); say(''); } }, T`Verwerfen`))));
    show(); say(T`Was ist es?`); card(row);
  } }, icon('camera'), T`Ohne Barcode erkennen`);
  /** Vor dem ersten Mal: Das Modell ist gross, also zuerst fragen. */
  function offer() {
    if (!sight.able()) { say(T`Dafür braucht es iOS 16.4 oder neuer.`); return; }
    if (cards.querySelector('.offer')) return;
    const c = page.downloadCard(T`Um Loses zu erkennen, lädt die App einmalig rund 70 MB, am besten im WLAN. Danach geht es auch ohne Internet, und die Bilder bleiben auf deinem Gerät.`, sight.download, () => { c.remove(); say(T`Bereit. Halte die Zutat in die Mitte und tippe auf «Ohne Barcode erkennen».`); });
    card(c);
  }
  function found(code) {
    // Bücher, Zeitschriften und Gutscheine tragen auch solche Codes, gehören aber nicht in den Vorrat (wie Barcodes.noFood).
    if (code.length === 13 && /^(97[789]|98|99)/.test(code)) return false;
    // Dasselbe Produkt zählt erst wieder, wenn es kurz weg war.
    const last = seen.get(code); seen.set(code, Date.now());
    if ((last && Date.now() - last < 3000) || cards.querySelector(`[data-code="${CSS.escape(code)}"]`)) return false;
    const row = el('.card', { 'data-code': code, hidden: true }), home = page.home(); cards.prepend(row);
    findProduct(code).then((p) => whenFree(() => {
      if (!box.isConnected || home !== page.home()) return row.remove();
      if (!p) { row.hidden = false; return unknown(row, code); }
      row.remove(); const item = { name: p.name, amount: onto && weighed(code) ? '' : p.amount }, e = went(p.name);
      // Es liegt vielleicht nur noch da. Wer es am anderen Ort haben will, hat den Knopf dafür gleich hier.
      if (e) { placed = whole(e); hint = ''; tell(); return; }
      put(item, onto, { product: p.product, seen: true });
    }), () => { row.remove(); seen.delete(code); say(T`Die Produktliste konnte nicht geladen werden. Bist du online?`); });
    return false;
  }
  function start() {
    again.hidden = true; look.hidden = shut.hidden = false; error.hidden = true;
    camera(place, ['EAN-13', 'EAN-8', 'UPC-A'], found, (t) => { error.textContent = t + T` Prüfe die Erlaubnis in den iPhone-Einstellungen oder tippe die Zutaten ein.`; error.hidden = false; }, () => { again.hidden = false; look.hidden = shut.hidden = true; sight.close(); }, true);
  }
  box.append(...[rest, target, place, el('.went', {}, line, ways), look, error, again, cards, overview, shut, el('p.soft.small', {}, T`Die Bilder bleiben auf deinem Gerät. Produktdaten: `, el('a', { href: 'https://world.openfoodfacts.org', target: '_blank', rel: 'noopener' }, 'Open Food Facts'), ' (ODbL).')].filter(Boolean));
  show(); fill();
  page.sheet(unpacking ? T`Einkauf scannen` : T`Scannen`, box);
  if (choice) { fit(); new ResizeObserver(fit).observe(target); }
  loadProducts().catch(() => {}); loadFood().then(() => setTimeout(shop.knowPast, 300));
  start();
}
