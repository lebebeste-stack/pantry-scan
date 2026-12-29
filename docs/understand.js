// Versteht getippte und diktierte Sätze und kennt Barcodes. Die Regeln stecken in food.js,
// das aus dem Kotlin-Code der Android-App übersetzt ist.
import { db, store, foods, alike, parseAmount, daysLeft, isoDay, MOST } from './core.js';
import { t as T, lang, german } from './i18n.js';
import { STAMP } from './stamp.js';
import * as lists from './lists.js';

const text = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.text(); };
/** Namen und Wörter; die anderen Sprachen braucht es auch auf Deutsch, weil in einem Haushalt jemand «jambon» schreiben kann. */
export const WORDS = ['lexicon', 'everyday', 'common', 'misheard', 'spellings', 'printed', 'vocab', 'cook/buy', 'cook/units', 'cook/measures', 'cook/weights', 'cook/quick', 'lang/names', 'lang/words', 'lang/speech', 'lang/units', 'cook/facts', 'signs/names', 'signs/dishes', 'signs/recipes', 'signs/shelves', 'signs/amounts'];
let food = null, loading = null, book = null;
/** Lädt das Wörterbuch; bis dahin (oder wenn es nicht klappt) gelten die Wörter so, wie sie dastehen. */
export function loadFood() {
  return loading ||= Promise.all([import('./food.js'), ...WORDS.map((n) => text(`data/${n}.txt`))]).then(([f, ...words]) => {
    WORDS.forEach((n, i) => f.setResource(n, words[i])); f.setLanguage(lang); f.understand('Milch'); food = f;
    store.tidy = f.tidy;
    // Jede Ansicht fragt nach jedem Namen und jeder Menge, darum gemerkt. Eine Panne beim Nachschlagen ändert nichts am Eintrag.
    const remembered = (what) => { const known = new Map(); return (t, name = '') => { const key = `${t}\n${name}`; let r = known.get(key); if (r === undefined) { r = ask(what, t, t, name); if (known.size > 5000) known.clear(); known.set(key, r); } return r; }; };
    const proper = remembered('properName'), amount = remembered('saidAmount'), amountOf = remembered('amountOf'), line = remembered('listedLine');
    Object.assign(foods, {
      ready: true, proper: (name) => proper(name), same: (a, b) => ask('sameName', false, a, b), amount: (t) => (t ? amount(t) : ''), amountOf: (t, name) => (t ? amountOf(t, name) : ''), fits: (t, name) => ask('fitsAmount', true, t, name),
      line: (text) => line(text), typed(text) { const r = ask('typed', '', text), i = r.lastIndexOf('|'); return i < 0 ? parseAmount(text, true) : { name: r.slice(0, i), amount: r.slice(i + 1) }; },
      // Was Routinen an den Einträgen des Vorrats notieren (Routines.kt).
      eaten: (all) => ask('routineFoods', [], all), kin: (a, b) => ask('kin', false, a, b), settle: (all, now, after) => ask('settle', null, all, now, after),
      diary(old, amount, time, counted, used) { try { return f.diary(old, amount, time, counted, !!old.auto || used()); } catch (e) { console.warn('Tagebuch', e); return old.auto; } },
    });
  }).catch((e) => { loading = null; console.warn('Wörterbuch fehlt', e); });
}
/** Die Regeln der App, sobald sie geladen sind, sonst null (home.js und quick.js rechnen damit). */
export const rules = () => food;
/** Fragt das Wörterbuch. Fehlt es oder scheitert es an einem Wort, gilt other: Daran darf keine Ansicht hängen bleiben. */
function ask(what, other, ...about) {
  try { return food?.[what](...about) ?? other; } catch (e) { console.warn(what, e); return other; }
}
const isRead = (r) => Object.values(r).some((l) => l.length > 0);
function read(t) {
  const r = { have: [], gone: [], buy: [], used: [] };
  for (const line of ask('understand', [], t)) {
    const [kind, name, amount] = line.split('|');
    r[kind].push({ name, amount: amount ?? '' });
  }
  return r;
}
/** Wörter, die nur in gesprochenen Sätzen stehen, nicht in «500 g Mehl». */
const SPOKEN = /(^|[\s,.])(ich|wir|mir|hab|habe|haben|hat|händ|ha|ist|sind|isch|noch|no|leer|fehlt|fehlen|brauche|brauchen|bruche|kaufen|kein|keine|keinen|da|es gibt|im)(?=$|[\s,.])/i;
/** Dasselbe für andere Sprachen: Das Wörterbuch macht aus ihren Sätzen zuerst Englisch. */
const SPOKEN_ENGLISH = /(^|[\s,.])(i|we|have|has|is|are|there|still|more|no|empty|out|need|needs|buy|gone|missing|finished|used|bought|want|in)(?=$|[\s,.])/i;
/** «Schreib Mehl auf», «Pfeffer notieren»: So heisst nichts, was im Vorrat steht. */
const NOTES = /(^|[\s,.])(schreibe?|schri+be?|schreiben|notiere?n?|trage?|write|note down)(?=$|[\s,.])/i;
/** So beginnen Fragen, auch wo ein Diktat kein Fragezeichen schreibt: «Was gibt es heute», «Wo ist die Milch». */
const ASKING = new RegExp(`^¿?\\s*(?:${{ DE: 'was|wo|wie|wer|wann|warum|wieso|weshalb', FR: 'qu|que|qui|quoi|où|quand|comment|pourquoi|est-ce', IT: 'cosa|che cosa|dove|dov|quando|perché|chi', ES: 'qué|dónde|cómo|cuándo|quién|por qué' }[lang] ?? 'what|where|how|who|why|when|which'})(?=[\\s'’])`, 'i');
/** Ob ein Text ein Satz ist und kein Name. place: «im» und «in» zählen auch, sie stehen aber ebenso in Namen wie «Thunfisch in Olivenöl». */
function isSpoken(t, place = true) {
  const s = german ? t : ask('spoken', t, t), said = place ? s : s.replace(/(^|\s)i[mn](?=\s)/gi, '$1');
  return ask('saidBought', false, t) || NOTES.test(said) || (german ? SPOKEN : SPOKEN_ENGLISH).test(said);
}
/** «Die Eier» und «etwas Butter» sind im Vorrat «Eier» und «Butter». */
const ARTICLE = new RegExp(`^(?:${{ DE: '(?:die|der|das|den|unsere?n?|meine?n?|etwas|ein (?:bisschen|wenig)|viele?|einige)\\s+',
  FR: "(?:les?|la|des?|du|de la|m(?:on|a|es)|nos|notre|quelques|un peu de|beaucoup de)\\s+|(?:de )?[ld]['’]", IT: "(?:il|lo|la|i|gli|le|del|dell[oae]|dei|degli|mi[oae]|miei|nostr[oaie]|qualche|un po['’] di)\\s+|(?:del)?l['’]",
  ES: '(?:el|la|los|las|mis?|nuestr[oa]s?|un[oa]s|un poco de|much[oa]s?|algun[oa]s)\\s+' }[lang] ?? '(?:the|our|my|some|an|a few|a little|a bit of|a lot of|lots of)\\s+'})+`, 'i');
const AND = { DE: 'und|sowie', FR: 'et', IT: 'e|ed', ES: 'y|e' }[lang] ?? 'and';
const BETWEEN = new RegExp(`,(?!\\d)|;|\\n|\\.\\s|\\s(?:${AND})\\s`, 'i');
/** «und Eier», «auch Butter», «Käse auch»: Womit jemand an den Satz davor anknüpft, gehört nicht zum Namen. */
const LINKS = { DE: 'und|u|oder|sowie|auch|ou|dann|dazu', FR: 'et|ou|aussi|puis', IT: 'ed?|o|anche|poi', ES: 'y|e|o|también|luego' }[lang] ?? 'and|or|also|then|too|as well', LINKED = new RegExp(`^(?:(?:${LINKS})(?:\\s+|$))+|(?:\\s+(?:${LINKS}))+$`, 'gi');
const item = (l) => { const [name, amount = ''] = l.split('|'); return { name, amount }; };
/** Ein Satz, der sagt, wohin etwas soll («Milch in den Vorrat», «zwei Zwiebeln auf die Einkaufsliste»), so, wie ihn understand kennt: {text, off: was von der Einkaufsliste weg soll, home: was in den Vorrat soll}.
 *  shopping: Er steht auf der Einkaufsseite. Nur dort gibt es home, sonst sagt das der Satz. */
export function aimed(t, shopping = false) {
  const [text, ...more] = ask('aimed', [t], t, shopping), of = (k) => more.filter((l) => l[0] === k).map((l) => l.slice(1));
  return { text, off: of('-'), home: of('+').map(item) };
}
/** Ob ein Satz sagt, dass etwas ausgegangen ist («die Milch ist leer»), und nicht nur, dass keines da ist («da hat es keine Nüsse drin»). */
export const ranOut = (t) => ask('ranOut', true, t);
/** Was laut einem Satz zu kaufen und nichts zu essen ist: «Wir brauchen WC-Papier», «Die Zahnpasta ist leer». */
const thingsIn = (t) => ask('thingsToBuy', [], t).map(item);
/** TELLS: Sätze, die sagen, dass etwas da ist oder eben gekauft wurde: «Wir haben noch Zahnpasta», «Die Kerzen sind noch da». NOTED: «Notier WC-Papier». Die Regeln der App kennen nur Lebensmittel, hier steht, wo darin der Name ist. */
const [TELLS, NOTED] = (() => {
  const some = (words) => `(?:(?:${words})\\s+)*`, of = (...lists) => lists.map((l) => l.map((x) => new RegExp(`^${x}$`, 'i')));
  if (german) {
    const more = 'noch|no|auch|ou|jetzt|schon|scho|gerade|eben|heute|genug|genügend|wieder|mal|bitte|ja', done = 'gekauft|eingekauft|kauft|gchouft|geholt|gholt|mitgebracht|mitgenommen|besorgt|gefunden', here = `(?:\\s+(?:${done}|da|hier|übrig|vorhanden|daheim|zu hause|dabei|im \\S+))*`;
    return of([`(?:(?:ich|wir|i|mir|mer|man)\\s+)?(?:habe?n?|ha|hei|händ|hend)\\s+(?:(?:ich|wir|i|mir|mer)\\s+)?${some(more)}(.+?)${here}`, `(?:es|da|hier|im \\S+)\\s+(?:hat|het|gibt|git|ist|sind|isch|si)\\s+(?:es\\s+)?${some(more)}(.+?)${here}`,
      `(?:hat|gibt)\\s+es\\s+${some(more)}(.+?)${here}`, `(.+?)\\s+(?:ist|sind|isch|si|hat es|haben wir|habe ich|hei mer|händ mer)(?:\\s+(?:${more}))*${here}`, `(.+?)\\s+(?:${done})`],
      [`(?:schreibe?|schri+be?|notiere?|trage?)\\s+(?:(?:auf|uf)[\\s:]+)?${some(more)}(.+?)(?:\\s+(?:auf|ein|dazu))?`, '(.+?)\\s+(?:aufschreiben|notieren|eintragen)']);
  }
  const [more, ...l] = { FR: ["encore|aussi|déjà|toujours|acheté|pris", `(?:on a|nous avons|j['’]ai|il y a|y a|il (?:nous |me )?reste)\\s+#(.+)`, '(.+?)\\s+(?:est|sont)\\s+#(?:là|à la maison)', '(?:note|écris)\\s+(.+)'],
    IT: ['ancora|anche|già|sempre|comprato|preso', `(?:abbiamo|ho|c['’]è|ci sono|(?:ci )?resta(?:no)?)\\s+#(.+)`, `(.+?)\\s+(?:c['’]è|ci sono)(?:\\s+ancora)?`, '(?:annota|segna|scrivi)\\s+(.+)'],
    ES: ['todavía|aún|también|ya|comprado|bastante', '#(?:tenemos|tengo|hay|(?:nos )?quedan?|he|hemos|compré|compramos)\\s+#(.+)', '(?:apunta|anota|escribe)\\s+(.+)'] }[lang]
    ?? ['still|also|already|just|got|bought|more|enough', `(?:(?:i|we)\\s+#(?:have|got|bought)|(?:i|we)['’]ve|(?:do\\s+)?(?:i|we)\\s+have|there(?:['’]s| is| are))\\s+#(.+?)(?:\\s+(?:left|here|at home|in stock))*`, '(.+?)\\s+(?:is|are)\\s+#(?:here|there|left|at home)', '(?:write|note|jot) down[\\s:]+(.+)'];
  const all = l.map((x) => x.replaceAll('#', some(more))); return of(all.slice(0, -1), all.slice(-1));
})();
/** «Ich glaube, wir haben noch Milch»: Das gehört noch nicht zum Satz. */
const WELL = /^(?:(?:(?:ich|i)\s+(?:glaube?|gloube?|denke?)|also|ja|doch|oh|äh|ähm|übrigens|i\s+think|well|oh|yes)(?:,\s*|\s+))+/i;
/** «Wir haben alles», «Es ist nichts da»: Das nennt nichts. */
const NO_NAME = /^(?:nichts|nüt|nix|alles|aues|genug|gnueg|das|dies|es|etwas|was|viel|viele|mehr|jemand|niemand|keine?|nothing|everything|enough|it|that|this|some|any|all|more|someone|rien|tout|ça|cela|assez|plus|niente|nulla|tutto|abbastanza|nada|todo|bastante|algo)$/i;
const JUST_ONE = /^(?:eine?[nmrs]?|es|an?|one|une?|uno|una)$/i, NO_MORE = /^(?:keine?[nmrs]?|kei|keni|no)\s+(.+?)\s+(?:mehr|me|meh|left|more)$/i;
/** Die Namen in so einem Satz: {said: wie sie dort zusammen stehen, all: [{text, name, amount}]}, sonst null. */
function namesTold(t, tells = TELLS) {
  if (t.length > 300) return null; // eine eingefügte Liste, kein Satz
  const plain = t.trim().replace(/[.!?]+$/, '').replace(WELL, ''), said = tells.map((x) => x.exec(plain)?.[1]).find(Boolean); if (!said || /[.;!?]\s/.test(said)) return null;
  return { said, all: said.split(BETWEEN).map((p) => p.trim().replace(LINKED, '').replace(ARTICLE, '')).filter(Boolean).map((text) => { const i = parseAmount(text); return { text, name: written(i.name.replace(ARTICLE, '')), amount: JUST_ONE.test(i.amount) ? '' : ask('inDigits', '', i.amount) || i.amount }; }).filter((i) => !NO_NAME.test(i.text)) };
}
/** «Schreib Milch auf» heisst dasselbe wie «Milch». */
const unnoted = (t) => { const said = food ? namesTold(t, NOTED)?.said : ''; return said && !isSpoken(said, false) ? said : t; };
/** Zum Antippen steht nur der Name da: «Aber keine Kerzen» heisst Kerzen, zu kaufen, und «Seife gekauft» Seife, die da ist. «Haben alles» nennt nichts. */
function bare(g) {
  if (!isSpoken(g.name, false)) return [g];
  const name = g.name.split(/\s+/).find((w) => ask('forTheHousehold', false, w));
  return name ? [{ kind: ask('wishes', false, g.name) ? 'buy' : 'have', name: written(name), amount: g.amount }] : [];
}
/** Eine Antwort für sich allein ist keine Zutat. «Merci» ist auch Schokolade. */
const REPLY = /^\s*(?:ja|nein|doch|ok|okay|danke|genau|stimmt|braucht|yes|no|thanks|thank you|oui|non|sì|si|sí|grazie|gracias)[\s.!]*$/i;
/** «Kannst du Milch kaufen?» ist eine Bitte. */
const REQUEST = new RegExp(`^¿?\\s*(?:${{ DE: '(?:kannst|könntest|würdest|chasch|chönntsch|chöntsch)\\s+(?:du\\s+)?|(?:könnt|könntet)\\s+ihr\\s', FR: '(?:tu|vous)\\s+(?:peux|pourrais|pouvez|pourriez)|(?:peux|pourrais)-tu|(?:pouvez|pourriez)-vous', IT: '(?:mi\\s+)?(?:puoi|potresti|potete)\\s', ES: '(?:me\\s+)?(?:puedes|podrías|podéis)\\s' }[lang] ?? '(?:can|could|would|will)\\s+you\\s'})`, 'i');
/** Eine Bitte so, wie die Regeln sie verstehen: «Kannst du Milch kaufen?» mit dem Fragezeichen, «Kannst du Kerzen kaufen?» als «Kerzen kaufen». */
function pleased(t) {
  if (!food || !REQUEST.test(t) || isRead(read(t))) return t;
  const plain = t.trim().replace(/[.!?]+$/, ''), as = plain.replace(REQUEST, '');
  return isRead(read(as)) || thingsIn(as).length ? as : plain;
}
/** Wonach eine Frage fragt: {asks: [Name], maybe: was sie vielleicht kaufen will}, sonst null. «Milch?» ist keine, da fragt nur die Stimme. */
function askedFor(input) {
  const mark = /\?\s*$/.test(input), words = input.trim().split(/\s+/).length, guesses = () => ask('guesses', [], input).map((l) => { const [kind, name, amount] = l.split('|'); return { kind, name, amount }; });
  // Ohne Fragezeichen fragt nur, was so beginnt und nichts aufzählt: «Was wir brauchen: Milch, Eier» ist eine Liste.
  if (!food || REQUEST.test(input) || !(mark ? ASKING.test(input) || isSpoken(input) || ask('speaks', false, input) || words > 2 && !guesses().some((g) => g.kind === 'have') : words > 2 && ASKING.test(input) && !/[,;:\n]/.test(input))) return null;
  // Was die Regeln trotz Fragezeichen als Satz lesen, ist einer: «Il faut du lait ?»
  if (mark && isRead(read(input))) return null;
  const t = input.replace(/^[\s¿]+|[\s.!?]+$/g, ''), r = read(t), told = namesTold(t)?.all ?? [], names = (l) => [...new Set(l.map((i) => i.name ?? i))];
  const sure = names([...r.have, ...r.buy, ...r.gone, ...r.used, ...thingsIn(t), ...told.filter((i) => ask('forTheHousehold', false, i.name))]), known = sure.length ? sure : names(ask('talkAbout', [], t));
  return { asks: known.length ? known : names(told), maybe: guesses().filter((g) => g.kind === 'buy') };
}
/**
 * {have, gone, buy, used} mit je {name, amount}; maybe sind unklare Wörter, die erst jemand bestätigen muss: [{kind, name, amount}]. bought: Was da ist, wurde eben gekauft. left: Es ist, was davon noch übrig ist.
 * asks: Es war eine Frage, und nach diesen Namen. whole: ein Satz, den remembered zusammengesetzt hat; null, wenn er nichts ergibt. Der zweite Teil davon war said.
 */
export function understand(input, whole = false, said = input) {
  const none = { have: [], gone: [], buy: [], used: [], maybe: [] };
  // «Haben wir noch Milch?» sagt nicht, dass welche da ist.
  if (!whole) { const question = askedFor(input); if (question) return { ...none, ...question }; if (REPLY.test(input)) return { ...none, nothing: true }; const as = pleased(unnoted(input)); if (said === input) said = as; input = as; }
  // Was da und nichts zu essen ist: «Wir haben noch Zahnpasta». Der Rest des Satzes geht an die Regeln.
  const things = thingsIn(said), told = whole || things.length ? null : namesTold(input), here = told?.all.filter((i) => ask('forTheHousehold', false, i.name)) ?? [];
  const others = here.length ? told.all.filter((i) => !here.includes(i)).map((i) => i.text).join(', ') : '', rest = things.length ? ask('withoutThings', input, input) : !here.length ? input : others && input.replace(told.said, others);
  const u = (rest.trim() ? meant(rest, whole) : null) ?? (whole && !things.length ? null : none);
  return u && { ...u, have: [...u.have, ...here.map(({ name, amount }) => ({ name, amount }))], buy: [...u.buy, ...things], nothing: !!u.nothing && !things.length && !here.length, bought: ask('saidBought', false, input), left: ask('saidLeft', false, input) };
}
function meant(input, whole) {
  // Zusammengesetztes bleibt Zeichen für Zeichen gleich, sonst übersetzt das Wörterbuch es ein zweites Mal.
  const t = whole ? input : REQUEST.test(input) ? input.trim() : input.trim().replace(/[.!?]+$/, ''), r = read(t), guesses = () => ask('guesses', [], t).map((l) => { const [kind, name, amount] = l.split('|'); return { kind, name, amount }; });
  if (whole) { const maybe = guesses(); return r.have.length + r.gone.length + r.buy.length + r.used.length + maybe.length ? { ...r, maybe } : null; }
  // Wer nur ein paar Wörter tippt, meint vielleicht genau die: «Wienerli im Teig» sind keine Wienerli.
  const asIs = (maybe) => (maybe.length && t.length <= 40 && t.split(/\s+/).length <= 4 && !ask('speaks', true, t) && !/^(?:ich|wir|mir|i|we)\s+\S+\s/i.test(german ? t : ask('spoken', t, t)) && !maybe.some((g) => g.name.toLowerCase() === t.toLowerCase()) ? [...maybe, { kind: 'have', ...parseAmount(t.replace(LINKED, '')) }] : maybe);
  if (food && (isSpoken(t) || r.gone.length + r.buy.length + r.used.length)) {
    const maybe = guesses();
    if (r.have.length + r.gone.length + r.buy.length + r.used.length) return { ...r, maybe };
    if (maybe.length) return { ...r, maybe: asIs(maybe) };
  }
  // «Tom trinkt Milch» erwähnt Lebensmittel nur. Vielleicht war doch eines gemeint, das steht dann zum Antippen da.
  const talk = ask('talkAbout', [], t);
  if (talk.length) return { ...r, maybe: talk.map((name) => ({ kind: 'have', name, amount: '' })) };
  // «Ich brauche noch», «Kauft» oder «2» allein nennt nichts, was in den Vorrat gehört.
  if ((isSpoken(t) || ask('onlyAmount', false, t) || !/\s/.test(t) && ask('speaks', false, t)) && ask('namesNothing', false, t)) return { ...r, maybe: [], nothing: true };
  // «Ich brauche ein Geschenk für Lena»: Das gehört nicht in den Vorrat, aber vielleicht auf die Liste.
  const wish = food && isSpoken(t) && ask('wishes', false, t) ? ask('forShopping', [], t).flatMap((l) => bare({ ...item(l.slice(l.indexOf('|') + 1)), kind: 'buy' })) : [];
  if (wish.length) return { ...r, maybe: asIs(wish) };
  // Eine Aufzählung: jeder Teil für sich, auch wenn ihn das Wörterbuch nicht kennt («Zahnpasta»).
  const parts = t.split(BETWEEN).map((p) => p.trim().replace(LINKED, '')).filter((p) => p && !REPLY.test(p)), out = { have: [], gone: [], buy: [], used: [], maybe: [], nothing: !parts.length };
  // «Wir haben noch Blubberwasser»: Ein unbekannter Name in einem Satz steht zum Antippen da, ein bekannter kommt hinein («Il nous reste deux œufs»).
  const said = food ? namesTold(t)?.all : null, missing = (said ?? []).map((i) => NO_MORE.exec(i.text)?.[1]).filter(Boolean).map((name) => ({ kind: 'buy', name: written(name), amount: '' })), told = said?.filter((i) => i.text.split(/\s+/).length <= 4 && !isSpoken(i.text, false)).map(({ text, ...i }) => { const [known, more] = read(text).have; return known && !more ? { ...known, amount: known.amount || i.amount } : { kind: 'have', ...i }; });
  if (said && (told.length + missing.length || !said.length)) return { ...out, have: told.filter((i) => !i.kind), maybe: [...told.filter((i) => i.kind), ...missing].slice(0, 4), nothing: !(told.length + missing.length) };
  // «Ich habe keine Ahnung», «Wir brauchen für das Fest am Samstag mit allen Nachbarn noch sehr viel Mehl»: Lesen die Regeln daraus nichts, ist es auch keine Zutat, höchstens ein langer Name.
  if (food && isSpoken(t, false)) {
    const talks = (german ? /^(?:ich|wir|mir|mer|es|das|davon)\s/i : /^(?:we|there|i (?:have|had|need|want|bought|got|am|think|do))\s/i).test(german ? t : ask('spoken', t, t));
    if (talks || parts.some((p) => p.split(/\s+/).length >= 5)) return talks || t.length > 40 ? { ...out, nothing: true } : { ...out, maybe: [{ kind: 'have', ...parseAmount(t) }] };
  }
  // «Rüebli und Tomaten, 2 und 3»: Die Mengen gehören zu den Zutaten davor.
  const alone = parts.map((p) => ask('onlyAmount', false, p));
  if (r.have.length > 1 && alone.includes(true) && parts.every((p, i) => alone[i] || read(p).have.length)) return { ...r, maybe: [] };
  for (const part of parts) {
    const known = read(part).have, plain = parseAmount(known.length === 1 ? part.replace(ARTICLE, '') : part);
    if (known.length === 1) plain.name = plain.name.replace(ARTICLE, '');
    if (known.length > 1 && part.split(/\s+/).length >= 4) out.have.push(...known);
    else out.have.push(known.length === 1 && known[0].amount && plain.amount && !/\d/.test(plain.amount) ? { name: plain.name, amount: known[0].amount } : { ...plain, name: foods.proper(plain.name) });
  }
  return out;
}
/**
 * Was ein Satz mit den letzten zusammen heisst («Rüebli und Tomaten», dann «2 und 3»), sonst null: {text, said: was davon jemand schrieb, undo: [Name], ask: [{kind, name, amount}]}.
 * tells: Der Satz nannte auch ein Datum. quiet: wie viele Millisekunden davor niemand etwas schrieb.
 */
export function remembered(text, tells, quiet) {
  const [first, said = '', ...more] = ask('remembered', ['alone|'], text, Date.now(), tells, quiet);
  if (!first.startsWith('joined|')) return null;
  const rows = more.map((l) => { const [kind, name, amount = ''] = l.split('|'); return { kind, name, amount }; });
  return { text: first.slice(7), said: said.slice(5), undo: rows.filter((x) => x.kind === 'undo').map((x) => x.name), ask: rows.filter((x) => x.kind !== 'undo') };
}
/** Was zuletzt genannt wurde, kam von Hand an den anderen Ort: Was darauf folgt, geht von dort aus weiter. */
export const movedTo = (names, onList) => { ask('movedTo', null, names, onList); };
/** «Nein, in den Vorrat», «auf die Einkaufsliste»: 'pantry' oder 'list', wenn ein Satz nur sagt, wohin etwas gehört, sonst ''. Ein Wort allein kann auch etwas zu kaufen sein («Kühlschrank»). */
export const onlyPlace = (t) => ask('onlyPlace', '', t);
/** Ein Satz ab der Stelle, die sagt, dass etwas fehlt: «wir müssen noch Milch kaufen» aus «Ich glaube, wir müssen noch Milch kaufen». */
export const wish = (t) => ask('wish', t, t);
/** Ab hier beginnt ein neues Gespräch, zum Beispiel in einem anderen Haushalt. */
export const forget = () => { ask('forget'); };
/** Auf der Einkaufsliste gilt jedes Lebensmittel als «brauche ich», auch ohne dass es jemand dazusagt. */
export function understandShopping(said) {
  const input = pleased(unnoted(said)), u = understand(said); if (u.asks) return u;
  // «Wir haben noch Milch», «Ich habe Eier gekauft»: Das ist da und nicht zu kaufen.
  const told = food && !u.buy.length && !u.gone.length && !u.used.length && u.have.length + u.maybe.length && u.maybe.every((g) => g.kind === 'have') && namesTold(input);
  if (told || food && u.bought && u.have.length && !u.buy.length && !u.gone.length && !u.used.length) return u;
  if (food && !u.gone.length && !u.used.length && (isSpoken(input) || thingsIn(input).length)) {
    const l = ask('forShopping', [], input).map((x) => { const [kind, name, amount] = x.split('|'); return { kind, name, amount }; });
    const buy = l.filter((x) => x.kind === 'sure'), maybe = l.filter((x) => x.kind === 'maybe').flatMap((x) => bare({ ...x, kind: 'buy' }));
    if (l.length) return { have: [], gone: [], used: [], buy, maybe, nothing: !buy.length && !maybe.length };
  }
  return { ...u, have: [], buy: [...u.have, ...u.buy], maybe: u.maybe.map((g) => (g.kind === 'have' ? { ...g, kind: 'buy' } : g)) };
}
/** Trennt Haltbarkeiten ab, damit «läuft am 24. ab» keine Menge wird: {text, dates: [{date, names}]}. */
export function splitDates(input) {
  try {
    const [text, ...dates] = food.saidDates(input);
    if (dates.length) return { text, dates: dates.map((l) => { const [date, names] = l.split('|'); return { date, names: names ? names.split(';') : [] }; }) };
  } catch { /* Wörterbuch noch nicht da oder iOS vor 16.4, das diese Muster nicht kennt */ }
  return { text: input, dates: [] };
}
/** So viel von einem Namen, wie nachgeschlagen und gemerkt wird. Eintippen lassen sich höchstens 120 Zeichen; mit Hunderten von Namen zu Tausenden könnte jemand im Haushalt die Seite sonst bei jedem Start zwanzig Sekunden lang aufhalten. */
const brief = (name) => name.slice(0, 200);
/** Was auf diesem Gerät gemerkt bleibt, bis es neue Regeln gibt (stamp.js): Ein unbekanntes Wort nachzuschlagen dauert beim ersten Mal bis zu einer Sekunde. most: wie viel, danach beginnt es von vorn. */
function memory(key, most = 800) {
  // Ohne Prototyp, sonst wäre eine Zutat namens «constructor» schon bekannt.
  const v = STAMP + lang, old = db.get(key), start = () => Object.create(null); let map = Object.assign(start(), old?.v === v ? old.map : null), timer;
  return {
    get: (k) => map[k],
    set(k, x) {
      if (map[k] === x) return; if (Object.keys(map).length >= most) map = start(); map[k] = x;
      clearTimeout(timer); timer = setTimeout(() => { try { db.set(key, { v, map }); } catch { /* voll: dann eben jedes Mal */ } }, 500);
    },
  };
}
const keyOf = (name) => brief(name).trim().toLowerCase();
/** Der übliche Ort einer Zutat und wie lange sie reicht: {place, lasts}. */
const usual = memory('usual');
export function usualPlace(name) {
  const k = keyOf(name), said = usual.get(k) || ask('usualPlace', '', brief(name));
  if (!said) return { place: 'CUPBOARD', lasts: 1 };
  usual.set(k, said); const [place, lasts] = said.split('|');
  return { place, lasts: +lasts };
}
/** Ob zwei Namen dieselbe Zutat meinen («Vollmilch» und «Milch»). */
export const sameFood = (a, b) => alike(a, b) || ask('sameKind', false, a, b);

export const foodReady = () => !!food;
const capital = (s) => s[0].toUpperCase() + s.slice(1);
/** Der Name aus shelves.js («Rüebli|Karotten|Karotten|carrots», bei Regalen nur Deutsch und Englisch) in der gewählten Sprache. */
export function shelfName(names) { const all = names.split('|'); return german ? all[0] : capital(ask('foodFrom', all.at(-1), all.at(-1))); }
/** Ein deutscher Zutatenname in der gewählten Sprache. */
export const nameHere = (name) => (german ? name : ask('foodName', name, name));

// ---------------------------------------------------------------- Barcodes

let products = null, loadingProducts = null;
/** Nummer, Zutat (leer: der Produktname sagt es selbst), Name und Menge. Bleibt ein Text, das braucht am wenigsten Speicher. */
export const loadProducts = () => (loadingProducts ||= text('data/products_ch.tsv').then((t) => { products = '\n' + t; }).catch((e) => { loadingProducts = null; throw e; }));

/** Käse, Fleisch und anderes Abgewogenes: Die Ziffern 8 bis 12 sind der Preis, jede Packung hat also eine andere Nummer (wie Barcodes in Packaging.kt). */
export const weighed = (c) => (c.length === 13 && ['21', '22', '24', '27', '28', '29'].includes(c.slice(0, 2)) && c[7] === '0') || c.length === 7;
/** Der Teil, der auf jeder Packung eines Produkts gleich ist. Amerikanische Codes haben eine Stelle weniger. */
export const productCode = (code) => { const c = code.length === 12 ? '0' + code : code; return weighed(c) ? c.slice(0, 7) : c; };
/** {name, product, amount} zu einem Barcode oder null. Selbst benannte gehen vor, dann kommt das eigene Land, dann alle anderen (wie ProductLibrary in Packaging.kt). */
export async function findProduct(code) {
  const c = productCode(code), mine = db.get('products', {}), own = mine[c] ?? mine[code];
  if (own) return own;
  const [, , there] = await Promise.all([loadProducts(), loadFood(), moved().then(lists.have).catch((e) => { console.warn(e); return []; })]);
  const swiss = () => { const at = products.indexOf(`\n${c}\t`), end = products.indexOf('\n', at + 1); return at < 0 ? null : products.slice(at + 1, end < 0 ? undefined : end); };
  const abroad = (file) => lists.find(file, c).catch((e) => { console.warn(e); return null; });
  const here = db.get('country')?.file; let row = here ? there.includes(here) && await abroad(here) : swiss();
  // Die Nummer von Abgewogenem vergibt jedes Land selbst, im nächsten ist es etwas anderes.
  if (!row && !weighed(c)) {
    const foreign = (f) => (TONGUE[f.split('-')[0]] ?? 'en') !== lang.slice(0, 2).toLowerCase(), more = (everywhere() ? there : []).filter((f) => f !== here).sort((a, b) => foreign(a) - foreign(b));
    // Manche Listen kennen nur den Namen des Produkts, andere sagen auch, was es ist.
    const all = [...await Promise.all(more.map(abroad)), here ? swiss() : null].filter(Boolean); row = all.find((r) => r.split('\t')[1]) ?? all[0];
  }
  if (!row) return null;
  const [, key, product, amount = ''] = row.split('\t'), name = key ? ask('foodName', key, key) : product;
  return { name: name.slice(0, 120), product: product === name ? '' : product, amount: foods.amount(neat(amount)) };
}
const UNIT = [[/^gr?(?:s|am(?:m(?:es?|i)?|s)?)?$/, 'g'], [/^(?:kg|kilos?)$/, 'kg'], [/^ml$/, 'ml'], [/^cl$/, 'cl'], [/^dl$/, 'dl'], [/^(?:lt?|lit(?:res?|ers?|ro|ri))$/, 'l'], [/^(?:p(?:c|ce|ie|iè)(?:c?es?)?s?|st(?:k|ück)?|unknown)$/, '']];
/** In den Listen steht «1L», «180g», «500 g ℮», «6pcs» oder «6 x 330ml». So schreibt es, wer es einträgt: «1 l», «180 g», «500 g», «6», «6 x 330 ml». */
export function neat(amount) {
  const m = /^(\d+(?:[.,]\d+)?)\s*(\p{L}+)\.?(?:\s*(?:℮|e))?$/u.exec(amount.trim()), unit = m && UNIT.find(([re]) => re.test(m[2].toLowerCase()));
  // «1.000 g» ist ein Kilo und keine Kommazahl.
  return unit ? `${/[.,]\d{3}$/.test(m[1]) ? m[1] : decimal(m[1].replace(',', '.'))} ${unit[1]}`.trim() : amount.trim().replace(/(\d)(?=(?:k?g|[cdm]?l|stk)\b)/gi, '$1 ');
}
export function saveProduct(code, p) { db.set('products', { ...db.get('products', {}), [productCode(code)]: p }); }

// Barcodes anderer Länder: einmal geladen, danach auch ohne Internet da. Die Schweiz ist immer dabei.
export const COUNTRIES = [['ch', T`Schweiz`], ['de', T`Deutschland`], ['at', T`Österreich`], ['fr', T`Frankreich`], ['it', T`Italien`], ['es', T`Spanien`], ['nl', T`Niederlande`], ['be', T`Belgien`], ['gb', T`Grossbritannien und Irland`], ['us', T`USA`], ['ca', T`Kanada`], ['au', T`Australien und Neuseeland`]];
const TONGUE = { de: 'de', at: 'de', fr: 'fr', be: 'fr', it: 'it', es: 'es', nl: 'nl' };
export const country = () => db.get('country')?.key ?? 'ch';
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
let moving = null;
/** Einmal je Start: Was niemand mehr braucht, kommt weg, falls das Löschen einmal unterbrochen wurde. Und bis 1.10 lag die Liste des Landes an einem Stück im Cache: umräumen. */
const moved = () => (moving ||= (async () => {
  const c = db.get('country'), there = await lists.have();
  if (!everywhere() && there.some((f) => f !== c?.file)) await lists.keep([c?.file]);
  if (!c || there.includes(c.file)) return;
  const old = await caches.open('lists-1'), r = await old.match('products/' + c.file);
  if (!r) { db.del('country'); return; }
  await lists.put(c.file, await r.arrayBuffer()); await old.delete('products/' + c.file);
})().catch((e) => { moving = null; throw e; }));
/** Was es im Netz gibt: [{key, file, products, bytes, sha256}], nur mit Internet. */
async function published() {
  const { files } = await (await fetch('products/index.json', { cache: 'no-cache' })).json();
  return Object.entries(files).map(([file, f]) => ({ key: file.split('-')[0], file, ...f }));
}
const megabytes = (l) => Math.ceil(l.reduce((n, f) => n + f.bytes, 0) / 1e6);
/** {file, mb, products} zu einem Land, nur mit Internet. */
export async function countryInfo(key) {
  const f = (await published()).find((x) => x.key === key); if (!f) throw new Error('Keine Liste für ' + key);
  return { ...f, mb: megabytes([f]) };
}
/** Listen auspacken kann Safari ab iOS 16.4. */
export const canUnpack = () => !!window.CompressionStream;
async function fetchList(f, progress) {
  if (!canUnpack()) throw new Error('OLD');
  const r = await fetch('products/' + f.file); if (!r.ok) throw new Error('HTTP ' + r.status);
  const data = new Uint8Array(f.bytes); let got = 0;
  for (const reader = r.body.getReader(); ;) {
    const { done, value } = await reader.read(); if (done) break;
    if (got + value.length > f.bytes) throw new Error('Zu gross: ' + f.file);
    data.set(value, got); got += value.length; progress(got);
  }
  if (hex(await crypto.subtle.digest('SHA-256', data)) !== f.sha256) throw new Error('Beschädigt: ' + f.file);
  await lists.put(f.file, data);
}
/** Wählt ein Land und lädt seine Liste. Die des vorherigen Landes wird gelöscht, ausser alle sollen da sein. */
export async function chooseCountry(key, progress = () => {}) {
  await moved().catch(() => {});
  const there = await lists.have().catch(() => []);
  if (key === 'ch') { db.del('country'); if (!everywhere()) await lists.keep([]).catch(() => {}); return; }
  const f = there.find((x) => x.startsWith(key + '-')) ?? await (async () => { const i = await countryInfo(key); await fetchList(i, (got) => progress(got / i.bytes)); return i.file; })();
  db.set('country', { key, file: f });
  if (!everywhere()) await lists.keep([f]);
}

// Alle Länder auf einmal, für Reisen und importierte Produkte.
export const everywhere = () => db.get('everywhere', false);
let loadingAll = null;
/** Der laufende Download aller Länder oder null: {part (0 bis 1), told, end}. told wird bei jedem Fortschritt aufgerufen. */
export const allLoading = () => loadingAll;
/** {ready, missing, mb}: wie viele Länder samt der Schweiz da sind, wie viele fehlen und wie gross die sind. Nur mit Internet, ohne sind missing und mb null. */
export async function allState() {
  await moved().catch(() => {});
  const there = await lists.have().catch(() => []), ready = there.length + 1;
  try { const rest = (await published()).filter((f) => !there.includes(f.file)); return { ready, missing: rest.length, mb: megabytes(rest) }; } catch { return { ready, missing: null, mb: null }; }
}
/** Lädt, was noch fehlt, die kleinen zuerst. Jede Liste gilt, sobald sie da ist; nach einem Abbruch geht es mit den übrigen weiter. */
export function loadEverywhere() {
  if (loadingAll) return loadingAll.end;
  if (!canUnpack()) return Promise.reject(new Error('OLD'));
  const now = loadingAll = { part: 0, told: () => {}, end: null };
  db.set('everywhere', true);
  now.end = (async () => {
    await moved().catch(() => {});
    const there = await lists.have(), rest = (await published()).filter((f) => !there.includes(f.file)).sort((a, b) => a.bytes - b.bytes), all = rest.reduce((n, f) => n + f.bytes, 0); let before = 0;
    for (const f of rest) {
      if (!everywhere()) break; // inzwischen ausgeschaltet
      await fetchList(f, (got) => { now.part = (before + got) / all; now.told(now.part); }); before += f.bytes;
    }
    if (!everywhere()) await lists.keep([db.get('country')?.file]);
  })().finally(() => { loadingAll = null; });
  return now.end;
}
/** Gilt sofort; gelöscht wird nebenher. */
export function onlyHere() { db.del('everywhere'); return lists.keep([db.get('country')?.file]).catch((e) => console.warn(e)); }

// ---------------------------------------------------------------- Rezepte

/** Name, Beschreibung und Schritte der Rezepte, wenn sie nicht deutsch sein sollen. */
let foreign = null;
/** Französisch, italienisch und spanisch sind sie ganz übersetzt und stehen in einer eigenen Datei. Wer sie noch nie geladen hat und jetzt kein Internet, liest sie englisch. */
let tongue = { FR: 'fr', IT: 'it', ES: 'es' }[lang];
const abroad = () => (tongue ? text(`data/lang/recipes_${tongue}.txt`).catch(() => { tongue = undefined; return abroad(); }) : text('data/recipes_en.txt'));
/** Die englischen Texte zu jeder Kennung. Bei einer veganen oder vegetarischen Art heisst «=», dass es wie im Original ist. */
function readEnglish(lines) {
  const all = new Map();
  for (const l of lines) if (l) {
    const [key, desc, steps, name] = l.split('\t'), [of, kind] = key.split('#'), o = all.get('b:' + of), old = o?.steps ?? [];
    all.set('b:' + key, { name: food.english(!kind ? key : name !== '=' ? name : `${of} (${kind})`, false), desc: kind && desc === '=' ? o.desc : food.english(desc, false),
      steps: steps.split('/').map((s) => s.trim()).map((s) => (kind && s.startsWith('=') ? old[s.slice(1) - 1] : s)) });
  }
  return all;
}
/** Alle Rezepte und danach ihre veganen und vegetarischen Arten, [{id, of, n, name, desc, minutes, diet, cuisine, tools, sign, gives}]. gives: Was als Ganzes gemacht wird, ein Kuchen oder ein Brot, gibt so viele Stücke: {n, what}. of ist die Kennung des Gerichts, n die Stelle in der Liste, sign die Zeichnung. */
export function loadBook() {
  return book ||= Promise.all([loadFood(), text('data/recipes.txt'), text('data/variants.txt'), text('data/signs/served.txt').catch(() => ''), german ? '' : abroad()]).then(([, recipes, variants, served, other]) => {
    if (!food) throw new Error('Wörterbuch fehlt');
    if (tongue) food.setResource('lang/recipes_' + tongue, other);
    food.setResource('recipes', recipes); food.setResource('variants', variants);
    const list = food.bookList().map((l) => l.split('|')), signs = [];
    for (const l of served.split('\n')) if (l && l[0] !== '#') { const [sign, at] = l.split('|'); for (const x of at.split(' ')) { const [from, to = from] = x.split('-').map(Number); for (let i = from; i <= to; i++) signs[i] = sign; } }
    foreign = german ? null : tongue ? new Map(list.map(([id]) => { const [name, desc, ...steps] = food.recipeHere(id); return [id, { name, desc, steps }]; })) : readEnglish(other.split('\n'));
    return list.map(([id, name, desc, minutes, diet, cuisine, tools, gives], n) => { if (foreign) ({ name, desc } = foreign.get(id)); return { id, of: id.split('#')[0], n, name, desc, minutes: +minutes, diet, cuisine, tools: tools ? tools.split(',') : [], sign: signs[n], gives: gives ? { n: parseInt(gives, 10), what: gives.split(' ')[1] } : null }; });
  }).catch((e) => { book = null; throw e; });
}
/** Für wie viele die Mengen eines Rezepts sind, bei einem Kuchen wie viele Stücke es gibt; 0, wenn es niemand gesagt hat. */
export const baseOf = (r) => (r.own ? r.own.servings : r.gives?.n ?? 2);
/** So viele, wenn jemand mehr oder weniger will als n. Einen Kuchen bäckt man halb oder doppelt so gross, nicht für sieben. */
export function nextSize(r, n, more) {
  const step = !r.gives ? 1 : r.gives.n % 2 ? r.gives.n : r.gives.n / 2, to = more ? (Math.floor(n / step) + 1) * step : Math.max(1, Math.floor((n - 1) / step)) * step;
  return to < 1 || to > 2 * MOST ? n : to;
}
/** Wie viel n von einem Rezept sind: Portionen, oder die Stücke eines Kuchens. */
export function sizeText(r, n) {
  switch (r?.gives?.what) {
    case 'PIECES': return n === 1 ? T`1 Stück` : T`${n} Stück`;
    case 'LOAF': return n === 1 ? T`1 Brot` : T`${n} Brote`;
    case 'JAR': return n === 1 ? T`1 Glas` : T`${n} Gläser`;
    default: return n === 1 ? T`1 Portion` : T`${n} Portionen`;
  }
}
/** Die Schritte eines Rezepts für so viele: [{text, written: Die Mengen darin sind, wie sie im Rezept stehen}]. */
export function stepsFor(r, steps, servings) {
  const base = baseOf(r), factor = base > 0 ? servings / base : 1; let all = null;
  // iOS vor 16.4 kennt die Muster dafür nicht.
  if (factor !== 1) try { all = food.scaledSteps(steps, factor); } catch (e) { console.warn('Schritte', e); all = steps.map((s) => (/\d/.test(s) ? null : s)); }
  return steps.map((s, i) => ({ text: all?.[i] ?? s, written: !!all && all[i] == null }));
}
/** Die Kennung, unter der ein Rezept hier steht; '' heisst, es gibt es nicht. Eine unbekannte Art eines Gerichts ist das Original. */
export const bookId = (id) => food.bookId(id);
/** Wie streng eine Ernährung ist: Mit Fleisch 0, vegan 3. */
export const strict = (diet) => ['MEAT', 'FISH', 'VEGETARIAN', 'VEGAN'].indexOf(diet);
/** Jedes Gericht einmal, für jemanden, der diese Arten isst: das Original, sonst die Fassung, die ihm am nächsten kommt. */
export function dishes(all, kinds) {
  const best = new Map();
  for (const r of all) if (kinds.includes(r.diet)) { const b = best.get(r.of); if (!b || (b.id !== b.of && strict(r.diet) < strict(b.diet))) best.set(r.of, r); }
  return [...best.values()];
}
/** Welche Fassungen eines Gerichts zur Auswahl stehen, das Original zuerst. Die gezeigte r ist immer dabei. */
export const versions = (r, all, kinds) => (r.own ? [] : all.filter((x) => x.of === r.of && (x === r || kinds.includes(x.diet))).sort((a, b) => (b.id === b.of) - (a.id === a.of) || strict(a.diet) - strict(b.diet)));
const inBook = [];
/** Die Namen der Zutaten dieser Rezepte in Kleinbuchstaben, zum Suchen, je an der Stelle n des Rezepts. */
export function bookFoods(list) {
  const open = list.filter((r) => inBook[r.n] === undefined).map((r) => r.n);
  if (open.length) food.bookFoods(open).forEach((l, i) => { inBook[open[i]] = l.toLowerCase(); });
  return inBook;
}
export const allTools = () => food.applianceNames();
const names = (pantry) => pantry.map((i) => brief(i.name));
/** Für jedes dieser Rezepte, was im Vorrat ist und wie viele Hauptzutaten fehlen: [{missing, used: [Vorrat]}]. */
export const checkBook = (pantry, list) => food.bookCheck(names(pantry), list.map((r) => r.n)).map((l) => { const [missing, used] = l.split('|'); return { missing: +missing, used: used ? used.split(',').map((i) => pantry[i]) : [] }; });
export const recipeSteps = (id) => foreign?.get(id)?.steps.map((s) => (tongue ? s : food.english(s, true))) ?? food.bookSteps(id);
/** Wie ein mitgeliefertes Rezept in der gewählten Sprache heisst; '' ohne Rezeptbuch. Deutsche Namen weiss food.js selbst. */
export const bookName = (id) => foreign?.get(id)?.name ?? '';
/**
 * Zutatenliste für servings Personen: [{kind, name, food (wie sie ohne Menge heisst), amount, optional, spare, wish, state, have, there, short, buy, de, whole}].
 * optional: Danach fragt niemand beim Aussuchen, weil es die meisten zu Hause haben (Butter, Mehl) oder weil es auch ohne geht; spare: nur das zweite; wish: «nach Wunsch» gehört daneben.
 * have ist der Eintrag im Vorrat, there, wie viel da ist, wenn es mehrere sind, alles zusammen, short, wie viel davon fehlt. buy ist, was man davon einkauft ({name, text, need}), de der deutsche Name, whole der von dem, wovon es ein Teil ist.
 */
export const recipeLines = (id, pantry, servings) => food.bookLines(id, names(pantry), pantry.map((i) => i.amount), servings).map(({ at, ...l }) => ({ ...l, have: pantry[at] ?? null }));
/** Wovon diese Rezepte für people Personen zu wenig finden (0: für so viele, wie im Rezept stehen), je Rezept ['3 Eier']. Das dauert, darum nur für solche fragen, die man fast kochen kann. */
export const bookShort = (pantry, list, people) => (list.length ? food.bookShort(names(pantry), pantry.map((i) => i.amount), list.map((r) => r.n), people) : []);
/** Was von einer Menge übrig bleibt: '' heisst nichts, '?' heisst, dass niemand weiss, wie viel, null, dass es sich nicht vergleichen lässt. */
export const amountLeft = (name, have, used) => ask('amountLeft', null, name, have, used) ?? null;

// ---------------------------------------------------------------- Frische, Ernährung, eigene Rezepte, Kassenzettel

/** Was bald weg muss, das Dringendste zuerst: [{item, left, guess, life}]. */
export function useSoon(pantry) {
  const due = ask('useSoon', null, names(pantry), ...['expires', 'place', 'opened', 'since', 'good'].map((k) => pantry.map((i) => i[k] ?? '')));
  if (due) return due.map((l) => { const [n, left, guess, life] = l.split('|'); return { item: pantry[n], left: +left, guess: guess === '1', life: +life }; });
  return pantry.map((item) => ({ item, left: daysLeft(item.expires) ?? 99, guess: false, life: 0 })).filter((x) => x.left <= 3).sort((a, b) => a.left - b.left);
}
export const stillGood = (i) => ask('stillGood', isoDay(), i.name, i.place ?? '');
/** Offen, aber das ändert nichts an der Haltbarkeit (Reis, Gewürze). */
export const NO_LIMIT = '9999-12-31';
export const openUntil = (name, place = '') => ask('openUntil', NO_LIMIT, name, place);
export const openedIn = (t) => ask('openedIn', [], t);
/** Ein Satz auf Schweizerdeutsch, soweit die Wörter bekannt sind auf Hochdeutsch: «Mir hei no Milch», «wir haben noch Milch». Alles andere bleibt, wie es ist. */
export const plainDialect = (t) => ask('plainDialect', t, t);
/** Ob eine Zutat zu einer Ernährung passt. */
export const fits = (name, diet) => ask('fitsDiet', true, name, diet);
/** Ein eigenes Rezept so, wie die Liste der mitgelieferten Rezepte aussieht. */
export function ownRecipe(r) { return { id: 'm:' + r.id, name: r.name, desc: '', minutes: r.minutes, diet: ask('dietOf', 'MEAT', [...r.ingredients, r.name]), cuisine: '', tools: [], own: r }; }
/** Dasselbe für eigene Rezepte. basic: Salz, Pfeffer, Öl oder Wasser steht nicht im Vorrat; das hat jede Küche, und kaum jemand schreibt es auf, also fehlt es nicht. */
export function ownLines(r, pantry, servings) {
  const rows = food.ownLines(r.ingredients, r.servings > 0 ? servings / r.servings : 1, names(pantry), pantry.map((i) => i.amount));
  return rows.map(({ at, ...l }) => ({ kind: 'M', food: l.name, optional: l.basic, spare: false, wish: false, de: '', whole: '', ...l, have: pantry[at] ?? null }));
}
/** Wie viele Tage Reste eines Rezepts im Kühlschrank halten: mit Reis weniger. */
export const leftoverDays = (r) => ask('leftoverDays', 1, r.id, r.own ? [...r.own.ingredients.map((l) => parseAmount(l).name), r.name] : []);

// ---------------------------------------------------------------- Einkaufen

/** Was man für eine Zeile wie «2 EL Butter» einkauft: {name, text, need}. Eine Menge steht im Text nur, wenn man sie so kaufen kann; need ist, wie viel es davon braucht. */
export const buyLine = (line) => ask('buyLine', null, line) ?? { name: line, text: line, need: '' };
/** Eine Zahl mit Punkt oder Komma, wie es die Sprache schreibt. Nur für Mengen, die ausgerechnet sind. */
export const decimal = (number) => ask('decimal', number, number);
/** «1 Zwiebel», aber «2 Zwiebeln»: ein Name, wie er nach einer Menge heisst. */
export const namedFor = (name, amount) => ask('namedFor', name, name, amount);
/** Ob ein Eintrag auf der Liste diese Zutat ist, auch «Zwiebeln» für «Zwiebel». */
export const sameBuy = (a, b) => alike(a, b) || ask('sameBuy', false, a, b);
/** Wasser aus dem Hahn kauft niemand. */
export const fromTheTap = (name) => ask('fromTheTap', false, name);
/** Die Regale im Laden, in der Reihenfolge, in der man daran vorbeikommt (wie Aisles.kt): [Kennung, Name]. */
export const AISLES = [['FRESH', T`Obst & Gemüse`], ['BREAD', T`Brot & Backwaren`], ['CHILLED', T`Milch, Eier & Kühlregal`], ['MEAT', T`Fleisch & Fisch`], ['DRY', T`Haltbares`], ['FROZEN', T`Tiefgekühltes`], ['DRINKS', T`Getränke`], ['HOUSEHOLD', T`Haushalt & Drogerie`], ['OTHER', T`Anderes`]];
const shelved = memory('aisles');
/** Das Regal eines Eintrags, wenn es schon einmal gesucht wurde, sonst null. */
export const knownAisle = (entry) => { const a = shelved.get(keyOf(entry)); return AISLES.some(([k]) => k === a) ? a : null; };
/** Sucht das Regal. Ohne Wörterbuch gibt es noch keine Antwort. */
export function findAisle(entry) {
  if (!food) return null;
  const found = knownAisle(entry) ?? ask('aisle', 'OTHER', brief(entry)); shelved.set(keyOf(entry), found);
  return found;
}

/** Gleich für jede Schreibweise derselben Sache: «2 l Milch» und «Milch». */
export const buyKey = (entry) => ask('buyKey', parseAmount(entry).name.toLowerCase(), brief(entry));
const drawn = memory('signs');
/** Die Zeichnung (signs.js) zu einem Eintrag, '' für keine. undefined: Danach hat noch niemand gesucht (knownSign), oder das Wörterbuch fehlt noch (signOf). */
export const knownSign = (entry) => drawn.get(keyOf(entry));
export function signOf(entry) {
  let id = knownSign(entry); if (id === undefined && food) drawn.set(keyOf(entry), id = ask('signOf', '', brief(entry)));
  return id;
}
const servedKey = (name, id) => (id.startsWith('b:') ? id : 'n:' + keyOf(name));
/** Dasselbe für ein fertiges Gericht, wie immer jemand es nennt; ein mitgeliefertes Rezept (id «b:…») hat in jeder Sprache dieselbe. */
export const knownDishSign = (name, id = '') => drawn.get(servedKey(name, id));
export function dishSign(name, id = '') {
  let sign = knownDishSign(name, id); if (sign === undefined && food) drawn.set(servedKey(name, id), sign = ask('dishSign', 'plate', brief(name), id));
  return sign;
}
/** Alle Zeichnungen für Gerichte, in der Reihenfolge zum Auswählen. */
export const dishSigns = () => ask('dishSigns', ['plate']);
/** Was die Regale im Laden haben und zu dieser Ernährung passt, zum Stöbern: [[Kennung des Regals, Name, …], …]. */
export const shopShelves = (eats) => ask('shopShelves', [], eats).map(([id, name, sign, n, ...all]) => ({ id, name, sign, few: all.slice(0, +n), rest: all.slice(+n) }));
/** Womit man im Laden rechnet, zum Antippen: ein oder zwei Kilo Mehl, sechs oder zehn Eier. */
export const usualAmounts = (name) => ask('usualAmounts', ['1', '2', '3', '4'], brief(name));
/** «milch» heisst «Milch» und «creme fraiche» «Crème fraîche», «iPad-Hülle» bleibt. */
export const written = (t) => ask('writtenRight', t, t);
export const openShelves = () => { ask('openShelves'); };
const ALSO = new RegExp(`\\s(?:${AND})\\s`, 'i');
/** Was so beginnt oder so etwas enthält, ist gesagt und nicht nur aufgezählt. «Thunfisch im eigenen Saft» ist es nicht. */
const TOLD = /(^|[\s,.])(ich|wir|mir|hab|habe|haben|hat|händ|ist|sind|isch|noch|leer|fehlt|fehlen|brauche|brauchen|bruche|kaufen|kein|keine|keinen|es gibt)(?=$|[\s,.])/i;
const TOLD_ENGLISH = /(^|[\s,.])(i|we|have|has|is|are|there|still|need|needs|buy|gone|missing|finished|used|bought|want)(?=$|[\s,.])/i;
const isTold = (t) => (german ? TOLD.test(t) : TOLD_ENGLISH.test(ask('spoken', t, t))) || ask('speaks', false, t) || ask('saidBought', false, t) || unnoted(t) !== t || !!askedFor(t);
/** «Ein paar Äpfel» sind nicht einer. */
const VAGUE = /^\S+\s(?:paar|bisschen|bisserl|bitz\S*|wenig|chli|peu|paire|po|po['’]|poco|paio|par|poquito|pizca)\s/i;
/** Mengen in Worten, wie sie die Tastatur beim Diktieren schreibt: «Zwei Liter Milch» ist «2 l Milch». Der Name bleibt, wie er dasteht. */
function inDigits(thing) {
  const words = thing.split(/\s+/); if (words.length < 2 || /\d/.test(thing) || VAGUE.test(thing)) return thing;
  let k = 0, amount = '';
  for (let i = 1; i < words.length; i++) { const a = ask('inDigits', '', words.slice(0, i).join(' ')); if (a && a !== amount) { amount = a; k = i; } }
  // Andere Sprachen kennen Packungen nur in der Mehrzahl. Dort bleibt stehen, was jemand schrieb, und nur die Zahl wird eine.
  if (!german && !/^[\d.,]+(?: (?:g|kg|ml|cl|dl|l))?$/.test(amount)) { amount = ask('inDigits', '', words[0]); k = 1; }
  return /\d/.test(amount) ? `${amount} ${words.slice(k).join(' ')}` : thing;
}
/** Der Punkt am Ende eines diktierten Satzes, aber nicht der von «2 Pck.». */
const ended = (t) => (/(^|\s)(stk|st|pck|pkg|pk|fl|ds|btl|bd|gr|kg|g|ml|cl|dl|l|ca)\.$/i.test(t) ? t : t.replace(/[\s.!?…]+$/, ''));
/** Was im Feld der Einkaufsliste steht, Sache um Sache: {things: ['2 l Milch', …], told, whole}. told: Es ist ein Satz wie «Wir brauchen noch Milch». whole: «Mac und Cheese» am Stück, falls es doch eines ist. */
export function shoppingThings(text) {
  const t = ended(text.trim());
  if (!food) return { told: false, things: t.split(BETWEEN).map((p) => p.trim()).filter(Boolean), whole: '' };
  const to = aimed(t, true);
  if (to.text !== t || to.off.length || to.home.length || isTold(t)) return { told: true, things: (to.text.trim() ? understandShopping(to.text).buy : []).map(({ name, amount }) => `${amount} ${name}`.trim()), whole: '' };
  const known = (p) => ask('aisle', 'OTHER', p) !== 'OTHER', things = []; let whole = '';
  for (const one of ask('severalThings', [t], t).filter((p, i, all) => all.length === 1 || !REPLY.test(p))) {
    const parts = one.split(ALSO).map((p) => p.trim()).filter(Boolean), last = parts.at(-1);
    if (parts.length > 1 && parts.slice(0, -1).every(known) && (known(last) || ask('foundWhileTyping', [], last, [], 'MEAT').length > 1)) { things.push(...parts); whole = one; } else things.push(one);
  }
  return { told: false, things: things.map(inDigits), whole };
}
/** Eine kopierte Liste, Zeile für Zeile. Sie ist auch unter «Einkaufsliste:» kein Satz, und was niemand kennt, bleibt darauf stehen. */
export const pastedThings = (text) => (food ? ask('severalThings', [text], text) : [text]).flatMap((line) => {
  const { told, things } = shoppingThings(line);
  return things.length || !told ? things : aimed(line, true).text.trim() ? [line] : [];
});
/** Was in Frage kommt, während jemand tippt: [[Eintrag, was sonst noch im Feld stand], …], zuerst das Getippte selbst. past: was hier zuletzt gekauft wurde, das Neuste zuerst. */
export const foundWhileTyping = (things, past, eats) => ask('foundWhileTyping', things.map((t, i) => [t, things.filter((_, n) => n !== i).join(', ')]), ask('oneAfterAnother', things.join(', '), things), past, eats);

// ---------------------------------------------------------------- Kochmodus

let cookFiles = null;
/** Die Tabellen für Garzeiten und Ersatz. */
const loadCook = () => (cookFiles ||= Promise.all([loadFood(), ...['times', 'swaps'].map((n) => text(`data/cook/${n}.txt`))]).then(([, ...files]) => {
  ['times', 'swaps'].forEach((n, i) => food.setResource('cook/' + n, files[i]));
}).catch((e) => { cookFiles = null; throw e; }));
/** Ein iPhone vor iOS 16.4 kennt die Muster dafür nicht. Dann fehlen diese Werkzeuge, alles andere geht. */
const helped = async (what, ...about) => { try { await loadCook(); return food[what](...about).map((l) => l.split('|')); } catch (e) { console.warn(what, e); return []; } };
/** Garzeiten für eine Ernährung: [{kind (E, V, G, M oder F), from, to, name}]. Bei M und F sind es Grad, sonst Minuten. */
export const cookTimes = async (diet) => (await helped('cookTimes', diet)).map(([kind, from, to, name]) => ({ kind, from: +from, to: +to, name }));
/** Was Löffel und Deziliter wiegen, in Gramm: [{tsp, tbsp, dl, name}]. */
export const cookWeights = async () => (await helped('cookWeights')).map(([tsp, tbsp, dl, name]) => ({ tsp: +tsp, tbsp: +tbsp, dl: +dl, name }));
/** Zutaten, für die es Ersatz gibt: [{de, name}]. */
export const swapNames = async () => (await helped('swapNames')).map(([de, name]) => ({ de, name }));
/** Der Ersatz für eine Zutat, zuerst was da ist: [{have, text}]. */
export const swapsFor = async (de, diet, pantry, whole = '') => (await helped('swapsFor', de, diet, names(pantry), whole)).map(([have, text]) => ({ have: have === '1', text }));
const plans = new Map();
/**
 * Was der Kochmodus zu einem Rezept wissen muss, für servings Personen (wie CookPlan):
 * {steps: [{text, written (die Mengen darin sind nicht umgerechnet), minutes (übliche Dauer), times: [{seconds, said, reminders: [{after, last, said}]}], foods: [{name, amount, shared}]}], oven: {step, celsius, written} oder null, waits: [{step, seconds, night}]}.
 */
export function cookPlan(r, steps, servings) {
  const base = baseOf(r), factor = base > 0 ? servings / base : 1, key = JSON.stringify([r.id, factor, steps, r.own?.ingredients]);
  if (plans.has(key)) return plans.get(key);
  const plan = { steps: [], oven: null, waits: [] };
  let rows;
  try { rows = food.cookPlan(r.id, steps, r.own?.ingredients ?? [], factor); } catch (e) {
    // iOS vor 16.4: die Schritte, wie sie im Rezept stehen.
    console.warn('Kochplan', e); rows = steps.map((s) => ['S', s, factor !== 1 && /\d/.test(s) ? 1 : 0, ''].join('\u0001'));
  }
  for (const row of rows) {
    const [kind, a, b, c] = row.split('\u0001'), step = plan.steps.at(-1);
    if (kind === 'S') plan.steps.push({ text: a, written: b === '1', minutes: c ? +c : null, times: [], foods: [] });
    else if (kind === 'T') step.times.push({ seconds: +a, said: b, reminders: [] });
    else if (kind === 'R') step.times.at(-1).reminders.push({ after: +a, said: b, last: +c });
    else if (kind === 'F') step.foods.push({ name: a, amount: b, shared: c === '1' });
    else if (kind === 'O') plan.oven = { step: +a, celsius: +b, written: c === '1' };
    else if (kind === 'W') plan.waits.push({ step: +a, seconds: b ? +b : null, night: c === '1' });
  }
  if (plans.size > 20) plans.clear();
  plans.set(key, plan);
  return plan;
}
/** Eine Menge, wie man sie zum Umrechnen tippt («1 1/2», «1½», «1,5»), sonst null. */
export const helpAmount = (t) => ask('helpAmount', null, t) ?? null;
/** So viele Löffel, wie man sie misst: in Teilen, und bei vielen nur ganze. */
export const helpSpoons = (n) => ask('helpSpoons', String(Math.round(n)), n);
/** Ein Text zum Vorlesen: «2 EL» heisst «2 Esslöffel». */
export const aloud = (t, language) => ask('aloud', t, t, language);
/** Wofür eine Ausgabe war, nach den Wörtern der App: FOOD, HOUSEHOLD, LIVING oder OTHER. */
/** Rezepte aus Beiträgen, nach den Regeln der App. read: {name, minutes, servings, vegan, ingredients, steps, cut, without} oder null. pictures: {text, doubts}. */
export const post = { ready: () => !!food, read: (t) => food.recipeIn(t) ?? null, link: (t) => food.linkIn(t), words: (t) => food.withoutLinks(t), host: (l) => food.hostOf(l), pictures: (texts, spots, heights) => food.textOnPictures(texts, spots, heights) };
export const spendArea = (title) => (food ? food.spendArea(title) : 'OTHER');
/** Was auf dem Kassenzettel steht, aus den Textstücken eines Fotos: {items: [{name, amount, food, cents: was es gekostet hat, cut: so viel Rabatt ist darin schon abgezogen, off: so viel ist dazu gedruckt}], bill: {total, extra, shop}, days: an diesen Tagen kann es gewesen sein, wie «2026-12-25»}. reading sagt, aus welcher Lesung ein Stück kommt. */
export function readReceipt(pieces) {
  const rows = food.receiptRows(pieces.map((p) => p.text), pieces.flatMap((p) => [p.x, p.y, p.height, p.angle, p.width]), pieces.map((p) => p.reading || 0));
  const { lines, cuts, offs, ...bill } = food.receiptMoney(rows);
  return { items: food.readReceiptLines(rows).map((l, i) => { const [name, amount, known, bare] = l.split('|'); return { name, amount, food: known === '1', bare: bare === '1', cents: lines[i] ?? 0, cut: cuts[i] ?? 0, off: offs[i] ?? 0 }; }), bill, days: food.receiptDays(rows) };
}
