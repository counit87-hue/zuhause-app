# Zuhause

Web-App zum Steuern von Shelly-Geräten. Einstellungen und Schlüssel bleiben verschlüsselt auf dem eigenen Gerät.

Auf Wunsch läuft die Steuerung über Home Assistant, erreichbar über Tailscale (`*.ts.net`). Fehlt die Verbindung, übernimmt für Shelly-Geräte die Cloud. Das Garagentor läuft immer über Shelly. Den Zustand der Haustür (Schloss und Türkontakt) liest die App nur aus Home Assistant, sie schließt nichts auf oder zu.

## Garage bei Ankunft

`home-assistant/garage-bei-ankunft.yaml` ist eine Vorlage (Blueprint) für Home Assistant. Kommt das iPhone in die Nähe, fragt eine Mitteilung „Garage öffnen?“. Erst ein Tipp auf „Öffnen“ am entsperrten iPhone schaltet den Shelly.

1. In der Shelly-App beim Garagenschalter „Auto Aus“ auf 1 Sekunde stellen. So öffnet der Kontakt auch dann wieder, wenn Home Assistant mittendrin ausfällt.
2. In Home Assistant unter Einstellungen, Bereiche & Zonen eine Zone um das Haus anlegen, Radius etwa 300 Meter.
3. Auf dem iPhone der Home-Assistant-App den Standort „Immer“ und „Genauer Standort“ erlauben, dazu Mitteilungen. Tailscale muss unterwegs verbunden sein, sonst kommen Standort und Antwort nicht an.
4. Unter Einstellungen, Automatisierungen & Szenen, Blueprints die Adresse der Datei auf GitHub importieren, daraus eine Automatisierung erstellen und iPhone, Standort, Zone und Shelly wählen.

Das Tor hat keinen Sensor, und der Shelly gibt nur einen Impuls. Steht das Tor schon offen, schließt „Öffnen“ es also. Den Start über die Mitteilung zählt die Web-App nicht mit, ihr „vermutlich“ muss man dann von Hand korrigieren.

## Entwicklung

Nach jeder Änderung am Skript in `index.html` muss der `sha256`-Wert in der Content-Security-Policy neu berechnet werden.

Symbole: [Phosphor Icons](https://phosphoricons.com), MIT-Lizenz, siehe LICENSE-ICONS.

Stimme: Alle Tondateien im Ordner `stimme` sind vom Computer erzeugt (Supertonic 3 von Supertone, Modell unter BigScience Open RAIL-M). Sie ahmen keine bestimmte Person nach.
