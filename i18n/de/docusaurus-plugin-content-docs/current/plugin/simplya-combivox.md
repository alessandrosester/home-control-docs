---
title: "Simplya / Combivox"
description: "Status der Alarmanlage Simplya / Combivox nur zum Lesen, aus den Benachrichtigungen abgeleitet."
sidebar_position: 5
---

# Simplya / Combivox

## Wozu es dient

Das Plugin Simplya / Combivox zeigt im Dashboard den abgeleiteten Status der Alarmanlage — **Scharf**, **Unscharf**, **Alarm** oder **Unbekannt** — mit Datum und Uhrzeit des letzten Ereignisses und Verlauf. Der Status wird aus den Texten der Benachrichtigungen der App des Herstellers abgeleitet, die auf einem Android-Telefon oder -Tablet zu Hause empfangen werden.

:::danger
Home Control **steuert die Alarmanlage nicht** und prüft ihren Status nicht direkt über die Zentrale. Zum Scharf- und Unscharfschalten werden die App und die Geräte der Anlage verwendet. Dieses Plugin ist kein zertifizierter Alarm und kein Notfalldienst.
:::

## Wer es konfiguriert

Der **Eigentümer**, mit dem Installateur der Anlage für den Alarmanlagenteil. Der Benutzer sieht Status und Verlauf ein; keine Rolle kann die Zentrale über Home Control steuern.

## Was vorher benötigt wird

- Funktionierende Anlage Simplya / Combivox, mit offizieller App des Herstellers, die Status- und Alarmbenachrichtigungen auf einem Android-Telefon oder -Tablet empfängt.
- Dieses Android-Gerät immer eingeschaltet, mit Netzwerk, erlaubter Ausführung im Hintergrund und ohne Akku-Einschränkungen, die die Weiterleitung blockieren.
- Integrierte Anleitung auf der Karte des Dienstes, mit den nummerierten Schritten für die Konfiguration auf dem Android-Gerät.

## Verbindung Schritt für Schritt

1. Prüfen Sie, ob die offizielle App des Herstellers die Benachrichtigungen für Scharfschalten, Unscharfschalten und Alarm wirklich empfängt.
2. Aktivieren Sie das Plugin unter **Einstellungen → Plugin** und öffnen Sie **Einstellungen → Simplya / Combivox**.
3. Kreuzen Sie **Alarmanlagen-Karte im Dashboard anzeigen** an.
4. Geben Sie dem Gerät, das die Benachrichtigungen weiterleiten wird, einen Namen und drücken Sie **Code generieren**.
5. Kopieren Sie den Code sofort mit **Kopieren**: Er wird nur einmal angezeigt. Teilen Sie ihn nicht.
6. Folgen Sie auf dem Android-Gerät der integrierten Anleitung: Installieren Sie die angegebene Automatisierungs-App, gewähren Sie ihr den Zugriff auf Benachrichtigungen beschränkt auf die Alarmanlagen-App allein, erlauben Sie die Ausführung im Hintergrund ohne Akku-Einschränkungen und erstellen Sie die Regel, die Titel und Text dieser Benachrichtigungen unter Verwendung des generierten Codes an Home Control weiterleitet.
7. Schalten Sie die Anlage mit ihren Geräten scharf oder unscharf und prüfen Sie, ob das Ereignis im Dashboard erscheint.

Für jedes Telefon oder Tablet, das weiterleitet, wird ein Code benötigt. Wenn ein Code verloren geht, widerrufen Sie ihn und erstellen Sie einen anderen.

## Bedienelemente

### Konfiguration

| Bedienelement | Wirkung |
| --- | --- |
| Kontrollkästchen **Alarmanlagen-Karte im Dashboard anzeigen** | Wenn nicht angekreuzt, bleibt die Karte verborgen, auch wenn Ereignisse eintreffen. |
| Feld Name des neuen Geräts (maximal 80 Zeichen) | Erkennbarer Name des Telefons oder Tablets, das die Benachrichtigungen weiterleiten wird. |
| **Code generieren** | Erstellt den persönlichen Verbindungscode für dieses Gerät, der nur einmal angezeigt wird. |
| Codefeld nur zum Lesen und **Kopieren** | Zeigt und kopiert den gerade generierten Code, der in die Regel auf dem Android-Gerät eingegeben werden muss. |
| Liste autorisierter Geräte mit Aktivierungsdatum | Geräte, die Benachrichtigungen weiterleiten können. |
| **Widerrufen** | Blockiert Weiterleitungen von diesem Gerät sofort. |
| **Verlauf aktualisieren** | Liest den Ereignisverlauf erneut ein. |
| **Löschen** des Verlaufs | Löscht den angezeigten Alarmanlagen-Verlauf. |
| **Interpretation testen**: Textfeld (maximal 240 Zeichen), Beispiele **Scharf / Unscharf / Alarm**, **Ereignis registrieren** | Testet, wie ein Benachrichtigungstext interpretiert würde, und registriert ein Testereignis. Ändert die echte Alarmanlage nicht. |

### Dashboard und Verlauf

| Bedienelement | Wirkung |
| --- | --- |
| Karte **Alarmanlage** | Abgeleiteter Status und Datum-Uhrzeit des letzten Ereignisses, nur zum Lesen. |
| **Verlauf** | Öffnet den Alarmanlagen-Verlauf. |
| **Aktualisieren** und **Schließen** im Verlauf | Liest die Ereignisse erneut ein oder schließt das Fenster. |

Der Verlauf bewahrt Ereignisse bis zu **6 Monate** auf; die 3 neuesten Benachrichtigungen und das letzte Scharf- oder Unscharfschalten bleiben immer geschützt.

## Funktionsprüfung

1. Die offizielle App empfängt die Benachrichtigung eines echten Scharf- oder Unscharfschaltens.
2. Innerhalb kurzer Zeit zeigt die Alarmanlagen-Karte den neuen Status mit aktualisiertem Datum und aktualisierter Uhrzeit.
3. Der Verlauf listet das korrekt interpretierte Ereignis auf.
4. Wiederholen Sie es mit dem Unscharfschalten. Simulieren Sie keine Status zum Testen: Verwenden Sie echte Ereignisse oder **Interpretation testen**, die die Anlage nicht berührt.

## Grenzen und Offline

- Wenn das Telefon ausgeschaltet ist, kein Netzwerk hat, der Akku optimiert ist oder der Zugriff auf Benachrichtigungen widerrufen wurde, treffen die Ereignisse nicht ein und der Status bleibt der des letzten bekannten Ereignisses.
- Ungewöhnliche Benachrichtigungstexte können als einfache Information klassifiziert werden, mit Status **Unbekannt** oder unverändert.
- Der angezeigte Status ist keine Sicherheitsgarantie und ersetzt weder Zentrale, Wählgerät noch Überwachung.
- Wenn Sie den Code widerrufen oder das Telefon ausschalten, bleiben Verlauf und letzter Status einsehbar, aktualisieren sich aber nicht; die Anlage funktioniert weiterhin eigenständig.

## Sicherheit und Datenschutz

Der Verbindungscode autorisiert die Weiterleitung der Benachrichtigungen: Behandeln Sie ihn wie einen Schlüssel, teilen Sie ihn nicht und widerrufen Sie ihn, wenn das Gerät ersetzt oder abgegeben wird. Gewähren Sie den Zugriff auf Benachrichtigungen nur für die Alarmanlagen-App, nicht für alle Apps. Alarmanlagen-Ereignisse verraten Gewohnheiten zu Hause: Begrenzen Sie mit den Benutzerberechtigungen, wer sie sehen kann.

## Häufige Probleme

- **Status bei einem alten Ereignis stehen geblieben:** Telefon ausgeschaltet, kein Netzwerk, Akku optimiert oder Zugriff auf Benachrichtigungen widerrufen. Prüfen Sie das weiterleitende Gerät.
- **Ereignisse als Information klassifiziert:** Der Text der Benachrichtigung ist ungewöhnlich; testen Sie den Text mit **Interpretation testen** und melden Sie den Fall dem Support ohne vertrauliche Daten.
- **Karte im Dashboard fehlend:** Kreuzen Sie **Alarmanlagen-Karte im Dashboard anzeigen** an und prüfen Sie, ob das Plugin aktiv ist.
- **Code verloren:** Widerrufen Sie das Gerät und generieren Sie einen neuen Code, aktualisieren Sie dann die Regel auf dem Telefon.
