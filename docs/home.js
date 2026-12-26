// Was im Haushalt geschieht: Vorrat, Einkaufsliste, Woche, Gekochtes und Karten. Gerechnet wird mit den Regeln der App (Home.kt in food.js).
// Bis die geladen sind, und falls sie an etwas scheitern, gilt das Einfache, das hier steht: Es geht nichts verloren, nur zusammengezählt wird weniger.
// d ist ein geladener Haushalt (core.js), und jede Funktion ändert ihn. Was als Weg zurückkommt, macht das rückgängig, auch in einem Haushalt, den seither jemand geändert hat.
import { db, kitchen, foods, alike, namedLine, mergeInto, parseAmount, addAmounts, listed, isoDay, store } from './core.js';
import { rules, fits, sameFood, sameBuy, amountLeft } from './understand.js';
import { off, uses } from './features.js';

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
let around = () => ({});
/** Was die Regeln sonst noch wissen müssen, jedes Mal frisch: {id: welcher Haushalt, home: wie der Haushalt isst, mine: wie man selbst isst, present: wer noch dabei ist oder null, recipe(id): ein eigenes Rezept, title(id), place(Name)}. */
export const knows = (f) => { around = f; };

/** Fragt die Regeln der App. d ist danach auf jeden Fall geändert: Scheitern sie, haben sie noch nichts daran getan. */
function app(what, plain, ...about) {
  const f = rules();
  if (f && kept === null) { const was = db.get('just', null); kept = JSON.stringify(was ?? 0); try { if (was) f.homeKept(was); } catch (e) { console.warn(e); } }
  if (f) try { f.homeKnows({ ...around(), off: off() }); return f[what](...about); } catch (e) { console.error(what, e); }
  return plain?.();
}
/** Was eben gescannt wurde, ist vielleicht gekauft; das sagt erst der Kassenzettel. Und zwei Packungen Milch sind zwei. Ein iPhone schliesst die Seite aber auch einmal mittendrin, darum steht es auf dem Gerät. */
let kept = null;
export function keep() {
  if (kept === null) return;
  try {
    const now = rules().homeKeeps(), says = JSON.stringify(now ?? 0); if (says === kept) return;
    if (now) db.set('just', now); else db.del('just');
    kept = says;
  } catch (e) { console.warn(e); /* Der Speicher ist voll: Dann gilt es, solange die Seite offen ist. */ }
}
/** Was einen Eintrag ausmacht, und woran man ihn wiedererkennt. Der Rest (was neuere Versionen dort notieren, Tagebücher) bleibt, wie er ist. */
const ENTRY = {
  pantry: [(i) => i.name.toLowerCase(), ['name', 'amount', 'expires', 'place', 'opened', 'since', 'good']], shopping: [(s) => s.text.toLowerCase(), ['text', 'done', 'for']],
  plan: [(p) => `${p.day} ${p.meal} ${p.recipe}`, ['day', 'meal', 'recipe', 'name', 'shop', 'people']], cooked: [(c) => c.recipe, ['recipe', 'name', 'date']],
};
/** Merkt sich Listen des Haushalts, bevor sich etwas daran ändert. Was zurückkommt, ruft man danach auf, und das gibt den Weg zurück: wie es vorher war, ausser was seither jemand geändert hat. */
export function track(d, ...lists) {
  const look = () => Object.fromEntries(lists.map((k) => [k, d[k].map((x) => ({ ...x }))])), old = look(), noted = d.brought ?? [];
  return () => {
    const new_ = look(), since = d.brought ?? [];
    return (now) => {
      // Was dabei als eben gekauft notiert wurde, stimmt auch nicht mehr.
      const says = (l, food) => l.find((b) => same(b.food, food)), foods_ = lists.includes('pantry') ? new Set([...noted, ...since].map((b) => b.food.toLowerCase())) : [];
      const back = [...foods_].filter((f) => JSON.stringify(says(noted, f)) !== JSON.stringify(says(since, f))).map((f) => ({ food: f, note: says(noted, f) ?? null }));
      if (back.length) now.noted = [...(now.noted ?? []).filter((n) => !says(back, n.food)), ...back];
      for (const k of lists) {
        const [key, fields] = ENTRY[k], of = (l, x) => l.find((y) => key(y) === key(x)), like = (a, b) => a && b && fields.every((f) => (a[f] || '') === (b[f] || ''));
        const back = [];
        for (const x of now[k]) {
          const o = of(old[k], x), n = of(new_[k], x);
          if (!n || !like(n, x) || like(n, o)) back.push(x); else if (o) back.push({ ...x, ...Object.fromEntries(fields.map((f) => [f, o[f]])) });
        }
        for (const [i, o] of old[k].entries()) if (!of(new_[k], o) && !of(back, o)) back.splice(Math.min(i, back.length), 0, { ...o });
        now[k] = back;
      }
    };
  };
}

// ---------------------------------------------------------------- Einkaufsliste

/** «Milch» und «2 l Milch» sind ein Eintrag, nämlich der mit der Menge. */
function addPlain(d, raw) {
  const fixed = store.repaired(raw), text = namedLine(fixed ? `${fixed.amount} ${fixed.name}`.trim() : raw), i = d.shopping.find((x) => same(x.text, text)), food = parseAmount(text);
  if (i) { const was = i.done; i.done = false; return was; }
  const like = d.shopping.find((x) => { const o = parseAmount(x.text); return alike(o.name, food.name) && (!o.amount || !food.amount); });
  if (!like) { d.shopping.push({ text, done: false }); return true; }
  const old = { ...like };
  if (food.amount || like.done) like.text = text; like.done = false;
  return old.text !== like.text || old.done;
}
/** Setzt etwas auf die Liste, zu dem dazu, was für anderes schon draufsteht. least: Es muss nur reichen. Gibt zurück, wie viele Einträge neu sind oder jetzt mehr sagen. */
export const add = (d, texts, least = false) => app('homeAdd', () => texts.filter((t) => addPlain(d, t)).length, d, texts, least);
/** Gesagtes [{name, amount}]: Was schon draufsteht, bleibt ein Eintrag und übernimmt eine neue Menge. Gibt zurück, was neu ist. */
export const say = (d, items) => app('homeSay', () => items.map(({ name, amount }) => {
  const text = namedLine(`${amount} ${name}`.trim()), food = parseAmount(text).name, old = d.shopping.find((x) => same(x.text, text) || alike(parseAmount(x.text).name, food));
  if (!old) d.shopping.push({ text, done: false }); else if (old.done || (amount && !same(old.text, text))) { old.text = text; old.done = false; } else return null;
  return text;
}).filter(Boolean), d, items.map(({ name, amount }) => ({ name, amount })));
/** Schreibt einen Eintrag anders. Er behält seinen Platz. */
export const rewrite = (d, text, to) => app('homeRewrite', () => { const s = d.shopping.find((x) => x.text === text), now = namedLine(to); if (!s || !now) return; if (d.shopping.some((x) => x !== s && same(x.text, now))) d.shopping = d.shopping.filter((x) => x !== s); else s.text = now; }, d, text, to);
/** Abgehakt, oder doch nicht: Wer etwas zurückholt, will es kaufen, auch wenn das Gericht, für das es war, nicht mehr geplant ist. */
export const tick = (d, text, done) => app('homeTick', () => { const s = d.shopping.find((x) => x.text === text); if (s) s.done = done; }, d, text, done);
/** Von der Liste. bought: Es war gekauft, auch wenn es nicht abgehakt ist: Nur dann steht es unter «Zuletzt verwendet». */
export const unlist = (d, texts, bought = false) => app('homeUnlist', () => {
  if (bought) d.bought = [...(d.bought ?? []), ...texts.map((t) => t.toLowerCase())];
  return kitchen.unlist(d, d.shopping.filter((s) => texts.includes(s.text)));
}, d, texts, bought);
/** Ob ein Lebensmittel für sich auf der Liste steht und nicht nur für ein Gericht. */
export const wants = (d, names) => app('homeWants', () => names.map((n) => d.shopping.some((s) => !s.done && sameBuy(parseAmount(s.text).name, n))), d, names);
/** Setzt es für sich auf die Liste oder nimmt es wieder herunter. */
export const want = (d, name, on) => app('homeWant', () => { if (on) addPlain(d, name); else d.shopping = d.shopping.filter((s) => s.done || !sameBuy(parseAmount(s.text).name, name)); }, d, name, on);
/** Ob es, wofür auch immer, noch zu kaufen ist. */
export const lists = (d, names) => app('homeLists', () => names.map((n) => d.shopping.some((s) => !s.done && sameBuy(parseAmount(s.text).name, n))), d, names);
const items = (l) => l.map(({ name, text, need, there }) => ({ name, text, need: need ?? '', there: there === true }));
/** Ob alles, was ein Gericht (id) davon braucht, auf der Liste steht. buys: [{name, text, need, there}] aus den Zeilen eines Rezepts. there: Im Vorrat ist genug davon, und so reicht, was auch immer die Liste davon hat. */
export const has = (d, id, buys) => app('homeHas', () => buys.map((b) => d.shopping.some((s) => !s.done && sameBuy(parseAmount(s.text).name, b.name))), d, id, items(buys));
/** Ein Gericht braucht das, zu dem dazu, was für anderes draufsteht. people: für so viele, wenn das jemand am Rezept gewählt hat; ist es geplant, dann auch dort. Gibt zurück, wie viele Einträge neu sind oder anders lauten. */
export const shopFor = (d, id, buys, people = null) => app('homeShopFor', () => buys.filter((b) => addPlain(d, b.text)).length, d, id, items(buys), people);
/** Doch nicht. Was andere Gerichte davon brauchen, bleibt. */
export const notFor = (d, id, buy) => app('homeNotFor', () => { d.shopping = d.shopping.filter((s) => s.done || !sameBuy(parseAmount(s.text).name, buy.name)); }, d, id, items([buy])[0]);
/** Wofür ein Eintrag da ist, zuerst, was als Erstes gekocht wird: [{name, recipe, day, amount, often}]. */
export const listedFor = (d, text) => app('homeListedFor', () => [], d, text);

/** Was ausgeht, kommt auf die Einkaufsliste. Nach jeder Änderung. */
export const restock = (d) => app('homeRestock', () => { early ||= d.over; if (uses('MINIMUM')) kitchen.restock(d, (food) => fits(food, d.diet || around().home)); }, d);

// ---------------------------------------------------------------- Woche

/** Ein Tag war schon vorbei, als die Regeln noch nicht geladen waren: Die Einkaufsliste weiss es noch nicht. */
let early = false;
/** Wie Plan, Vorrat und Einkaufsliste vor einer Änderung sind. back: Sie nimmt eine andere zurück. */
export const moment = (d, back = null) => app('homeMoment', () => null, (d.over ||= early, early = false, d), !!back) ?? null;
/** Und danach. then: von moment, first: was changed bei einer Änderung eben davor zurückgab, der die Liste noch nicht gefolgt ist; zusammen zählen beide als eine. back: dasselbe von der Änderung, die damit zurückgenommen wird:
 *  Hat seither niemand die Liste angefasst, ist sie danach genau wie vorher. {follows: Die Liste muss danach mit follow zurechtrücken, settled: Es ist alles wie vorher, und auch einer Änderung eben davor folgt nichts mehr}. */
export const changed = (d, then, first = null, back = null) => (then && app('homeChanged', () => null, d, then, first?.is ?? null, back?.is ?? null)) ?? null;
/** Macht mit f(d) eine Änderung am Plan, am Vorrat, an eigenen Rezepten oder daran, wie viele essen: [was f zurückgibt, was changed dazu sagt]. */
export function changing(d, f, first = null, back = null) { const then = moment(d, back), r = f(d); return [r, changed(d, then, first, back)]; }
/** true, wenn die Liste jetzt anders lautet. */
export const follow = (d, was) => app('homeFollow', () => false, d, was.is);
/** Routinen haben von selbst etwas genommen, und pantry ist der Vorrat davor. Die Liste folgt dem mit der nächsten Änderung; bis dahin sagt es behind. */
export const took = (d, pantry) => app('homeTook', () => {}, d, pantry.map(plainFood));
/** Ob die Uhr etwas geändert hat, dem die Liste noch nicht gefolgt ist: Eine Routine nahm ihre Milch, oder ein Tag ist vorbei. */
export const behind = (d) => d.over || early || app('homeBehind', () => false) === true;
/** Was der Woche fehlt, kommt auf die Liste: {added, changed, needs, asks: was die meisten zu Hause haben, ohne es gesagt zu haben, je {dish, name, text, need}}. null ohne Regeln. */
export const shopWeek = (d) => app('homeShopWeek', () => null, d);
/** Plant ein Gericht. Was für es schon auf der Liste steht, ist dann für diese Mahlzeit. people: für so viele, wenn das jemand gewählt hat. */
export const plan = (d, day, meal, id, name, people = null) => app('homePlan', () => kitchen.plan(d, day, meal, id, name, people), d, day, meal, id, name, people);
/** Ein geplantes Gericht ({day, meal, recipe}) ist ab jetzt für so viele. */
export const cookFor = (d, p, people) => app('homeCookFor', () => kitchen.cookFor(d, p, people, around().present), d, p.day, p.meal, p.recipe, people);
/** Aus dem Plan, samt dem, was nur dafür auf der Liste steht. */
export const unplan = (d, p) => app('homeUnplan', () => kitchen.unplan(d, p), d, p.day, p.meal, p.recipe);

// ---------------------------------------------------------------- Vorrat

const plainFood = ({ name, amount = '', expires = '', place = '', opened = '', since = '', good = '' }) => ({ name, amount, expires, place, opened, since, good });
const likeIn = (d, name) => d.pantry.find((x) => same(x.name, name)) ?? d.pantry.find((x) => alike(x.name, name));
function putPlain(d, item, bought, said) {
  const name = foods.proper(item.name.trim()), i = likeIn(d, name); if (!name) return null;
  let amount = foods.amountOf(item.amount ?? '', name);
  if (bought && i) { kitchen.boughtAgain(i); amount = addAmounts(i.amount, amount) ?? amount; }
  if (!i) { d.pantry.push({ name, amount, expires: item.expires || '', opened: item.opened || '', since: isoDay(), good: '', place: item.place || (around().place?.(name) ?? '') }); return { name, amount, what: 'NEW' }; }
  if (said) i.name = name;
  if (!amount || amount === i.amount) return { name: i.name, amount: i.amount, what: 'THERE' };
  if (!bought) d.counted = [...(d.counted ?? []), i.name];
  i.amount = amount; return { name: i.name, amount, what: 'CHANGED' };
}
const linesFor = (d, name) => (uses('SHOPPING') ? d.shopping.filter((s) => sameFood(parseAmount(s.text).name, name)).map((s) => s.text) : []);
/** Gesagt oder getippt: [{name, amount, expires}] ist da. bought: eben gekauft, dann kommt es zu dem dazu, was da ist, und geht von der Liste; sonst ist es so viel, wie gesagt. Was unter «Gekauft» liegt,
 *  wird damit eingeräumt, ausser left: Es ist nur, was davon noch übrig ist. Gibt je Zutat zurück, was daraus wurde: {name, amount, what: NEW, CHANGED oder THERE}. */
export const put = (d, all, bought = false, left = false) => app('homePut', () => all.map((i) => {
  if (bought) unlist(d, linesFor(d, i.name), true);
  return putPlain(d, i, bought, true);
}).filter(Boolean), d, all.map(plainFood), bought, left);
/** «Leg drei Tomaten in den Vorrat», auf der Einkaufsseite gesagt: Was davon auf der Liste steht, ist gekauft. */
export const putHome = (d, all) => app('homePutHome', () => {
  const back = track(d, 'pantry', 'shopping');
  for (const i of all) { const lines = linesFor(d, i.name); if (lines.length) unlist(d, lines, true); putPlain(d, i, lines.length > 0, true); }
  return back();
}, d, all.map(plainFood));
/** Eine Packung vor der Kamera: {name, amount, what} wie bei put, listed: Auch auf der Liste hat sich etwas geändert, back}. Jede zählt und kommt zu dem dazu, was da ist. Was unter «Gekauft» liegt, wird damit eingeräumt.
 *  unpacking: Jemand räumt den ganzen Einkauf ein, dann geht auch von der Liste, was dort noch offen ist. one: So viel steht auf der Packung selbst; niemand hat gezählt, was da liegt. */
export const pack = (d, item, unpacking, one = false) => app('homePack', () => {
  const back = track(d, 'pantry', 'shopping'), lines = uses('SHOPPING') ? d.shopping.filter((s) => (unpacking || s.done) && sameFood(parseAmount(s.text).name, item.name)) : [];
  if (lines.length) unlist(d, lines.map((s) => s.text), true);
  const i = likeIn(d, item.name), r = putPlain(d, i ? { ...item, name: i.name, amount: addAmounts(i.amount, item.amount) ?? item.amount } : item, false, false);
  return r && { ...r, listed: lines.length > 0, back: back() };
}, d, plainFood(item), unpacking, one);
/** Was eben noch zusammengehörte, tut es nicht mehr. In einem anderen Haushalt und nach einer langen Pause gilt das von selbst. */
export const forget = () => { app('homeForgetsNew'); keep(); };
/** «3 Rüebli» … «nein, Tomaten»: So viel war vorher da, und was damit von der Liste ging, steht wieder dort. fresh: Vorher gab es keine. true, wenn das ging. */
export const takeBack = (d, name, fresh) => app('homeTakeBack', () => { const n = d.pantry.length; if (fresh) d.pantry = d.pantry.filter((p) => !alike(p.name, name)); return d.pantry.length < n; }, d, name, fresh) === true;
/** Gescannt für die Einkaufsliste. seen: Wie viel, hat niemand gesagt, es steht nur auf der Packung.
 *  {name, amount: was dort jetzt steht, what: BUY oder, wenn es schon so dastand, LISTED, here: der Eintrag im Vorrat, in dem es davon noch hat, oder null, back}. */
export const toBuy = (d, item, seen) => app('homeToBuy', () => {
  const back = track(d, 'pantry', 'shopping'), amount = seen && !/\d\s?(?:k?g|m?l|[cd]l)\b/i.test(item.amount) ? '' : item.amount, name = foods.proper(item.name.trim());
  const isNew = addPlain(d, `${amount} ${name}`.trim());
  return { name, amount, what: isNew ? 'BUY' : 'LISTED', here: likeIn(d, name)?.name ?? null, back: back() };
}, d, plainFood(item), seen);
/** Wie die Einkaufsliste das nennt: zuerst, was davon zu kaufen ist, sonst, was davon unter «Gekauft» liegt, sonst null. */
export const listedAs = (d, names) => app('homeListedAs', () => names.map((n) => (d.shopping.find((s) => !s.done && sameBuy(parseAmount(s.text).name, n)) ?? d.shopping.find((s) => sameBuy(parseAmount(s.text).name, n)))?.text ?? null), d, names);
/** Das Erste von diesen, nach denen ein Bild aussieht, das unter «Gekauft» liegt, oder null. unpacking: Dann zählt auch, was auf der Liste noch offen ist. */
export const boughtOf = (d, names, unpacking) => app('homeBoughtOf', () => (uses('SHOPPING') ? names.find((n) => d.shopping.some((s) => (s.done || unpacking) && sameBuy(parseAmount(s.text).name, n))) : null), d, names, unpacking) ?? null;
/** «2 Tomaten gebraucht»: null, wenn sich dazu nichts sagen lässt, sonst {name, amount: was bleibt, null: nichts mehr, ask: Ob es leer ist, muss jemand sagen}. */
export const use = (d, name, used) => app('homeUse', () => { const p = likeIn(d, name), left = p?.amount ? amountLeft(p.name, p.amount, used) : null; if (left) p.amount = left; return left === null ? null : { name: p.name, amount: left || null, ask: false }; }, d, name, used) ?? null;
/** Der Dialog einer Zutat: old, wie sie beim Öffnen war, now, wie sie sein soll. */
export const edit = (d, old, now) => app('homeEdit', () => {
  const i = likeIn(d, old.name), name = now.name === old.name ? old.name : foods.proper(now.name.trim()); if (!i || !name) return;
  if (now.amount !== old.amount) d.counted = [...(d.counted ?? []), name];
  Object.assign(i, plainFood(now), { name, amount: now.amount === old.amount ? i.amount : foods.amountOf(now.amount, name) });
  // So umbenannt, wie schon etwas heisst: ein Eintrag mit beiden Mengen und dem früheren Datum.
  const twin = d.pantry.find((x) => x !== i && same(x.name, i.name));
  if (twin) { mergeInto(i, twin); d.pantry = d.pantry.filter((x) => x !== twin); }
}, d, plainFood(old), plainFood(now));
/** Aus dem Vorrat, mit Resten nach ihrer Kennung. Zurück kommt auch, was deswegen von selbst auf die Liste kam. usedUp: Es ist aufgebraucht. Was gelöscht ist, kann mit dem Kassenzettel wieder hineinkommen. */
export const remove = (d, names, ids = [], usedUp = false) => app('homeDelete', () => {
  const back = track(d, 'pantry', 'shopping'), left = d.leftovers.filter((l) => ids.includes(l.id));
  d.pantry = d.pantry.filter((p) => !names.some((n) => same(n, p.name))); d.leftovers = d.leftovers.filter((l) => !ids.includes(l.id)); restock(d);
  const undo = back(); return (now) => { undo(now); for (const l of left) kitchen.putLeft(now, l); };
}, d, names, ids, usedUp);
/** Aufgebraucht: aus dem Vorrat und für sich auf die Einkaufsliste. */
export const empty = (d, names) => app('homeEmpty', () => {
  const back = track(d, 'pantry', 'shopping');
  if (uses('SHOPPING')) names.forEach((n) => addPlain(d, n));
  d.pantry = d.pantry.filter((p) => !names.some((n) => same(n, p.name)));
  return back();
}, d, names);
/** Wieder da, ausser was inzwischen jemand neu eingetragen hat. */
export const putBack = (d, all) => app('homePutBack', () => { d.pantry.push(...all.filter((i) => !likeIn(d, i.name))); }, d, all.map(plainFood));
/** Was immer da sein soll. least null: nicht mehr. */
export const minimum = (d, food, least) => app('homeMinimum', () => kitchen.setMinimum(d, food, least), d, food, least);
/** Gekauft: von der Liste in den Vorrat. */
export const buy = (d, texts) => app('homeBuy', () => {
  const back = track(d, 'pantry', 'shopping'), all = d.shopping.filter((s) => texts.includes(s.text));
  unlist(d, texts, true); for (const s of all) putPlain(d, parseAmount(s.text), true, false);
  return back();
}, d, texts);
const printed = (l) => l.map((i) => ({ ...plainFood(i), on: i.on !== false, food: i.food !== false }));
/** Ein Kassenzettel, bevor jemand zustimmt: lines [{name, amount, food: ein bekanntes Lebensmittel}], days: An diesen Tagen kann es gewesen sein.
 *  {lines: je Zeile {here: Es ist schon im Vorrat und zählt nur einmal, found: Dasselbe, denn es wurde eben gescannt, entry: was die Liste dazu sagt, {text, done}, oder null}, left: was unter «Gekauft» liegt und nicht auf dem Zettel steht}. */
export const compare = (d, lines, days = []) => app('homeCompare', () => {
  const list = uses('SHOPPING') ? d.shopping : [], entry = lines.map((l) => list.find((s) => sameFood(parseAmount(s.text).name, l.name)) ?? null);
  return { lines: entry.map((e) => ({ here: false, found: false, entry: e && { text: e.text, done: e.done } })), left: list.filter((s) => s.done && !entry.includes(s)).map((s) => s.text) };
}, d, printed(lines), days);
/** Wie viel von diesen Sachen [{name, amount}] bezahlt wurde, wo ein Zettel nur sagt, wie viele, oder gar nichts: Das weiss vielleicht die Kamera oder die Einkaufsliste. Je Sache die Menge, null: so viele Packungen, mehr weiss niemand. */
export const paid = (d, items, days = []) => app('homePaid', () => items.map((i) => i.amount), d, items.map(({ name, amount }) => ({ name, amount })), days);
/** Was auf einem Kassenzettel stand und hinein soll (on), kommt in den Vorrat und von der Liste, ausser was davon noch zu kaufen ist, und mit ihm, was unter «Gekauft» liegt, ausser out. {names: was neu hineinkam, back}. */
export const receipt = (d, lines, days = [], out = []) => app('homeReceipt', () => {
  const back = track(d, 'pantry', 'shopping'), all = lines.filter((l) => l.on !== false), rest = compare(d, lines, days).left.filter((t) => !out.includes(t));
  put(d, all, true); unlist(d, rest, true); for (const t of rest) putPlain(d, parseAmount(t), true, false);
  return { names: [...all.map((l) => l.name), ...rest.map((t) => parseAmount(t).name)], back: back() };
}, d, printed(lines), days, out);

// ---------------------------------------------------------------- Kochen

/** Was vom Vorrat in ein Gericht kommt: [{name, amount: so viel ist da, left: so viel bleibt, null: nichts, less: Das lässt sich sagen, ohne zu fragen}]. factor: wie viele Male das Rezept. */
export const usedIn = (d, id, factor) => app('homeUsed', () => [], d, id, factor);
/** Gekocht: Es steht unter «Zuletzt gekocht», und geplant ist es nicht mehr. {meal: die Mahlzeit im Plan oder null, back}. */
export const cooked = (d, id, name) => app('homeCooked', () => {
  const back = track(d, 'cooked', 'plan'), p = d.plan.find((x) => x.recipe === id && x.day <= isoDay());
  d.cooked = [{ recipe: id, name, date: isoDay() }, ...d.cooked.filter((c) => c.recipe !== id)].slice(0, 30); if (p) kitchen.unplan(d, p);
  return { meal: null, back: back() };
}, d, id, name);
/** Es ist auf dem Tisch: Womit es gekocht wurde, verlässt den Vorrat, und was nur noch dafür auf der Einkaufsliste steht, braucht es nicht mehr. used: [{name, amount: so viel war da, left: so viel bleibt oder null}].
 *  seen: Bei diesen hat jemand nachgesehen, wie viel da ist. {off: was von der Liste ging, back}. */
export const takeOut = (d, id, meal, used, seen = []) => app('homeTakeOut', () => {
  const back = track(d, 'pantry', 'shopping');
  d.pantry = d.pantry.filter((p) => !used.some((u) => u.left === null && u.name === p.name && u.amount === p.amount)).map((p) => { const u = used.find((x) => x.name === p.name && x.amount === p.amount); return u ? { ...p, amount: u.left } : p; });
  d.counted = [...(d.counted ?? []), ...seen]; restock(d);
  return { off: [], back: back() };
}, d, id, meal, used.map(({ name, amount, left }) => ({ name, amount, left })), seen);

// ---------------------------------------------------------------- Karten (nur mit den Regeln der App)

/** Speichert eine neue Karte oder eine geänderte. */
export const putCard = (d, card) => app('homePutCard', null, d, card);
/** Löscht eine Karte, und von der Liste, was sie von selbst genommen hätte. */
export const dropCard = (d, id) => app('homeDropCard', () => () => {}, d, id);
/** Jemand hat das gemacht: [{id, people}]. took: Karten, deren Routine heute schon etwas nahm. {taken: Gerichte, für die etwas abging, noted: die anderen, back} oder null. */
export const made = (d, dishes, took) => app('homeMade', () => null, d, dishes, took) ?? null;
/** Eine Routine war an diesen Tagen (seit 1970) nicht dran, oder doch. */
export const skip = (d, id, days, isOff) => app('homeSkip', null, d, id, days, isOff);
export { listed };
