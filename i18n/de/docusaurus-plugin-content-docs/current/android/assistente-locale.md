---
title: "Lokaler Assistent und KI-Modelle"
description: "Sprachassistent auf dem Gerät, lokale Bildverarbeitung der Kameras, Verwaltung der KI-Modelle auf dem Tablet, Katalog, Feedback und Datenschutz."
sidebar_position: 7
---

# Lokaler Assistent und KI-Modelle

Wenn es für dein Haus/Gerät aktiv ist, wird das für lokale KI aktivierte Tablet zum „Gehirn“ im Haus: Es analysiert die Bilder der Kameras und beherbergt die Modelle der künstlichen Intelligenz, sodass die Verarbeitung im Haus bleibt, statt an externe Dienste zu gehen. Die Aktivierung des Geräts erfolgt in [Einstellungen](./impostazioni.md) › Allgemein › Lokale KI.

## Sprachassistent

Er wird über das Web-Dashboard aktiviert. Das Zuhören verwendet die **Spracherkennung auf dem Gerät** (funktioniert auch ohne Netzwerk; erfordert ein aktuelles Android und den verfügbaren Dienst, andernfalls erscheint „Offline-Erkennung nicht verfügbar“). Die Antworten werden in deiner Sprache **laut vorgelesen** und können unterbrochen werden.

| Situation / Bedienelement | Wirkung |
|---|---|
| Erste Verwendung | Die App fragt nach der **Mikrofonberechtigung**. Wenn du sie ablehnst, erklärt eine Meldung, dass es ohne Mikrofon keine Sprachbefehle gibt. Wenn du sie erteilst, während die App nicht im Vordergrund ist, tippe erneut, um es noch einmal zu versuchen. |
| Antworten/Transkriptionen exportieren | Du kannst Antworten und Transkriptionen in einer von dir mit der Android-Dateiauswahl gewählten Textdatei speichern. |

Die Liste der Sprachbefehle ist die des Web-/Assistententeils deines Hauses: Frage den Installateur, welche Sätze für deine Installation aktiv sind.

## Lokale Bildverarbeitung

Das aktivierte Tablet analysiert die Einzelbilder der Kameras — Personen, Fahrzeuge, Fahrräder, Tiere, Hausbewohner, Ausschlusszonen —, um zu entscheiden, welche Warnungen gesendet werden, gegebenenfalls mit Prüfung durch ein leistungsfähigeres Modell. Im [Bewegungsverlauf](./telecamere-e-movimento.md) siehst du das Ergebnis und etwaige Prüfungen. Die Wahl der Engine und der Strategie erfolgt auf der Web-Seite; in der App verwaltest du Gerät und Modelle. Ohne ein aktives Modell zeigen einige Funktionen (roter Ausschlussbereich, Prüfung auf dem Tablet) den Hinweis, zuerst die Engine in der lokalen KI zu wählen.

## Fenster „Lokale KI“ — die Modelle

Es wird mit **„Kompatible Modelle und Automationen“** in Allgemein geöffnet. Ein Modell ist die „Engine“, die das Tablet verwendet, um Texte und Bilder zu verstehen: Verschiedene Modelle haben unterschiedliche Gewichte und Fähigkeiten.

### Auswählen und das Datenblatt lesen

| Element | Bedeutung |
|---|---|
| Menü **Lokale KI-Modelle** | Liste der Modelle mit ihrem Status: Verfügbar, Aktiv, Deaktiviert, Herunterzuladen, Heruntergeladen, Download ausstehend/pausiert/läuft/zu wiederholen, Auf dem Gerät getestet; während des Downloads siehst du den Prozentwert. |
| Datenblatt des Modells | Verwendung (Chat, Bilder oder nur Befehle ohne Bilder), Gewicht (Leicht/Mittel/Schwer), Kontext, Downloadgröße und belegter Speicherplatz, neueste Revision, unterstützte Bildgröße und, wenn verfügbar, der letzte Test auf dem Gerät (Lade- und Antwortzeiten, Geschwindigkeit, Speicher, thermischer Zustand). |

### Verwendung des Modells

| Schaltfläche | Wirkung |
|---|---|
| **„Aktivieren“** | Macht das Modell in den Web-Einstellungen auswählbar (Chat, KI-Strategie oder Agent, je nach Modelltyp). |
| **„Deaktivieren“** | Entfernt es aus den Web-Auswahlen. |

### Installation

| Schaltfläche | Wirkung |
|---|---|
| **„Ausgewähltes Modell herunterladen“** | Lädt das Modell herunter; **WLAN** ist erforderlich. Zuvor kann die **Lizenz des Modells** mit **„Lizenz lesen“**, **„Abbrechen“** und **„Akzeptieren und herunterladen“** erscheinen: Lies sie und akzeptiere nur, wenn du einverstanden bist. |
| **„Download abbrechen“** | Bricht den laufenden Download ab. |
| **„Modell aktualisieren“** | Fragt mit dem Namen des Modells nach Bestätigung; die vorherige Revision bleibt installiert, bis die neue geprüft und zugewiesen ist. |
| **„Aus Datei installieren“** | Für Modelle mit beim Anbieter zu akzeptierender Lizenz: Akzeptiere die Lizenz auf der Website des Anbieters, lade das offizielle Paket herunter und wähle es mit **„Datei auswählen“** aus (die Schaltfläche zur externen Website und **Abbrechen** vervollständigen das Fenster). Die Datei wird vor der Verwendung geprüft. |
| **„Ausgewähltes Modell löschen“** | Entfernt nach Bestätigung Download und Cache und gibt den freigegebenen Speicherplatz an. Wenn das Modell aktiv oder zugewiesen ist, fordert die App zuerst dazu auf, es zu deaktivieren und die Zuweisungen auf dem Web zu aktualisieren. |

Geführte Fehler melden unzureichenden Speicherplatz, eine unvollständige oder ungültige Datei, einen zu wiederholenden Download, eine nicht verfügbare Brücke, ein Limit für Chat-Modelle oder eine ausstehende Synchronisierung.

### Katalog

| Schaltfläche | Wirkung |
|---|---|
| **„Katalog aktualisieren“** | Liest die Liste der verfügbaren Modelle erneut; erfordert ein geöffnetes Dashboard mit Google-Anmeldung und entsperrter PIN. |
| **„Häufigkeit und Benachrichtigungen“** | Öffnet: Feld **Intervall in Stunden (1–168)** für die regelmäßige Prüfung des Katalogs; Kontrollkästchen ☑ **Eine Push-Benachrichtigung für neue kompatible Modelle und Updates senden** (kommt auf dem bereits für Benachrichtigungen konfigurierten Gerät an); **Abbrechen**/**Speichern**. |
| **„Modelle sortieren“** | Einzelauswahl der Sortierung: Katalog · Gewicht · Bilder · Neuheiten · Leistung · Aktivierung; **Abbrechen** schließt ohne Änderung. |
| **„Schließen“** | Schließt das Fenster Lokale KI. |

### Feedback (Support)

Die Gruppe **Feedback** ist dem Support vorbehalten, mit verifiziertem Entwicklermodus und verbundenem Tablet: **„Feedback exportieren“** und **„Feedback importieren“**, mit der Auswahl **„Nur Antworten und Korrekturen“** oder **„Fotos der Tests einbeziehen“**, Fortschritt, Schaltfläche **„Stoppen“** und Ergebnissen mit Zählungen. Die Korrekturen Einbeziehen/Ausschließen aus dem Bewegungsverlauf speisen dieses Feedback.

## Datenschutz

- Die lokale Verarbeitung erfolgt auf dem Tablet: Bilder und Fragen bleiben im Haus, wenn die Regel deiner Installation dies zulässt.
- Lade Modelle nur aus dem Katalog oder aus einer offiziellen Datei des Anbieters herunter und akzeptiere dabei deren Lizenz.
- Exportiere Feedback **mit den Fotos** nur, wenn du dir des Inhalts bewusst bist: Es kann Bilder der Tests und der Kameras enthalten.
- Der von Modellen, Cache und Feedback belegte Speicherplatz ist in [Einstellungen](./impostazioni.md) › Speicherverwaltung sichtbar, wo diese Daten vor der automatischen Bereinigung geschützt sind.
