// Läuft vor dem ersten Bild: die zuletzt gewählten Farben (look.js), damit die Seite nicht kurz anders aussieht.
try {
  const p = JSON.parse(localStorage.getItem('ps.paint')), e = document.documentElement;
  if (p) {
    const dark = p.shade ? p.shade === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    for (const [k, v] of Object.entries(dark ? p.dark : p.light)) e.style.setProperty(k, v);
    e.style.colorScheme = p.shade;
    if (p.contrast !== 'normal') e.dataset.contrast = p.contrast;
  }
} catch { /* dann wie vom Gerät gewünscht */ }
