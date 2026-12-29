---
title: "Tore und Zugänge"
description: "Impulstasten für Tore und Schwingtore, Zeiten, Kameravorschau und physische Sicherheit."
sidebar_position: 2
---

# Tore und Zugänge

Die Bereiche **Tore** und **Schwingtore** enthalten für jeden impulsgesteuerten Zugang eine Taste. Die Taste zu drücken entspricht dem Drücken der Fernbedienung oder des Wandtasters: Es wird **ein einzelner Impuls** gesendet, und das Gerät schaltet sich dank seiner automatischen Abschaltung selbst aus, die vor dem Senden geprüft wird.

:::danger Physische Sicherheit geht vor
Ein Impuls bewegt einen realen Zugang. Vergewissere dich vor der Fernsteuerung, dass sich niemand — Personen, Tiere, Fahrzeuge — im Bewegungsbereich befindet und dass der Zugang frei ist. Halte immer eine manuelle Möglichkeit zum Betreten und Verlassen bereit, unabhängig von Home Control, vom Internet und von den Diensten der Hersteller. Home Control ist kein zertifiziertes Sicherheitssystem und ersetzt keine Lichtschranken, Sicherheitskontaktleisten, Schlösser und die Schutzvorrichtungen der Anlage.
:::

## Bedienelemente

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Runde Taste mit Name und Symbol | Sendet einen Impuls an dieses Tor oder Schwingtor | Wird während des Sendens und bei unzuverlässigem Status deaktiviert; ein zweiter Impuls wird nicht in eine Warteschlange gestellt |
| ✕ Schließen auf der Vorschau | Schließt die vergrößerte Kamera nach dem Impuls | Die Vorschau hat einen Countdown und schließt sich von selbst |
| Kleine Box (Sensor, falls vorhanden) | Zeigt Kontakt Offen/Geschlossen/Unbekannt, Helligkeit, Akku und Neigung | Nur lesend, höchstens ein Sensor im Bereich Tore; weist darauf hin, wenn die Messung alt ist |

Ist dem Gerät eine Kamera zugeordnet, wird diese Kamera nach einem bestätigten Impuls im Bereich Kameras für die vom Eigentümer gewählte Zeit vergrößert — von 5 bis 60 Sekunden —, sodass du den Zugang in Bewegung sehen kannst. Das ist eine visuelle Hilfe, kein Nachweis des Schließens.

## Impulszeiten

- Die Dauer des Impulses entspricht der automatischen Abschaltung, die am Gerät selbst eingestellt ist: Die Anleitung für den Installateur gibt eine sichere Dauer **zwischen 1,40 und 1,70 Sekunden** an, die vor der Verwendung direkt am Gerät zu prüfen ist. Home Control liest diese Dauer aus und dupliziert sie nicht.
- Ist die automatische Abschaltung nicht als aktiv und sicher erkennbar, wird der Befehl blockiert: Das ist ein Schutz, kein Defekt. Rufe den Installateur.
- Warte nach dem Impuls die vollständige Bewegung ab, bevor du beurteilst: Tore und Schwingtore brauchen ihre Zeit, und erneutes Drücken kann die Fahrt je nach Logik der vorhandenen Automatisierung umkehren oder anhalten.

## Was „Befehl angenommen“ bedeutet

Die Rückmeldung bestätigt, dass der Befehl vom Gerät angenommen wurde, **nicht die Position** des Tors oder Schwingtors. Ohne einen physischen Kontaktsensor kann Home Control nicht wissen, ob der Zugang offen, geschlossen oder auf halbem Weg angehalten ist. Der Sensor „kleine Box“ liefert, wenn vorhanden und aktuell, eine Kontaktanzeige, bleibt aber eine zu interpretierende Messung: Ist sie alt, weist die Karte darauf hin.

Für eine programmierte Kontrolle zu festgelegten Zeiten gibt es die visuelle Prüfung über Kameras, beschrieben unter [Automatisierungen](automazioni.md): Sie fotografiert und bewertet, sendet aber **keine Befehle** und entspricht keinem Sensor.

## Berechtigungen und Nutzung durch andere

- Aktivieren Sie nur benötigte Plugins. Sind beispielsweise Tore aktiviert und Garagentore deaktiviert, kann die Person die Tore bedienen, aber die Garage nicht öffnen. Ein für das Haus deaktiviertes Plugin bleibt gesperrt. Prüfen Sie die Rechte nach der Umstellung und beim Hinzufügen von Geräten zu einem Plugin.
- Der Installateur steuert die Zugänge nur, wenn ihm dies ausdrücklich gewährt wurde.
- Für Unterbenutzer übernimmt Android Auto automatisch die Plugin-Rechte. Es gibt keinen zusätzlichen Schalter. Entzieht der Eigentümer eine Freigabe, entfallen die zugehörigen Befehle.

## Wenn der Befehl nicht startet

- **Taste deaktiviert oder Status nicht verfügbar:** Der Dienst des Herstellers oder das Gerät antworten nicht, oder es fehlt Internet. Das Tor funktioniert weiterhin mit Fernbedienung und lokalen Bedienelementen; versuche es später erneut, ohne wiederholt zu drücken.
- **Impuls angenommen, aber keine Bewegung:** Prüfe visuell oder mit der zugeordneten Kamera, kontrolliere Stromversorgung und Schutzvorrichtungen der Automatisierung und ziehe dann den Installateur hinzu. Sende keine Impulssalven.
- **Sensor „Unbekannt“ oder alte Messung:** Der Sensor kommuniziert seit einiger Zeit nicht: Die Position muss persönlich oder per Kamera geprüft werden.
