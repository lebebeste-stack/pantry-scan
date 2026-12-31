// Die Anleitung: das Wichtigste auf wenigen Seiten. Sie kommt beim ersten Start und nach jedem Update mit etwas Neuem,
// lässt sich beide Male überspringen und steht jederzeit in den Einstellungen (wie Guide.kt).
import { $, el, icon } from './dom.js';
import { db } from './core.js';
import { t as T, lang } from './i18n.js';
import { uses } from './features.js';
import { speed, move } from './motion.js';
import { picture } from './pictures.js';

/** Was jede Version Neues brachte, die neueste zuerst: [Version, [[Symbol, Titel, Text], …]]. Jedes Update bekommt einen Eintrag. */
export const NEWS = [
  ['1.19', [
    ['bell', T`Benachrichtigungen`, T`In einem geteilten Haushalt kann dieses Gerät Einladungen, Antworten und Änderungen melden, auch wenn die Seite zu ist. Du schaltest es in den Einstellungen ein. Verschickt werden sie von den Android-Geräten im Haushalt. Auf iPhones ist das noch nicht erprobt.`]]],
  ['1.18', [
    ['chat', T`Was soll ich kochen?`, T`In einem geteilten Haushalt kannst du die anderen fragen: Tippe im Wochenplan auf eine leere Mahlzeit und dann auf «Vorschläge holen». Die anderen schlagen ein Rezept vor oder schreiben, was sie gern hätten, und du wählst aus.`]]],
  ['1.17', [
    ['purse', T`Haushaltskasse`, T`Sammle die Preise vom Kassenzettel, teile die Kosten auf und sieh, wer wem etwas schuldet. Du findest sie unter Einkaufen.`],
    ['book', T`Rezepte aus Social Media`, T`Füge unter «Meine Rezepte» den Text oder Screenshots eines Beitrags ein. Du siehst das Rezept, bevor es gespeichert wird.`],
    ['person', T`Dein Avatar`, T`Stell dir eine gezeichnete Figur zusammen, farbig, schwarzweiss oder wie mit Kreide. In geteilten Haushalten sehen dich die anderen so.`],
    ['gear', T`Einfachere Einstellungen`, T`Vorne steht nur das Wichtigste, alles andere findest du unter «Erweiterte Optionen».`],
    ['receipt', T`Kassenzettel genauer gelesen`, T`Bei Kassenzetteln von Migros, Coop, Denner, Lidl und Aldi erkennt die App Namen, Mengen, Preise und Aktionen besser.`]]],
  ['1.16.1', [
    ['clock', T`Wer kocht, und ab wann?`, T`In einem geteilten Haushalt steht im Wochenplan bei jedem geplanten Essen, wer kocht. Kochst du, siehst du auch, ab wann. Tippe darauf, um die Person oder die Essenszeit zu ändern.`],
    ['group', T`Zusagen auf einen Blick`, T`Ein Zeichen bei jeder Person zeigt, ob sie dabei ist. Bist du es nicht, steht das Essen blasser da.`]]],
  ['1.16', [
    ['check', T`Aufgeräumt`, T`Das Zahnrad oben öffnet die Einstellungen: Karten zum Aufklappen, die gleich zeigen, was gewählt ist. Unter «Vorrat» steht, was du kochen kannst, und in der Woche braucht ein freier Tag nur noch eine Zeile.`],
    ['group', T`Einladen und mitbestimmen`, T`Lade Personen mit Namen in deinen Haushalt ein, per SMS oder direkt in der App, oder nur einzelne zu einem Essen. Sie sagen zu oder ab. Neu gibt es Admins: Sie können Personen entfernen und ihre Rechte weitergeben.`],
    ['basket', T`Produkte zu jeder Zutat`, T`Halte eine Kachel auf der Einkaufsliste gedrückt und tippe auf «Produkte». Du siehst, welche es davon gibt, und kannst eines auswählen. Vorerst nur mit Produkten aus der Schweiz.`],
    ['book', T`Ausgewogenere Rezepte`, T`Viele Gerichte haben jetzt mehr Protein, zum Beispiel mit Linsen, Bohnen, Tofu oder Tempeh. Klassiker wie Zopf, Rüeblitorte und Älplermagronen sind mit bewährten Rezepten verglichen.`]]],
  ['1.15', [
    ['palette', T`Zeichnungen und Animationen`, T`Zutaten und Gerichte sind farbig gezeichnet, Lebensmittel fliegen an ihren Platz, und leere Seiten begrüssen dich mit einer kleinen Figur. Tipp sie an! Ist dir die Bewegung zu viel, schaltest du sie in den Einstellungen unter «Erweiterte Optionen» aus.`],
    ['book', T`Rezepte und Zutaten durchgesehen`, T`Jedes Rezept sagt genau, was du brauchst und wie viel, und die Schritte passen dazu. Jede Zutat hat einen klaren Namen, das richtige Regal und eine passende Haltbarkeit. Neu dabei sind zum Beispiel Butterzopf, Tempeh und viele Öle. Was du eingetragen hast, bleibt.`],
    ['grid', T`Mehr zum Stöbern`, T`Unter der Einkaufsliste stehen jetzt 16 Regale mit über 500 neuen Zutaten. Zuerst siehst du das Übliche, den Rest mit «Mehr zeigen».`],
    ['basket', T`Gekauftes bleibt gekauft`, T`Kommen Gäste dazu oder plant jemand um, bleibt abgehakt, was du schon gekauft hast, auch wenn du im Laden keinen Empfang hattest. Auf die Liste kommt nur, was noch fehlt.`],
    ['group', T`Haushalte auf einen Blick`, T`Hast du mehrere Haushalte, hat jeder eine eigene Farbe und ein Symbol. Ändern kannst du sie unter «Haushalte» bei den drei Punkten.`],
    ['check', T`Kleine Korrekturen`, T`Änderst du in einem Rezept die Portionen, rechnen auch die Schritte mit. Und die Texte in den Einstellungen sind klarer.`]]],
  ['1.14.3', [
    ['pantry', T`In den Vorrat heisst in den Vorrat`, T`Was du unter «Vorrat» nennst, kommt dorthin. Auf die Einkaufsliste kommt nur, was du brauchst oder kaufen willst, und die Meldung zeigt den Satz dazu.`],
    ['swap', T`Falscher Ort? Ein Tipp genügt`, T`Neben «Rückgängig» steht dann «Doch in den Vorrat». Oder schreib «Nein, in den Vorrat», und das Letzte kommt an den richtigen Ort.`],
    ['check', T`Kleine Korrekturen`, T`«Ich habe Milch gekauft» und «Wir haben noch Zahnpasta» tragen nur noch ein, was sie nennen, und nicht den ganzen Satz. Auf «Haben wir noch Milch?» antwortet eine Meldung.`]]],
  ['1.14.2', [
    ['scale', T`Bei den Mengen nur Mengen`, T`Bei der Menge steht nur noch, wie viel da ist. Landete dort ein anderes Lebensmittel, zum Beispiel «Rüebli» beim Haferdrink, räumt die App das von selbst auf.`],
    ['check', T`Kleine Korrekturen`, T`Tippst du zweimal schnell auf «Fertig», hakt der zweite Tipp nichts mehr auf der Liste darunter ab.`]]],
  ['1.14.1', [
    ['week', T`Geplant bleibt geplant`, T`Blätterst du ein Rezept nur durch, bleibt es im Wochenplan und seine Zutaten auf der Einkaufsliste. Die App zieht erst ab, wenn du es gekocht hast.`],
    ['check', T`Kleine Korrekturen`, T`Kaufst du zwei Packungen vom Gleichen, zählen beide, auch wenn du beim Einräumen eine Pause machst. Nimmst du auf der Einkaufsliste einen Haken weg, bleibt der Eintrag dort.`]]],
  ['1.14', [
    // Bisher lasen sie die Rezepte auf Englisch.
    ...(['FR', 'IT', 'ES'].includes(lang) ? [['languages', T`Rezepte in fünf Sprachen`, T`Alle eingebauten Rezepte gibt es jetzt auch auf Französisch, Italienisch und Spanisch, samt ihren veganen und vegetarischen Fassungen.`]] : []),
    ['grid', T`Einkaufsliste mit Kacheln`, T`Ein Tipp setzt etwas auf die Liste oder hakt es ab, dann liegt es unter «Gekauft». Darunter findest du, was ihr zuletzt gebraucht habt, und unter «Stöbern» die Regale eines ganzen Ladens. Lieber eine einfache Liste? Oben rechts wechseln.`],
    ['camera', T`In den Vorrat oder auf die Liste`, T`Beim Scannen wählst du oben, wohin alles kommt. Danach steht immer da, wo etwas gelandet ist, und ein Tipp macht es rückgängig oder schiebt es an den anderen Ort.`],
    ['scale', T`Mengen, die stimmen`, T`Gekochtes geht in der richtigen Menge vom Vorrat ab, Eingekauftes kommt dazu, und derselbe Einkauf zählt nur einmal, auch mit Kassenzettel. Die Einkaufsliste zählt zusammen, was die Gerichte der Woche brauchen, und folgt Plan und Vorrat. Halte einen Eintrag gedrückt, und du siehst, wofür er ist.`],
    ['bolt', T`Schnell gekocht`, T`Karten für alles, was du immer wieder machst. Einmal antippen, und die Zutaten sind vom Vorrat abgezogen. Dein Morgenmüsli zieht die App auf Wunsch jeden Tag von selbst ab.`],
    ['toggle', T`Nur, was du brauchst`, T`In den Einstellungen unter «Erweiterte Optionen» schaltest du aus, was du nicht brauchst, zum Beispiel Kochen, Scannen oder den Wochenplan. Es verschwindet aus der App, und deine Daten bleiben für später.`]]],
  ['1.13', [
    ['cook', T`Neuer Kochmodus`, T`Timer nur bei Schritten, die Zeit brauchen, Mengen für eure Personenzahl, Ersatz für fehlende Zutaten. Auf Wunsch liest die App vor. Die Timer klingeln, solange sie offen ist.`],
    ['addcart', T`Bessere Einkaufsliste`, T`Sie ist sortiert wie der Laden. Und im Rezept setzt der Einkaufswagen neben jeder Zutat sie direkt darauf, nur mit Mengen, die man so kaufen kann.`],
    ['star', T`Sterne und Notizen`, T`Gib einem Gericht bis zu fünf Sterne und notier dir, was du das nächste Mal anders machst. Beides bleibt auf diesem Gerät.`],
    ['mic', T`Hört genauer hin`, T`Beim Diktieren zählt nur, was du über deinen Vorrat oder den Einkauf sagst, nicht jedes Gespräch. Neu kennt die App auch Tee, Wein und Kuchen.`],
    ['undo', T`Nichts geht mehr verloren`, T`Gelöschte Einkäufe, geplante Gerichte und eigene Rezepte holst du mit «Rückgängig» zurück. Was du in ein Formular schreibst, bleibt, auch wenn du danebentippst.`],
    ['shield', T`Besser geschützt`, T`Was andere im Haushalt eintragen, kann die App nicht mehr stören.`]]],
  ['1.12', [
    ['palette', T`Farbe und Kontrast`, T`Hell oder dunkel, sieben Farben und drei Stufen Kontrast: in den Einstellungen unter «Darstellung». Mit «Stärker» hat jeder Knopf einen deutlichen Rand.`],
    ['book', T`Schnelleres Rezeptbuch`, T`Das Rezeptbuch öffnet etwa doppelt so schnell wie bisher.`]]],
  ['1.11', [
    ['name', T`Neuer Name`, T`Pantry Scan heisst jetzt «Virtuelle Küche». Diese Anleitung findest du jederzeit in den Einstellungen.`],
    ['cook', T`Fast alles auch vegan`, T`1518 der 1562 Gerichte gibt es jetzt auch vegan, doppelt so viele wie bisher. Im Rezept wählst du zwischen Original, Vegetarisch und Vegan.`],
    ['swipe', T`Wischen und löschen`, T`In «Kochen» wischst du zwischen den drei Seiten. Im Vorrat tippst du etwas lange an, um es zu löschen.`],
    ['receipt', T`Kassenzettel besser gelesen`, T`Auch blasse, dunkle, schräge und zerknitterte Zettel. Das geht ganz ohne Internet.`],
    ['barcode', T`Barcodes aller Länder`, T`Praktisch auf Reisen und für importierte Produkte. Du lädst sie einmal in den Einstellungen unter «Erweiterte Optionen».`],
    ['mic', T`Mit Pausen diktieren`, T`Erst «Rüebli und Tomaten», danach «2 und 3»: Die App weiss, was zusammengehört.`]]],
  ['1.10', [['box', T`Reste speichern`, T`Nach dem Kochen hält die App fest, was übrig ist und bis wann du es essen solltest.`]]],
  ['1.9', [['languages', T`Neue Sprachen`, T`Die App gibt es jetzt auch auf Französisch, Italienisch und Spanisch.`]]],
];
export const VERSION = NEWS[0][0];
const rank = (v) => { const [a, b = 0, c = 0] = v.split('.').map(Number); return a * 1e6 + b * 1e3 + c; };
/** Höchstens so viel Neues auf einmal. */
const MOST = 6;
/** Ein kleines Update, das nur etwas verbessert (1.14.1): Wer das davor ausgelassen hat, liest zuerst dessen Neues. */
const small = (v) => +(rank(v) % 1e3 > 0);
export const newsSince = (seen) => { const l = NEWS.filter(([v]) => rank(v) > rank(seen)).sort(([a], [b]) => small(a) - small(b)); return (l.length ? l : NEWS.slice(0, 1)).flatMap(([, n]) => n).slice(0, MOST); };

const say = (...l) => l.filter(Boolean).join(' ');
/** Die Karten stehen bei «Kochen», ohne diese Seite beim Vorrat. */
const cards = () => ['bolt', T`Schnell gekocht`, T`Karten für Alltägliches wie dein Morgenmüsli. Tippe auf «Gemacht», und die Zutaten sind vom Vorrat abgezogen. Auf Wunsch geht das jeden Tag von selbst.`];
/** Was auf den Seiten steht. Ausgeschaltetes nennt keine, ausser der, auf der man es ausschaltet. */
const PAGES = {
  welcome: () => ({ art: 'logo', title: T`Willkommen in deiner virtuellen Küche`, text: T`Die App merkt sich, was ihr zu Hause habt, schlägt passende Rezepte vor und schreibt die Einkaufsliste mit. Wähle zuerst Sprache und Land.` }),
  you: () => ({ title: T`Das Wichtigste über dich`, text: uses('COOK') ? T`Danach richten sich Rezepte und Mengen. Du kannst alles später in den Einstellungen ändern.` : T`Danach richtet sich, was die App vorschlägt. Du kannst es später in den Einstellungen ändern.` }),
  news: () => ({ art: 'logo', title: T`Das ist neu`, text: T`Version ${VERSION}`, points: newsSince(db.get('guide', '0')) }),
  record: () => ({ art: 'record', title: T`Erfassen, was da ist`, text: T`Nimm einfach, was gerade am schnellsten geht.`, points: [
    uses('SCAN') && ['camera', T`Kamera`, say(T`Tippe unter «Vorrat» auf die Kamera und halte Barcodes davor. Auch Loses wie Gemüse erkennt sie.`, uses('SHOPPING') && T`Oben wählst du, ob es in den Vorrat oder auf die Einkaufsliste kommt.`)],
    ['mic', T`Diktieren`, T`Tippe ins Feld, dann auf das Mikrofon der Tastatur, und sag «3 Tomaten und ein Liter Milch».`],
    uses('RECEIPT') && ['receipt', T`Kassenzettel`, T`Unter «Einkaufen» fotografieren, und der ganze Einkauf ist erfasst.`],
    ['edit', T`Eintippen`, T`Schreib oben auf der Seite «Vorrat», was da ist, gern auch mehreres auf einmal.`]] }),
  /** Die ganze App auf einer Seite: ein Punkt für jeden Bereich, mit dem Namen und dem Zeichen, das er unten am Bildschirm hat. */
  short: () => {
    const points = [['pantry', T`Vorrat`, uses('SCAN') ? T`Was du zu Hause hast. Oben tippst, diktierst oder scannst du, was dazukommt.` : T`Was du zu Hause hast. Oben trägst du ein, was dazukommt.`],
      uses('COOK') && ['cook', T`Kochen`, T`Rezepte, die zu deinem Vorrat passen, Schritt für Schritt. Danach geht vom Vorrat ab, was du verbraucht hast.`],
      uses('SHOPPING') && ['cart', T`Einkaufen`, T`Tippe an, was du brauchst, und hake es im Laden ab. Zu Hause legst du alles auf einmal in den Vorrat.`],
      uses('WEEK') && ['week', T`Woche`, say(T`Gerichte für jeden Tag planen.`, uses('SHOPPING') && T`Was dafür fehlt, kommt mit einem Tipp auf die Liste.`)]].filter(Boolean);
    return { title: T`So funktioniert die App`, text: points.length > 1 && T`Unten wechselst du zwischen diesen Seiten.`, points, note: T`Mehr dazu steht in den Einstellungen unter «Anleitung ansehen». Unter «Erweiterte Optionen» blendest du aus, was du nicht brauchst.` };
  },
  pantry: () => ({ art: 'pantry', title: T`Der Vorrat auf einen Blick`, points: [
    ['pantry', T`Sortiert nach Ort`, uses('DATES') ? T`Kühlschrank, Tiefkühler, Vorratsschrank. Tippe eine Zutat an, um Menge, Ort oder Datum zu ändern.` : T`Kühlschrank, Tiefkühler, Vorratsschrank. Tippe eine Zutat an, um Menge oder Ort zu ändern.`],
    uses('DATES') && ['clock', T`Bald aufbrauchen`, uses('COOK') ? T`Was zuerst weg muss, steht zuoberst, mit passenden Rezepten.` : T`Was zuerst weg muss, steht zuoberst.`],
    uses('QUICK') && !uses('COOK') && cards(),
    uses('LEFTOVERS') && ['box', T`Reste`, T`Nach dem Kochen gibst du an, was übrig ist. Die App weiss, bis wann du es essen solltest.`]] }),
  cook: () => ({ art: 'cook', title: T`Kochen mit dem, was da ist`, points: [
    ['cook', T`Passende Rezepte`, T`«Kochen» zeigt zuerst Gerichte, für die das Wichtigste da ist. Im Rezeptbuch warten über 1500 Rezepte.`],
    uses('QUICK') && cards(),
    ['timer', T`Schritt für Schritt`, say(T`Mit Timern, wo sie nützen. Auf Wunsch liest die App vor.`, T`Am Schluss geht vom Vorrat ab, was du verbraucht hast.`)],
    uses('OWN_RECIPES') && ['edit', T`Eigene Rezepte`, T`Schreib sie selbst auf, dann hat sie der ganze Haushalt.`]] }),
  shop: () => ({ art: 'shop', title: !uses('WEEK') ? T`Einkaufen` : !uses('SHOPPING') ? T`Die Woche planen` : T`Einkaufen und planen`, points: [
    ...(uses('SHOPPING') ? [['addcart', T`Mit einem Tipp auf die Liste`, uses('COOK') ? T`Tippe auf eine Kachel oder im Rezept auf den Einkaufswagen neben einer Zutat.` : T`Tippe auf eine Kachel oder schreib oben auf, was du brauchst.`],
      ['pantry', T`Vom Laden in den Vorrat`, T`Im Laden abhaken, zu Hause alles auf einmal in den Vorrat legen.`]] : []),
    uses('MINIMUM') && ['renew', T`Immer da haben`, T`Was nie ausgehen soll, kommt von selbst auf die Liste.`],
    uses('WEEK') && ['week', T`Wochenplan`, say(T`Gerichte für jeden Tag, auch mit Gästen.`, uses('SHOPPING') && T`Was dafür fehlt, kommt mit einem Tipp auf die Liste.`)]] }),
  together: () => ({ art: 'together', title: T`Zusammen im Haushalt`, points: [
    ['group', T`Haushalt teilen`, uses('SHOPPING') && uses('WEEK') ? T`Tippe oben auf den Namen des Haushalts und lade jemanden ein. Alle sehen denselben Vorrat, dieselbe Liste und denselben Wochenplan.` : T`Tippe oben auf den Namen des Haushalts und lade jemanden ein. Alle sehen denselben Vorrat.`],
    ['lock', T`Nur für euch`, T`Geteiltes ist verschlüsselt. Lesen können es nur die Personen, die du einlädst.`],
    ['offline', T`Auch ohne Internet`, T`Die App funktioniert überall. Geteiltes gleicht sie ab, sobald du wieder online bist.`]],
  note: T`Diese Anleitung findest du jederzeit in den Einstellungen. Unter «Erweiterte Optionen» blendest du aus, was du nicht brauchst.` }),
};
/** Warum die Anleitung offen ist: der allererste Start, der erste nach einem Update, oder jemand hat sie in den Einstellungen geöffnet. Was ausgeschaltet ist, erklärt sie nicht. */
export function pagesFor(why) {
  // Der erste Start ist kurz: was die App wissen muss, und wie sie funktioniert. Der Rest steht in den Einstellungen für alle, die es lesen möchten.
  const basics = ['record', 'pantry', uses('COOK') && 'cook', (uses('SHOPPING') || uses('WEEK')) && 'shop', 'together'].filter(Boolean);
  return { FIRST: ['welcome', 'you', 'short'], UPDATE: ['news', ...basics], AGAIN: [...basics, 'news'] }[why];
}

/** Ob sie beim Start von selbst kommt. Versionen vor 1.11 hatten keine Anleitung und haben nichts hinterlassen. */
export const due = () => (db.get('first') ? 'FIRST' : rank(VERSION) > rank(db.get('guide', '0')) ? 'UPDATE' : null);

let end = null;
export const guideOpen = () => !!end;
/** Jemand kommt wegen etwas anderem, zum Beispiel mit einer Einladung: Die Anleitung macht Platz und kommt beim nächsten Start wieder. */
export const guideAside = () => end?.(false);

/** Öffnet die Anleitung. extra: was auf einer Seite zu wählen oder zu laden ist, je Name; es bekommt eine Funktion, die alles Folgende neu schreibt, wenn die Wahl daran etwas ändert. closed(übersprungen) kommt danach. */
export function openGuide(why, { extra = {}, without = [], closed = () => {} } = {}) {
  end?.(false);
  const dialog = $('guide'), pages = [], strip = el('.strip'), where = el('.bars', { role: 'img' }), told = el('span.unseen', { role: 'status' });
  let at = -1, target = null, quiet = 0, last = 0;
  const make = (n) => {
    const p = PAGES[n](), art = p.art && picture(p.art), title = el('h2', { tabIndex: -1 }, p.title);
    return { art, title, view: el(art ? 'section.page.drawn' : 'section.page', {}, art?.view, el('.words', {}, title, p.text && el('p.soft', {}, p.text),
      (p.points ?? []).filter(Boolean).map(([sym, name, text]) => el('.point', {}, el('i', {}, icon(sym)), el('div', {}, el('b', {}, name), el('p.soft', {}, text)))), extra[n]?.(() => { build(at + 1); mark(); }), p.note && el('p.soft.small', {}, p.note))) };
  };
  /** Schreibt die Seiten ab dieser. */
  const build = (from) => {
    for (const p of pages.splice(from)) { p.art?.stop(); p.view.remove(); }
    pages.push(...pagesFor(why).filter((n) => !without.includes(n)).slice(from).map(make)); last = pages.length - 1;
    strip.append(...pages.slice(from).map((p) => p.view)); where.replaceChildren(...pages.map(() => el('i')));
  };
  const skip = el('button.btn.text', { onclick: () => end?.(true, true) }, T`Überspringen`), cross = el('button.icon', { 'aria-label': T`Schliessen`, onclick: () => end?.(true, true) }, icon('close'));
  const back = el('button.btn.line', { onclick: () => go(at - 1) }, icon('back'), el('span', {}, T`Zurück`)), word = el('span'), arrow = icon('next');
  const next = el('button.btn', { onclick: () => (at < last ? go(at + 1) : Date.now() > quiet && end?.(true)) }, word, arrow);
  /** Balken, Knöpfe und was man erreicht, passend zur Seite. */
  const mark = () => {
    const i = at; [...where.children].forEach((b, n) => b.classList.toggle('on', n <= i)); where.setAttribute('aria-label', T`Seite ${i + 1} von ${pages.length}`);
    pages.forEach((p, n) => { p.view.inert = n !== i; });
    // Der Knopf unter dem Finger bleibt stehen, auch wenn der andere verschwindet.
    if (document.activeElement === back && !i) next.focus();
    back.hidden = !i; arrow.toggleAttribute('hidden', i === last); skip.hidden = why === 'AGAIN' || i === last; cross.hidden = why !== 'AGAIN';
    word.textContent = i < last ? T`Weiter` : why === 'FIRST' ? T`Los geht’s` : T`Fertig`;
  };
  const show = (i) => {
    if (i === at) return;
    pages[at]?.art?.rest(); at = i; mark();
    told.textContent = `${T`Seite ${i + 1} von ${pages.length}`}: ${pages[i].title.textContent}`;
    pages[i].art?.play();
  };
  const place = () => strip.scrollTo({ left: at * strip.clientWidth, behavior: 'instant' });
  /** Blättert. Hastiges Tippen zählt einmal, sonst überspringt jemand aus Versehen eine Seite. */
  const go = (i) => {
    if (Date.now() < quiet || i < 0 || i > last) return;
    pages[i].view.scrollTop = 0; target = i;
    show(i); strip.scrollTo({ left: i * strip.clientWidth, behavior: speed()[2] ? 'smooth' : 'instant' });
    // Auf einem langsamen Gerät dauert das Zeichnen länger als die Frist: Sie zählt ab dann, wenn die Seite dasteht. Im Hintergrund wird nichts gezeichnet, dann genügt eine Sekunde.
    const mine = quiet = Date.now() + 1000; requestAnimationFrame(() => requestAnimationFrame(() => { if (quiet === mine) quiet = Date.now() + 300; }));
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
  build(0); dialog.setAttribute('aria-label', T`Anleitung`);
  dialog.replaceChildren(el('.guide-top', {}, where, skip, cross), told, strip, el('.guide-bottom', {}, back, next));
  if (!dialog.open) dialog.showModal();
  move(dialog, [{ opacity: 0 }, { opacity: 1 }], 200);
  show(0); size.observe(strip); pages[0].title.focus({ preventScroll: true });
}
