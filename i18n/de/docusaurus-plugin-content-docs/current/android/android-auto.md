---
title: "Android Auto"
description: "Tore und Schwingtore im Auto autorisieren, wenn die Funktion aktiv ist, Laufzeiten, PIN, Widerruf und sichere Verwendung beim Fahren."
sidebar_position: 8
---

# Android Auto

:::info
Android Auto ist nur verfügbar, **wenn es für dein Haus/Gerät aktiv ist** und für die Geräte, die du autorisiert hast. Wenn du den Bereich in der App oder im Auto nicht siehst, ist die Funktion für dich nicht aktiv: Frage den Administrator des Hauses.
:::

Mit Android Auto kannst du autorisierten Toren und Schwingtoren über den Bildschirm des Autos einen Impuls geben, ohne das Telefon in die Hand zu nehmen. Die Autorisierung wird vom Telefon erteilt, ist auf die gewählten Geräte beschränkt, hat ein Ablaufdatum und kann jederzeit widerrufen werden.

## Vom Telefon autorisieren

Der Bereich **Android Auto · IoT** befindet sich in [Einstellungen](./impostazioni.md) › Allgemein (er erscheint, wenn das Steckdosen-Plugin für das Haus aktiv ist). Der Status ist im Klartext angegeben: gespeicherte Autorisierung mit der gewährten Laufzeit, nicht autorisiert oder vorherige Autorisierung, die auf Prüfung mit dem aktuellen Konto wartet.

| Bedienelement | Werte / Wirkung |
|---|---|
| Menü **Ablauf der neuen Autorisierung** | **90 Tage · 180 Tage · 365 Tage (1 Jahr) · 730 Tage (2 Jahre) · Nie (ohne Ablauf)**. „Speichern“ speichert nur die Auswahl: Um den bereits aktiven Ablauf zu ändern, muss mit der PIN neu autorisiert werden. Bevorzuge eine begrenzte Laufzeit gegenüber „Nie“. |
| Schaltfläche **„Android Auto autorisieren / erneuern“** | Öffnet das Fenster **„Android-Auto-Geräte“**: Kontrollkästchen zur Mehrfachauswahl mit Name und Gruppe (Tore/Schwingtore); **Abbrechen**/**Weiter** (mindestens ein Gerät ist erforderlich). |
| Fenster **„Android Auto autorisieren“** | Zusammenfassung der Laufzeit und Feld **Haus-PIN** mit 6 Ziffern, maskiert und **nicht gespeichert**: Sie wird einmal auf dem Telefon geprüft. **Abbrechen**/**Autorisieren**. |
| Schaltfläche **„Android Auto widerrufen“** | Sofortiger Widerruf der Autorisierung. Wenn der Widerruf nicht bestätigt wird, versuche es erneut oder verwende die Web-Seite. |

Wichtige Regeln:

- Eine **neue Autorisierung ersetzt die vorherige**: Prüfe immer die Liste der Geräte erneut.
- Der Widerruf ist auch über die allgemeinen Einstellungen der Web-Seite möglich.
- Die **Google-Abmeldung widerruft** die Autorisierung.
- Führe Autorisierung und Widerruf **bei stehendem Fahrzeug** aus, niemals während der Fahrt.
- Autorisiere nur die notwendigen Geräte.

Wenn dein Haus **geteilt/delegiert** ist und die Funktion für dich aktiv ist, funktioniert die von der Web-Seite geöffnete Autorisierung ähnlich, aber mit fester Laufzeit von **90 Tagen** und PIN mit 4 oder 6 Ziffern, mit ausdrücklicher Bestätigung.

## Im Auto

Der Bildschirm im Auto zeigt ein einfaches Raster:

| Element | Wirkung |
|---|---|
| Titel **Home Control** und Schaltfläche **Aktualisieren** | Lädt die Liste und die Zustände neu. |
| Beschriftungen **Tore** / **Schwingtore** | Gruppieren die autorisierten Geräte. |
| Feld eines Geräts | Tippen = Steuerimpuls, mit visueller Rückmeldung der Annahme. Ein zweiter Impuls wird nicht in die Warteschlange gestellt: Warte das Ergebnis ab, bevor du erneut tippst. |
| Feld **Alarmanlage** | Zeigt den Zustand: Scharf geschaltet, Unscharf geschaltet, Alarm erkannt, Zustand nicht aktualisiert, Zustand unbekannt. Erscheint nicht für delegierte Zugänge. Es ist eine Zustandsanzeige, kein Befehl zum Scharfschalten. |
| Schaltfläche **„Weitere“** mit Seitenanzeige | Wechselt zum nächsten Bildschirm, wenn die Geräte nicht auf einen einzigen passen. |
| Schaltfläche **„Erneut versuchen“** | Erscheint bei einem Verbindungsfehler. |

Mögliche Meldungen: „Kein Tor oder Schwingtor autorisiert. Erneuere die Autorisierung vom Telefon.“, „Autorisiere Android Auto auf dem Telefon…“, „Verbindung nicht verfügbar. Prüfe das Netzwerk und das WEB.“.

## Sicherheit beim Fahren

- Verwende während der Fahrt nur die wesentlichen Felder, mit kurzen Berührungen; für alles andere halte an.
- „Befehl angenommen“ bedeutet, dass der Impuls gesendet wurde, nicht, dass das Tor geschlossen ist: Ohne einen physischen Sensor gibt es keine Positionsbestätigung. Prüfe immer visuell.
- Wenn du das Telefon wechselst oder es abgibst, widerrufe die Autorisierung sofort vom Telefon oder über das Web.
