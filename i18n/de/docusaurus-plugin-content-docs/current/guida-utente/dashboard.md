---
title: "Hauptbildschirm"
description: "Obere Leiste, Bereiche, Uhr und Wetter, Gerätestatus und Verhalten ohne Netzwerk."
sidebar_position: 1
---

# Hauptbildschirm

Der Hauptbildschirm — das „Dashboard“ — ist das Haus auf einen Blick: Karten nach Bereich, verteilt auf mehrere Seiten, mit denselben Bedienelementen auf Computer, Smartphone und Tablet. Eine Karte erscheint nur, wenn sie verbundene und aktive Geräte enthält; die Alarmanlage erscheint nur, wenn ihre Karte aktiviert ist. Fehlt ein Abschnitt, ist die entsprechende Verbindung in der Regel nicht aktiv oder deine Rolle sieht ihn nicht vor.

## Obere Leiste

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Logo Home Control | Kehrt zur ersten Seite des Hauptbildschirms zurück | Daneben können der Name des Hauses und die Anzahl der konfigurierten Geräte erscheinen |
| 2D-Karte | Öffnet die Karte im Vollbild | Nur, wenn die Karte aktiviert ist; siehe [Karte](mappa.md) |
| Bildschirm X von Y | Zeigt die aktuelle Seite an | Die Karten gehen auf den folgenden Seiten weiter |
| Neu anordnen | Aktiviert das Neuanordnen der Karten | Wird zu **Fertig**, um zu beenden; die Änderungen speichern sich von selbst |
| Anzeige Tablet-Akku | Zeigt die Ladung des Haustablets | Nur, wenn das Gerät sie bereitstellt |
| Seite aktualisieren | Lädt den Bildschirm mit den neuesten Daten neu | Nützlich nach einer Konfiguration |
| Vollbild | Aktiviert oder deaktiviert die Vollbildansicht | In der Android-App kann sie die App-Einstellungen öffnen |
| Einstellungen (Zahnrad) | Öffnet die Konfiguration | Innerhalb der Einstellungen wird sie zu **Zurück** |
| KI-Assistent | Öffnet den Chat des Assistenten | Schwebende Taste, falls aktiviert; siehe [KI-Assistent](assistente-ai.md) |

Unten findest du die Pfeile **Vorherige Seite / Nächste Seite** mit antippbaren Punkten, die Verknüpfungen **Verlauf: Bewegungen** und **Verlauf: Automatisierungen** und auf Mobilgeräten die Kartentaste. Zwischen den Seiten wechselt man auch mit der Wischgeste. In der Android-App lädt ein langes Drücken auf die Seite diese neu; die App-Einstellungen öffnen sich mit langem Drücken der Taste Lautstärke +.

## Bereiche und Neuanordnung

Die vordefinierten Bereiche sind **Tore**, **Schwingtore**, **Thermostat**, **Kameras**, **Alarmanlage**, **Lichter**, **Weitere Geräte** und **Uhr und Wetter**. Namen und Symbole kann der Eigentümer anpassen; es ist keine Organisation nach Räumen.

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Neu anordnen | Zeigt auf jeder Karte einen Ziehgriff und die Pfeile ‹ › | Die Karten lassen sich auch zwischen verschiedenen Seiten verschieben |
| Fertig | Schließt das Neuanordnen | Die neue Reihenfolge ist bereits gespeichert |
| Tippen auf die kompakte Karte | Öffnet das Fenster mit denselben Tasten | Mit **Schließen** und, für den Eigentümer, **Geräte zuordnen** |
| Meldungen unten | Bestätigungen und Fehler der Aktionen | Zerstörerische Aktionen verlangen eine Bestätigung mit **Abbrechen / OK** |

## Uhr und Wetter

Die Karte zeigt aktuelle Uhrzeit und Datum, Wettersymbol und -beschreibung, Temperatur und Ort. Ist ein Temperatur- und Feuchtigkeitssensor im Haus zugeordnet, ersetzen seine realen Werte und sein Akku den externen Wert, während die Wetterbedingung die des gewählten Anbieters bleibt.

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| ↻ Wetter aktualisieren | Liest das Wetter sofort erneut | Automatisch aktualisiert es sich etwa jede halbe Stunde; die Uhr jede Sekunde |
| Anzeige Sensorakku | Ladung des Klimasensors in Prozent | Antwortet der Sensor nicht, ist der Wert alt oder fehlt |

Ohne konfigurierten Ort bleibt das Wetter nicht konfiguriert; der externe Wert ist eine Schätzung für den Ort, keine Messung im Haus. Auf dem ruhenden Tablet zeigt der Bildschirmschoner mit Uhr und Wetter auch Feuchtigkeit und Tablet-Akku: Ein Tippen weckt ihn und verlangt PIN oder Biometrie, wenn so eingestellt.

## Gerätestatus: ehrlich aus Prinzip

Jede Karte erklärt, was sie wirklich weiß:

- **Aktueller Status:** Das Gerät hat kürzlich geantwortet und die Befehle sind aktiv.
- **Nicht aktuell / alter Wert:** Die letzte Messung ist eine Weile her; die Karte weist darauf hin und kann die Befehle blockieren, bis die Messung wieder zuverlässig ist.
- **Nicht verfügbar:** Der Dienst des Herstellers oder das Gerät antworten nicht; die Befehle bleiben deaktiviert und kein Status wird erfunden.
- **Befehl angenommen:** Das Gerät hat den Befehl erhalten. Für Tore und Schwingtore ist das keine Positionsbestätigung: siehe [Tore und Zugänge](cancelli-e-accessi.md).

Die Messungen werden aktualisiert, wenn es nötig ist — beim Öffnen des Bildschirms, auf Anforderung mit **Aktualisieren** oder in begrenzten Abständen —, um die Kontingente der Herstellerdienste nicht zu verbrauchen. Nach einem Befehl wird der Status nach wenigen Sekunden erneut gelesen.

## Ohne Netzwerk und abgelaufene Sitzung

- **Netzwerk fehlt:** Blockierender Bildschirm „Netzwerk nicht verfügbar“ mit Taste **Erneut versuchen**; die Bedienelemente bleiben blockiert, um Befehle ins Leere zu vermeiden. Die Wiederverbindung erfolgt automatisch, wenn das Netzwerk zurückkehrt.
- **Langsamer Server:** Wartemeldung mit automatischen neuen Versuchen; tippe, um es sofort erneut zu versuchen.
- **Abgelaufene Google-Sitzung:** Bildschirm zur Wiederverbindung, um sich erneut anzumelden, dann Taste zum erneuten Versuchen.
- **Sperre bei Inaktivität:** Wenn vom Eigentümer aktiviert, sperrt sich der Bildschirm nach der gewählten Zeit und verlangt erneut die PIN.

In all diesen Fällen funktionieren die physischen Geräte weiterhin mit ihren lokalen Bedienelementen und mit den Apps der Hersteller: Home Control ist ein Fenster zum Haus, nicht die einzige Möglichkeit, es zu nutzen.
