// Die Leute der geteilten Haushalte: wer dabei ist, wer was darf, einladen und eingeladen werden, abstimmen und «Wer bist du?» (wie People.kt und PeopleScreens.kt der App).
import { $, el, icon, field } from './dom.js';
import { db, store, sync, locked, kitchen, isoDay, parseCode, showCode, CloudError } from './core.js';
import * as group from './group.js';
import * as mealtime from './mealtime.js';
import { uses } from './features.js';
import * as faces from './faces.js';
import * as wishes from './wishes.js';
import { whenFree } from './pages.js';
import { t as T } from './i18n.js';

let page = null;
/** Was es vom Rest der Seite braucht (forPeople in app.js). */
export const setup = (p) => { page = p; };

const of = (id) => sync.groupOf(id) ?? group.NOBODY;
const dateOf = (ms) => page.showDate(isoDay(new Date(ms)));
const homeName = (id) => store.one(id)?.name ?? '';
const list = (id) => sync.people(id);
/** Wie dieses Gerät heisst, für alle, die mehrere benutzen. */
const device = () => { const a = navigator.userAgent; return /iPhone|iPad|iPod|Android|Macintosh|Windows|CrOS|Linux/.exec(a)?.[0].replace('Macintosh', navigator.maxTouchPoints > 1 ? 'iPad' : 'Mac').replace('CrOS', 'Chromebook') ?? 'Browser'; };

/** Wie jemand jetzt heisst; undefined, wenn es diese Person nicht mehr gibt. */
export const nameOf = (id, person) => list(id).find((p) => p.id === person)?.name;
/** Wie du in diesem Haushalt heisst. */
export const myName = (id) => (id && store.who(id).names.get(sync.me(id))) || group.short(db.get('myName', ''));
/** Du benutzt hier noch ein anderes Gerät. */
export const hasMore = (id) => list(id).some((p) => p.me && p.devices.length > 1);
const shown = (p) => (p.me ? T`${p.name} (du)` : p.name);
/** Schreibt Einträge über Personen und schickt sie bald. */
function note(id, notes) { if (store.note(id, notes)) page.soon(id); again(); }

// ---------------------------------------------------------------- nachsehen

const looking = new Set(), lookedAt = {};
/** Einmal am Tag genügt, um zu zeigen, dass jemand da ist, auch wer etwas früher kommt als gestern. */
const SIGN = 20 * 3600000;
/** Fragt, wer da ist und was aus den Einladungen wurde, und tut, was fällig ist. Sagt niemand etwas, bleibt alles, wie es zuletzt hiess. */
export async function look(id) {
  if (looking.has(id) || !sync.isShared(id) || page.stopped(id)) return;
  looking.add(id); lookedAt[id] = Date.now(); again();
  const says = () => JSON.stringify([sync.groupOf(id), sync.sent(id), sync.asks(id)]), before = says();
  try {
    const { news, spared } = await locked(() => fetch(id));
    for (const { invite: i, joined } of news) { const who = i.who || joined?.name || T`Jemand`; page.toast(joined ? T`${who} ist jetzt in «${homeName(id)}» dabei` : T`${who} hat die Einladung in «${homeName(id)}» abgelehnt`); }
    if (spared) page.toast(T`Es lief eine Abstimmung über deine Rechte als Admin. Weil du wieder da bist, ist sie beendet.`);
  } catch (e) { lookedAt[id] = Date.now() - 13 * 60000; if (e.kind === 'GONE' || (e.kind === 'DENIED' && sync.isShared(id))) page.syncHome(id); if (!(e instanceof CloudError)) console.error(e); }
  looking.delete(id); again();
  if (sync.isShared(id) && says() !== before) whenFree(page.render);
}
async function fetch(id) {
  let g = await sync.group(id), spared = false; const now = Date.now(), runs = group.runs(g), threatened = runs && group.running(g, now);
  if (g.seen === 0 || (runs && (now - g.seen > SIGN || g.poll))) { spared = await done(() => sync.showUp(id)) && !!threatened && group.mine(g).owner; g = await sync.group(id); }
  if (group.isDecided(g, now) && await done(() => sync.countVotes(id, g))) g = await sync.group(id);
  // Ältere Versionen der App kennen nur diesen Namen.
  const name = sync.asks(id) === null ? myName(id) : ''; if (name && group.mine(g) && group.mine(g).name !== name) await done(() => sync.rename(id, name));
  return { news: await sync.checkInvites(id, g), spared };
}
/** false, wenn der Server es ablehnt: Jemand war schneller, oder er hat noch die Regeln von vor App 4.8. */
const done = async (act) => { try { await act(); return true; } catch (e) { if (e.kind === 'DENIED') return false; throw e; } };
/** Hin und wieder, ohne dass jemand darum bittet: für jeden geteilten Haushalt höchstens so oft. */
export function lookAround(id, minutes) { if (Date.now() - (lookedAt[id] ?? 0) > minutes * 60000) look(id); }
/** Nach dem Abgleich: Kam oder ging jemand, fragt es gleich nach. Nur einmal: Was über ein Gerät dasteht, das ging, bleibt vielleicht stehen. */
const devices = {};
export function merged(id) {
  faces.take(id); wishes.tidy(id);
  const now = [...store.who(id).devices.keys()].sort().join(' '), was = devices[id]; devices[id] = now;
  if (was !== undefined && was !== now && now !== of(id).members.map((m) => m.uid).sort().join(' ')) look(id);
  again();
}

/** Etwas, worum jemand bat. Danach zeigt die Seite, wie es jetzt ist. */
async function change(id, act) {
  const r = await page.online(async () => {
    try { await act(); } catch (e) { if (e.kind === 'DENIED') await sync.group(id).catch(() => {}); throw e; }
    await sync.group(id); return true;
  });
  again(); page.render(); return !!r;
}

// ---------------------------------------------------------------- wer du bist

/** Hier ist jemand beigetreten, und niemand weiss, wer es ist. */
const asks = (id) => sync.isShared(id) && !page.stopped(id) && sync.asks(id) !== null && !!sync.groupOf(id);
/** Dieses Gerät gehört dieser Person, die vielleicht schon andere hat. person null: niemandem, den der Haushalt kennt. name: wie sie heissen will. */
function iAm(id, person, name) {
  const uid = sync.uid(id); if (!uid) return;
  const who = store.who(id), before = sync.me(id), called = group.short(name);
  // Wer neu ist, heisst wie das Gerät, ausser ein anderes gehört schon zu jemandem mit dieser Kennung.
  const now = person ?? ([...who.devices].some(([d, v]) => d !== uid && v.person === uid) ? newId() : uid);
  // Dann war es ein Irrtum, dass jemand Neues kam: So heisst niemand mehr.
  const mistaken = person !== null && now !== before && !list(id).some((p) => p.id === before && p.devices.some((m) => !m.me));
  if (called && !db.get('myName')) db.set('myName', called);
  sync.knowsWho(id);
  note(id, { ...group.noteDevice(uid, now, device()), ...group.noteName(now, called || '?'), ...(mistaken && { ...group.gonePerson(before), ...faces.goneFace(before) }) });
  faces.take(id);
  if (now !== before) page.becomes(id, before, now);
  page.soon(id); look(id);
}
const newId = () => [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');
/** Eben geteilt: Du bist zuerst da, und die anderen wissen, welches Gerät deines ist. Wer vorher so hiess, bist du. Läuft innerhalb von online. */
export async function shared(id, name) { await sync.group(id); iAm(id, list(id).find((p) => !p.me && same(p.name, name))?.id ?? null, name); if (mealtime.allMine(id)) page.soon(id); }
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** Fragt nach dem Beitreten einmal, wer du bist, wenn sonst nichts offen ist. */
export const askWho = (id) => { if (asks(id) && !$('sheet').open) whoSheet(id, true); };
function whoSheet(id, first) {
  const others = list(id).filter((p) => !p.me), called = first ? sync.asks(id) || db.get('myName', '') : myName(id);
  // Heisst schon jemand so, bist du das wohl, mit einem anderen Gerät.
  let chosen = (first && others.find((p) => same(p.name, called))?.id) || '';
  const name = el('input', { type: 'text', value: chosen ? '' : called, maxLength: group.LONGEST_NAME, autocomplete: 'given-name', oninput: () => check() }), mine = field(T`Dein Name`, name), rights = el('p.small', { hidden: true }, T`Rechte als Admin bekommt dieses Gerät erst, wenn ein Admin sie ihm gibt.`);
  const save = el('button.btn', { type: 'submit' }, T`Das bin ich`);
  const option = (k, ...says) => el('button.option', { role: 'radio', 'data-key': 'o:' + k, onclick: () => { chosen = k; check(); if (!k) name.focus(); } }, el('i.ringed'), el('span', {}, ...says));
  const all = el('.card', { role: 'radiogroup', 'aria-label': T`Wer bist du?` }, option('', T`Ich bin neu hier`), others.map((p) => { const on = p.devices.map((m) => store.who(id).devices.get(m.uid)?.on).filter(Boolean).join(', '); return option(p.id, p.name, on && el('small.small.soft', {}, on)); }));
  const check = () => {
    for (const b of all.children) b.setAttribute('aria-checked', String(b.dataset.key === 'o:' + chosen));
    mine.hidden = !!chosen; rights.hidden = !others.some((p) => p.id === chosen && p.admin); save.disabled = !chosen && !name.value.trim();
  };
  check();
  page.formSheet(T`Wer bist du?`, el('form.col', { onsubmit: (e) => { e.preventDefault(); if (save.disabled) return; const p = others.find((x) => x.id === chosen); iAm(id, p?.id ?? null, p?.name ?? name.value); page.closeSheet(); page.render(); if (!first) peopleSheet(id); } },
    el('p', {}, T`So wissen alle in «${homeName(id)}», wer was plant. Bist du schon mit einem anderen Gerät dabei, wähle dich aus.`), all, mine, rights, el('p.soft.small', {}, T`Die anderen sehen auch, wie dein Gerät heisst.`), save));
}

// ---------------------------------------------------------------- wer da ist

/** Wer der Hauptadmin ist, spielt nur eine Rolle, wo es mehrere Admins gibt. */
const role = (p, all) => (p.owner && all.filter((x) => x.admin).length > 1 ? T`Hauptadmin` : p.admin ? T`Admin` : '');
/** Die Teile des offenen Dialogs, die sich nachführen: {box, draw}. */
let alive = [];
const again = () => { alive = alive.filter((x) => x.box.isConnected); if ($('sheet').open) for (const x of alive) x.draw(); };
/** Ein Teil eines Dialogs, der sich nachführt. */
function lives(draw) { const box = el('.col'), one = { box, draw: () => { const f = document.activeElement, k = box.contains(f) && f.dataset.key; box.replaceChildren(...[draw()].flat(9).filter(Boolean)); if (k) [...box.querySelectorAll('[data-key]')].find((e) => e.dataset.key === k)?.focus({ preventScroll: true }); } }; one.draw(); alive.push(one); return box; }
const line = (key, sign, name, says, onclick) => el('.row', {}, el('button.grow.someone', { 'data-key': key, onclick }, sign, el('span', {}, name, says && el('small.small.soft', {}, says)), icon('next')));

/** Die Leute, die Einladungen und was im Haushalt gilt. */
const everyone = (id) => lives(() => {
  const all = list(id), g = of(id), eats = store.load(id).eats;
  if (page.stopped(id)) { setTimeout(() => page.people(id)); return []; }
  if (!all.length) return looking.has(id) ? el('p.soft', { role: 'status' }, T`Einen Moment …`) : [el('p.soft', {}, T`Die Personen werden angezeigt, sobald du online bist.`), el('button.btn.tint', { onclick: () => look(id) }, T`Nochmals versuchen`)];
  const state = (i) => (i.state === 'DECLINED' ? T`Hat abgelehnt` : i.state === 'VOID' ? T`Einladung gilt nicht mehr` : isOpen(i) ? T`Eingeladen bis ${dateOf(i.until)}` : T`Einladung abgelaufen`);
  return [voteCard(id), el('h3', {}, T`Im Haushalt`),
    el('.card', {}, all.map((p) => { const diet = p.me ? page.ownDiet() : eats.find((e) => e.uid === p.id)?.diet; return line('p:' + p.id, faces.face(id, p.id, p.name), shown(p), [role(p, all), diet && page.dietName(diet), !p.devices.length && T`ohne Gerät`].filter(Boolean).join(' · '), () => personSheet(id, p.id)); }),
      sync.sent(id).map((i) => line('i:' + i.place, el('i.letter.waits', { 'aria-hidden': 'true' }, icon(isOpen(i) ? 'clock' : 'gone')), i.who || T`Einladung`, state(i), () => inviteSheet(id, i)))),
    group.mayInvite(g) && el('button.btn', { 'data-key': 'x:invite', onclick: () => inviteSheet(id) }, icon('group'), T`Jemanden einladen`),
    g.members.length > 1 && agreed(id, g)];
});
/** Was im Haushalt gilt. Admins können es ändern, die anderen lesen es. */
function agreed(id, g) {
  if (!group.isAdmin(g)) return !g.open && el('p.soft.small', {}, T`Einladen können hier nur Admins.`);
  const months = [[group.RESTS[0], T`3 Monaten`], [group.RESTS[1], T`6 Monaten`], [group.RESTS[2], T`12 Monaten`]];
  return [el('.card', {}, el('button.switch', { 'data-key': 'x:open', role: 'switch', 'aria-checked': String(g.open), onclick: () => change(id, () => sync.agree(id, !g.open, g.rest)) }, el('span.grow', {}, el('b', {}, T`Alle dürfen einladen`), el('small.small.soft', {}, T`Sonst nur Admins.`)), el('i.knob'))),
    el('h3', {}, T`Abstimmung möglich nach`), el('.tabs.few', { role: 'group', 'aria-label': T`Abstimmung möglich nach` }, months.map(([k, n]) => el('button', { 'data-key': 'r:' + k, 'aria-pressed': String(g.rest === k), onclick: () => { if (g.rest !== k) change(id, () => sync.agree(id, g.open, k)); } }, n))),
    el('p.soft.small', {}, g.ownerless ? T`Öffnet kein Admin so lange die App, können die anderen abstimmen, ob alle Admins werden.` : T`Öffnet der Hauptadmin so lange die App nicht, können die anderen abstimmen, ob sie alle Admins werden.`)];
}

/** Personen, Einladungen und alles, was diesen geteilten Haushalt ausmacht. */
export function peopleSheet(id) {
  const h = store.one(id), rename = el('input', { type: 'text', value: h.name, maxLength: 40 });
  look(id);
  page.sheet(h.name, everyone(id),
    el('form.col', { onsubmit: (e) => { e.preventDefault(); if (!rename.value.trim()) return; if (rename.value.trim() !== h.name) store.rename(id, rename.value); page.closeSheet(); page.render(); page.syncHome(id); } },
      field(T`Name des Haushalts`, rename), el('button.btn.line', { type: 'submit' }, T`Umbenennen`)), page.lookButton(id),
    lives(() => [el('button.btn.danger', { onclick: () => leaving(id) }, T`Haushalt verlassen`),
    group.mayEnd(of(id)) && of(id).members.length > 1 && el('button.btn.danger', { onclick: () => ask(T`Für alle beenden?`, T`Alles, was online ist, wird gelöscht. Jede Person behält ihre Kopie auf dem eigenen Gerät.`, T`Online löschen`, async () => { if (await page.online(async () => { await sync.deleteOnline(id); return true; })) { page.closeSheet(); page.render(); } }) }, T`Für alle beenden und online löschen`)]));
}
const ask = (...a) => page.confirmSheet(...a);
function leaving(id) {
  const g = of(id), me = group.mine(g), left = T`Der Haushalt wird von diesem Gerät gelöscht.`;
  ask(T`Haushalt verlassen?`, g.members.length < 2 ? T`Du bist die letzte Person. Alles, was online ist, wird gelöscht, auch von diesem Gerät.` : `${left} ${me && group.isLast(g, me) ? T`Alle anderen werden dann Admins.` : T`Die anderen behalten alles.`}`,
    T`Verlassen`, async () => { if (await page.online(async () => { await goodbye(id); await sync.leave(id); return true; })) page.removeHere(id); });
}
/** Nimmt dich von der Liste und schickt, was die anderen noch nicht haben, bevor dieses Gerät geht. */
async function goodbye(id) {
  const uid = sync.uid(id), me = sync.me(id), who = store.who(id), was = who.devices.get(uid); if (of(id).members.length < 2 || !uid) return;
  const was_ = (key) => store.raw(id).find((o) => o.type === 'home' && !o.deleted && o.key === key + me.toLowerCase()), ate = was_('eats|'), face = was_('face|'), alone = !hasMore(id), asked = alone ? wishes.gone(id, me) : {}, questions = store.raw(id).filter((o) => o.type === 'home' && o.key in asked);
  store.note(id, { ...group.goneDevice(uid), ...(alone && { ...group.gonePerson(me), ...faces.goneFace(me), ['eats|' + me.toLowerCase()]: null }), ...asked });
  try { await sync.sync(id); } catch (e) {
    // Doch noch da.
    const said = (o) => ({ [o.key]: Object.fromEntries(Object.entries(o).filter(([k]) => !['type', 'key', 'changed', 'deleted'].includes(k))) });
    store.note(id, { ...(was && group.noteDevice(uid, was.person, was.on)), ...(alone && who.names.get(me) && group.noteName(me, who.names.get(me))), ...(alone && ate && said(ate)), ...(alone && face && said(face)), ...Object.assign({}, ...questions.map(said)) }); throw e;
  }
}

/** Eine Person: wie sie heisst, ihre Geräte und was sich ändern lässt. */
function personSheet(id, person) {
  const back = el('button.btn.text', { onclick: () => peopleSheet(id) }, icon('back'), T`Alle Personen`), get = () => list(id).find((p) => p.id === person), p0 = get(); if (!p0) return peopleSheet(id);
  page.sheet(shown(p0), lives(() => {
    const p = get(), all = list(id), g = of(id), on = (m) => store.who(id).devices.get(m.uid)?.on || T`Gerät`; if (!p) { setTimeout(() => peopleSheet(id)); return []; }
    const to = (title, text, action, act) => () => ask(title, text, action, async () => { await act(); if ($('sheet').open) peopleSheet(id); });
    const uids = (f) => p.devices.filter(f).map((m) => m.uid);
    const mayRemove = p.devices.length ? p.devices.every((m) => group.mayRemove(g, m)) : group.isAdmin(g), mayDismiss = p.admin && p.devices.filter((m) => m.admin).every((m) => group.mayDismiss(g, m));
    const back = () => personSheet(id, person);
    return [el('.me', {}, faces.face(id, p.id, p.name, 64), role(p, all) && el('p.soft', {}, role(p, all))),
      !p.devices.length && el('p', {}, T`Diese Person hat hier gerade kein Gerät. Lade sie ein, dann kann sie sich beim Beitreten wieder auswählen.`),
      p.devices.length > 0 && el('.card', {}, p.devices.map((m) => el('.row', {}, el('.grow', {}, el('span', {}, m.me ? T`${on(m)} (dieses)` : on(m), el('small.small.soft', {}, [p.devices.length > 1 && m.admin && T`Admin`, m.joined > 0 && T`dabei seit ${dateOf(m.joined)}`].filter(Boolean).join(' · ')))),
        p.devices.length > 1 && group.mayRemove(g, m) && el('button.btn.danger', { 'aria-label': T`${on(m)} entfernen`, onclick: to(T`«${on(m)}» entfernen?`, T`Dieses Gerät bekommt keine neuen Änderungen mehr. ${p.name} bleibt mit den anderen Geräten dabei.`, T`Entfernen`, () => drop(id, [m], null)) }, T`Entfernen`)))),
      p.me && faces.dressing(back),
      (p.me || group.isAdmin(g)) && el('button.btn.line', { 'data-key': 'x:name', onclick: () => nameSheet(id, p) }, icon('edit'), T`Name ändern`),
      p.devices.some((m) => group.mayAppoint(g, m)) && [el('button.btn.tint', { 'data-key': 'x:admin', onclick: () => change(id, () => sync.appoint(id, uids((m) => !m.admin), true)) }, icon('shield'), p.admin ? T`Alle Geräte zu Admins machen` : T`Zum Admin machen`),
        el('p.soft.small', {}, T`Admins können Personen entfernen, andere zu Admins machen und die Regeln ändern.`)],
      !p.me && p.devices.some((m) => group.mayHandOver(g, m)) && el('button.btn.line', { onclick: to(T`Haushalt an ${p.name} übergeben?`, T`${p.name} ist dann Hauptadmin, und nur ${p.name} kann das wieder ändern. Du bleibst Admin.`, T`Übergeben`, () => change(id, async () => {
        // Der Haushalt gehört einem Gerät. Wer mehrere hat, ist mit den anderen Admin.
        const rest = p.devices.slice(1).filter((m) => !m.admin).map((m) => m.uid); if (rest.length) await sync.appoint(id, rest, true); await sync.handOver(id, p.devices[0].uid);
      })) }, T`Haushalt übergeben`),
      mayDismiss && el('button.btn.line', { onclick: p.me ? to(T`Admin-Rechte abgeben?`, T`Zurückgeben kann sie dir nur ein anderer Admin.`, T`Abgeben`, () => change(id, () => sync.appoint(id, uids((m) => m.admin), false))) : () => change(id, () => sync.appoint(id, uids((m) => m.admin), false)) }, p.me ? T`Admin-Rechte abgeben` : T`Admin-Rechte entziehen`),
      p.me && el('button.btn.text', { onclick: () => whoSheet(id, false) }, T`Ich bin jemand anderes`),
      mayRemove && el('button.btn.danger', { onclick: to(T`${p.name} entfernen?`, p.devices.length ? T`${p.name} bekommt keine neuen Änderungen mehr. Was schon auf dem Gerät dieser Person ist, bleibt dort. Offene Einladungen gelten nicht mehr.` : T`${p.name} steht dann nicht mehr bei den Personen.`, T`Entfernen`, () => drop(id, p.devices, p)) }, T`Aus dem Haushalt entfernen`)];
  }), back);
}
/** Die ganze Person mit allen Geräten und was über sie dasteht, oder nur ein verlorenes Gerät (p null). */
async function drop(id, all, p) {
  const gone = Object.assign({}, ...all.map((m) => group.goneDevice(m.uid)), p && { ...group.gonePerson(p.id), ...faces.goneFace(p.id), ...wishes.gone(id, p.id) });
  if (!all.length || await change(id, () => sync.remove(id, all.map((m) => m.uid)))) {
    // Vielleicht kam erst eben an, wie die Person heisst: Auch das soll nicht stehen bleiben.
    if (all.length) await page.syncHome(id); note(id, gone); page.render();
  }
}
function nameSheet(id, p) {
  const name = el('input', { type: 'text', value: p.name, maxLength: group.LONGEST_NAME });
  page.formSheet(T`Name ändern`, el('form.col', { onsubmit: (e) => { e.preventDefault(); const called = group.short(name.value); if (!called) return; if (p.me) db.set('myName', called); note(id, group.noteName(p.id, called)); page.render(); personSheet(id, p.id); look(id); } }, field(T`Name`, name), el('button.btn', { type: 'submit' }, T`Speichern`)));
  name.focus(); name.select();
}

// ---------------------------------------------------------------- einladen

const isOpen = (i) => i.state === 'OPEN' && i.until > Date.now();
/** Wer in einem anderen Haushalt schon dabei ist, bekommt die Einladung direkt in der App: [{home, person}]. */
function friends(id) {
  const there = new Set(of(id).members.map((m) => m.uid)), out = [];
  for (const h of store.all()) if (h.id !== id && sync.isShared(h.id) && !page.stopped(h.id)) for (const p of list(h.id)) {
    if (p.me || !p.devices.length || p.devices.some((m) => there.has(m.uid))) continue;
    p.devices.forEach((m) => there.add(m.uid)); out.push({ home: h.id, person: p });
  }
  return out;
}
const linkTo = (code) => location.origin + location.pathname + '#' + showCode(code);
const smsText = (home, code) => T`Komm in unseren Haushalt "${home.slice(0, 24)}" in der App Virtuelle Küche:` + ' ' + linkTo(code);
const longText = (home, code) => T`Komm in meinen Haushalt «${home}» in der App «Virtuelle Küche». iPhone oder Browser: ${linkTo(code)}\nAndroid-App: Haushalte öffnen, dann Beitreten, mit dem Code ${showCode(code)}`;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
/** Öffnet die Nachrichten mit dem Text darin; an wen sie geht, wählt man dort. */
const sendSms = (home, code) => { const a = el('a', { href: `sms:${isApple ? '&' : '?'}body=${encodeURIComponent(smsText(home, code))}` }); document.body.append(a); a.click(); a.remove(); };
async function pass(home, code) {
  const text = longText(home, code);
  if (navigator.share) return navigator.share({ text }).catch(() => {});
  try { await navigator.clipboard.writeText(text); page.toast(T`Einladung kopiert`); } catch { page.toast(showCode(code)); }
}
/** Die Einladung als QR-Code, als Buchstaben und zum Verschicken. */
async function card(home, i) {
  if (!window.qrcode) await page.loadScript('vendor/qrcode.js').catch(() => {});
  let img = null;
  if (window.qrcode) {
    // Dieselbe Adresse wie in der Android-App, damit beide den Code lesen können.
    const q = window.qrcode(0, 'M'); q.addData('pantryscan://join/' + i.code); q.make();
    img = el('img.qr', { src: q.createDataURL(8, 24), alt: T`QR-Code mit der Einladung` });
  }
  return [img, el('p.code', {}, showCode(i.code)), el('p.small.soft', {}, T`Der Code gilt bis ${dateOf(i.until)} für eine Person. Gib ihn nur jemandem, dem du vertraust.`),
    el('.btns', {}, el('button.btn.tint', { onclick: () => sendSms(home, i.code) }, icon('note'), T`Als SMS`), el('button.btn.tint', { onclick: () => pass(home, i.code) }, icon('share'), T`Einladung senden`))].filter(Boolean);
}
/** Lädt jemanden ein. sent: eine Einladung von vorher; ist sie vorbei, macht sie der neuen Platz. */
async function inviteSheet(id, sent = null) {
  const home = homeName(id), back = el('button.btn.text', { onclick: () => peopleSheet(id) }, icon('back'), T`Alle Personen`);
  const away = async (i) => { if (await page.online(async () => { await withdraw(id, i); return true; })) peopleSheet(id); };
  if (sent && isOpen(sent)) {
    const parts = sent.to.length ? [el('p', {}, T`${sent.who} sieht die Einladung in der App und kann bis ${dateOf(sent.until)} zusagen oder ablehnen.`)] : await card(home, sent);
    return page.sheet(sent.who ? T`Einladung für ${sent.who}` : T`In «${home}» einladen`, parts, el('button.btn.danger', { onclick: () => away(sent) }, T`Einladung zurückziehen`), back);
  }
  const known = friends(id); let friend = null;
  const name = el('input', { type: 'text', value: sent?.who ?? '', maxLength: group.LONGEST_NAME, autocomplete: 'off' }), words = el('textarea', { rows: 2, maxLength: group.LONGEST_NOTE, value: sent?.note ?? '' }), called = field(T`Name der Person`, name);
  const make = async (then) => {
    const f = friend, r = await page.online(() => invite(id, f?.person.name ?? name.value, words.value, f)); if (!r) return;
    if (sent) await page.online(() => withdraw(id, sent)); then(r.ok);
  };
  // Niemand braucht einen zweiten Code zum Zeigen, solange der erste nicht benutzt ist.
  const show = () => { const made = sync.sent(id).find((i) => isOpen(i) && !i.to.length && i.who === group.short(name.value) && i.note === words.value.trim()); if (made) inviteSheet(id, made); else make((i) => inviteSheet(id, i)); };
  const chips = el('.chips', { role: 'group', 'aria-label': T`Aus deinen anderen Haushalten` }, known.map((f) => el('button', { type: 'button', 'aria-pressed': 'false', onclick: (e) => { friend = friend === f ? null : f; for (const b of chips.children) b.setAttribute('aria-pressed', String(!!friend && b === e.currentTarget)); fill(); } }, known.filter((x) => same(x.person.name, f.person.name)).length > 1 ? `${f.person.name} (${homeName(f.home)})` : f.person.name)));
  const ways = el('.col'), fill = () => {
    called.hidden = !!friend;
    ways.replaceChildren(...(friend ? [el('button.btn', { onclick: () => make((i) => { peopleSheet(id); page.toast(T`Einladung an ${i.who} ist unterwegs`); }) }, icon('bell'), T`${friend.person.name} einladen`)]
      : [el('button.btn', { onclick: () => make((i) => { sendSms(home, i.code); inviteSheet(id, i); }) }, icon('note'), T`Als SMS senden`), el('.btns', {}, el('button.btn.line', { onclick: () => make((i) => { pass(home, i.code); inviteSheet(id, i); }) }, icon('share'), T`Anders senden`), el('button.btn.line', { onclick: show }, T`QR-Code zeigen`)),
        el('p.soft.small', {}, T`Die Einladung gilt sieben Tage für eine Person. Gib sie nur jemandem, dem du vertraust.`)]));
  };
  fill();
  page.formSheet(T`In «${home}» einladen`, known.length > 0 && [el('h3', {}, T`Aus deinen anderen Haushalten`), chips], called, field(T`Nachricht (freiwillig)`, words), ways,
    sent && el('button.btn.danger', { onclick: () => away(sent) }, T`Aus der Liste nehmen`), back);
}
async function invite(id, who, words, friend) {
  const to = friend?.person.devices.map((m) => m.uid) ?? [], i = await sync.invite(id, { by: myName(id), who, note: words, to });
  if (friend) note(friend.home, group.noteKnock({ id: i.place, to, code: i.code, home: homeName(id), by: sync.uid(id), who: myName(friend.home), note: i.note, until: i.until }));
  return i;
}
async function withdraw(id, i) {
  await sync.withdraw(id, i.place);
  for (const h of store.all()) if (store.knocks(h.id).some((k) => k.id === i.place)) note(h.id, group.goneKnock(i.place));
}

// ---------------------------------------------------------------- eingeladen werden

/** Zugesagt oder abgelehnt: Das muss niemand mehr sehen. */
export function answered(code) { for (const h of store.all()) for (const k of store.knocks(h.id)) if (k.code === code) note(h.id, group.goneKnock(k.id)); }
function knocking() {
  const out = new Map();
  for (const h of store.all()) if (sync.isShared(h.id)) for (const k of group.waitingFor(store.knocks(h.id), sync.uid(h.id))) out.set(k.id, { from: h.id, ...k });
  return [...out.values()].sort((a, b) => a.until - b.until);
}
const asking = (key, title, ...kids) => el('.card.pad.col.invite', { 'data-key': key }, el('b', {}, title), ...kids);
/** Wie es um die Abstimmung über den Hauptadmin steht, der nicht mehr kommt, deine Stimme, oder der Weg, eine zu beginnen. null, wo es nichts gibt. */
function voteCard(id, waitsOnly = false) {
  const g = of(id), poll = group.running(g), all = list(id), me = all.find((p) => p.me);
  const mine = poll && me?.devices.map((m) => poll.votes[m.uid]).find((v) => v !== undefined), may = poll && group.mayVote(g) && !me.devices.some((m) => !m.me && m.uid in poll.votes);
  if (waitsOnly ? !may || mine !== undefined : !poll && !group.mayCall(g)) return null;
  const who = all.find((p) => p.owner)?.name ?? T`ein Admin`, since = dateOf(g.seen), says = (yes) => () => change(id, () => sync.vote(id, yes));
  if (!poll) return asking('v:call', T`Seit ${since} war ${who} nicht mehr da`, el('p', {}, T`Ihr könnt abstimmen, ob alle anderen Admins werden. Die Abstimmung dauert sieben Tage und endet, wenn ${who} die App öffnet.`), el('button.btn', { onclick: () => change(id, () => sync.callVote(id)) }, T`Abstimmung starten`));
  return asking('v:vote', T`Sollen alle anderen Admins werden?`, el('p', {}, T`Seit ${since} war ${who} nicht mehr da. Die Abstimmung läuft bis ${dateOf(group.pollEnds(poll))}.`), el('p', {}, el('b', {}, T`Dafür: ${group.pollYes(poll)} · Dagegen: ${group.pollNo(poll)}`)),
    mine !== undefined && el('p', {}, mine ? T`Du bist dafür.` : T`Du bist dagegen.`),
    may && el('.btns', {}, mine !== true && el('button.btn', { onclick: says(true) }, T`Dafür`), mine !== false && el('button.btn.line', { onclick: says(false) }, T`Dagegen`)));
}
/** Was auf der Startseite auf eine Antwort wartet: wer du bist, Einladungen von Leuten, die du kennst, und eine Abstimmung. */
export function news(id) {
  const quoted = (t) => el('p', {}, T`«${t}»`);
  return [asks(id) && asking('n:who', T`Wer bist du?`, el('p', {}, T`So wissen alle in «${homeName(id)}», wer was plant.`), el('button.btn', { onclick: () => whoSheet(id, true) }, T`Auswählen`)),
    ...knocking().map((k) => asking('n:' + k.id, T`${list(k.from).find((p) => p.devices.some((m) => m.uid === k.by))?.name || k.who || T`Jemand`} lädt dich in «${k.home}» ein`, k.note && quoted(k.note), el('p.small', {}, T`Alle dort sehen dann deinen Namen und wie du isst.`),
      el('.btns', {}, el('button.btn', { onclick: () => join({ code: k.code, who: myName(k.from) }, page.toast) }, T`Beitreten`), el('button.btn.line', { onclick: () => decline(k.code, page.toast) }, T`Ablehnen`)))),
    sync.isShared(id) && !page.stopped(id) && voteCard(id, true)].filter(Boolean);
}
/** Essen in anderen Haushalten, zu denen du noch nichts gesagt hast: [{home, invite, dishes}]. */
export function elsewhere(here) {
  if (!uses('WEEK')) return [];
  return store.all().filter((h) => h.id !== here && sync.isShared(h.id) && !page.stopped(h.id)).flatMap((h) => { const t = store.table(h.id); return kitchen.open(t, sync.me(h.id)).filter((i) => i.day >= isoDay()).map((invite) => ({ home: h.id, invite, when: mealtime.mealAt(t, invite), dishes: t.plan.filter((p) => p.day === invite.day && p.meal === invite.meal).map((p) => p.name).join(', ') })); });
}

const notValid = () => T`Dieser Code ist nicht gültig oder wurde schon benutzt. Lass dir einen neuen geben.`;
/** Tritt bei. fail bekommt zu hören, warum es nicht ging. */
async function join({ code, who }, fail) {
  const r = await page.online(() => sync.join(code, group.short(who) || db.get('myName', '') || T`Neues Gerät`, who), fail); if (!r) return;
  answered(code); if (!r.ok) { seen = null; page.render(); fail(notValid()); return; }
  seen = null; page.joined(r.ok.id, code);
}
async function decline(code, fail) {
  if (!await page.online(async () => { await sync.decline(code); await sync.dropAccount(); return true; }, fail)) return;
  answered(code); seen = null; page.declined(code); page.toast(T`Einladung abgelehnt`);
}
/** Die Einladung, die zuletzt nachgesehen wurde, bis sie beantwortet ist: Auf der Willkommensseite bleibt sie so stehen, wenn sich etwas neu zeichnet. */
let seen = null;
/** Sagt im Formular, das gerade dasteht, was nicht ging: Auf der Willkommensseite ist es nach dem Zeichnen ein neues. */
let tell = () => {};
const tried = new Set();
/** Beitreten in zwei Schritten: Code eingeben oder QR-Code scannen, dann sehen, wer wohin einlädt, und zu- oder absagen. start: ein Code aus einem Link, er wird gleich nachgesehen. */
export function joinForm(start = '') {
  const box = el('.col'), code = el('input', { type: 'text', value: start, placeholder: 'ABCD-EFGH-JKLM-NPQR', autocomplete: 'off', autocapitalize: 'characters', spellcheck: false }), error = el('p.red', { role: 'alert', hidden: true });
  const fail = (t) => { error.textContent = t; error.hidden = false; };
  const openIt = async () => {
    error.hidden = true; const c = parseCode(code.value); if (!c) return fail(T`Der Code hat 16 Zeichen, zum Beispiel ABCD-EFGH-JKLM-NPQR.`);
    tried.add(c); const r = await page.online(() => sync.look(c), fail); if (!r) return;
    if (!r.ok) { await page.online(() => sync.dropAccount()); return fail(notValid()); }
    if (r.ok.here) return page.already(r.ok.here, c);
    seen = r.ok; if ($('sheet').open) page.onClose(gone); letterIn();
  };
  // Wer schliesst, ohne beizutreten, lässt kein Konto zurück.
  const gone = () => { seen = null; locked(() => sync.dropAccount()).catch(() => {}); };
  const letterIn = () => {
    const i = seen; error.hidden = true;
    box.replaceChildren(el('h3', {}, i.home ? T`Einladung in «${i.home}»` : T`Einladung in einen Haushalt`), ...[i.by && el('p', {}, el('b', {}, T`${i.by} lädt dich ein.`)), i.note && el('p', {}, T`«${i.note}»`)].filter(Boolean),
      el('p.soft.small', {}, T`Alle in diesem Haushalt sehen dann deinen Namen und wie du isst. Deine anderen Haushalte sehen sie nicht. Tritt nur bei, wenn du die Leute kennst.`), error,
      el('button.btn', { onclick: () => join(i, (t) => tell(t)) }, T`Beitreten`), el('button.btn.line', { onclick: () => decline(i.code, fail) }, T`Ablehnen`), ...(/Android/.test(navigator.userAgent) ? [el('a.btn.text', { href: 'pantryscan://join/' + i.code }, T`In der App öffnen`)] : []));
  };
  const typeIt = () => {
    const place = el('.col'), scan = el('button.btn.tint', { type: 'button', onclick: () => page.scanQr(place, scan, (c) => { code.value = showCode(c); openIt(); }, fail) }, icon('camera'), T`QR-Code scannen`);
    box.replaceChildren(el('form.col', { onsubmit: (e) => { e.preventDefault(); openIt(); } }, el('p.soft.small', {}, T`Mit dem Code oder dem QR-Code aus der Einladung siehst du zuerst, wer dich einlädt.`), scan, place, field(T`Oder Code eingeben`, code), error, el('button.btn', { type: 'submit' }, T`Weiter`)));
  };
  tell = (t) => { if (!seen) typeIt(); fail(t); };
  const c = parseCode(start);
  if (seen && seen.code === c) letterIn(); else { typeIt(); if (c && !tried.has(c)) setTimeout(() => { if (box.isConnected) openIt(); }); }
  return box;
}
