# Unser Planer

Termine, Aufgaben und Einkaufsliste für bis zu sechs Personen. Die Einträge werden auf dem Handy verschlüsselt (AES-256-GCM, Schlüssel aus dem Passwort per PBKDF2) und als eine Datei `planer.json` in einem privaten GitHub-Repository abgelegt.

**Nicht unter derselben Adresse wie die Zuhause-App veröffentlichen.** Beide Seiten würden sich sonst den Browser-Speicher teilen.

## Einrichten

1. Kostenlose GitHub-Organisation anlegen. Ihr Name wird Teil der öffentlichen Adresse, also keinen Familiennamen nehmen.
2. Dort ein öffentliches Repository `<organisation>.github.io` anlegen und den Inhalt dieses Ordners hineinlegen. Unter Settings → Pages den Branch `main` auswählen.
3. Im eigenen Konto ein **privates** Repository `planer-daten` anlegen, leer.
4. Settings → Developer settings → Fine-grained tokens → Generate new token. Nur `planer-daten` auswählen, Berechtigung „Contents: Read and write“, sonst nichts.
5. Seite auf dem Handy öffnen, zum Home-Bildschirm hinzufügen, von dort starten und „Erstes Handy einrichten“ ausfüllen. Das Passwort notieren.
6. Unten „Verbindung“ → „Einrichtungscode kopieren“. Auf dem zweiten Handy die Seite ebenfalls erst zum Home-Bildschirm hinzufügen, dann dort den Code einfügen.

## Wenn etwas ist

- **Handy verloren:** Schlüssel bei GitHub löschen, neuen erstellen und unter „Verbindung“ eintragen, danach dort das Passwort ändern.
- **Schlüssel abgelaufen:** Neuen erstellen und auf jedem Handy unter „Verbindung“ eintragen.
- Ältere verschlüsselte Stände bleiben im Verlauf des Repositorys. Sie lassen sich mit dem damaligen Passwort weiter lesen.

## Ändern

Nach jeder Änderung am Skript in `index.html` muss der `sha256`-Wert in der Content-Security-Policy neu berechnet werden, sonst startet die Seite nicht.
