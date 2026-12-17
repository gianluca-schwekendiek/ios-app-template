# Routinen

## Läuft von selbst auf GitHub (kostenlos)

| Was                                                | Wann                                      |
| -------------------------------------------------- | ----------------------------------------- |
| Typen, Lint, Unit-, Integrations-, Frontend-Tests  | jeder Push auf `main`, jeder Pull Request |
| Smoke-, E2E- und Blackbox-Tests auf iOS            | jeder Push auf `main`, jeder Pull Request |
| Sicherheitsanalyse mit CodeQL                      | jeder Push auf `main`, jeder Pull Request |
| Expo-Versionen und Sicherheitslücken               | montags 07:00 Uhr (MEZ), 08:00 Uhr (MESZ) |
| Updates für Werkzeuge und Actions als Pull Request | wöchentlich durch Dependabot              |

GitHub schickt bei einem roten geplanten Lauf eine E-Mail. In öffentlichen Repositories pausiert es
geplante Läufe nach 60 Tagen ohne Aktivität; ein Klick auf **Enable workflow** startet sie wieder.
