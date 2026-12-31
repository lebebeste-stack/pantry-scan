// Benachrichtigungen, solange die Seite zu ist (Web Push). Die Seite kann nicht selbst nachsehen, aber der Hersteller des Browsers stellt ihr Nachrichten zu. Ein Konto braucht es nicht: Jedes Gerät macht
// sich ein Schlüsselpaar und legt es mit seiner Adresse verschlüsselt in den Haushalt («bell|<Gerät>»). Wer dort drin ist, darf klingeln; das tun die Android-Geräte, wenn sie etwas geschickt haben (WebBell.kt).
// Was in der Nachricht steht, sagt nur, wo nachzusehen ist. Den Eintrag holt und liest sw.js, mit dem, was book() hier für es bereitlegt.
import { el } from './dom.js';
import { db, store, sync } from './core.js';
import config from './config.js';
import { t as T, locale } from './i18n.js';

let page = null;
/** soon: schickt einen Haushalt bald, toast, open: was jemand auf einer Benachrichtigung angetippt hat. */
export function setup(p) {
  page = p;
  navigator.serviceWorker?.addEventListener('message', (e) => { if (e.data?.bell) page.open(e.data.bell); });
  const tapped = fromAddress(); if (tapped) setTimeout(() => page.open(tapped));
  addEventListener('hashchange', () => { const x = fromAddress(); if (x) page.open(x); });
}
/** sw.js öffnet die Seite mit …/#bell=…, wenn sie zu war. */
function fromAddress() {
  if (!location.hash.startsWith('#bell=')) return null;
  const q = new URLSearchParams(location.hash.slice(6)); history.replaceState(null, '', location.pathname); return Object.fromEntries(q);
}

const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const can = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && 'indexedDB' in window;
/** ON, OFF, DENIED (im Browser abgelehnt), INSTALL (das iPhone kann es nur vom Home-Bildschirm aus), NONE (dieser Browser kann es nicht). */
export const state = () => (!can() ? (isApple && !standalone ? 'INSTALL' : 'NONE') : Notification.permission === 'denied' ? 'DENIED' : db.get('bell') && Notification.permission === 'granted' ? 'ON' : 'OFF');
const shared = () => store.all().filter((h) => sync.isShared(h.id));
/** Ohne geteilten Haushalt gibt es nichts zu melden. */
export const isThere = () => shared().length > 0;

const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
const within = (ms, p) => Promise.race([p, new Promise((_, no) => { setTimeout(() => no(new Error('too slow')), ms); })]);
const keyOf = (uid) => 'bell|' + uid.toLowerCase();

/** Eine neue Adresse mit einem neuen Schlüssel. Die alte gilt danach nicht mehr. */
async function subscribe() {
  const reg = await within(20000, navigator.serviceWorker.ready), old = await reg.pushManager.getSubscription(); if (old) await old.unsubscribe();
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']), pub = await crypto.subtle.exportKey('raw', pair.publicKey);
  // Beim ersten Mal meldet sich der Browser erst bei seinem Hersteller an, das kann dauern.
  const s = await within(60000, reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: new Uint8Array(pub) }));
  const mine = { to: s.endpoint, p256dh: b64(s.getKey('p256dh')), auth: b64(s.getKey('auth')), priv: (await crypto.subtle.exportKey('jwk', pair.privateKey)).d, pub: b64(pub) };
  db.set('bell', { ...mine, mates: {} }); db.del('bell.wish'); return mine;
}

let last = Promise.resolve();
/** Eines nach dem anderen. */
const one = (f) => { const now = last.then(f, f); last = now.catch(() => {}); return now; };

/** In einem Tipp aufrufen: Nur dann fragt der Browser. */
export async function turnOn() {
  if (await Notification.requestPermission() !== 'granted') return false;
  await one(async () => { await subscribe(); await tend(); }); return true;
}
export const turnOff = () => one(async () => {
  db.del('bell'); db.del('bell.wish'); for (const h of shared()) forget(h.id);
  await write(null); const s = await (await within(5000, navigator.serviceWorker.ready)).pushManager.getSubscription(); await s?.unsubscribe();
});
const forget = (id) => { if (store.note(id, { [keyOf(sync.uid(id))]: null })) page.soon(id); };

/** Nach jedem Abgleich: Steht dieses Gerät mit seiner Adresse in jedem geteilten Haushalt, und weiss sw.js, was es wissen muss? */
export function keep() { if (!can()) return; const again = !db.get('bell') && db.get('bell.wish') && Notification.permission === 'granted' && shared().length; if (db.get('bell') || again) one(async () => { if (again && !db.get('bell') && db.get('bell.wish')) await subscribe(); await tend(); }).catch((e) => console.warn('Benachrichtigungen:', String(e))); }
/** Wird der letzte Haushalt gelöscht oder nicht mehr geteilt, gleicht nichts mehr ab. */
export const tidy = () => { if (db.get('bell') && !isThere()) keep(); };
async function tend() {
  let b = db.get('bell'); if (!b) return;
  // Die Erlaubnis kann verschwinden, ohne dass jemand hier ausgeschaltet hat. Kommt sie zurück, geht es ohne Zutun weiter.
  if (Notification.permission !== 'granted') { db.del('bell'); db.set('bell.wish', true); for (const h of shared()) forget(h.id); return write(null); }
  // Aus dem letzten geteilten Haushalt gegangen: Schlüssel und Adresse sollen nicht liegen bleiben. Mit dem nächsten geht es von selbst weiter.
  if (!shared().length) { db.del('bell'); db.set('bell.wish', true); await write(null); const s = await (await within(5000, navigator.serviceWorker.ready)).pushManager.getSubscription(); await s?.unsubscribe(); return; }
  const homes = shared(), noted = (id) => store.raw(id).find((o) => o.type === 'home' && o.key === keyOf(sync.uid(id)));
  const members = (id) => sync.groupOf(id)?.members.map((m) => m.uid) ?? null;
  // Wer geht, kennt den Schlüssel noch, und ebenso ein Haushalt, aus dem dieses Gerät gegangen ist. Und nimmt ein anderes Gerät den Eintrag weg, hört unter dieser Adresse niemand mehr.
  const left = Object.keys(b.mates).some((id) => !homes.some((h) => h.id === id)) || homes.some((h) => { const now = members(h.id); return now && (b.mates[h.id] ?? []).some((uid) => !now.includes(uid)); }), dead = homes.some((h) => noted(h.id)?.deleted && isHere(h.id));
  const s = await (await within(20000, navigator.serviceWorker.ready)).pushManager.getSubscription();
  if (left || dead || s?.endpoint !== b.to) { await subscribe(); b = db.get('bell'); }
  const { mates, ...mine } = b;
  for (const h of homes) { const uid = sync.uid(h.id); if ((!noted(h.id)?.deleted || isHere(h.id)) && store.note(h.id, { [keyOf(uid)]: { uid, ...mine } })) page.soon(h.id); }
  const now = Object.fromEntries(homes.map((h) => [h.id, members(h.id) ?? mates[h.id] ?? []]));
  if (JSON.stringify(now) !== JSON.stringify(mates)) db.set('bell', { ...mine, mates: now });
  await write(book(homes));
}
/** Gerade verlässt dieses Gerät den Haushalt, wenn auch nicht mehr dasteht, wem es gehört. */
const isHere = (id) => store.who(id).devices.has(sync.uid(id));

/** Was sw.js braucht, um einen Eintrag zu holen, zu lesen und in der gewählten Sprache zu sagen. {0} und {1} setzt es selbst ein. */
const book = (homes) => ({
  config, refresh: db.get('account')?.refresh, uid: db.get('account')?.uid, locale, several: store.all().length > 1,
  homes: homes.map((h) => ({ ...sync.lock(h.id), name: h.name, me: sync.me(h.id) })),
  says: {
    app: T`Virtuelle Küche`, news: T`Es gibt etwas Neues.`, someone: T`Jemand`, today: T`Heute`, tomorrow: T`Morgen`, yes: T`Ja`, no: T`Nein`, ask: T`Bist du dabei?`,
    breakfast: T`Morgenessen`, lunch: T`Mittagessen`, dinner: T`Abendessen`,
    eat: T`${'{0}'} lädt dich zum Essen ein`, eatIn: T`${'{0}'} lädt dich in «${'{1}'}» zum Essen ein`, comes: T`${'{0}'} ist dabei`, stays: T`${'{0}'} ist nicht dabei`, off: T`Essen abgesagt`, by: T`Eingeladen von ${'{0}'}`,
    cook: T`${'{0}'} hat dich zum Kochen eingetragen`, come: T`${'{0}'} lädt dich in «${'{1}'}» ein`,
  },
});
let written = '';
/** localStorage gibt es in sw.js nicht. */
async function write(value) {
  const text = JSON.stringify(value); if (text === written) return;
  await new Promise((yes, no) => {
    const open = indexedDB.open('bell', 1); open.onupgradeneeded = () => open.result.createObjectStore('book'); open.onerror = () => no(open.error);
    open.onsuccess = () => { const d = open.result, t = d.transaction('book', 'readwrite'); if (value) t.objectStore('book').put(value, 'now'); else t.objectStore('book').clear(); t.oncomplete = () => { d.close(); yes(); }; t.onerror = t.onabort = () => { d.close(); no(t.error); }; };
  });
  written = text;
}
/** Was hier gemeldet wurde, steht jetzt auf der Seite. */
export const seen = async () => { try { if (db.get('bell')) for (const n of await (await within(5000, navigator.serviceWorker.ready)).getNotifications()) n.close(); } catch { /* dann bleibt es eben stehen */ } };

/** Die Zeile auf der zugeklappten Karte in den Einstellungen. */
export const now = () => (state() === 'ON' ? T`Eingeschaltet` : T`Ausgeschaltet`);
/** Was auf der Karte steht. again: zeichnet sie neu. */
export function part(again) {
  const is = state();
  if (is === 'INSTALL') return [el('p.soft', {}, T`Auf dem iPhone und iPad gibt es Benachrichtigungen nur, wenn du die App über das Symbol auf dem Home-Bildschirm öffnest, ab iOS 16.4.`)];
  if (is === 'NONE') return [el('p.soft', {}, T`Dieser Browser kann keine Benachrichtigungen empfangen.`)];
  if (is === 'DENIED') return [el('p.soft', {}, T`Benachrichtigungen sind in den Einstellungen des Browsers oder des Geräts für diese Seite gesperrt. Erlaube sie dort, dann kannst du sie hier einschalten.`)];
  const says = el('p.soft.small', { role: 'status' }), sw = el('button.switch', { role: 'switch', 'aria-checked': String(is === 'ON'), onclick: async () => {
    if (sw.getAttribute('aria-busy')) return; const on = state() !== 'ON'; sw.setAttribute('aria-busy', 'true'); sw.setAttribute('aria-checked', String(on)); says.textContent = on ? T`Einen Moment …` : '';
    try { if (on) await turnOn(); else await turnOff(); again(); } catch (e) {
      // Halb angemeldet nützt niemandem etwas.
      console.warn('Benachrichtigungen:', String(e)); if (on) await turnOff().catch(() => {}); again(); page.toast(T`Das hat nicht geklappt. Versuch es nochmals.`);
    }
  } }, el('span.grow', {}, el('b', {}, T`Benachrichtigungen auf diesem Gerät`), el('small.small.soft', {}, T`Bei Einladungen, Antworten und Änderungen, die dich betreffen, auch wenn die App geschlossen ist.`)), el('i.knob'));
  return [el('.card', {}, sw), says, el('p.soft.small', {}, T`Verschickt werden sie von den Android-Geräten im Haushalt. Was jemand auf einem iPhone oder im Browser einträgt, siehst du beim nächsten Öffnen.`)];
}
