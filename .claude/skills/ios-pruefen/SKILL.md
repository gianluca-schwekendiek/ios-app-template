---
name: ios-pruefen
description: Baut die App auf einem kostenlosen GitHub-Mac, testet sie im iOS-Simulator und wertet Screenshots, Video und Fehler aus. Nutzen, um Änderungen auf echtem iOS zu belegen, für "sieht das auf dem iPhone gut aus", "teste auf iOS" oder wenn der Workflow iOS-Simulator rot ist.
argument-hint: '[Simulator, z. B. "iPhone Duo"]'
---

# App auf iOS prüfen

1. Der Workflow baut den gepushten Stand. Bei ungepushten Änderungen erst fragen, ob committet und
   gepusht werden soll.
2. Starten, oder den Lauf nehmen, den der Push schon ausgelöst hat:

   ```bash
   gh workflow run ios.yml --ref <branch> -f device="iPhone 18 Pro"
   gh run list --workflow ios.yml --branch <branch> --limit 3
   ```

3. `gh run watch <id> --exit-status` im Hintergrund laufen lassen. Dauer: rund 20 Minuten, nach
   nativen Änderungen etwa 35.
4. Ergebnisse in einen leeren Ordner laden:

   ```bash
   gh run download <id> --name ios-testergebnisse --dir artifacts/<id>
   ```

5. **Auch bei grünem Lauf die Screenshots der Galerie ansehen**, jeden einzeln. Prüfen: Inhalt unter
   Leisten verdeckt, abgeschnittener Text, Kontrast in Hell und Dunkel, Abstände, native Anmutung.
   Für ein unabhängiges Urteil den Agenten `ui-pruefer` mit dem Ordner beauftragen.
6. Bei rotem Lauf: `gh run view <id> --log-failed`, dann den Screenshot des gescheiterten Schritts
   ansehen. Erst entscheiden, ob App oder Test falsch ist, dann beheben. Keine längeren Wartezeiten
   oder `optional: true` als Ersatz für eine Ursache.
7. Bericht: bestanden oder nicht, Auffälligkeiten mit Screenshot, Link zum Lauf.
