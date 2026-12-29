// «Rezept übernehmen»: aus dem Text eines Beitrags oder aus Screenshots davon wird ein eigenes Rezept (wie ImportDialog und takeRecipe der App). Was darin ein Rezept ist, entscheiden die Regeln der App in food.js.
// Eine Webseite darf nicht lesen, was hinter einem fremden Link steht. Mit einem Link allein bleibt es darum beim Link.
import { el, icon } from './dom.js';
import { store, forField } from './core.js';
import { loadFood, post } from './understand.js';
import * as receipt from './receipt.js';
import { t as T } from './i18n.js';

const LONGEST = 20000, MOST = 10;
let page;
/** {home, sheet, onClose, downloadCard, edit: öffnet das Rezept zum Prüfen (Rezept, Hinweis), toast} */
export const setup = (p) => { page = p; };

/** Derselbe Beitrag trägt bei jedem Teilen einen anderen Anhang (igsh=…). Der zählt beim Vergleichen nicht. */
const SHARED = /([?&])(?:igshid|igsh|img_index|si|fbclid|gclid|utm_\w+|_[rt]|is_from_webapp|sender_device|share_\w+)=[^&#]*(?=&|#|$)/gi;
const bare = (whole) => { const link = whole.replace(SHARED, '$1').replace(/&{2,}/g, '&').replace(/\?&/, '?').replace(/[?&]+(?=#|$)/, ''), at = link.indexOf('://'); return (at < 0 ? link : link.slice(at + 3)).replace(/^www\./, '').replace(/\/+$/, ''); };
const isFrom = (r, link) => !!r.source && bare(r.source) === bare(link), onlyLink = (r) => !r.ingredients.length && !r.steps.length;

/** Worauf jemand vor dem Speichern schauen soll. Geraten ist nichts, gelesen vielleicht falsch. doubts: null, wenn es kein Bild war. */
function lookAt(f, doubts) {
  const n = f.without, unsure = (doubts ?? []).filter((d) => f.ingredients.includes(d)).slice(0, 5).join(', ');
  return [T`Vergleiche das Rezept vor dem Speichern mit dem Beitrag.`,
    doubts && T`Auf Bildern liest die App Brüche wie ½ nicht immer richtig. Prüfe die Mengen.`,
    unsure && T`Nicht sicher lesbar und darum leer: ${unsure}.`,
    n === 1 ? T`1 Zutat ist ohne Menge.` : n > 1 && T`${n} Zutaten sind ohne Menge.`,
    !f.steps.length && T`Die Zubereitung fehlt im Text.`,
    f.cut && T`Der Text ist abgeschnitten: Tippe im Beitrag zuerst auf «mehr».`].filter(Boolean).join(' ');
}

/** Was auf den Bildern steht: {text, doubts}. Ein Bild, das sich nicht öffnen lässt, fehlt dann einfach. null, wenn es keines tat. */
async function read(photos, tell, goesOn) {
  const texts = [], spots = [], heights = [];
  for (const [i, photo] of photos.entries()) {
    tell(photos.length > 1 ? T`Bild ${i + 1} von ${photos.length} wird gelesen …` : T`Das Bild wird gelesen …`);
    try {
      const all = await receipt.readPhoto(photo), first = all.filter((p) => !p.reading), pieces = first.length ? first : all; if (!goesOn()) return null;
      texts.push(pieces.map((p) => p.text)); heights.push(all.tall);
      spots.push(pieces.flatMap((p) => [p.x, p.y - p.height / 2, p.x + p.width, p.y + p.height / 2]));
    } catch (e) { console.warn(e); if (!goesOn()) return null; }
  }
  return texts.length ? post.pictures(texts, spots, heights) : null;
}

export function takeOver() {
  let working = false, open = true;
  const hint = el('p.soft', { role: 'status' }, T`Füge den Text eines Beitrags aus Social Media oder von einer Rezeptseite ein, am besten mit dem Link. Screenshots gehen auch. Du siehst das Rezept immer, bevor es gespeichert wird.`);
  const text = el('textarea', { rows: 6, 'aria-label': T`Link oder Text`, placeholder: T`Link oder Text`, oninput: () => { const t = forField(text.value, LONGEST); if (t !== text.value) text.value = t; show(); } });
  const file = el('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, 'aria-label': T`Screenshots wählen`, onchange: () => { const l = [...file.files]; file.value = ''; if (l.length) take(l.slice(0, MOST)); } });
  const shots = el('button.btn.tint', { onclick: () => pick() }, icon('camera'), T`Screenshots wählen`), keep = el('button.btn.text', { hidden: true, onclick: () => { const link = post.link(text.value); if (link) edit({ name: post.host(link), minutes: 0, servings: 0, ingredients: [], steps: [] }, link, ''); } }, T`Nur den Link speichern`);
  const go = el('button.btn', { type: 'submit' }, T`Übernehmen`), load = el('.col'), form = el('form.col', { onsubmit: (e) => { e.preventDefault(); take([]); } }, text, go);
  let asked = false;
  const show = () => { go.disabled = working || !text.value.trim(); shots.disabled = text.disabled = working; keep.hidden = working || !asked || !post.ready() || !post.link(text.value); };
  const tell = (t) => { hint.textContent = t; hint.classList.remove('soft'); };
  /** Hier geht es zum Formular. Wer den Link schon einmal allein aufgehoben hat, füllt nun dieses Rezept aus. */
  const edit = (f, link, note) => {
    const there = store.recipes(page.home()).find((r) => link && onlyLink(r) && isFrom(r, link));
    page.edit({ id: there?.id ?? crypto.randomUUID(), name: f.name, minutes: f.minutes, servings: f.servings, vegan: !!f.vegan, ingredients: [...f.ingredients], steps: [...f.steps], source: link }, note);
  };
  const pick = async () => {
    if (!receipt.able()) return tell(T`Dafür braucht es iOS 16.4 oder neuer.`);
    if (await receipt.isReady()) return file.click();
    if (open && !load.firstChild) load.replaceChildren(page.downloadCard(T`Um Bilder zu lesen, lädt die App einmalig rund 30 MB, am besten im WLAN. Danach geht es auch ohne Internet, und die Bilder bleiben auf deinem Gerät.`, receipt.download, () => { load.replaceChildren(); file.click(); }));
  };
  const take = async (photos) => {
    if (working || (!photos.length && !text.value.trim())) return;
    working = true; show(); tell(T`Das Rezept wird gesucht …`);
    try {
      await loadFood(); if (!open) return;
      const link = post.link(text.value), words = post.words(text.value); let found = words.trim() ? post.read(words) : null, seen = null;
      if (!found && photos.length) { seen = await read(photos, tell, () => open); if (!open) return; if (!seen) return tell(T`Bild konnte nicht geöffnet werden.`); found = post.read(seen.text); }
      if (found) {
        const there = link && store.recipes(page.home()).find((r) => isFrom(r, link) && !onlyLink(r));
        edit(found, link, lookAt(found, seen && seen.doubts)); if (there) page.toast(T`«${there.name}» ist schon in deinen Rezepten.`);
        return;
      }
      asked = true;
      // Was auf den Bildern steht, geht nicht verloren: Es lässt sich hier richtigstellen.
      if (seen) text.value = forField([link, seen.text.trim()].filter(Boolean).join('\n'), LONGEST);
      tell(!words.trim() && link && !photos.length ? T`Von ${post.host(link)} kommt nur der Link an. Füge den Text des Beitrags darunter ein oder wähle Screenshots davon.`
        : seen && !seen.text.trim() ? T`Auf dem Bild habe ich keinen Text gefunden.`
          : T`In diesem Text habe ich kein Rezept gefunden. Es braucht mindestens zwei Zutaten, am besten jede auf einer eigenen Zeile.`);
    } catch (e) { console.warn(e); if (open) tell(T`Das hat nicht geklappt. Versuch es nochmals.`); } finally { working = false; if (open) show(); }
  };
  page.sheet(T`Rezept übernehmen`, hint, form, shots, file, load, keep);
  page.onClose(() => { open = false; receipt.close(); }); show();
}
