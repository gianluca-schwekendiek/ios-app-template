---
name: neue-app
description: Macht aus dem frisch kopierten Template eine eigene App. Nutzen, wenn ein neues Projekt aus diesem Template startet, also solange app.json noch "iOS App Template" heißt.
argument-hint: '[App-Idee]'
---

# Neue App aus dem Template

1. Kläre das Nötigste in einer einzigen Rückfrage: App-Name, Bundle-ID (Vorschlag aus dem
   GitHub-Namen ableiten, z. B. `io.github.name.app`), wichtigste Aufgabe der App, Datenquelle.
   Was schon in `$ARGUMENTS` oder im Gespräch steht, nicht erneut fragen.
2. Prüfe, ob die Idee ohne bezahltes Apple-Konto geht (Einschränkungen in AGENTS.md). Nenne
   Konflikte sofort und schlage eine kostenlose Alternative vor.
3. Fehlt das Expo-Plugin: `claude plugin install expo@claude-plugins-official --scope project`.
   Danach: `npm run init-app -- "<Name>" <bundle-id>`
4. Entwirf die Bildschirme, bevor du Code schreibst: Navigation (Tabs, Stack, Sheets), je
   Bildschirm eine Hauptaktion, dazu die Zustände leer, lädt, Fehler. Nutze die Skills
   `expo-design-system` und `expo-native-ui`. Hole dafür Zustimmung ein.
5. Ersetze die Beispiel-App. Die Aufgabenliste steckt in:
   - `src/app/(tasks)`, `src/screens/tasks`, `src/stores/tasks-store*`, `src/utils/tasks*`
   - `src/components/add-task-button.tsx`, Einträge in `app-tabs.tsx` und `app-tabs.web.tsx`
   - Abschnitt „Aufgaben“ in `src/screens/settings.tsx`
   - `tests/integration`, `tests/web`, `.maestro`

   Behalte die Testarten und ihren Aufbau, tausche nur den Inhalt aus. Am Ende darf
   `grep -ri "aufgabe\|task" src tests .maestro` nichts mehr aus dem Beispiel finden.

6. Ersetze Icon und Startbild in `assets/`, passe `README.md` an.
7. Prüfe mit `npm run verify`, `npm run test:web` und dem Skill `ios-pruefen`.
