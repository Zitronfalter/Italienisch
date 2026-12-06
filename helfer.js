// Kleine Helfer, die mehrere Dateien brauchen. Wird als erste App-Datei geladen.

// Neue Liste in zufälliger Reihenfolge (die alte bleibt, wie sie ist)
function mischen(liste) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
