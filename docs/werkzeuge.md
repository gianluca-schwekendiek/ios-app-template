# Werkzeugwahl

Stand: Dezember 2026.

| Aufgabe              | Gewählt                           | Warum                                                                                       | Verworfen                                                                                             |
| -------------------- | --------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Framework            | Expo SDK 58                       | Einziger Weg mit Live-Vorschau auf dem iPhone direkt von Windows; echte SwiftUI-Komponenten | Swift mit xtool (unter Windows nur über WSL, 2.0 noch Beta), Flutter (zeichnet die Oberfläche selbst) |
| iOS-Build            | GitHub Actions, Runner `xcode-27` | Öffentlich unbegrenzt kostenlos, aktuelles Xcode 27                                         | EAS Build (15 iOS-Builds im Monat, für echte Geräte bezahltes Apple-Konto nötig)                      |
| E2E                  | Maestro CLI                       | Quelloffen, testet die fertige App von außen, lesbare Flows                                 | Maestro Cloud und EAS Workflows (kosten Geld), Detox und Appium (mehr Einrichtung)                    |
| Unit und Integration | Jest mit `jest-expo`              | Offiziell unterstützt, bringt Nachbildungen der nativen Module mit                          | Vitest (keine offizielle Expo-Unterstützung)                                                          |
| Frontend             | Playwright mit WebKit             | Läuft unter Windows in Sekunden, gleiche Engine-Familie wie Safari                          | Storybook (zweite Oberfläche zu pflegen)                                                              |
| Oberfläche           | Expo UI, Expo Router              | Systemeigene Bedienelemente, Navigation passt sich iOS 27 und iPhone Duo selbst an          | NativeWind, Tamagui (eigener Stil statt iOS-Standard)                                                 |
| Zustand              | Zustand auf `expo-sqlite`         | Klein, gleiche API auf iOS und Web, übersteht Neustarts                                     | Redux (mehr Aufwand)                                                                                  |
| Aufs iPhone          | Sideloadly                        | Vom Hersteller für iOS 27 bestätigt, läuft unter Windows, erneuert Signaturen selbst        | AltStore, SideStore (Stand für iOS 27 unklar oder mit bekannten Fehlern)                              |

## Was sich bald ändern kann

- **Expo SDK 59** liegt schon als Vorabversion vor. Upgrade erst, wenn Expo Go im App Store es
  unterstützt.
- **Expo Simulators** (iOS-Simulator im Browser) ist für den Gratis-Plan angekündigt. Das würde die
  Wartezeit auf CI-Läufe beim Ausprobieren ersparen.

## Quellen

- [Expo SDK 58](https://expo.dev/changelog/sdk-58), [Expo-Preise](https://expo.dev/pricing)
- [Kostenlos oder bezahlt bei Apple](https://expo.dev/blog/apple-developer-program-explained-free-vs-paid), [Apples Liste der Funktionen](https://developer.apple.com/help/account/reference/supported-capabilities-ios/)
- [GitHub-Actions-Abrechnung](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [Runner-Images](https://github.com/actions/runner-images)
- [Maestro](https://docs.maestro.dev), [Playwright](https://playwright.dev), [Sideloadly](https://sideloadly.io), [xtool](https://github.com/xtool-org/xtool)
