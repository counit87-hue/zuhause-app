# Zuhause

Web-App zum Steuern von Shelly-Geräten. Auf Wunsch auch über Home Assistant, dann mit Live-Stand und weiteren Lichtern, Schaltern, Rollläden und Sensoren. Einstellungen und Schlüssel bleiben verschlüsselt auf dem eigenen Gerät.

Symbole: [Phosphor Icons](https://phosphoricons.com), MIT-Lizenz, siehe LICENSE-ICONS.

Stimme: Alle Tondateien im Ordner `stimme` sind vom Computer erzeugt (Supertonic 3 von Supertone, Modell unter BigScience Open RAIL-M). Sie ahmen keine bestimmte Person nach.

## Home Assistant

Einstellungen, „Home Assistant verbinden“. Nötig sind eine https-Adresse über Nabu Casa (`*.ui.nabu.casa`) oder Tailscale (`*.ts.net`) und ein langlebiger Zugriffstoken. Andere Adressen sperrt die Seite: Sie müssten in `index.html` unter `connect-src` und in `pruefeHa` ergänzt werden. Nach jeder Änderung am Skript muss der `sha256`-Wert unter `script-src` neu berechnet werden.

Das Garagentor läuft weiter nur über die Shelly-Cloud, weil es einen kurzen Impuls braucht.
