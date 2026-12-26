// Texte in der gewählten Sprache. Im Code stehen sie auf Deutsch: t`${n} Zutaten`; texts.js hat die Übersetzungen.
import TEXTS from './texts.js';

/** Kennung wie in der Android-App (AppLanguage), Eigenname, Sprachkennung, Spalte in texts.js. */
export const LANGUAGES = [['DE', 'Deutsch', 'de-CH', -1], ['EN', 'English (US)', 'en-US', 0], ['EN_GB', 'English (UK)', 'en-GB', 0], ['EN_AU', 'English (Australia)', 'en-AU', 0], ['FR', 'Français', 'fr-FR', 1], ['IT', 'Italiano', 'it-IT', 2], ['ES', 'Español', 'es-ES', 3]];
const KEY = 'ps.lang';
export const chosen = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? ''; } catch { return ''; } };
/** Gilt ab dem nächsten Laden der Seite; '' folgt wieder dem Gerät. */
export const choose = (k) => { if (k) localStorage.setItem(KEY, JSON.stringify(k)); else localStorage.removeItem(KEY); };
/** Die Sprache zu einer Kennung wie «fr-CH»; was es nicht gibt, ist Englisch. */
export function languageOf(tag) {
  const [l, ...rest] = tag.split('-'), land = rest.at(-1)?.toUpperCase();
  if (l !== 'en') return LANGUAGES.find((x) => x[2].startsWith(l + '-'))?.[0] ?? 'EN';
  return ['AU', 'NZ'].includes(land) ? 'EN_AU' : ['GB', 'IE', 'ZA', 'IN', 'MT', 'SG', 'HK', 'KE', 'NG'].includes(land) ? 'EN_GB' : 'EN';
}
const [id, , tag, column] = LANGUAGES.find(([k]) => k === chosen()) ?? LANGUAGES.find(([k]) => k === languageOf(navigator.language || 'de'));
export const lang = id, locale = tag, german = column < 0;
document.documentElement.lang = tag;

const AMERICAN = [[/ecognise/g, 'ecognize'], [/oghurt/g, 'ogurt'], [/\blitre/g, 'liter'], [/\bTins\b/g, 'Cans'], [/olour/g, 'olor'], [/\bGrey\b/g, 'Gray']];
/** Texte ohne Übersetzung, für die Tests. */
export const missing = new Set();
/** t`…${wert}…` oder t('…'). Leerzeichen am Rand bleiben. Was hinter ¦ steht, sieht niemand: Es unterscheidet, was auf Deutsch gleich heisst und sonst nicht, «Weiter» zum nächsten Schritt (Next) und «Weiter¦nach der Pause» (Resume). */
export function t(text, ...values) {
  const key = typeof text === 'string' ? text : text.reduce((a, b, i) => `${a}{${i - 1}}${b}`);
  let to = key.replace(/¦.*/s, '');
  if (!german && key) {
    const row = TEXTS[key.trim()];
    if (!row) missing.add(key); else to = key.match(/^\s*/)[0] + row[column] + key.match(/\s*$/)[0];
    if (id === 'EN') for (const [a, b] of AMERICAN) to = to.replace(a, b);
  }
  return values.length ? to.replace(/\{(\d)\}/g, (m, i) => values[i]) : to;
}
