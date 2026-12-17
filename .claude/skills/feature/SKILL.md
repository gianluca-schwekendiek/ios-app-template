---
name: feature
description: Baut eine neue Funktion oder einen neuen Bildschirm samt Tests auf allen passenden Ebenen. Nutzen bei "baue", "füge hinzu", "neue Funktion", "neuer Bildschirm".
argument-hint: '<Beschreibung der Funktion>'
---

# Funktion bauen: $ARGUMENTS

1. **Verhalten festlegen.** Formuliere 3 bis 7 überprüfbare Sätze aus Nutzersicht, inklusive
   Leerzustand, Fehlerfall und einer ungewöhnlichen Eingabe. Frage nur, wenn eine Antwort das
   Ergebnis wirklich ändert.
2. **Bauen.** Logik als reine Funktion in `src/utils`, Zustand in `src/stores`, Oberfläche in
   `src/screens`, Route in `src/app`. Vor jeder Expo-API die passende Doku oder den Expo-Skill lesen.
3. **Testen.** Wähle je Satz die günstigste Ebene, die ihn wirklich belegt (Tabelle in AGENTS.md).
   Neue Wege durch die App bekommen zusätzlich einen Maestro-Flow in `.maestro/e2e`.
4. **Blackbox gegenprüfen.** Gib dem Agenten `blackbox-tester` nur die Sätze aus Schritt 1, nicht
   deine Umsetzung. Behebe, was er findet.
5. **Ansehen.** Öffne die Web-Vorschau in iPhone-Größe, hell und dunkel, und gehe den Hauptweg durch.
6. **Abschließen.** `npm run verify`, `npm run test:web`, danach Skill `ios-pruefen`, sobald die
   Änderung gepusht ist. Berichte, was geprüft wurde und was nicht.
