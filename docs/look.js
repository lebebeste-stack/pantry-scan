// Aussehen auf diesem Gerät: hell oder dunkel, Farbe und Kontrast. Rechnet die Farben wie Appearance.kt der App.
import { db } from './core.js';
import { t as T } from './i18n.js';

export const SHADES = [['', T`Automatisch`], ['light', T`Hell`], ['dark', T`Dunkel`]];
/** Kennung, Name, Winkel auf dem Farbkreis, Abstand von Grau (OKLCH). Die Farben des Hintergrundbilds verrät ein Browser nicht. */
export const TINTS = [['green', T`Grün`, 158, 0.115], ['teal', T`Türkis`, 200, 0.1], ['blue', T`Blau`, 258, 0.15], ['violet', T`Violett`, 300, 0.15], ['berry', T`Beere`, 358, 0.165], ['orange', T`Orange`, 50, 0.135], ['grey', T`Grau`, 255, 0.012]];
export const CONTRASTS = [['normal', T`Normal`], ['more', T`Stärker`], ['most', T`Maximal`]];

/** Farbe in OKLab in die drei Lichter des Bildschirms (Björn Ottosson, gemeinfrei). */
function linear(light, a, b) {
  const l = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (light - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
/** Die Farbe dieses Tons, die so viel Licht abgibt (0 bis 1). */
function shine(hue, chroma, light) {
  const a = chroma * Math.cos(hue * Math.PI / 180), b = chroma * Math.sin(hue * Math.PI / 180);
  let low = 0, high = 1;
  for (let i = 0; i < 16; i++) { const l = (low + high) / 2, [r, g, u] = linear(l, a, b); if (0.2126 * r + 0.7152 * g + 0.0722 * u < light) low = l; else high = l; }
  return linear((low + high) / 2, a, b);
}
const shows = (rgb) => rgb.every((x) => x >= -0.0005 && x <= 1.0005);
/** Eine Farbe in jeder Helligkeit, 0 schwarz bis 100 weiss (CIE L*): Bei gleicher Zahl sind zwei Farben gleich hell, der Kontrast hängt also nicht vom Farbton ab. */
export const tones = (hue, chroma) => (tone) => {
  if (tone <= 0) return '#000000'; if (tone >= 100) return '#ffffff';
  const light = tone > 8 ? ((tone + 16) / 116) ** 3 : tone / 903.3;
  let best = shine(hue, chroma, light);
  // Nahe bei Schwarz und Weiss zeigt ein Bildschirm keine kräftigen Farben: so kräftig, wie er kann.
  if (!shows(best)) { let weak = 0, strong = chroma; best = shine(hue, 0, light); for (let i = 0; i < 9; i++) { const c = (weak + strong) / 2, x = shine(hue, c, light); if (shows(x)) { weak = c; best = x; } else strong = c; } }
  return '#' + best.map((x) => { const v = Math.min(1, Math.max(0, x)); return Math.round((v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055) * 255).toString(16).padStart(2, '0'); }).join('');
};
/** «Dabei» ist grün, auch wo die Seite eine andere Farbe hat. */
const green = tones(TINTS[0][2], TINTS[0][3]), red = tones(27, 0.19), gold = tones(75, 0.15);

/** Alle Farben der Seite, {'--name': Farbe}. --strong ist die Fläche einer Kachel, die gebraucht wird: Bei Nacht blendeten viele davon in der kräftigen Farbe. Schrift ist auf allem lesbar, worauf sie steht, und Ränder von Knöpfen heben sich ab; test/look.mjs misst es. */
export function colours(dark, tint = 'green', contrast = 'normal') {
  const [, , hue, chroma] = TINTS.find(([k]) => k === tint) ?? TINTS[0], plain = tint === 'grey', at = Math.max(0, CONTRASTS.findIndex(([k]) => k === contrast));
  const main = tones(hue, chroma), second = tones(hue, chroma * 0.36), third = tones(hue + 60, chroma * 0.6), grey = tones(hue, chroma * 0.055), greyer = tones(hue, chroma * 0.11);
  // Grau braucht mehr: Ein mittelgrauer Knopf sieht aus wie ausgeschaltet. Auf seinen kräftigeren Flächen brauchen am Tag auch Daten und Warnungen mehr.
  const t = (...x) => x[at], strong = (normal, more, most) => (plain ? t(more, more, most) : t(normal, more, most));
  return dark ? {
    '--bg': grey(t(6, 5, 0)), '--card': grey(t(12, 12, 8)), '--bar': grey(t(17, 17, 12)), '--rest': grey(t(22, 22, 17)), '--text': grey(t(90, 97, 100)), '--soft': greyer(t(80, 89, 96)), '--line': greyer(t(30, 55, 78)), '--rim': greyer(t(60, 74, 92)),
    '--main': main(strong(80, 84, 87)), '--on-main': main(t(20, 6, 0)), '--tint': main(t(30, 28, 25)), '--on-tint': main(t(90, 98, 100)), '--strong': main(t(30, 28, 25)), '--on-strong': main(t(90, 98, 100)), '--tint2': second(t(30, 28, 25)), '--on-tint2': second(t(90, 98, 100)),
    '--third': third(t(80, 85, 89)), '--on-third': third(t(20, 6, 0)), '--third-tint': third(t(30, 28, 25)), '--red': red(t(80, 84, 88)), '--yes': green(t(80, 84, 87)), '--on-yes': green(t(20, 6, 0)), '--gold': gold(78),
    // Linie und Rand der Zeichnungen: Bei Nacht ist der Rand nicht heller als die Schrift, sonst blendete eine Liste voll davon.
    '--ink': t('#43302a', '#43302a', '#000000'), '--paper': at === 2 ? '#fffdf6' : grey(t(90, 97, 100)),
  } : {
    '--bg': grey(t(98, 98, 100)), '--card': grey(t(94, 94, 96)), '--bar': grey(t(92, 92, 95)), '--rest': grey(t(90, 89, 93)), '--text': grey(t(10, 5, 0)), '--soft': greyer(t(30, 20, 8)), '--line': greyer(t(80, 58, 30)), '--rim': greyer(t(50, 38, 12)),
    '--main': main(strong(40, 32, 24)), '--on-main': '#ffffff', '--tint': main(strong(90, 84, 88)), '--on-tint': main(t(10, 5, 0)), '--strong': main(strong(40, 32, 24)), '--on-strong': '#ffffff', '--tint2': second(strong(90, 84, 88)), '--on-tint2': second(t(10, 5, 0)),
    '--third': third(t(plain ? 38 : 40, 32, 23)), '--on-third': '#ffffff', '--third-tint': third(t(90, 84, 88)), '--red': red(t(plain ? 38 : 40, 32, 24)), '--yes': green(t(40, 32, 24)), '--on-yes': '#ffffff', '--gold': gold(t(50, 40, 40)),
    '--ink': t('#43302a', '#43302a', '#000000'), '--paper': '#fffdf6',
  };
}

/** Die Farben der Haushalte (HomeColour in HomeLook.kt): Winkel auf dem Farbkreis, Abstand von Grau. */
const HOMES = { BLUE: [258, 0.15], ORANGE: [50, 0.135], GREEN: [158, 0.115], VIOLET: [300, 0.15], MUSTARD: [95, 0.11], BERRY: [358, 0.165], TEAL: [200, 0.1], GREY: [255, 0.012] };
/** Hinter dem Symbol, das Symbol selbst, und hinter dem Namen oben auf der Seite. */
const homeTones = (k, dark) => { const [hue, chroma] = HOMES[k], strong = tones(hue, chroma); return [strong(dark ? 80 : 40), dark ? strong(20) : '#ffffff', tones(hue, chroma * 0.4)(dark ? 19 : 91)]; };
let title = null;
/** Welche Farbe der offene Haushalt hat; null: keine eigene. */
export function setTitle(k) { if (k !== title) { title = k; applyLook(); } }

const night = matchMedia('(prefers-color-scheme: dark)'), sharp = matchMedia('(prefers-contrast: more)');
const known = (list, k) => (list.some(([x]) => x === k) ? k : undefined);
/** Was gilt. Solange jemand hier nichts wählt, zählen die Einstellungen des Geräts. */
export function look() { const l = db.get('look') ?? {}; return { shade: known(SHADES, l.shade) ?? '', tint: known(TINTS, l.tint) ?? 'green', contrast: known(CONTRASTS, l.contrast) ?? (sharp.matches ? 'more' : 'normal') }; }
export const isDark = () => (look().shade ? look().shade === 'dark' : night.matches);
export function applyLook() {
  const { shade, tint, contrast } = look(), root = document.documentElement, usual = !shade && tint === 'green' && contrast === 'normal';
  const day = colours(false, tint, contrast), dark = colours(true, tint, contrast), now = isDark() ? dark : day;
  // Ohne eigene Wahl stehen dieselben Farben in app.css. Sonst merkt sich early.js sie, damit die Seite beim Öffnen nicht erst anders aussieht.
  for (const k of Object.keys(now)) if (usual) root.style.removeProperty(k); else root.style.setProperty(k, now[k]);
  root.style.colorScheme = shade; if (contrast === 'normal') delete root.dataset.contrast; else root.dataset.contrast = contrast;
  document.querySelectorAll('meta[name=theme-color]').forEach((m, i) => { const d = shade ? isDark() : i > 0; m.content = title ? homeTones(title, d)[2] : (d ? dark : day)['--bg']; });
  for (const k of Object.keys(HOMES)) homeTones(k, isDark()).forEach((c, i) => root.style.setProperty(['--home-', '--on-home-', '--soft-home-'][i] + k, c));
  clearTimeout(bars); bars = setTimeout(tellBars, 300, now);
  if (title) root.style.setProperty('--title', `var(--soft-home-${title})`); else root.style.removeProperty('--title');
  try { if (usual) db.del('paint'); else db.set('paint', { shade, contrast, light: day, dark }); } catch { /* Speicher voll: dann erst nach dem Laden */ }
}
/** Android malt den Streifen unter einer installierten App (dort, wo die Gestenleiste liegt) in der Farbe aus dem Manifest, und das kennt nur eine. Darum gibt sw.js es mit der Farbe der unteren Leiste heraus, wie sie hier gerade ist. */
let bars = 0;
async function tellBars({ '--bar': bar, '--bg': bg }) {
  try {
    const c = await caches.open('look'), now = JSON.stringify([bar, bg]); if (await (await c.match('bars'))?.text() === now) return;
    await c.put('bars', new Response(now)); const link = document.querySelector('link[rel=manifest]'); if (navigator.serviceWorker?.controller) link.href = link.getAttribute('href');
  } catch { /* ohne Speicher bleibt die Farbe, die im Manifest steht */ }
}
export function setLook(change) { db.set('look', { ...db.get('look'), ...change }); applyLook(); }
night.addEventListener?.('change', applyLook); sharp.addEventListener?.('change', applyLook);
applyLook();
