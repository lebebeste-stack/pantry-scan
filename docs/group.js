// Wer einen Haushalt teilt und wer darin was darf (wie Group.kt der App). Das letzte Wort hat der Server; hier steht dasselbe, damit niemand etwas angeboten bekommt, das abgelehnt würde.
import { parseCode, whole } from './core.js';

const DAY = 864e5;
/** So viele Tage muss weg sein, wer den Haushalt verwaltet, bevor die anderen abstimmen können: etwa drei, sechs und zwölf Monate. Weniger als das Erste nimmt der Server nicht. */
export const REST = 180, RESTS = [90, REST, 365];
const VOTE_DAYS = 7;
/** Nach so vielen Tagen zählt niemand eine Abstimmung mehr aus, und eine neue kann beginnen. */
const VOTE_LAPSES = 30;
export const LONGEST_NAME = 40, LONGEST_NOTE = 120;
const str = (v) => (v === undefined || v === null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v));
/** Ein Name, wie er gezeigt wird: eine Zeile und nicht endlos. */
export const short = (text) => str(text).trim().replace(/\s+/g, ' ').slice(0, LONGEST_NAME).trim();

/**
 * Die Geräte eines geteilten Haushalts und was dort gilt, wie es der Server zuletzt sagte: {members: [{uid, name, owner, admin, me, joined (ms), invite}], ownerless: Niemand ist mehr Hauptadmin, dann sind alle Admins gleich,
 * open: Alle dürfen einladen, rest: Tage, seen: wann zuletzt da war, wer den Haushalt verwaltet, 0: Das hat noch niemand zu zählen begonnen, shut: Einladungen von davor gelten nicht mehr,
 * poll: {since, votes: {Gerät: ja oder nein}} oder null}.
 */
export const NOBODY = { members: [], ownerless: false, open: true, rest: REST, seen: 0, shut: 0, poll: null };
export const mine = (g) => g.members.find((m) => m.me);
export const isAdmin = (g) => mine(g)?.admin === true;
const isOwner = (g) => mine(g)?.owner === true;
/** Wer Admins ihre Rechte nehmen kann: der Hauptadmin, und jeder Admin, wenn es keinen mehr gibt. */
const isHead = (g) => isOwner(g) || (isAdmin(g) && g.ownerless);

export const mayInvite = (g) => !!mine(g) && (g.open || isAdmin(g));
export const mayRemove = (g, m) => !m.me && !m.owner && (m.admin ? isHead(g) : isAdmin(g));
export const mayAppoint = (g, m) => !m.admin && isAdmin(g);
/** Abgeben kann es jeder, solange noch jemand da ist, der den Haushalt verwaltet. */
export const mayDismiss = (g, m) => m.admin && !m.owner && (m.me ? g.members.some((x) => x.admin && !x.me) : isHead(g));
export const mayHandOver = (g, m) => !m.me && isOwner(g);
/** Alles löschen, was online ist. */
export const mayEnd = (g) => isHead(g);
/** Mit diesem Gerät ginge der letzte Admin. */
export const isLast = (g, m) => m.admin && !g.members.some((x) => x.admin && x.uid !== m.uid);
export const runs = (g) => isOwner(g) || (g.ownerless && isAdmin(g));

export const pollYes = (p) => Object.values(p.votes).filter(Boolean).length;
export const pollNo = (p) => Object.keys(p.votes).length - pollYes(p);
export const pollEnds = (p) => p.since + VOTE_DAYS * DAY;
/** Ab wann die anderen abstimmen können (ms), wie es jetzt steht; 0, wenn noch niemand zu zählen begonnen hat. */
const voteFrom = (g) => (g.seen === 0 ? 0 : g.seen + g.rest * DAY);
/** Seit die Abstimmung begann, war niemand da, der den Haushalt verwaltet. */
const counts = (g) => !!g.poll && g.poll.since > g.seen;
export const running = (g, now = Date.now()) => (counts(g) && now < pollEnds(g.poll) ? g.poll : null);
export const mayCall = (g, now = Date.now()) => !!mine(g) && !isHead(g) && voteFrom(g) >= 1 && voteFrom(g) < now && (!counts(g) || now > g.poll.since + VOTE_LAPSES * DAY);
export const mayVote = (g, now = Date.now()) => !!running(g, now) && !isOwner(g) && !!mine(g) && mine(g).joined < g.poll.since;
/** Die Woche ist um, und mehr sagten ja als nein: Wer das zuerst sieht, sagt es dem Server. */
export const isDecided = (g, now = Date.now()) => !!mine(g) && counts(g) && pollYes(g.poll) > pollNo(g.poll) && now >= pollEnds(g.poll) && now < g.poll.since + VOTE_LAPSES * DAY;

// ---------------------------------------------------------------- Personen

const PERSON = 'person|', DEVICE = 'is|', KNOCK = 'ask|';
const isHome = (o) => o.type === 'home' && !o.deleted;
/** Wer wer ist in einem Haushalt: {names: {Person: wie sie heissen will}, devices: {Gerät: {person, on: wie das Gerät heisst}}}. Bei allen dasselbe, und ältere Versionen sehen nur Geräte. Andere können dort alles hingeschrieben haben. */
export function whoIn(entries) {
  const all = (prefix, id) => entries.filter((o) => isHome(o) && str(o[id]).trim() && o.key === prefix + str(o[id]).toLowerCase());
  return {
    names: new Map(all(PERSON, 'id').map((o) => [str(o.id), short(o.who)]).filter(([, n]) => n)),
    devices: new Map(all(DEVICE, 'uid').map((o) => [str(o.uid), { person: (str(o.person).trim() ? str(o.person) : str(o.uid)).slice(0, 64), on: short(o.on) }])),
  };
}
/** Wer nicht gesagt hat, dass ein Gerät auch ihm gehört, ist eine eigene Person mit der Kennung des Geräts. */
export const personOf = (who, uid) => who.devices.get(uid)?.person ?? uid;
/** Die Einträge für store.note. Keiner darf ein Feld «name» haben: Bis App 3.9 würde das den Haushalt umbenennen. */
export const noteDevice = (uid, person, on) => ({ [DEVICE + uid.toLowerCase()]: { uid, person, on: short(on) } });
export const noteName = (person, who) => ({ [PERSON + person.toLowerCase()]: { id: person, who: short(who) } });
export const goneDevice = (uid) => ({ [DEVICE + uid.toLowerCase()]: null, ['bell|' + uid.toLowerCase()]: null });
export const gonePerson = (person) => ({ [PERSON + person.toLowerCase()]: null });
export const isPerson = (o) => o.type === 'home' && (o.key.startsWith(PERSON) || o.key.startsWith(DEVICE));

/** Die Personen eines Haushalts, in der Reihenfolge, in der sie kamen: [{id, name, devices, me, owner, admin}]. Wer nur einen Namen und noch kein Gerät hat, kommt zuletzt. */
export function people(g, who) {
  const by = new Map(); for (const m of g.members) { const p = personOf(who, m.uid); if (!by.has(p)) by.set(p, []); by.get(p).push(m); }
  const one = (id, name, devices) => ({ id, name, devices, me: devices.some((m) => m.me), owner: devices.some((m) => m.owner), admin: devices.some((m) => m.admin) });
  const there = [...by].map(([id, devices]) => one(id, who.names.get(id) ?? (devices.find((m) => m.uid === id) ?? devices[0]).name, devices));
  return [...there, ...[...who.names].filter(([id]) => !by.has(id)).map(([id, name]) => one(id, name, []))];
}

// ---------------------------------------------------------------- Einladungen in andere Haushalte

/** Eine Einladung in einen anderen Haushalt für jemanden, der hier schon dabei ist: Sie liegt bei den Einträgen von hier und zeigt sich nur auf den Geräten to. {id, to, code, home, by, who, note, until (ms), answer}. */
export const noteKnock = (k) => ({ [KNOCK + k.id]: { id: k.id, to: k.to, code: k.code, home: k.home, by: k.by, who: k.who, note: k.note, until: k.until, answer: k.answer ?? '' } });
export const goneKnock = (id) => ({ [KNOCK + id]: null });
export const isKnock = (o) => o.type === 'home' && o.key.startsWith(KNOCK);
export const knocksIn = (entries) => entries.filter((o) => isHome(o) && str(o.id) && o.key === KNOCK + str(o.id)).map((o) => {
  const code = parseCode(str(o.code)); if (!code) return null;
  return { id: str(o.id), to: (Array.isArray(o.to) ? o.to : []).slice(0, 20).map(str), code, home: short(o.home), by: str(o.by), who: short(o.who), note: str(o.note).slice(0, LONGEST_NOTE), until: whole(o.until), answer: str(o.answer) };
}).filter(Boolean);
/** Die hier auf eine Antwort warten, die dringendste zuerst. Mehr, als jemand schickt, stünde nur im Weg. */
export const waitingFor = (knocks, uid, now = Date.now()) => knocks.filter((k) => k.to.includes(uid) && k.until > now).sort((a, b) => a.until - b.until).slice(0, 10);
