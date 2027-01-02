# Zuhause

Web-App zum Steuern von Shelly-Geräten. Einstellungen und Schlüssel bleiben verschlüsselt auf dem eigenen Gerät.

Auf Wunsch läuft die Steuerung über Home Assistant, erreichbar über Tailscale (`*.ts.net`). Fehlt die Verbindung, übernimmt für Shelly-Geräte die Cloud. Das Garagentor läuft immer über Shelly. Den Zustand der Haustür (Schloss und Türkontakt) liest die App nur aus Home Assistant. Auf- und Abschließen und Öffnen gehen ebenfalls nur darüber und immer erst nach Rückfrage.

Mitteilungen (ab iOS 16.4 und Home Assistant 2026.3) verschickt Home Assistant über die Integration „HTML5 Push Notifications“, `dienst.js` zeigt sie an. Die Adresse der App muss dort bei den erlaubten CORS-Origins stehen. Für Haustür und Rollläden legt die App je eine Automation in Home Assistant an.

Nach jeder Änderung am Skript in `index.html` muss der `sha256`-Wert in der Content-Security-Policy neu berechnet werden.

Symbole: [Phosphor Icons](https://phosphoricons.com), MIT-Lizenz, siehe LICENSE-ICONS.

Stimme: Alle Tondateien im Ordner `stimme` sind vom Computer erzeugt (Supertonic 3 von Supertone, Modell unter BigScience Open RAIL-M). Sie ahmen keine bestimmte Person nach.
