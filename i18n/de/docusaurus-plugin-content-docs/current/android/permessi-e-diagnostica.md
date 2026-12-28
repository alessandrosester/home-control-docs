---
title: "Berechtigungen und Diagnose"
description: "Angefragte Android-Berechtigungen und warum, Folgen bei Ablehnung, Entwicklerzentrum, technischer Zustand des Hauses und Anhänge für den Support."
sidebar_position: 9
---

# Berechtigungen und Diagnose

## Android-Berechtigungen: warum sie nötig sind

Die App fragt nur wenige Berechtigungen an, nur wenn eine Funktion sie erfordert. Keine Berechtigung für Standort, Kontakte, SMS oder dauerhafte Galerie wird angefragt: Fotos, Videos, Modelle und Berichte laufen über die Android-Dateiauswahlen, eine nach der anderen, von dir ausgewählt.


:::important Bei der Installation
Für zuverlässige Benachrichtigungen aktiviere gleich nach der Installation die **Benachrichtigungsberechtigung**, stelle den Akku auf **Uneingeschränkt** (Akkuoptimierung/-beschränkung für Home Control entfernen) und erlaube die **Nutzung im Hintergrund**: Android-Einstellungen › Apps › Home Control › Benachrichtigungen / Akku. Ohne diese Berechtigungen kann Android Hinweise verzögern oder aussetzen.
:::

| Berechtigung | Wann sie angefragt wird | Warum sie nötig ist / wenn du sie ablehnst |
|---|---|---|
| **Internet** | Immer (System) | Dashboard, Benachrichtigungen, Kameras aus der Ferne, Modell-Downloads. Ohne Netzwerk zeigt die App den Bildschirm „Netzwerk nicht verfügbar“. |
| **Netzwerkzustand** | Immer (System) | Erkennen, dass das Netzwerk fehlt, und sich automatisch wieder verbinden. |
| **Benachrichtigungen** | Bei der ersten Funktion, die sie nutzt (z. B. Akkuoptimierung) | Bewegungs-, Automations- und Akkuwarnungen. Ohne Berechtigung keine sichtbare Warnung. Du kannst Ton und Wichtigkeit pro Kanal in den Android-Einstellungen anpassen. |
| **Mikrofon** | Bei der ersten Verwendung des Sprachassistenten | Spracherkennung auf dem Gerät. Ohne sie keine Sprachbefehle. |
| **Biometrie** | Beim Aktivieren der biometrischen Entsperrung | Entsperrung mit Fingerabdruck oder starker Biometrie. Die PIN-Alternative bleibt immer vorhanden. |
| **Vordergrunddienst** (deklarierte Sondernutzung) | Bei aktiver Tablet-Akkuprüfung oder Kamerabrücke | Ladeprüfung und Senden der von autorisierten Browsern angeforderten Einzelbilder, mit dauerhafter Benachrichtigung, die die Funktion anzeigt. |
| **Automatischer Start beim Einschalten** | System | Akkuprüfung und Brücke nach dem Neustart des Tablets wiederherstellen. |
| **Kurzes Aktivhalten** (Wake Lock) | System | Kurze Vorgänge (Warnungen und Dienste) ohne Unterbrechungen abschließen. |

Die Verbindung zum Haus erfordert immer die sichere Verbindung (HTTPS); unverschlüsselter Datenverkehr ist nur zu Kameras älterer Generation im lokalen Heimnetzwerk zulässig. Die automatische Android-Sicherungskopie der App-Daten ist deaktiviert.

## Rollen und Sichtbarkeit

Was du siehst, hängt von deiner Rolle und von den auf der Web-Seite aktiven Plugins ab:

| Rolle | Was sie in der App tun kann |
|---|---|
| **Gewöhnlicher / delegierter Benutzer** | Dashboard, Benachrichtigungen, Android Auto, wenn autorisiert und aktiv. Technische Einstellungen eingeschränkt oder ausgeblendet. |
| **Installateur / Hausadministrator** | Hausverbindung, Hardware, Kameras, Tablet-Akku, Brücke, KI-Modelle, technischer Zustand. |
| **Entwicklermodus** | Erweiterte Diagnose, Protokolle und Tests. Nur auf Anfrage des Supports aktivieren und danach deaktivieren. |

Auf dem Web ausgeschaltete Plugins ⇒ entsprechende Bereiche fehlen in der App. Telefon und Tablet zeigen unterschiedliche Registerkarten. Beim Wechsel von Konto oder Haus werden Autorisierungen und Hardware nicht stillschweigend übertragen: Eine ausdrückliche Neuzuordnung ist erforderlich, zum Schutz des vorherigen Hauses.

## Entwicklerzentrum (nur auf Anfrage des Supports)

Das Fenster **„Entwicklerzentrum“** ist über [Einstellungen](./impostazioni.md) › Allgemein auch bei ausgeschaltetem Modus erreichbar, wenn deine Rolle es unterstützt. Es dient dazu, einen technischen Bericht zu sammeln, wenn der Support ihn anfordert.

| Bedienelement | Wirkung |
|---|---|
| ☑ **Entwicklermodus** | Schaltet die Diagnose-Bedienelemente in den Einstellungen frei. |
| ☑ **Detailliertes Protokoll (60 Minuten)** | Zeitlich begrenztes detailliertes Protokoll; nur bei eingeschaltetem Entwicklermodus aktiv. |
| Schaltfläche **„Anwenden“** | Wendet die beiden obigen Auswahlen an. |
| Feld **Suche** | Sucht einen Text innerhalb des Berichts. |
| Bericht (Web-Diagnose + lokale Diagnose) | Auswählbarer Text mit Protokollen der App und des Akkus. |
| **„Erneut versuchen“** | Erzeugt den Bericht neu. |
| **„Kopieren“** | Kopiert den Bericht, um ihn dort einzufügen, wo der Support es verlangt. |
| **„Herunterladen“** | Speichert den Bericht in einer von dir gewählten Datei („Bericht gespeichert“). |
| **„Teilen“** | Öffnet die Android-Freigabe. |
| **„Schließen“** | Schließt das Fenster. |

In der Registerkarte Allgemein findest du im Entwicklermodus auch: Kontrollkästchen ☑ **Vollständiges App-Protokoll aktivieren (Start, Dashboard, Netzwerkfehler)** (standardmäßig eingeschaltet), Feld **Diagnose aufbewahren für (Tage, 1–90)** (Standard 14), **„Vollständiges App-Protokoll anzeigen“**, **„Vollständiges Protokoll per E-Mail senden“** (mit Bestätigung, die den auf dem Web konfigurierten Empfänger und die Anforderungen erklärt: Google-Anmeldung, entsperrte PIN, verifizierte E-Mail; mit Schutz gegen wiederholte Versendungen in kurzer Folge) und **„Diagnoseprotokoll löschen“** (mit Bestätigung, löscht den Verlauf auf dem Gerät).

Die exportierten Berichte sind von Geheimnissen bereinigt, können aber Uhrzeiten, Gerätenamen und den Ereignisverlauf enthalten: Sende sie **nur an den offiziellen/vertrauenswürdigen Support**.

## Technischer Zustand des Hauses

Wenn deine Rolle es zulässt, öffnet sich von der Web-Seite das Fenster **„Technischer Zustand des Hauses“**: konfigurierte Integrationen, technischer Zustand, zugeordnete Geräte (Name, Dienst, Gruppe), Protokoll der Vorgänge (Datum, Dienst, Vorgang, Ergebnis) und gegebenenfalls eine Warnung zu **Hardware in Quarantäne**, die eine ausdrückliche Neuzuordnung erfordert (das geschieht zum Beispiel nach einem Haus-/Serverwechsel). Schaltfläche **„Schließen“** zum Beenden; wenn das Fenster für deine Rolle nicht verfügbar ist, erscheint eine eigene Meldung.

## Dem Support helfen (ohne Risiken)

| Was mitteilen | Wo du es findest |
|---|---|
| **Projekt-ID** des Hauses | Einstellungen › Allgemein, nach Anmeldung und PIN-Entsperrung. |
| **Version der App** installiert | Obere Leiste der Einstellungen. |
| **Foto oder Video des Problems** | Aus dem Dashboard, freiwillige Anhänge (maximal 3 Dateien) über die Android-Dateiauswahl. |
| **Protokoll oder technischer Bericht** | Nur wenn der Support es anfordert: Versand per E-Mail an den auf dem Web konfigurierten Empfänger oder Kopieren/Herunterladen/Teilen aus dem Entwicklerzentrum. |

Sende niemandem jemals PIN, Kamera-Passwörter oder Anmeldedaten: Der offizielle Support wird dich nicht danach fragen.
