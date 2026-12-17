---
name: wartung
description: Hält Projekt und Abhängigkeiten aktuell und behebt, was dabei bricht. Nutzen für "aktualisieren", "Wartung", "Expo-Upgrade", "Sicherheitslücken" oder als wöchentliche Routine.
---

# Wartung

1. Lage erfassen: `npx expo install --check`, `npx expo-doctor`, `npm audit --audit-level=high`,
   `gh run list --branch main --limit 10`, offene Dependabot-PRs mit `gh pr list`.
2. Nichts zu tun? Dann in einem Satz berichten und aufhören.
3. Auf einem eigenen Branch arbeiten. Passende Versionen setzen: `npx expo install --fix`.
   `npm audit fix --force` nicht verwenden, es bricht die Versionen des Expo-SDKs.
4. Neues Expo-SDK verfügbar? Nur melden, mit den wichtigsten Änderungen aus
   `https://expo.dev/changelog`. Das Upgrade selbst nach Zustimmung mit dem Skill `expo-upgrade`.
   Expo Go aus dem App Store unterstützt immer nur ein SDK, deshalb vorher die Version prüfen.
5. Neue Xcode-Runner prüfen: `https://github.com/actions/runner-images`. Label in
   `.github/workflows/ios.yml` und `ipa.yml` bei Bedarf anpassen.
6. `npm run verify`, `npm run test:web`, dann Pull Request mit kurzer Zusammenfassung öffnen. Nicht
   selbst mergen.
