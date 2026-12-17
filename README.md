# iOS App Template

Kostenloses Entwicklungssetup für iOS-Apps unter Windows 11. Ohne Mac, ohne bezahltes Apple-Konto.

[![CI](https://github.com/gianluca-schwekendiek/ios-app-template/actions/workflows/ci.yml/badge.svg)](https://github.com/gianluca-schwekendiek/ios-app-template/actions/workflows/ci.yml)
[![iOS-Simulator](https://github.com/gianluca-schwekendiek/ios-app-template/actions/workflows/ios.yml/badge.svg)](https://github.com/gianluca-schwekendiek/ios-app-template/actions/workflows/ios.yml)

- **Expo SDK 58**, React Native 0.88, TypeScript, gebaut für iOS 27
- **Native Oberfläche**: SwiftUI-Komponenten über Expo UI, Liquid Glass, Hell und Dunkel
- **Live-Vorschau** auf dem iPhone und im Browser
- **Tests auf allen Ebenen**, von der Funktion bis zur fertigen App im iOS-Simulator
- **iOS-Builds auf GitHub**, inklusive IPA fürs eigene iPhone

## Neue App starten

1. Auf GitHub **Use this template** wählen oder:

   ```powershell
   gh repo create meine-app --public --clone --template gianluca-schwekendiek/ios-app-template
   ```

2. Im neuen Ordner den Rechner einrichten (installiert auch fehlendes Git und Node.js):

   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts/setup.ps1
   ```

3. Namen und Bundle-ID setzen:

   ```powershell
   npm run init-app -- "Meine App" de.beispiel.meineapp
   ```

**Öffentlich oder privat?** In öffentlichen Repositories sind die Mac-Runner unbegrenzt kostenlos. In
privaten enthält der Gratis-Plan 12 USD Rechenzeit im Monat; die Simulator-Tests starten dort deshalb
nur von Hand. Ohne hinterlegte Zahlungsart entstehen keine Kosten, die Läufe stoppen dann einfach.

## Alltag

| Befehl             | Wirkung                                                               |
| ------------------ | --------------------------------------------------------------------- |
| `npm start`        | Vorschau auf dem iPhone: QR-Code scannen, App **Expo Go** öffnet sich |
| `npm run web`      | Vorschau im Browser                                                   |
| `npm run verify`   | Typen, Lint, Format, Unit- und Integrationstests mit Abdeckung        |
| `npm run test:web` | Frontend-, Barrierefreiheits- und Aussehenstests                      |
| `npm run dev`      | Vorschau in der eigenen Development-App                               |

App dauerhaft aufs iPhone: [docs/iphone.md](docs/iphone.md)

## Tests

| Art              | Werkzeug                       | Wo                  | Wann                          |
| ---------------- | ------------------------------ | ------------------- | ----------------------------- |
| Statisch         | TypeScript, ESLint, CodeQL     | ganzes Projekt      | jeder Push                    |
| Unit             | Jest                           | `src/**/*.test.ts`  | jeder Push                    |
| Komponente       | React Native Testing Library   | `src/**/*.test.tsx` | jeder Push                    |
| Integration      | Jest mit echten Routen         | `tests/integration` | jeder Push                    |
| Frontend         | Playwright in WebKit           | `tests/web`         | jeder Push                    |
| Barrierefreiheit | axe, WCAG 2.2 AA               | `tests/web`         | jeder Push                    |
| Aussehen         | Bildvergleich, hell und dunkel | `tests/web`         | jeder Push                    |
| Smoke            | Maestro, iOS-Simulator         | `.maestro/smoke`    | Push auf `main`, Pull Request |
| E2E              | Maestro, iOS-Simulator         | `.maestro/e2e`      | wie Smoke                     |
| Blackbox         | Maestro                        | `.maestro/blackbox` | wie Smoke                     |

Der Workflow **iOS-Simulator** testet die fertige Release-App und legt Screenshots, Video und Bericht
als Download ab. Er dauert rund 20 Minuten, nach Änderungen an nativen Paketen etwa 35. Alle anderen
Prüfungen sind in 3 Minuten durch, lokal in unter einer.

Automatische Läufe: [docs/routinen.md](docs/routinen.md). Gründe für die Werkzeugwahl:
[docs/werkzeuge.md](docs/werkzeuge.md).

## Grenzen des kostenlosen Wegs

- Apps auf dem iPhone laufen 7 Tage, dann müssen sie neu signiert werden. Höchstens 3 gleichzeitig.
- Kein App Store und kein TestFlight. Dafür verlangt Apple das Developer Program (99 USD im Jahr).
- Ohne dieses Programm gesperrt: Push-Mitteilungen vom Server, iCloud, Apple Pay, In-App-Käufe, „Mit
  Apple anmelden“, NFC, Siri, Associated Domains, WeatherKit.
- Erlaubt sind unter anderem App Groups (Widgets), HealthKit, HomeKit, Karten, Hintergrundmodi und
  lokale Mitteilungen. [Apples vollständige Liste](https://developer.apple.com/help/account/reference/supported-capabilities-ios/)

## Lizenz

MIT. Das Grundgerüst stammt aus dem [Expo-Standardtemplate](https://github.com/expo/expo).
