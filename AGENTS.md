# iOS-App mit Expo

Expo SDK 58, React Native 0.88, TypeScript. Zielplattform ist iOS. Entwickelt wird unter Windows 11
ohne Mac; das Web dient nur als schnelle Vorschau.

## Rahmenbedingungen

- **Alles bleibt kostenlos.** Kein Apple Developer Program, keine bezahlten EAS-Dienste. Damit
  entfallen TestFlight, App Store, Push-Mitteilungen, iCloud, „Mit Apple anmelden“ und Associated
  Domains. Braucht eine Funktion so etwas, vorher nachfragen.
- **Kein lokaler iOS-Build.** `npx expo run:ios` geht unter Windows nicht. iOS-Builds und
  Simulator-Tests laufen über GitHub Actions, siehe Skill `ios-pruefen`.
- **`ios/` nie anlegen oder bearbeiten.** Der Ordner entsteht bei jedem Build aus `app.json`.

## Expo-Wissen nachschlagen

Expo ändert sich mit jedem SDK. Vor Code mit Expo- oder React-Native-APIs die passende Seite lesen:
`https://docs.expo.dev/versions/v58.0.0/`, Index unter `https://docs.expo.dev/llms.txt`. Die Skills
des Expo-Plugins (`expo-ui`, `expo-router`, `expo-native-ui`, `expo-animation` …) haben Vorrang vor
Wissen aus dem Training.

## Befehle

```bash
npm start                  # Vorschau auf dem iPhone in Expo Go
npm run dev                # Vorschau in der eigenen Development-App
npm run web                # Vorschau im Browser
npm run verify             # Typen, Lint, Format, Unit- und Integrationstests mit Abdeckung
npm run test:web           # Frontend-Tests in WebKit
npx expo install <paket>   # Pakete immer so installieren, nie mit npm install
npx expo-doctor            # Projektzustand prüfen
```

Vor „fertig“ müssen `npm run verify` und bei UI-Änderungen `npm run test:web` grün sein.

## Aufbau

| Ordner               | Inhalt                                                            |
| -------------------- | ----------------------------------------------------------------- |
| `src/app/`           | Nur Routen und Layouts (Expo Router), möglichst ohne eigene Logik |
| `src/screens/`       | Inhalt der Bildschirme samt privater Komponenten                  |
| `src/components/`    | Wiederverwendbare Oberfläche                                      |
| `src/stores/`        | Zustand (Zustand), gespeichert über `localStorage` auf SQLite     |
| `src/utils/`         | Reine Funktionen ohne React                                       |
| `src/theme/`         | Farben und Abstände                                               |
| `tests/integration/` | Echte Routen im Zusammenspiel (Jest)                              |
| `tests/web/`         | Frontend-Tests (Playwright)                                       |
| `.maestro/`          | Smoke-, E2E- und Blackbox-Tests im iOS-Simulator                  |

Unit- und Komponententests liegen als `*.test.ts(x)` neben der Datei. Dateinamen in kebab-case,
Importe über `@/`.

## Oberfläche

- Reihenfolge bei Bedienelementen: `@expo/ui` (echtes SwiftUI), dann React Native, dann Fremdpakete.
- Navigation, Titel, Tabs und Sheets immer nativ über Expo Router, nie nachbauen. Nur so stimmen
  Liquid Glass und das Layout auf dem iPhone Duo.
- Farben nur aus `src/theme/colors.ts`, Abstände nur aus `src/theme/layout.ts`.
- Trefferflächen mindestens 44 × 44 pt, jedes Bedienelement mit Rolle und Label.
- Jeder Bildschirm mit Daten braucht Lade-, Leer-, Fehler- und Inhaltszustand.
- `Alert` gibt es im Web nicht; für Rückfragen `confirmDestructive` nutzen.
- Oberflächentexte auf Deutsch, kurz, in Du-Form.

## Tests

| Frage                                            | Ebene                 |
| ------------------------------------------------ | --------------------- |
| Rechnet die Funktion richtig?                    | Unit, `src/**/*.test` |
| Reagiert die Komponente richtig?                 | Komponente, RNTL      |
| Greifen Routen, Store und Bildschirm ineinander? | `tests/integration`   |
| Sieht es gut aus und ist es barrierefrei?        | `tests/web`           |
| Läuft die gebaute App auf iOS?                   | `.maestro`            |

- Elemente wie ein Mensch suchen: Rolle und Label vor Text vor `testID`.
- Fehler zuerst mit einem scheiternden Test nachstellen, dann beheben.
- Maestro-Flows starten mit `subflows/neustart.yaml` und hängen nicht voneinander ab. Ihr
  Name wird zum Ordnernamen, deshalb darin kein `:`, `?` oder `/`.
- Referenzbilder nur nach bewusster Designänderung erneuern:
  `npm run test:web -- --update-snapshots`, danach die neuen Bilder ansehen.

## Zeiten

GitHub-Cron rechnet in UTC. In Kommentaren und Antworten zusätzlich die deutsche Ortszeit nennen.

## Commits

Keine Hinweise auf KI-Werkzeuge in Commits, Pull Requests, Code, README oder Doku. Keine
`Co-Authored-By`-Zeile.
