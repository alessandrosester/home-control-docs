---
title: "Tägliche Nutzung"
description: "Dashboard im Vollbild, Geste für die Einstellungen, Bildschirmschoner mit Uhr und Wetter, Benachrichtigungen und Android-Kanäle."
sidebar_position: 3
---

# Tägliche Nutzung

## Das Dashboard

Der Hauptbildschirm ist das **Dashboard des Hauses im Vollbild**: Inhalte, Bereiche und Befehle sind dieselben wie im Web-Teil (Tore, Schwingtore, Kameras, Lichter und so weiter, je nach den für dein Haus aktiven Plugins). Die App lädt es von der Website deiner Installation.

| Geste / Aktion | Wirkung |
|---|---|
| **Langes Drücken auf der Seite** | Lädt das Dashboard neu. Nützlich, wenn ein Abschnitt nicht aktualisiert zu sein scheint. |
| **Langes Drücken der Taste Lautstärke +** | Öffnet die **Einstellungen** der App. Wenn der geschützte Bildschirmschoner aktiv ist, startet es zuerst die Entsperrung mit PIN/Biometrie. |
| **Antippen einer Bewegungsbenachrichtigung** | Öffnet die Detailansicht des Ereignisses, nach der eventuellen Entsperrung und der Wiederherstellung des Netzwerks. |

:::tip
Es gibt keine feste Schaltfläche für die App-Einstellungen: Die Geste, die du dir merken musst, ist das **lange Drücken von Lautstärke +**. Das ist so gedacht, um das Dashboard nicht zu überladen, vor allem auf dem Wandtablet.
:::

Vom Dashboard aus kannst du, wenn sie für dein Haus/Gerät aktiv sind, auch öffnen: technische Einstellungen, technischer Status des Hauses, Android-Auto-Autorisierung, Zuordnung der Kamera-Brücke, Sprachassistent, Kameraaufzeichnungen und Bewegungsverlauf. Für den Support kannst du freiwillig Fotos oder Videos (maximal 3 Dateien) anhängen, die du mit der Android-Auswahl auswählst: kein dauerhafter Zugriff auf die Galerie.

Helligkeit und Ruhezustand folgen den [Bildschirmeinstellungen](./impostazioni.md): Nach der eingestellten Inaktivität sinkt die Helligkeit oder der Bildschirmschoner startet.

## Bildschirmschoner mit Uhr und Wetter

Typisch für das Wandtablet, wenn er für dein Gerät aktiv ist. Er zeigt:

- Uhrzeit in großer Schrift;
- Wettersymbol und Temperatur, aktuelle Bedingungen und Ort (falls verfügbar; andernfalls „Wetter nicht verfügbar“);
- Luftfeuchtigkeit und Akku des Wettersensors, falls verfügbar;
- Akkustand des Tablets in Prozent, mit anderer Farbe während des Aufladens;
- Schriftzug **«Zum Entsperren tippen»**.

Das Wetter wird regelmäßig aktualisiert. Beim Antippen:

| Situation | Wirkung |
|---|---|
| Authentifizierung erforderlich | Die Sitzung wird gesperrt und der PIN-Bildschirm (oder die Biometrie) erscheint. Statusmeldungen führen durch die Phasen („PIN-Entsperrung wird vorbereitet…“, „PIN-Bildschirm wird geöffnet…“); bei einem Fehler fordert die App dich auf, es erneut zu versuchen. |
| Authentifizierung nicht erforderlich | Das Antippen weckt das Dashboard direkt auf. |

Tag-/Nacht-Farbpalette und Deckkraft werden in den Bildschirmeinstellungen getrennt eingestellt; die Ruhehelligkeit ist einheitlich. Der Bildschirmschoner funktioniert bei geöffneter App: Android kann sie trotzdem gemäß seinen Energiesparregeln anhalten.

## Benachrichtigungen

Die App verwendet **drei getrennte Android-Benachrichtigungskanäle**, jeder mit Ton und Wichtigkeit, die in den Android-Einstellungen der App einstellbar sind (Android-Einstellungen › Apps › Home Control › Benachrichtigungen):

| Kanal | Inhalt |
|---|---|
| **Home Control · Automatisierungen** | Warnungen der automatischen Steuerungen von Toren und Schwingtoren. |
| **Home Control · Bewegung** (Kameras) | Warnungen für erkannte Personen und Fahrzeuge, mit Foto, wenn verfügbar. |
| **Home Control · Warnungen Tablet-Akku** | Tablet-Akku unterhalb der Schwelle und Testbenachrichtigungen. |

Gut zu wissen:

- Die Android-**Benachrichtigungsberechtigung** wird angefordert, wenn sie gebraucht wird (zum Beispiel beim Aktivieren der Akkuoptimierung des Tablets). Ohne Berechtigung erscheinen die Warnungen nicht.
- Bewegungsbenachrichtigungen können eine **Fotovorschau** enthalten: Beim Antippen öffnet sich die Detailansicht des Ereignisses (siehe [Kameras und Bewegung](./telecamere-e-movimento.md)). Im Verlauf siehst du auch, ob das Foto angehängt war, und, wenn eine Benachrichtigung nicht gesendet wurde, den Grund (außerhalb des Zeitfensters, Intervall zwischen Warnungen aktiv, Kategorie deaktiviert, kein Empfänger).
- Die Warnung bei niedrigem Tablet-Akku erreicht die für Automatisierungen autorisierten Geräte; auf dem Smartphone kannst du in den Android-Einstellungen den Benachrichtigungsblitz aktivieren.
- Falls aktiv, kommt auch eine Benachrichtigung für **neue kompatible lokale KI-Modelle** oder Updates an (siehe [Lokaler Assistent](./assistente-locale.md)).
- Die Hintergrunddienste (Akkuüberwachung, Kamera-Brücke) zeigen eine **diskrete dauerhafte Benachrichtigung**, die die aktive Funktion angibt: Das ist normal und wird von Android verlangt.
- Vorschauen mit Foto können je nach deinen Android-Einstellungen auch auf dem Sperrbildschirm sichtbar sein: Überlege dir Kanal für Kanal, was angezeigt werden soll.
