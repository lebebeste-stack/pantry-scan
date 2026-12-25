// Die Anleitung: das Wichtigste auf wenigen Seiten. Sie kommt beim ersten Start und nach jedem Update mit etwas Neuem,
// lässt sich beide Male überspringen und steht jederzeit in den Einstellungen (wie Guide.kt).
import { $, el, icon } from './dom.js';
import { db } from './core.js';
import { t as T } from './i18n.js';
import { speed, move } from './motion.js';
import { picture } from './pictures.js';

/** Was jede Version Neues brachte, die neueste zuerst: [Version, [[Symbol, Titel, Text], …]]. Jedes Update bekommt einen Eintrag. */
export const NEWS = [
  ['1.13', [
    ['cook', T`Neuer Kochmodus`, T`Timer nur bei Schritten, die Zeit brauchen, Mengen für eure Personenzahl, Ersatz für fehlende Zutaten. Auf Wunsch liest die App vor. Die Timer klingeln, solange sie offen ist.`],
    ['addcart', T`Bessere Einkaufsliste`, T`Sie ist sortiert wie der Laden. Und im Rezept setzt der Einkaufswagen neben jeder Zutat sie direkt darauf, nur mit Mengen, die man so kaufen kann.`],
    ['star', T`Sterne und Notizen`, T`Gib einem Gericht bis zu fünf Sterne und notier dir, was du das nächste Mal anders machst. Beides bleibt auf diesem Gerät.`],
    ['mic', T`Hört genauer hin`, T`Beim Diktieren zählt nur, was du über deinen Vorrat oder den Einkauf sagst, nicht jedes Gespräch. Neu kennt die App auch Tee, Wein und Kuchen.`],
    ['undo', T`Nichts geht mehr verloren`, T`Gelöschte Einkäufe, geplante Gerichte und eigene Rezepte holst du mit «Rückgängig» zurück. Was du in ein Formular schreibst, bleibt, auch wenn du danebentippst.`],
    ['shield', T`Besser geschützt`, T`Was andere im Haushalt eintragen, kann die App nicht mehr stören.`]]],
  ['1.12', [
    ['palette', T`Farbe und Kontrast`, T`Hell oder dunkel, sieben Farben und drei Stufen Kontrast: in den Einstellungen unter «App», «Darstellung». Mit «Stärker» hat jeder Knopf einen deutlichen Rand.`],
    ['book', T`Schnelleres Rezeptbuch`, T`Das Rezeptbuch öffnet etwa doppelt so schnell wie bisher.`]]],
  ['1.11', [
    ['name', T`Neuer Name`, T`Pantry Scan heisst jetzt «Virtuelle Küche». Diese Anleitung findest du jederzeit in den Einstellungen unter «App».`],
    ['cook', T`Fast alles auch vegan`, T`1518 der 1562 Gerichte gibt es jetzt auch vegan, doppelt so viele wie bisher. Im Rezept wählst du zwischen Original, Vegetarisch und Vegan.`],
    ['swipe', T`Wischen und löschen`, T`In «Kochen» wischst du zwischen den drei Seiten. Im Vorrat tippst du etwas lange an, um es zu löschen.`],
    ['receipt', T`Kassenzettel besser gelesen`, T`Auch blasse, dunkle, schräge und zerknitterte Zettel. Das geht ganz ohne Internet.`],
    ['barcode', T`Barcodes aller Länder`, T`Praktisch auf Reisen und für importierte Produkte. Du lädst sie einmal in den Einstellungen unter «App».`],
    ['mic', T`Mit Pausen diktieren`, T`Erst «Rüebli und Tomaten», danach «2 und 3»: Die App weiss, was zusammengehört.`]]],
  ['1.10', [['box', T`Reste speichern`, T`Nach dem Kochen hält die App fest, was übrig ist und bis wann du es essen solltest.`]]],
  ['1.9', [['languages', T`Neue Sprachen`, T`Die App gibt es jetzt auch auf Französisch, Italienisch und Spanisch.`]]],
];
export const VERSION = NEWS[0][0];
const rank = (v) => { const [a, b = 0, c = 0] = v.split('.').map(Number); return a * 1e6 + b * 1e3 + c; };
/** Höchstens so viel Neues auf einmal. */
const MOST = 6;
export const newsSince = (seen) => { const l = NEWS.filter(([v]) => rank(v) > rank(seen)); return (l.length ? l : NEWS.slice(0, 1)).flatMap(([, n]) => n).slice(0, MOST); };

const PAGES = {
  welcome: () => ({ art: 'logo', title: T`Willkommen in deiner virtuellen Küche`, text: T`Die App merkt sich, was ihr zu Hause habt, schlägt passende Rezepte vor und schreibt die Einkaufsliste mit. Wähle zuerst Sprache und Land.` }),
  you: () => ({ title: T`So esst ihr`, text: T`Danach richten sich Rezepte und Mengen. Du kannst alles später in den Einstellungen ändern.` }),
  news: () => ({ art: 'logo', title: T`Das ist neu`, text: T`Version ${VERSION}`, points: newsSince(db.get('guide', '0')) }),
  record: () => ({ art: 'record', title: T`Erfassen, was da ist`, text: T`Nimm einfach, was gerade am schnellsten geht.`, points: [
    ['camera', T`Kamera`, T`Tippe unter «Vorrat» auf die Kamera und halte Barcodes davor. Auch Loses wie Gemüse erkennt sie.`],
    ['mic', T`Diktieren`, T`Tippe ins Feld, dann auf das Mikrofon der Tastatur, und sag «3 Tomaten und ein Liter Milch».`],
    ['receipt', T`Kassenzettel`, T`Unter «Einkaufen» fotografieren, und der ganze Einkauf ist erfasst.`],
    ['edit', T`Eintippen`, T`Schreib oben auf der Seite «Vorrat», was da ist, gern auch mehreres auf einmal.`]] }),
  load: () => ({ title: T`Einmal laden, mehr erkennen`, text: T`Barcodes liest die App sofort. Mit zwei Downloads liest sie auch Kassenzettel und erkennt lose Lebensmittel, beides ohne Internet und nur auf deinem Gerät.`,
    note: T`Du kannst weiterlesen, während die App lädt. Sonst fragt sie dich beim ersten Mal.` }),
  pantry: () => ({ art: 'pantry', title: T`Der Vorrat auf einen Blick`, points: [
    ['pantry', T`Sortiert nach Ort`, T`Kühlschrank, Tiefkühler, Vorratsschrank. Tippe eine Zutat an, um Menge, Ort oder Datum zu ändern.`],
    ['clock', T`Bald aufbrauchen`, T`Was zuerst weg muss, steht zuoberst, mit passenden Rezepten.`],
    ['box', T`Reste`, T`Nach dem Kochen sagst du, was übrig ist. Die App weiss, bis wann du es essen solltest.`]] }),
  cook: () => ({ art: 'cook', title: T`Kochen mit dem, was da ist`, points: [
    ['cook', T`Passende Rezepte`, T`«Kochen» zeigt zuerst Gerichte, für die alles da ist. Im Rezeptbuch warten über 1500 Rezepte.`],
    ['group', T`Mengen für alle`, T`Wähle, für wie viele du kochst. Was fehlt, kommt mit einem Tipp auf die Einkaufsliste.`],
    ['timer', T`Schritt für Schritt`, T`Mit Timern, wo sie nützen, und auf Wunsch liest die App vor.`],
    ['edit', T`Eigene Rezepte`, T`Schreib sie selbst auf, dann hat sie der ganze Haushalt.`]] }),
  shop: () => ({ art: 'shop', title: T`Einkaufen und planen`, points: [
    ['cart', T`Mit einem Tipp auf die Liste`, T`Der Einkaufswagen neben einer Zutat setzt sie auf die Einkaufsliste.`],
    ['pantry', T`Vom Laden in den Vorrat`, T`Im Laden abhaken, zu Hause alles auf einmal in den Vorrat legen.`],
    ['renew', T`Immer da haben`, T`Was nie ausgehen soll, kommt von selbst auf die Liste.`],
    ['week', T`Wochenplan`, T`Gerichte für jeden Tag, auch mit Gästen.`]] }),
  together: () => ({ art: 'together', title: T`Zusammen im Haushalt`, points: [
    ['group', T`Haushalt teilen`, T`Tippe oben auf den Namen des Haushalts und lade jemanden ein. Alle sehen denselben Vorrat, dieselbe Liste und denselben Wochenplan.`],
    ['lock', T`Nur für euch`, T`Geteiltes ist verschlüsselt. Lesen können es nur die Personen, die du einlädst.`],
    ['offline', T`Auch ohne Internet`, T`Die App funktioniert überall. Geteiltes gleicht sie ab, sobald du wieder online bist.`]],
    note: T`Diese Anleitung findest du jederzeit in den Einstellungen unter «App».` }),
};
const BASICS = ['pantry', 'cook', 'shop', 'together'];
/** Warum die Anleitung offen ist: der allererste Start, der erste nach einem Update, oder jemand hat sie in den Einstellungen geöffnet. */
export const pagesFor = (why) => ({ FIRST: ['welcome', 'you', 'record', 'load', ...BASICS], UPDATE: ['news', 'record', ...BASICS], AGAIN: ['record', ...BASICS, 'news'] })[why];

/** Ob sie beim Start von selbst kommt. Versionen vor 1.11 hatten keine Anleitung und haben nichts hinterlassen. */
export const due = () => (db.get('first') ? 'FIRST' : rank(VERSION) > rank(db.get('guide', '0')) ? 'UPDATE' : null);

let end = null;
export const guideOpen = () => !!end;
/** Jemand kommt wegen etwas anderem, zum Beispiel mit einer Einladung: Die Anleitung macht Platz und kommt beim nächsten Start wieder. */
export const guideAside = () => end?.(false);

/** Öffnet die Anleitung. extra: was auf einer Seite zu wählen oder zu laden ist, je Name; closed(übersprungen) kommt danach. */
export function openGuide(why, { extra = {}, without = [], closed = () => {} } = {}) {
  end?.(false);
  const dialog = $('guide'), names = pagesFor(why).filter((n) => !without.includes(n)), last = names.length - 1;
  let at = -1, target = null, quiet = 0;
  const pages = names.map((n) => {
    const p = PAGES[n](), art = p.art && picture(p.art), title = el('h2', { tabIndex: -1 }, p.title);
    return { art, title, view: el(art ? 'section.page.drawn' : 'section.page', {}, art?.view, el('.words', {}, title, p.text && el('p.soft', {}, p.text),
      (p.points ?? []).map(([sym, name, text]) => el('.point', {}, el('i', {}, icon(sym)), el('div', {}, el('b', {}, name), el('p.soft', {}, text)))), extra[n]?.(), p.note && el('p.soft.small', {}, p.note))) };
  });
  const strip = el('.strip', {}, pages.map((p) => p.view)), bars = names.map(() => el('i')), where = el('.bars', { role: 'img' }, bars), told = el('span.unseen', { role: 'status' });
  const skip = el('button.btn.text', { onclick: () => end?.(true, true) }, T`Überspringen`), cross = el('button.icon', { 'aria-label': T`Schliessen`, onclick: () => end?.(true, true) }, icon('close'));
  const back = el('button.btn.line', { onclick: () => go(at - 1) }, icon('back'), el('span', {}, T`Zurück`)), word = el('span'), arrow = icon('next');
  const next = el('button.btn', { onclick: () => (at < last ? go(at + 1) : Date.now() > quiet && end?.(true)) }, word, arrow);
  const show = (i) => {
    if (i === at) return;
    pages[at]?.art?.rest(); at = i;
    bars.forEach((b, n) => b.classList.toggle('on', n <= i)); where.setAttribute('aria-label', T`Seite ${i + 1} von ${names.length}`);
    pages.forEach((p, n) => { p.view.inert = n !== i; });
    told.textContent = `${T`Seite ${i + 1} von ${names.length}`}: ${pages[i].title.textContent}`;
    // Der Knopf unter dem Finger bleibt stehen, auch wenn der andere verschwindet.
    if (document.activeElement === back && !i) next.focus();
    back.hidden = !i; arrow.toggleAttribute('hidden', i === last); skip.hidden = why === 'AGAIN' || i === last; cross.hidden = why !== 'AGAIN';
    word.textContent = i < last ? T`Weiter` : why === 'FIRST' ? T`Los geht’s` : T`Fertig`;
    pages[i].art?.play();
  };
  const place = () => strip.scrollTo({ left: at * strip.clientWidth, behavior: 'instant' });
  /** Blättert. Hastiges Tippen zählt einmal, sonst überspringt jemand aus Versehen eine Seite. */
  const go = (i) => {
    if (Date.now() < quiet || i < 0 || i > last) return;
    quiet = Date.now() + 350; pages[i].view.scrollTop = 0; target = i;
    show(i); strip.scrollTo({ left: i * strip.clientWidth, behavior: speed()[2] ? 'smooth' : 'instant' });
  };
  strip.addEventListener('scroll', () => {
    const w = strip.clientWidth; if (!w) return;
    if (target !== null) { if (Math.abs(strip.scrollLeft - target * w) < 2) target = null; return; }
    show(Math.min(last, Math.max(0, Math.round(strip.scrollLeft / w))));
  });
  for (const e of ['touchstart', 'wheel']) strip.addEventListener(e, () => { target = null; }, { passive: true });
  const size = new ResizeObserver(place);
  const done = (seen, skipped = false) => {
    if (end !== done) return;
    end = null; size.disconnect(); pages.forEach((p) => p.art?.stop());
    if (seen) { db.set('guide', VERSION); db.del('first'); }
    if (dialog.open) dialog.close();
    dialog.replaceChildren(); if (seen) closed(skipped);
  };
  end = done;
  // Esc oder die Zurück-Taste: eine Seite zurück, von der ersten hinaus. Beim allerersten Start führt dort nichts hinaus ausser «Überspringen».
  dialog.oncancel = (e) => { if (e.target !== dialog) return; if (at > 0) { e.preventDefault(); go(at - 1); } else if (why === 'FIRST') e.preventDefault(); };
  // Der Browser meldet das Schliessen verspätet; da kann schon die nächste Anleitung offen sein.
  dialog.onclose = () => { if (!dialog.open) done(true, true); };
  dialog.setAttribute('aria-label', T`Anleitung`);
  dialog.replaceChildren(el('.guide-top', {}, where, skip, cross), told, strip, el('.guide-bottom', {}, back, next));
  if (!dialog.open) dialog.showModal();
  move(dialog, [{ opacity: 0 }, { opacity: 1 }], 200);
  show(0); size.observe(strip); pages[0].title.focus({ preventScroll: true });
}
