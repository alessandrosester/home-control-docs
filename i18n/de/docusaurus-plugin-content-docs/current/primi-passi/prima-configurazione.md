---
title: "Erste Konfiguration"
description: "Vom ersten Zugang zu einem leeren Haus bis zu den ersten Überprüfungen, ohne Installation des Servers."
sidebar_position: 3
---

# Erste Konfiguration

Diese Seite führt den Eigentümer vom ersten Zugang zu einem noch leeren Haus bis zu den ersten Überprüfungen. Sie betrifft die Konfiguration des Hauses, nicht die technische Installation der Plattform: Das ist Arbeit des Betreibers oder des Installateurs, mit dedizierten Voraussetzungen und Verfahren, die hier nicht beschrieben werden. Wenn das Haus noch nicht existiert oder der Zugang nicht aktiv ist, wende dich an denjenigen, der die Installation verwaltet.

## 1. Erster Zugang

1. Melde dich mit dem Google-Konto des Eigentümers an: siehe [Zugang und Rollen](accesso-e-ruoli.md).
2. Erstelle beim ersten Mal die PIN des Hauses und bestätige sie. Wähle eine nicht banale PIN: Sie ist der tägliche Schlüssel des Hauses.
3. Wenn Datenschutzinformation und Bedingungen erscheinen, lies sie und wähle die erforderlichen Kontrollkästchen aus. Die Marketing-Einwilligung ist optional und kann später geändert werden.
4. Ein leeres Haus zeigt einen Willkommensbereich mit drei Ausgangspunkten: **Allgemein**, **Plugin** und **Dokumentation**.

| Steuerelement | Wozu es dient | Anmerkungen |
|---|---|---|
| Allgemein | Hausname, Sprache, Design, Uhrzeit und Wetter, Benachrichtigungen | Empfohlener erster Schritt |
| Plugin | Liste der Verbindungen zu den Herstellern, mit Aktivierungsschalter | Nur aktivieren, was man wirklich besitzt |
| Dokumentation | Integrierte Anleitung und Suche | Nützlich während der Verbindungen |
| Einstellungen (Zahnrad) | Öffnet alle Konfigurationsabschnitte | Innerhalb der Einstellungen wird es zu **Zurück** |

## 2. Name, Sprache und Design

Stelle in **Allgemein** den Namen des Hauses und den Namen des Hauptbildschirms, die Sprache der Oberfläche und das Design ein (dunkel, hell, automatisch nach dem System oder Tag-Nacht nach Sonnenaufgang und Sonnenuntergang des Wetterorts). Speichere und überprüfe, dass der Hauptbildschirm den gewählten Namen zeigt.

## 3. Uhrzeit, Ort und Wetter

Ebenfalls in **Allgemein**, Registerkarte Uhrzeit und Wetter:

| Steuerelement | Wozu es dient | Anmerkungen |
|---|---|---|
| Zeitzone | Gleicht Uhr, Zeiten der Automationen und Verlauf an | Die des Hauses wählen |
| Zeitformat | 24 Stunden oder 12 Stunden | Persönliche Einstellung |
| Wetterort | Stadt für äußere Bedingungen und Temperatur | Ohne Ort bleibt das Wetter nicht konfiguriert |
| Wetterquelle | Aktuelle Bedingungen oder Vorhersagen | Nach den angezeigten Optionen |
| Testen | Überprüft den Ort und zeigt die gemessene Temperatur | Vor dem Speichern tun |
| Speichern | Wendet die Auswahl an | Die Karte Uhr und Wetter aktualisiert sich von selbst |

Wenn im Haus ein verbundener Temperatur- und Feuchtigkeitssensor vorhanden ist, kann er später zugeordnet werden: Seine Werte werden den äußeren Wert in der Karte ersetzen, wobei die Wetterbedingung des gewählten Anbieters bleibt.

## 4. Aktiviere die Verbindungen, eine nach der anderen

In **Plugin** findest du die Verbindungen zu den unterstützten Herstellern, jede mit Beschreibung, Verbindung zur offiziellen Website und Schalter **Aktiv/Inaktiv**. Uhrzeit und Wetter bleiben auch ohne irgendeine aktive Verbindung verfügbar. Eine Verbindung zu deaktivieren trennt das Konto des Herstellers nicht und löscht die Geräte nicht.

Goldene Regel: **eine Verbindung nach der anderen**, in dieser Reihenfolge:

1. Überprüfe, dass die Geräte bereits in der App des Herstellers funktionieren und erreichbar sind.
2. Aktiviere die Verbindung und folge der in ihrem Abschnitt integrierten Anleitung, mit dem Informationssymbol neben dem Titel.
3. Führe den Verbindungstest aus, der nur lesend ist.
4. Erkenne die Geräte und ordne jedes einem Bereich zu, mit einem klaren sichtbaren Namen.
5. Kehre zum Hauptbildschirm zurück und überprüfe Status und Steuerungen, bevor du zur nächsten Verbindung übergehst.

Die Zugangsdaten zu den Diensten der Hersteller sind nur in den Konfigurationsbildschirmen von Home Control oder in den offiziellen Apps einzugeben, niemals in Chats oder Meldungen geteilt. Wo möglich verwende dedizierte Konten mit minimalen Berechtigungen: für die Kameras einen Benutzer nur zur Ansicht.

:::caution Physische Sicherheit
Für Tore und Garagentore muss der Installateur vor dem ersten Befehl am Gerät die automatische Abschaltung des Impulses und seine sichere Dauer überprüfen. Ordne einen Impulsbefehl keinem ungeeigneten Gerät zu, und mache die erste Probe mit freiem und beaufsichtigtem Zugang. Siehe [Tore und Zugänge](../guida-utente/cancelli-e-accessi.md).
:::

## 5. Bereiche und Reihenfolge der Karten

Die vordefinierten Bereiche sind Tore, Garagentore, Thermostat, Kameras, Alarmanlage, Leuchten, Andere Geräte und Uhr und Wetter. Eine Karte erscheint nur, wenn sie Geräte enthält. Namen, Symbole und Farbe auf der Karte sind in **Bereiche des Dashboards** anpassbar; die Reihenfolge der Karten wird mit **Neu anordnen** auf dem Hauptbildschirm geändert und automatisch gespeichert. Siehe [Hauptbildschirm](../guida-utente/dashboard.md).

Wenn du die Karte möchtest, lade sie später hoch: Ein realer Grundriss offenbart die Anordnung des Hauses, also bewerte, ob und mit wem du ihn teilst. Siehe [Karte](../guida-utente/mappa.md).

## 6. Personen und Hinweise

- Lade Familienmitglieder und Installateur nur ein, wenn das Haus funktioniert, mit den minimalen Berechtigungen: siehe [Zugang und Rollen](accesso-e-ruoli.md).
- Aktiviere auf dem Telefon jeder Person die Benachrichtigungen und mache eine Probe: siehe [Benachrichtigungen](../guida-utente/notifiche.md).
- Wenn es ein Wandtablet gibt, konfiguriere es nach dem Haus: Bildschirmschoner, gesteuertes Aufladen und Kamerabrücke sind Funktionen des Tablets.

## 7. Abschließende Überprüfungen

Bevor du das Haus als bereit betrachtest, kontrolliere:

- [ ] Google-Zugang und PIN funktionieren; abgemeldet und wieder angemeldet, entsperrt sich das Haus korrekt.
- [ ] Jedes Gerät erscheint im richtigen Bereich, mit klarem Namen und aktualisiertem Status.
- [ ] Ein absichtlich getrenntes Gerät erweist sich als „nicht verfügbar“, ohne erfundene Status.
- [ ] Kameras im Haus sichtbar und, wenn vorgesehen, von außerhalb des Hauses über das Tablet.
- [ ] Testbenachrichtigung auf dem Telefon empfangen.
- [ ] Einladungen und Berechtigungen erneut überprüft; kein technischer Zugang ohne Grund aktiv geblieben.
- [ ] Manueller Zugang zu Toren und Türen immer möglich, unabhängig von Home Control.
