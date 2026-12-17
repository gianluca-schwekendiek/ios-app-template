---
name: aufs-iphone
description: Bringt die App auf das echte iPhone, ohne Mac und ohne bezahltes Apple-Konto. Nutzen bei "auf mein iPhone", "IPA", "installieren", "Sideloading" oder wenn Expo Go eine native Bibliothek nicht kennt.
argument-hint: '[expo-go | release | development]'
---

# App aufs iPhone bringen

Wähle den einfachsten Weg, der reicht:

| Situation                                                   | Weg                  |
| ----------------------------------------------------------- | -------------------- |
| Oberfläche und Logik ausprobieren                           | Expo Go: `npm start` |
| Native Bibliothek fehlt in Expo Go, Live-Vorschau gewünscht | IPA `development`    |
| App soll ohne PC laufen                                     | IPA `release`        |

## IPA bauen

```bash
gh workflow run ipa.yml --ref <branch> -f variant=release
gh run list --workflow ipa.yml --limit 1
gh run watch <id> --exit-status
gh run download <id> --dir artifacts/<id>
```

Nenne danach den vollständigen Pfad zur IPA. Das Installieren mit Sideloadly und die Anmeldung mit
der Apple-ID macht der Mensch selbst, Anleitung in `docs/iphone.md`. Frage nie nach der Apple-ID
oder dem Passwort.

Nach dem Installieren von `development`: `npm run dev` starten und den QR-Code scannen. Ein neuer
Build ist erst nötig, wenn sich native Pakete oder `app.json` ändern.
