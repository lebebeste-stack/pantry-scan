// Erzeugt von kt/avatar.py aus Avatar.kt der App: woraus man sich einen Avatar zusammenstellt. Die Kennungen werden gespeichert und ändern sich nie.
import { t as T } from './i18n.js';

/** Wie er gezeichnet ist: [Kennung, Name]. */
export const STYLES = [['colour', T`Farbig`], ['ink', T`Schwarzweiss`], ['pencil', T`Bleistift`], ['water', T`Wasserfarbe`], ['chalk', T`Kreidetafel`], ['print', T`Einfarbig`]];
/** Wovon es genau eines gibt: {Kennung: [Name, [[Kennung, Name], …]]}. Der erste Teil gilt, wenn man nichts weiss. */
export const SLOTS = {
  head: [T`Kopf`, [['round', T`Rund¦Kopf`], ['oval', T`Oval`], ['square', T`Eckig¦Kopf`], ['pointed', T`Spitz¦Kopf`], ['wide', T`Breit¦Kopf`]]],
  hair: [T`Haare`, [['short', T`Kurz¦Haare`], ['none', T`Ohne¦Haare`], ['buzz', T`Stoppeln¦Haare`], ['parted', T`Scheitel`], ['spiky', T`Igel`], ['quiff', T`Tolle`], ['undercut', T`Undercut`], ['mohawk', T`Irokese`], ['fringeofhair', T`Haarkranz`], ['curls', T`Locken`], ['afro', T`Afro`], ['bigcurls', T`Lange Locken`], ['locs', T`Dreadlocks`], ['bob', T`Bob`], ['fringe', T`Pony`], ['wave', T`Welle`], ['long', T`Lang¦Haare`], ['wavy', T`Wellig`], ['bun', T`Dutt`], ['twobuns', T`Zwei Dutts`], ['ponytail', T`Rossschwanz`], ['braids', T`Zöpfe`], ['sidebraid', T`Seitenzopf`]]],
  eyes: [T`Augen`, [['dots', T`Punkte`], ['round', T`Gross¦Augen`], ['almond', T`Mandel`], ['lashes', T`Wimpern`], ['laughing', T`Lachend`], ['content', T`Zufrieden`], ['wink', T`Zwinkernd`], ['tired', T`Müde`], ['narrow', T`Schmal`], ['stars', T`Sterne`]]],
  brows: [T`Brauen`, [['soft', T`Weich`], ['none', T`Ohne¦Brauen`], ['straight', T`Gerade`], ['bold', T`Kräftig`], ['high', T`Hoch`], ['cheeky', T`Frech`], ['worried', T`Besorgt`], ['raised', T`Eine hoch`]]],
  nose: [T`Nase`, [['small', T`Klein¦Nase`], ['button', T`Knopf`], ['line', T`Strich`], ['broad', T`Breit¦Nase`], ['long', T`Lang¦Nase`], ['pointed', T`Spitz¦Nase`], ['snub', T`Stups`]]],
  mouth: [T`Mund`, [['smile', T`Lächeln`], ['small', T`Klein¦Mund`], ['laugh', T`Lachen`], ['grin', T`Grinsen`], ['lopsided', T`Schief`], ['tongue', T`Zunge`], ['amazed', T`Staunen`], ['lips', T`Lippen`], ['neutral', T`Neutral`], ['hmm', T`Hmm`]]],
  beard: [T`Bart`, [['none', T`Ohne¦Bart`], ['stubble', T`Stoppeln¦Bart`], ['moustache', T`Schnauz`], ['handlebar', T`Zwirbel`], ['goatee', T`Ziegenbart`], ['short', T`Kurz¦Bart`], ['full', T`Voll`], ['long', T`Lang¦Bart`]]],
  glasses: [T`Brille`, [['none', T`Ohne¦Brille`], ['round', T`Rund¦Brille`], ['square', T`Eckig¦Brille`], ['cateye', T`Cat-Eye`], ['reading', T`Lesebrille`], ['sunglasses', T`Sonnenbrille`]]],
  hat: [T`Auf dem Kopf`, [['none', T`Ohne¦Auf dem Kopf`], ['chef', T`Kochmütze`], ['cap', T`Kappe`], ['beanie', T`Wollmütze`], ['bandana', T`Bandana`], ['hijab', T`Hijab`], ['turban', T`Turban`], ['straw', T`Strohhut`], ['band', T`Haarband`], ['catears', T`Katzenohren`], ['flowers', T`Blumen`], ['pot', T`Kochtopf`], ['party', T`Partyhut`]]],
  clothes: [T`Kleidung`, [['tshirt', T`T-Shirt`], ['stripes', T`Streifen`], ['shirt', T`Hemd`], ['hoodie', T`Hoodie`], ['turtleneck', T`Rollkragen`], ['chef', T`Kochjacke`], ['apron', T`Schürze`], ['dungarees', T`Latzhose`], ['top', T`Träger`], ['blazer', T`Blazer`]]],
};
/** Wovon es mehrere geben kann. */
export const EXTRAS = [['cheeks', T`Rote Bäckchen`], ['freckles', T`Sommersprossen`], ['mole', T`Muttermal`], ['dimples', T`Grübchen`], ['wrinkles', T`Fältchen`], ['eyeshadow', T`Lidschatten`], ['studs', T`Ohrstecker`], ['hoops', T`Kreolen`], ['nosering', T`Nasenring`], ['hearingaid', T`Hörgerät`], ['plaster', T`Pflaster`], ['flour', T`Mehl im Gesicht`]];
const FABRIC = [['6fa8a0', T`Türkis`], ['d96f5b', T`Koralle`], ['f0b84e', T`Gelb`], ['7ea35b', T`Grün`], ['4c6a9a', T`Blau`], ['8c6bb1', T`Violett`], ['e59ab0', T`Rosa`], ['efe6d6', T`Creme`], ['a87c57', T`Braun`], ['3e3a44', T`Anthrazit`]];
/** Die Farben: {Kennung: [Name, [[Farbe, Name], …]]}. */
export const PAINTS = {
  skin: [T`Hautfarbe`, [['efbd93', T`Hell, warm`], ['fbe0cc', T`Sehr hell`], ['f7d0ad', T`Hell¦Hautfarbe`], ['dda272', T`Mittelhell`], ['c58453', T`Mittel¦Hautfarbe`], ['a5683f', T`Mitteldunkel`], ['85502f', T`Dunkel¦Hautfarbe`], ['6d4029', T`Sehr dunkel`], ['573222', T`Tiefdunkel`]]],
  haircolour: [T`Haarfarbe`, [['7d4b2a', T`Braun`], ['2a211f', T`Schwarz`], ['4a2f22', T`Dunkelbraun`], ['b5743a', T`Hellbraun`], ['e3b565', T`Blond`], ['f0dca6', T`Hellblond`], ['c4532d', T`Rot`], ['b9b2ab', T`Grau`], ['f0ebe2', T`Weiss`], ['4f7fb0', T`Blau`], ['d977a0', T`Rosa`], ['7ea35b', T`Grün`], ['8c6bb1', T`Violett`]]],
  iris: [T`Augenfarbe`, [['5a3a26', T`Braun`], ['8a6a35', T`Haselnuss`], ['5b7f5a', T`Grün`], ['4f86b5', T`Blau`], ['7d8a92', T`Grau`]]],
  cloth: [T`Farbe der Kleidung`, FABRIC],
  hatcolour: [T`Farbe`, FABRIC],
  ground: [T`Hintergrund`, [['f7cf7f', T`Honig`], ['f4b6a3', T`Pfirsich`], ['f3c3cf', T`Rosa`], ['d9c5ea', T`Flieder`], ['b7cfe8', T`Himmelblau`], ['a9d6d0', T`Helltürkis`], ['c3dba6', T`Hellgrün`], ['e6d6c0', T`Sand`], ['c9c4bf', T`Grau`]]],
};
