---
title: "Smart Life / Tuya"
description: "Smart Life / Tuya-Thermostate verbinden und sie auf der Thermostat-Karte verwenden."
sidebar_position: 3
---

# Smart Life / Tuya

## Wozu es dient

Das Plugin Smart Life / Tuya liest und stellt die Thermostate ein, die bereits in der offiziellen App des Herstellers gekoppelt sind, auf der Karte **Thermostat** des Dashboards: Raum- und eingestellte Temperatur, automatischer oder manueller Modus, geschätzte Heizung, Frostschutz, Akku und Einschalten, wo unterstützt. Mehrere Thermostate werden unterstützt, die nacheinander durchgesehen werden können.

## Wer es konfiguriert

Der **Eigentümer** oder der **autorisierte Installateur**: Die Verbindung erfordert auch die Konfiguration auf dem offiziellen Portal des Herstellers, daher ist es ein Vorgang, der einmal in Ruhe durchgeführt werden sollte. Der Benutzer stellt dann die Temperatur im Dashboard ein.

## Was vorher benötigt wird

- Thermostat, der in der offiziellen Smart Life-App gekoppelt ist und funktioniert, mit Ihrem offiziellen Konto des Herstellers.
- Abgeschlossene Konfiguration auf dem offiziellen Portal des Herstellers für das Smart Home, mit den notwendigen aktiven Diensten und dem Konto der App, das gemäß der in Home Control integrierten Anleitung verbunden ist.
- Übereinstimmende Region: Das gewählte Rechenzentrum muss der Region des Kontos der App entsprechen (Zentraleuropa oder Westeuropa).
- Aktiver Tarif des Herstellers: Kontingente und Ablaufdaten kostenloser oder Testtarife können Ablesungen und Befehle stoppen.

Das Konto der App allein reicht nicht aus: Ohne die Konfiguration auf dem offiziellen Portal kann Home Control den Thermostat nicht lesen. Das Passwort der Smart Life-App darf nicht in Home Control eingegeben werden.

## Verbindung Schritt für Schritt

Es gibt zwei Wege, je nach der für Ihr Konto verfügbaren Konfiguration: die **Gerätefreigabe** und die **offizielle Verbindung**. Die integrierte Anleitung im Bereich des Dienstes gibt die nummerierten Schritte an.

### Gerätefreigabe

1. Aktivieren Sie das Plugin unter **Einstellungen → Plugin** und öffnen Sie **Einstellungen → Smart Life / Tuya**.
2. Geben Sie auf der Registerkarte für die Freigabe den Benutzercode ein, der von der offiziellen App angezeigt wird.
3. Drücken Sie **QR für Verbindung generieren** und scannen Sie den Code mit der offiziellen App.
4. Drücken Sie nach der Genehmigung in der App auf **Ich habe genehmigt**.
5. Erkennen Sie die Geräte, verknüpfen Sie den Thermostat und prüfen Sie die Ablesung mit **Ablesung testen**.
6. Aktivieren Sie **Aktivieren** und, wenn Sie über Home Control steuern möchten, den Schalter **Thermostat-Bedienelemente**.

### Offizielle Verbindung

1. Schließen Sie auf dem offiziellen Portal des Herstellers die Konfiguration ab und rufen Sie die angeforderten Verbindungsdaten ab.
2. Wählen Sie in Home Control das Rechenzentrum, das mit dem Konto der App übereinstimmt, und geben Sie die angeforderten Daten ein, speichern Sie dann.
3. Drücken Sie **Verbindung testen**: Prüfung nur zum Lesen.
4. Drücken Sie **Geräte erkennen**, verwenden Sie **Auswählen** beim Thermostat und **Status lesen**, um die Ablesung zu bestätigen.
5. Geben Sie einen sichtbaren Namen, lassen Sie den Bereich **Thermostat** und drücken Sie **Verknüpfen**.
6. Optional: Verbinden Sie ein zweites Projekt als Reserve und verknüpfen Sie mit jedem Thermostat das entsprechende Gerät im Reserveprojekt.

## Bedienelemente

### Konfiguration

| Bedienelement | Wirkung |
| --- | --- |
| Interne Registerkarten des Dienstes | Trennen Freigabe, offizielle Verbindung und Geräte, mit Statusanzeige. |
| Feld Benutzercode der App | Identifiziert das Konto, das auf dem Freigabeweg verbunden werden soll. |
| **QR für Verbindung generieren** | Erstellt den Code, der mit der offiziellen App gescannt werden muss. |
| **Ich habe genehmigt** | Bestätigt, dass Sie die Verbindung in der App genehmigt haben. |
| **Trennen** | Entfernt die Verbindung; der Thermostat funktioniert weiterhin lokal und über die offizielle App. |
| Pro Thermostat: **Ablesung testen**, **Aktivieren**, Schalter **Thermostat-Bedienelemente** | Prüft die Ablesung, aktiviert den Thermostat in Home Control und entscheidet, ob Befehle erlaubt sind oder nur das Lesen. |
| **Erkennen**, Felder Kennung und Name, **Mit Thermostat verknüpfen** | Findet die freigegebenen Geräte und verknüpft das ausgewählte. |
| **Thermostat jetzt aktualisieren** | Erzwingt ein sofortiges erneutes Lesen. |
| Menü **Geografischer Bereich**: Zentraleuropa / Westeuropa | Rechenzentrum der offiziellen Verbindung; muss der Region des Kontos der App entsprechen. |
| Felder für Verbindungsdaten Haupt- und Reserveprojekt, mit Anzeigen/Verbergen | Verbinden die auf dem offiziellen Portal konfigurierten Projekte. Die gespeicherten Werte werden nicht erneut angezeigt. |
| **Speichern**, **Verbindung testen**, **Trennen** (Haupt- und Reserveprojekt) | Speichert die Daten, prüft nur lesend, trennt dieses Projekt. |
| **Status prüfen** | Prüft die Erreichbarkeit der Haupt- und Reserveprojekte. |
| **Geräte erkennen**, **Auswählen**, **Status lesen**, **Verknüpfen** | Listet die Geräte auf, füllt die Verknüpfung vorab aus, bestätigt die Ablesung und macht den Thermostat sichtbar. Die Verknüpfung erfordert eine erfolgreiche Statusablesung. |
| **Sichtbarer Name** (maximal 70 Zeichen) und Menü **Bereich** (Standard Thermostat) | Name und Karte des Thermostats im Dashboard. |
| Reserveverknüpfung: **Reserve erkennen**, Auswahlmenü, **Reserve verknüpfen**, **Reserve entfernen** | Verbindet oder trennt denselben Thermostat im Reserveprojekt. |
| Anzeige **Monatliches Kontingent** | Lokale Schätzung der verwendeten und verbleibenden monatlichen Anfragen (Referenz etwa 26.000 pro Monat): Es ist nicht das offizielle Guthaben des Herstellers. |

### Dashboard und Details

| Bedienelement | Wirkung |
| --- | --- |
| Eingestellte Temperatur, Raumtemperatur, **Heizung**, **Frostschutz** | Status des Thermostats. „Heizung ein/aus“ ist eine Schätzung aus dem Vergleich zwischen Raum- und eingestellter Temperatur, nicht die Bestätigung des Heizkesselkontakts. |
| Schaltflächen **−** und **+** | Senken oder erhöhen die eingestellte Temperatur um einen Schritt; Schritt, Minimum und Maximum hängen vom Thermostat ab. Deaktiviert, wenn der Status nicht frisch ist. |
| **Automatisch** / **Manuell** | Modus des Thermostats, nur wenn er beide bereitstellt. |
| **Ein-/Ausschalten** | Nur wenn das Gerät es bereitstellt. Wenn ausgeschaltet, zeigt die Karte **OFF**. |
| Akkuanzeige | Akkustand des Thermostats, falls bereitgestellt. |
| Pfeile ‹ › und Zähler „1 / N“ | Wechseln von einem Thermostat zum anderen, wenn es mehr als einen gibt. |
| Details: **Bedienelemente** mit Schaltern, Menüs und numerischen Feldern, jedes mit **Anwenden** | Zusätzliche Funktionen, die vom Modell bereitgestellt werden. Empfindliche Funktionen wie Zurücksetzen, Kalibrierung, Programme und Timer sind ausgeschlossen. |
| **Gelesene Werte**, **Daten aktualisieren**, **Schließen**, **Zurück zum Dashboard** | Aktuelle Werte, sofortiges erneutes Lesen und Schließen der Details. |
| **Angezeigte Temperaturen konfigurieren** mit **Abbrechen / Zuordnung speichern** | Wählt, welche Werte für aktuelle und eingestellte Temperatur, Heizung, Frostschutz und Dezimalstellen (0–3) verwendet werden, wenn das Modell mehrere Werte bereitstellt. Mit dem Installateur zu verwenden. |

## Zeiten und Schwellenwerte

- Ablesung in Intervallen zwischen **10 und 300 Sekunden** aktualisiert (Standard 15), vor allem während Sie das Dashboard verwenden, um das Kontingent des Herstellers zu begrenzen.
- Status älter als etwa **10 Minuten**: als nicht frisch behandelt, Befehle blockiert, bis eine neue Ablesung eintrifft.
- Fußnoten auf der Karte weisen auf alte Daten, Nichterreichbarkeit oder nicht unterstützte Funktionen hin.

## Funktionsprüfung

1. **Verbindung testen** oder **Ablesung testen** erfolgreich.
2. Die Thermostat-Karte zeigt Raum- und eingestellte Temperatur übereinstimmend mit der offiziellen App.
3. **−** und **+** ändern die eingestellte Temperatur und der neue Wert spiegelt sich auch in der offiziellen App wider.
4. Modus und Einschalten, wenn vorhanden, reagieren.

## Grenzen und Offline

- Bei erschöpftem Kontingent oder abgelaufenem Tarif stoppen Ablesungen und Befehle, bis der Tarif erneuert wird; das Reserveprojekt garantiert kein unabhängiges Kontingent.
- Funktionen und Temperaturskalen hängen vom Modell ab: Wenn der Thermostat keine einstellbare Temperatur oder keinen Modus bereitstellt, bleiben die Schaltflächen mit ausdrücklicher Meldung deaktiviert.
- Wenn der Dienst nicht erreichbar ist, zeigt die Karte den letzten Status als nicht aktualisiert oder den Fehler des Herstellers; der Thermostat läuft lokal und über die offizielle App weiter.

## Sicherheit und Datenschutz

Geben Sie die Verbindungsdaten nur in Home Control und auf dem offiziellen Portal des Herstellers ein; teilen Sie sie nicht mit Familienmitgliedern oder Installateuren. Wer sie besitzt, kann auf die Geräte des Kontos zugreifen. Das Passwort der App wird nicht benötigt und darf nicht eingegeben werden.

## Häufige Probleme

- **Thermostat nicht erkannt:** Prüfen Sie, ob er in der offiziellen App erscheint und ob Region und Rechenzentrum übereinstimmen.
- **Ablesung erfolgreich, aber Befehle blockiert:** Status nicht frisch, Schalter **Thermostat-Bedienelemente** ausgeschaltet oder Funktion vom Modell nicht bereitgestellt.
- **Alles von einem Tag auf den anderen gestoppt:** Mögliches Kontingent oder Tarif des Herstellers abgelaufen; prüfen Sie die Kontingentanzeige und das offizielle Portal.
- **Nicht übereinstimmende Temperaturen:** Prüfen Sie mit dem Installateur die Konfiguration der angezeigten Temperaturen in den Details.
