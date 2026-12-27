---
title: "Shelly"
description: "Shelly-Geräte für Tore, Schwingtore, Lichter, Sensoren und Steckdose des Tablets verbinden."
sidebar_position: 2
---

# Shelly

## Wozu es dient

Das Shelly-Plugin steuert und liest Shelly-Geräte, die bereits in der offiziellen App des Herstellers zum Zuhause hinzugefügt wurden. Im Dashboard versorgt es:

- **Tore** und **Schwingtore**: Impulsschaltflächen;
- **Lichter**: Einschalten, Helligkeit und Farbtemperatur, wo unterstützt;
- **Kleine Garage** auf der Karte Tore: Kontaktsensor nur zum Lesen (maximal 1);
- **Uhr & Wetter**: Temperatur- und Feuchtigkeitssensor zu Hause;
- **Steckdose des Tablets** unter Andere Geräte: nur Lesen des Status der Stromversorgung.

## Wer es konfiguriert

Der **Eigentümer** oder der **autorisierte Installateur**. Der Benutzer verwendet die Bedienelemente im Dashboard; der eingeladene Benutzer nur die gewährten.

## Was vorher benötigt wird

- Geräte, die bereits in der offiziellen Shelly-App hinzugefügt und online geprüft wurden, mit Ihrem offiziellen Konto des Herstellers.
- Drahtlose Sensoren, die mit einem kompatiblen Brückengerät verknüpft und im Dienst des Herstellers sichtbar sind.
- Für Tore und Schwingtore: Für den Impuls geeignetes Relais, mit **aktiver automatischer Abschaltung zwischen 1,40 und 1,70 Sekunden**, vom Installateur direkt am Gerät geprüft. Home Control liest diese Dauer und dupliziert sie nicht. Verknüpfen Sie kein ungeeignetes Gerät mit einem Impuls.
- Internetverbindung: Die Verbindung läuft über den Dienst des Herstellers.

## Verbindung Schritt für Schritt

1. Aktivieren Sie das Shelly-Plugin unter **Einstellungen → Plugin**.
2. Aktivieren Sie im offiziellen Konto des Herstellers den Zugriff über seinen Dienst und rufen Sie die angeforderten Verbindungsdaten ab.
3. Geben Sie unter **Einstellungen → Shelly**, Registerkarte **Verbindung**, die angeforderten Daten ein und speichern Sie.
4. Drücken Sie **Verbindung testen**: Es handelt sich um eine Prüfung nur zum Lesen, die bestätigt, wie viele Geräte vorhanden sind.
5. Drücken Sie auf der Registerkarte **Geräte** auf **Geräte erkennen** und verwenden Sie **Auswählen** beim hinzuzufügenden Gerät.
6. Prüfen Sie sichtbaren Namen und Bereich und drücken Sie dann **Verknüpfen**.
7. Wiederholen Sie dies für jedes Gerät und prüfen Sie es im Dashboard.

Weder das Passwort des Shelly-Kontos noch lokale Daten des einzelnen Relais werden benötigt: Es werden nur die Verbindungsdaten benötigt, die vom offiziellen Portal des Herstellers bereitgestellt werden.

## Bedienelemente

### Konfiguration

| Bedienelement | Wirkung |
| --- | --- |
| Felder für Verbindungsdaten, mit Anzeigen/Verbergen | Verbinden das Konto des Herstellers. Der bereits gespeicherte Wert wird nicht erneut angezeigt; Anzeigen/Verbergen offenbart nur, was Sie gerade eingeben. |
| **Neuen Schlüssel speichern** | Speichert die neuen Verbindungsdaten. |
| **Verbindung testen** | Prüft nur lesend, ob die Verbindung funktioniert und wie viele Geräte vorhanden sind. |
| **Trennen** | Entfernt die Verbindung: Die Shelly-Karten hören auf zu lesen und zu steuern, bis Sie erneut verbinden. |
| **Geräte erkennen** | Listet die Geräte des Kontos auf, mit Name und Modell; bereits verknüpfte sind markiert. |
| **Auswählen** | Füllt das Verknüpfungsformular mit diesem Gerät vorab aus. |
| Feld Gerätekennung | Gibt an, welches Gerät verknüpft werden soll; normalerweise von **Auswählen** vorab ausgefüllt. |
| **Sichtbarer Name** (maximal 70 Zeichen) | Name, der im Dashboard und auf der Karte angezeigt wird. |
| Menü **Bereich** | Tore, Tore → Kleine Garage (maximal 1), Schwingtore, Thermostat, Kameras, Lichter, Andere Geräte, Uhr & Wetter → Temperatur- und Feuchtigkeitssensor. Klimasensor nur in Uhr & Wetter; Glühbirnen nur in Lichter; Steckdose des Tablets nur in Andere Geräte und nur, wenn bereits von der App gekoppelt. |
| Menü **Kamera nach dem Impuls** | Für Tore und Schwingtore: **Keine** oder eine sichtbare Kamera, die nach einem bestätigten Impuls vergrößert wird. |
| **Kennung prüfen** | Liest den Status vor der Verknüpfung: online, Kontakt, Helligkeit, Akku, Neigung; für den Klimasensor bestätigt es Temperatur, Feuchtigkeit und Akku. |
| **Verknüpfen** | Macht das Gerät im Dashboard im ausgewählten Bereich sichtbar. |
| **Trennen** (Klimasensor) | Löst die Verknüpfung des Sensors von Uhr & Wetter. |
| Menü **Dauer** der Kameravorschau: 5, 10, 15, 20, 30, 45 oder 60 Sekunden (Standard 15) und **Dauer speichern** | Wie lange die verknüpfte Kamera nach einem bestätigten Impuls vergrößert bleibt, mit Countdown und Schaltfläche **✕ Schließen**. |
| Schalter **Vibration der Bedienelemente**, **Vibration testen**, **Bedienelemente speichern** | Aktiviert die Bestätigungsvibration bei Befehlen, testet sie und speichert die Auswahl. |

### Dashboard

| Bedienelement | Wirkung |
| --- | --- |
| Runde Schaltfläche Tor/Schwingtor | Sendet **einen einzelnen Impuls** nach automatischer Prüfung; deaktiviert sich während des Sendens und im Falle einer Sperre. |
| Kleine Garage | Nur Lesen: Kontakt **Offen/Geschlossen/Unbekannt**, Helligkeit, Akku und Neigung; weist darauf hin, wenn die Ablesung alt ist. |
| Wettersensor | Temperatur, Feuchtigkeit und Akku des Sensors in Uhr & Wetter. |
| Licht: **Ein-/Ausschalten** | Schaltet die Glühbirne ein oder aus. |
| Regler **Helligkeit** 1–100 % | Stellt die Intensität ein; nur bei eingeschaltetem Licht und frischem Status aktiv. |
| Regler **Farbtemperatur** 2700–6500 K, falls unterstützt | Stellt den Ton des Lichts ein; Schnelltasten **Warm** (2700 K), **Neutral** (4600 K), **Kalt** (6500 K). |
| **Aktualisieren** (Lichter) | Liest den Status der Glühbirne erneut ein. Momentaner Verbrauch und Nachtmodus werden angezeigt, wenn das Gerät sie bereitstellt. |
| Steckdose des Tablets | Nur Lesen: Stromversorgung aktiv oder ausgesetzt, letzte Ablesung, **24-Stunden-Verlauf** und **Aktualisieren**. Das Dashboard steuert die Steckdose nicht: Die App auf dem Tablet verwaltet sie. |

## Zeiten und Schwellenwerte

- Impuls: automatische Abschaltung des Relais zwischen **1,40 und 1,70 Sekunden**, vom Installateur geprüft.
- Kontaktsensor: Ablesung gilt nach etwa **75 Sekunden** als nicht aktualisiert, nach **5 Minuten** ohne Ablesung verborgen.
- Lichter: keine kontinuierliche Abfrage, um den Datenverkehr zum Dienst des Herstellers zu begrenzen; nach einem Befehl wird der Status nach etwa **1,6 Sekunden** erneut gelesen.
- Kameravorschau nach Impuls: **5–60 Sekunden**, Standard 15.

## Funktionsprüfung

1. **Verbindung testen** erfolgreich und erwartete Anzahl von Geräten.
2. Jedes verknüpfte Gerät erscheint im richtigen Bereich mit frischem Status.
3. Ein Licht reagiert auf Einschalten und Regler.
4. Ein Impuls auf Tor oder Schwingtor wird akzeptiert und, wenn verknüpft, vergrößert sich die Kamera. Prüfen Sie die tatsächliche Position immer persönlich.

## Grenzen und Offline

- Ohne Internet oder bei offline Gerät werden die Befehle nicht gesendet und der Status ist nicht verfügbar.
- „Befehl akzeptiert“ bestätigt die Annahme, **nicht die physische Position** von Tor oder Schwingtor: Ohne physischen Sensor gibt es keine Bestätigung des Schließens.
- Zu häufige Anfragen können vorübergehend vom Hersteller begrenzt werden: Warten Sie, ohne Tests ständig zu wiederholen.
- Wenn Sie den Dienst trennen, funktionieren die Geräte weiterhin mit lokalen Bedienelementen und der App des Herstellers.

## Sicherheit und Datenschutz

Die Verbindungsdaten geben Zugang zu den Geräten des Kontos: Bewahren Sie sie vertraulich auf, geben Sie sie nur in Home Control und im offiziellen Portal des Herstellers ein und generieren Sie sie über das Portal neu, wenn Sie ein Leck vermuten. Gewähren Sie den Impuls auf Tore und Schwingtore nur denen, die ihn wirklich brauchen.

## Häufige Probleme

- **Gerät nicht erkannt:** Prüfen Sie es online in der offiziellen App; drahtlose Sensoren müssen über ihr Brückengerät sichtbar sein.
- **Impuls abgelehnt:** Die automatische Abschaltung des Relais könnte nicht in der sicheren Dauer liegen: Lassen Sie sie vom Installateur prüfen, erzwingen Sie nichts.
- **Alter oder fehlender Status:** Prüfen Sie Verbindung und Stromversorgung des Geräts; warten Sie auf eine frische Ablesung, bevor Sie steuern.
- **Lichter reagieren nicht auf Regler:** Sie müssen eingeschaltet und erreichbar sein; drücken Sie **Aktualisieren** und versuchen Sie es einmal erneut.
