---
title: "Fehlerbehebung"
description: "Symptome und praktische Kontrollen für Zugriff, PIN, Dashboard, Tore, Kameras, Plugins, Benachrichtigungen, Android, Wetter und künstliche Intelligenz."
sidebar_position: 1
---

# Fehlerbehebung

Suche das Symptom, führe die Kontrollen in Reihenfolge aus und notiere Uhrzeit und angezeigte Meldung, bevor du Einstellungen änderst. Home Control deklariert unsichere Zustände, statt sie zu erfinden: „nicht verfügbar“, „nicht aktualisiert“ oder „nicht überprüfbar“ sind nützliche Informationen, keine Fehler, die zu umgehen sind. Wenn ein physisches Risiko besteht, verwende manuellen Zugang und unabhängige Maßnahmen: Es ist kein Notfallsystem.

| Symptom | Kontrollen |
|---|---|
| **Google-Zugriff wird nicht abgeschlossen** | Verwende das für dieses Haus autorisierte Google-Konto; eine weitergeleitete Einladung reicht nicht aus. In der Android-App läuft die Anfrage nach wenigen Minuten ab: Wiederhole die Autorisierung aus dem externen Browser und verifiziere dann den Zugriff. Kontrolliere Netzwerk und sichere Verbindung der erhaltenen Adresse |
| **PIN abgelehnt** | Verifiziere, dass du das richtige Haus betreten hast: Jedes Haus hat seine PIN, und beim Wechsel des Hauses muss sie erneut eingegeben werden. Für Familienmitglieder und Installateure gilt die Haus-PIN des Eigentümers. Wenn die PIN sich geändert hat, muss die biometrische Entsperrung wieder aktiviert werden |
| **Haus nicht sichtbar oder Zugriff verweigert** | Melden Sie sich mit dem Google-Konto der zugelassenen Gmail-Adresse an und geben Sie die Haus-PIN ein. Fragen Sie den Eigentümer vertraulich danach. Wählen Sie bei mehreren Häusern vor der PIN-Eingabe das richtige Haus aus. |
| **Dashboard leer oder unvollständig** | Das Dashboard zeigt freigegebene Plugins mit verfügbaren Geräten oder Funktionen. Prüfen Sie bei leerem Dashboard Ihr Konto und bitten Sie den Eigentümer, die Plugins zu prüfen. Sprache, Design und Benachrichtigungen können Sie selbst anpassen. Der Eigentümer verwaltet die Hauskonfiguration. |
| **Alte Daten oder deaktivierte Befehle** | Wenn ein Dienst unerreichbar ist, deaktiviert die Oberfläche die Befehle, statt einen angenommenen Zustand zu zeigen: Kontrolliere Netzwerk, Stromversorgung und Dienst des Herstellers, dann aktualisiere |
| **Tor oder Schwingtor bewegt sich nicht** | „Befehl akzeptiert“ bestätigt die Annahme, nicht die physische Position. Verifiziere vor Ort Stromversorgung und Mechanik, ohne Impulse blind zu wiederholen; verwende bei Bedarf den manuellen Zugang |
| **Torzustand unbekannt** | Ohne physischen Sensor gibt es keine Positionsbestätigung: Das visuelle Ergebnis der Automationen ist eine Bewertung durch die Kamera — geschlossen, geöffnet oder nicht überprüfbar —, keine Messung |
| **Kameras außerhalb des Hauses nicht sichtbar** | Im Haus wird das lokale Netzwerk verwendet; außerhalb des Hauses ist das aktive Brücken-Tablet im Haus-Wi-Fi oder die Fernverbindung des Rekorders erforderlich, wenn konfiguriert. Öffne keine Ports auf dem Router und setze den Rekorder nicht dem Internet aus |
| **Kamera verweigert den Zugriff** | Wenn das Passwort des Rekorders geändert wurde, muss es auch dort aktualisiert werden, wo es konfiguriert ist, vom Eigentümer oder von dem, der autorisiert ist. Sende die Zugangsdaten nicht an den Support |
| **Ein Plugin ist offline** | Verifiziere, dass die Integration für das Haus aktiv ist, dass das Konto des Herstellers das richtige ist und dass seine Autorisierungen nicht abgelaufen oder widerrufen wurden; dann kontrolliere Stromversorgung und Netzwerk der Geräte |
| **Benachrichtigungen fehlen** | Kontrolliere Benachrichtigungsberechtigung des Telefons, für das Haus aktive Kategorien und autorisierte Empfänger. Im Verlauf des Ereignisses findest du den Grund: außerhalb des Zeitfensters, aktives Intervall, deaktivierte Kategorie oder kein Empfänger |
| **Benachrichtigung ohne Foto** | Im Verlauf ist angegeben, ob das Foto angehängt, fehlend oder nicht bestätigt war. Kontrolliere Kanal, Zeitfenster und Intervall zwischen Warnungen des Kanals |
| **Android-App fordert zur Verbindung auf** | Verbinde dich nur mit Kennung und Adresse, die vom Administrator bereitgestellt wurden, und vergleiche den Verbindungsfingerabdruck, bevor du bestätigst. Verwende niemals Adressen, die du von Unbekannten erhalten hast |
| **Bildschirm Netzwerk nicht verfügbar** | Kontrolliere Wi-Fi oder mobile Daten und verwende **Erneut versuchen**; die Befehle bleiben blockiert, bis das Netzwerk zurückkehrt |
| **Fehlender Bereich in der App** | Die Bereiche folgen aktiven Plugins, Rolle und Gerätetyp: Die Akkuverwaltung ist auf dem Tablet, nicht auf dem Telefon; die technischen Einstellungen können für Gäste begrenzt sein |
| **Tablet lädt nicht wie erwartet** | Kontrolliere zugeordnete Steckdose, Schwellen, Kontrollintervall und Sicherheitstimer; wenn die Steckdose ohne Bestätigung der Wiederherstellung ausgeschaltet geblieben ist, schalte sie manuell wieder ein |
| **Wetter nicht verfügbar oder falsch** | Kontrolliere eingestellten Ort und Zeitzone und aktualisiere; auf dem Bildschirmschoner aktualisiert sich das Wetter periodisch und deklariert, wenn es nicht verfügbar ist. Wenn es einen Klimasensor gibt, verifiziere seinen Akku |
| **Assistent oder KI-Analyse antwortet nicht** | Kontrolliere, dass der Assistent aktiviert ist, dass die gewählte Engine — lokal auf dem Tablet oder vom Eigentümer verbundene Cloud — aktiv ist und dass Platz auf dem Tablet vorhanden ist. Ohne aktives lokales Modell zeigen einige Funktionen einen erklärenden Hinweis |
| **Sprachbefehl startet nicht** | Die Mikrofonberechtigung ist erforderlich und, für die Erkennung auf dem Gerät, ein aktuelles Android mit verfügbarem Dienst; alternativ verwende den schriftlichen Chat |

## Wenn du es nicht löst

Bereite eine Meldung mit Symptom, Datum und Uhrzeit, Haus und Rolle, verwendetem Gerät, ob du im Haus oder außerhalb warst, angezeigter Meldung und bereits versuchten Kontrollen vor. Sende niemals PIN, Passwörter, Einmalcodes, Zugangsdaten, Schlüssel, Sicherungskopien oder nicht notwendige private Bilder. Der Entwicklermodus und die Diagnoseberichte werden nur auf Anfrage des vertrauenswürdigen Supports verwendet.
