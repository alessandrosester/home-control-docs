---
title: "Automationen"
description: "Geplante visuelle Kontrollen von Toren und Garagentoren: Zeiten, Ergebnisse, Benachrichtigungen und Sicherheitsgrenzen."
sidebar_position: 8
---

# Automationen

In Home Control bedeutet „Automationen“ eine genaue Sache: **geplante visuelle Kontrollen von Toren und Garagentoren**. Zu festgelegten Zeiten fotografieren die Kameras die gewählten Zugänge, und eine Analyse bewertet, ob sie geschlossen, geöffnet oder nicht überprüfbar sind, wobei der Verlauf aufgezeichnet und Hinweise nach der Auswahl gesendet werden.

Es sind keine allgemeinen Szenen und sie **senden keine Befehle**: Kein Tor wird von einer geplanten Kontrolle geöffnet oder geschlossen. Es ist eine Überprüfung, keine Betätigung, und es entspricht keinem physischen Sensor.

:::caution Physische Sicherheit
Ein Ergebnis „GESCHLOSSEN“ ist eine visuelle Bewertung auf einem Einzelbild, keine Garantie. Wenn das Ergebnis „GEÖFFNET“ oder „NICHT ÜBERPRÜFBAR“ ist, überprüfe persönlich oder in der Kamera, bevor du handelst, und steuere den Zugang nicht aus der Ferne, ohne sicher zu sein, dass er frei ist. Halte immer manuellen Zugang und unabhängige physische Schutzvorrichtungen aufrecht.
:::

## Wie es funktioniert

Es braucht das aktive Haustablet als Kamerabrücke und einen vom Eigentümer gewählten Analysemotor, lokal auf dem Tablet oder extern: siehe [KI-Assistent](assistente-ai.md). Ohne Tablet oder Motor erweisen sich die Kontrollen als nicht überprüfbar oder nicht ausgeführt, und der Verlauf zeichnet es auf; Tore und Garagentore werden nicht bewegt.

Die möglichen Ergebnisse sind drei:

| Ergebnis | Bedeutung |
|---|---|
| GESCHLOSSEN | Im Einzelbild erweist sich der Zugang als geschlossen |
| GEÖFFNET | Im Einzelbild erweist sich der Zugang als geöffnet: zu überprüfende Anomalie |
| NICHT ÜBERPRÜFBAR | Bild fehlend, dunkel, verdeckt oder unsichere Bewertung: keine erfundene Schlussfolgerung |

## Konfiguration: Zeiten und Hinweise

Der Abschnitt **Automationen** hat drei Registerkarten: **Verlauf**, **Geräte**, **Konfiguration**.

| Steuerelement | Wozu es dient | Anmerkungen |
|---|---|---|
| Schalter Geplante Kontrollen aktivieren | Schaltet die Kontrollen nach Zeit ein oder aus | Erfordert mindestens eine Zeit und ein Gerät mit Kamera |
| + Zeit hinzufügen | Fügt eine tägliche Zeit hinzu | Bis zu 12 Zeiten pro Tag, in der Zeitzone des Hauses |
| Zeitfeld | Uhrzeit der Kontrolle | Die Ausführung kann sich ein wenig verzögern: nicht auf die Sekunde garantiert |
| Kontrollkästchen Benachrichtigung in der App | Hinweis auf dem Telefon für diese Zeit | Unabhängig von der E-Mail |
| Kontrollkästchen E-Mail-Benachrichtigung | E-Mail-Zusammenfassung für diese Zeit, mit Einzelbildern | Erfordert konfigurierte und überprüfte ausgehende Post |
| Schaltfläche Entfernen | Löscht diese Zeit | |
| Menü Wann die Benachrichtigungen senden | **Nur Anomalien** oder **Immer, auch wenn alles geschlossen ist** | Gilt für ausgewählte Hinweise auf Telefon und E-Mail |
| Konfiguration speichern | Wendet Zeiten und Auswahl an | |

## Zu überprüfende Geräte

| Steuerelement | Wozu es dient | Anmerkungen |
|---|---|---|
| + Gerät hinzufügen | Fügt einen zu kontrollierenden Zugang hinzu | Bis zu 16 Zugänge |
| Kontrollkästchen Geplante Kontrolle | Schließt den Zugang in die Kontrollen nach Zeit ein | Der Chat kann die Kamera auch bei ausgeschaltetem Kontrollkästchen verwenden |
| Feld Name | Name des Zugangs, zum Beispiel „Straßentor“ | Erforderlich |
| Menü Typ | Tor oder Garagentor | Hilft der Analyse, das Bild zu interpretieren |
| Menü Kamera | Kanal, der den Zugang aufnimmt | Unter den konfigurierten Kameras zu wählen |
| Feld Anweisungen für die visuelle Analyse | Beschreibt Position und Kriterien geöffnet/geschlossen | Je genauer, desto besser die Bewertung |
| Referenzfotos: Typ Geschlossen/Geöffnet, Licht Tag/Nacht, Bild hochladen, Löschen | Visuelle Beispiele, um die Einzelbilder zu vergleichen | Maximal 5 pro Gerät, keines erforderlich; sie werden nach dem ersten Speichern hochgeladen |
| Automationen speichern | Wendet die Liste der Zugänge an | |
| Jetzt kontrollieren | Führt sofort eine Kontrolle außerhalb der Zeit aus | Kann Hinweis auf dem Telefon senden, wenn aktiviert; E-Mail nur zu den ausgewählten Zeiten |

## Verlauf

| Steuerelement | Wozu es dient | Anmerkungen |
|---|---|---|
| Jetzt kontrollieren | Sofortige Kontrolle auch von der Registerkarte Verlauf | |
| Feld Aufbewahrung Verlauf (Tage) und Speichern | Wie lange die vergangenen Kontrollen zu behalten sind, von 1 bis 30 Tagen | Verringern fragt Bestätigung, weil es die ältesten löscht |
| Vorherige / Nächste | Durchsucht die Kontrollen | Jede Kontrolle zeigt Ergebnisse pro Gerät und Ergebnis des Sendens der Hinweise |
| Verlauf aktualisieren | Liest die Liste erneut | |
| Vergleichen | Vergleich zwischen aktuellem und originalem Einzelbild, mit erwartetem Ergebnis | Hilft, eine falsche Bewertung zu verstehen |
| Foto im KI-Chat testen | Bittet den Assistenten, dieses Einzelbild zu bewerten | Siehe [KI-Assistent](assistente-ai.md) |

## Grenzen und Wartung

- Bildausschnitt, Licht und Hindernisse entscheiden die Qualität: verschobene Kamera, schmutziges Objektiv oder totale Dunkelheit erzeugen „NICHT ÜBERPRÜFBAR“, korrekt.
- Aktualisiere Referenzfotos und Anweisungen, wenn sich die Szene ändert: übliches Fahrzeug, Vegetation, Arbeiten.
- Die Hinweise folgen den persönlichen Einstellungen der Kategorie **Automationen**: siehe [Benachrichtigungen](notifiche.md). Die Zustellung ist nicht in Echtzeit garantiert.
- Um einen Zugang wirklich zu steuern, verwendet man die Impulsschaltfläche, mit ihren Warnungen: siehe [Tore und Zugänge](cancelli-e-accessi.md).
