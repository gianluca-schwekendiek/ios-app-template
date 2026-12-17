# App aufs iPhone

Drei Wege, vom schnellsten zum eigenständigsten.

## 1. Expo Go (für den Alltag)

1. **Expo Go** aus dem App Store laden.
2. Kostenloses Konto auf [expo.dev](https://expo.dev/signup) anlegen und an beiden Stellen mit
   **demselben** Konto anmelden: am PC mit `npx expo login`, auf dem iPhone in Expo Go über das
   Konto-Symbol oben rechts. Ohne Anmeldung öffnet Expo Go auf echten iPhones kein Projekt.
3. iPhone und PC ins selbe WLAN bringen.
4. `npm start` ausführen und den QR-Code mit der Kamera scannen.

Änderungen am Code erscheinen sofort. Expo Go enthält die Expo-Pakete, aber keine fremden nativen
Bibliotheken. Die App im Store unterstützt immer nur ein SDK, aktuell 58. Meldet sie nach einem Update
ein falsches SDK, hilft `npx expo install --fix`.

**Keine Verbindung?** Beim ersten Start fragt Windows, ob Node.js ins Netzwerk darf: für private
Netzwerke erlauben. Auf dem iPhone unter _Einstellungen → Apps → Expo Go_ „Lokales Netzwerk“
einschalten.

## 2. Eigene App als IPA

GitHub baut die App auf einem Mac, dein PC signiert sie mit deiner Apple-ID.

### Einmalig vorbereiten

1. iTunes und iCloud in der **Web-Version** von Apple installieren. Die Versionen aus dem Microsoft
   Store funktionieren nicht und müssen vorher weg. Die Links stehen auf der Sideloadly-Seite.
2. [Sideloadly](https://sideloadly.io) installieren. Es ist kostenlos, aber nicht quelloffen und
   braucht deine Apple-ID. Nimm dafür am besten eine **eigene, zweite Apple-ID**.
3. iPhone per Kabel verbinden und „Diesem Computer vertrauen“ bestätigen.

### Bauen und installieren

1. IPA bauen: auf GitHub unter **Actions → IPA fürs iPhone → Run workflow**, oder:

   ```powershell
   gh workflow run ipa.yml -f variant=release
   ```

2. Nach dem Lauf das Artefakt herunterladen und entpacken.
3. Die `.ipa` in Sideloadly ziehen, Apple-ID eintragen, **Start**.
4. Beim ersten Mal auf dem iPhone:
   - _Einstellungen → Datenschutz & Sicherheit → Entwicklermodus_ einschalten, iPhone startet neu
   - _Einstellungen → Allgemein → VPN & Geräteverwaltung_: der eigenen Apple-ID vertrauen

Nach 7 Tagen läuft die Signatur ab. Sideloadly erneuert sie im Hintergrund, solange PC und iPhone
sich regelmäßig im selben Netz sehen. Daten in der App bleiben dabei erhalten.

## 3. Development-App (native Pakete mit Live-Vorschau)

Nötig, sobald Expo Go ein Paket nicht kennt.

1. IPA in der Variante **development** bauen und wie oben installieren.
2. `npm run dev` starten und den QR-Code scannen.

Neu bauen musst du nur, wenn sich native Pakete oder `app.json` ändern.

## Version veröffentlichen

Ein Tag erzeugt automatisch ein GitHub-Release mit IPA:

```powershell
git tag v1.0.0
```

```powershell
git push origin v1.0.0
```
