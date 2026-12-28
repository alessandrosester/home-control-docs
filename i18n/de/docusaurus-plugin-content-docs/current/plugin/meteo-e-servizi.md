---
title: "Wetter und übergreifende Dienste"
description: "Uhr und Wetter, Push- und E-Mail-Benachrichtigungen, Karte, Akku des Tablets und Anmeldung mit Google-Konto."
sidebar_position: 7
---

# Wetter und übergreifende Dienste

Neben den fünf Plugins enthält Home Control Dienste, die das ganze Zuhause betreffen: Uhr und Wetter, Benachrichtigungen, Karte, Kontrolle des Akkus des Tablets und Anmeldung mit Google-Konto. Einige funktionieren ganz ohne Plugin; andere erfordern das Tablet zu Hause oder die Konfiguration durch den Eigentümer.

## Uhr und Wetter

**Auch ohne Plugin aktiv.** Die Karte **Uhr & Wetter** zeigt Uhrzeit, Datum, Wetterbedingung, Temperatur und Ort. Wenn ein Shelly-Temperatur- und Feuchtigkeitssensor verknüpft ist, ersetzen die tatsächlichen Werte zu Hause den externen Wert und es wird auch der Akku des Sensors angezeigt; die Wetterbedingung bleibt die der gewählten Quelle.

Konfiguriert vom **Eigentümer** (Ort und Quelle), mit dem Installateur, wenn der lokale Sensor vorhanden ist.

| Bedienelement | Wirkung |
| --- | --- |
| **Zeitzone** | Zeitzone für Uhrzeit und Zeiten des Zuhauses. |
| **Zeitformat**: 24 Stunden / 12 Stunden | Wie die Uhrzeit angezeigt wird. |
| **Wetter-Ort** | Stadt oder Ort für das Wetter. Ohne Ort bleibt das Wetter nicht konfiguriert. |
| **Wetterquelle** | Aktuelle Bedingungen oder Vorhersagen, je nach angezeigter Bezeichnung. |
| **Speichern** | Wendet die Auswahl an. |
| **Testen** | Prüft den Ort und zeigt die gemessene Temperatur. |
| **↻ Wetter aktualisieren** auf der Karte | Liest das Wetter sofort erneut ein. |

Zeiten: Die Uhr aktualisiert sich jede Sekunde, das Wetter etwa alle **30 Minuten**, der lokale Sensor etwa jede **Minute**. Das externe Wetter ist eine Schätzung für den Ort, keine Messung zu Hause. Wenn die Quelle nicht erreichbar ist, bleiben Uhrzeit und Datum bestehen und die Temperatur kann fehlen oder die vorherige sein.

## Push- und E-Mail-Benachrichtigungen

**Aktiv** für autorisierte Geräte. Sie weisen auf Bewegungen der Kameras nach Kategorie, Ergebnisse der Automatisierungen, Akku des Tablets, Alarmanlage und Aktualisierungen hin, je nach persönlichen Einstellungen. Die zusammenfassenden E-Mails betreffen die geplanten Automatisierungen und erfordern die vom Eigentümer konfigurierte ausgehende E-Mail.

Jeder Benutzer autorisiert sein eigenes Telefon und wählt seine eigenen Kategorien; der Eigentümer konfiguriert allgemeine Kategorien, E-Mail und Geräte.

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Alle** mit Zähler | Aktiviert oder deaktiviert die verfügbaren Kategorien gemeinsam. |
| Schalter **Personen, Fahrzeuge, Fahrräder, Tiere, Automatisierungen, Akku, Aktualisierungen** | Persönliche Auswahl für jede Kategorie. |
| **Benachrichtigungen aktivieren** | Autorisiert Push-Benachrichtigungen auf diesem Gerät. |
| **Deaktivieren** | Sendet keine Push-Benachrichtigungen mehr an dieses Gerät; der Verlauf bleibt bestehen. |
| **Test senden** und **Testen** pro Gerät | Prüfen, ob die Benachrichtigung ankommt. |
| **Widerrufen** pro Gerät | Dieses Gerät erhält keine Push-Benachrichtigungen mehr. |
| **Globales Intervall für Push-Benachrichtigungen** 0–120 Sekunden (Standard 10) | Nach der ersten Bewegungsbenachrichtigung werden die folgenden an denselben Empfänger für das Intervall gruppiert oder blockiert, auch von verschiedenen Kameras. **0** deaktiviert die Gruppierung. Die Ereignisse bleiben im Verlauf; Tests, Alarmanlage und Automatisierungen sind ausgenommen. |
| E-Mail-Automatisierungen: pro Uhrzeit, Kontrollkästchen Benachrichtigung in der App und E-Mail, **Nur Anomalien / Immer** | Entscheiden, wann Zusammenfassungen und Hinweise der geplanten Kontrollen versendet werden. |

Grenzen: Die Zustellung ist nicht in Echtzeit garantiert; Netzwerk, Energiesparmodus und Berechtigungen des Telefons können sie verzögern oder blockieren. Ton und Priorität werden in den Einstellungen des Telefons angepasst. Verwenden Sie Benachrichtigungen nicht als einzigen Sicherheitsalarm. Ein neuer zentraler Versandkanal ist in Vorbereitung und darf nicht als verfügbar betrachtet werden.

## 2D-Karte

**Aktiv**; die Freigabe für delegierte Benutzer wird schrittweise eingeführt. Die Karte zeigt die Geräte als Markierungen auf einem Grundriss oder neutralen Schema; durch Tippen auf eine Markierung öffnen sich dieselben Bedienelemente wie im Dashboard. Die Karte fügt keine neuen Befehle hinzu.

Konfiguriert vom **Eigentümer** oder **Installateur**; der Benutzer sieht sie im Rahmen seiner Berechtigungen ein. Einzelheiten und vollständige Bedienelemente unter [Bereiche und Karte](../impostazioni/aree-e-mappa.md).

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Karte aktivieren** | Zeigt oder verbirgt Karte und Schaltfläche zum Öffnen. |
| **Bild hochladen** / **Schema/Raster wiederherstellen** | Persönlicher Grundriss oder neutrales Schema. Das Ersetzen des Hintergrunds setzt die Markierungen zurück, mit Bestätigung. |
| Zoom **− / +**, **Zentrieren**, **Legende**, **✕** | Navigation auf der Karte beim Ansehen. |

Datenschutz: Ein echter Grundriss verrät die Aufteilung des Zuhauses; laden Sie ihn nur hoch, wenn nötig. Der konfigurierte Hintergrund wird berechtigten Benutzern zusammen mit den freigegebenen Markierungen gezeigt: Um ihn Gästen nicht zu zeigen, verwenden Sie das neutrale Schema.

## Akku des Tablets und Ladesteckdose

**Aktiv** mit Android-Tablet zu Hause und gekoppelter Shelly-Steckdose. Zeigt Prozentsatz und Ladezustand des Tablets an, warnt bei niedrigem Akku und bewahrt den 24-Stunden-Verlauf der Ablesungen und Befehle der Steckdose. Stromversorgung und Aussetzen des Ladens je nach Schwellenwerten werden von der App auf dem Tablet verwaltet: Über das Web-Dashboard ist die Steckdose **nur zum Lesen**.

| Bedienelement | Wirkung |
| --- | --- |
| Akkuanzeige oben | Prozentsatz des Tablets, wenn bereitgestellt, etwa alle **10 Sekunden** aktualisiert. |
| Karte der Steckdose: Status **Lädt / Pausiert**, letzte Ablesung | Stromversorgung aktiv oder ausgesetzt. Aktive Stromversorgung bedeutet nicht unbedingt, dass der Akku lädt. |
| **Aktualisieren** | Liest den Status der Steckdose erneut ein. |
| **24-Stunden-Verlauf** | Öffnet Zählungen von Aktivierungen, Aussetzungen und Fehlern, letzten Akku und letzten Kontakt. |
| Kontrollkästchen **Alle Ablesungen** | Wenn angekreuzt, zeigt es alle Ablesungen; sonst nur Aktivierungen, Aussetzungen, Warnungen und Fehler. |
| **Verlauf aktualisieren** und Schließen **✕** | Liest den Verlauf erneut ein oder schließt das Fenster. |

Wenn sich das Tablet ausschaltet, stoppen auch die Kamera-Brücke, geplante Automatisierungen und die lokale Analyse: Steckdose und Schwellenwerte sind ein Schutz, keine Garantie für Kontinuität. Halten Sie das Tablet mit Strom versorgt, an einem sicheren Ort und mit angemessenen Akku-Einschränkungen.

## Anmeldung mit Google-Konto

**Aktiv** als Anmeldemethode bei Home Control, zusammen mit der PIN des Zuhauses. Die Schaltfläche **Mit Google fortfahren** prüft, wer Sie sind; danach entsperrt die PIN das Zuhause. Die öffentliche Registrierung neuer Benutzer ist geschlossen und in Vorbereitung: Betrachten Sie sie nicht als verfügbar.

| Bedienelement | Wirkung |
| --- | --- |
| **Mit Google fortfahren** | Anmeldung mit dem eigenen Google-Konto. |
| 6-stellige Entsperr-PIN | Entsperrt das Zuhause nach der Prüfung des Kontos. |
| Bildschirm für erneute Verbindung | Wenn die Sitzung abläuft, ermöglicht er, sich erneut anzumelden und es erneut zu versuchen. |
| Offline-Bildschirm mit **Erneut versuchen** | Wenn das Netzwerk nicht verfügbar ist, versucht er die Verbindung erneut. |

## Google Home: Nicht verfügbar

**Google Home ist nicht aktiv**: Es ist nicht möglich, Home Control mit Google Home zu verbinden oder die Geräte mit dem Google Assistant zu steuern. Verwechseln Sie es nicht mit der Anmeldung über ein Google-Konto, die nur dazu dient, sich bei Home Control anzumelden. Auch die Nutzung im Auto ist in Vorbereitung und Prüfung und darf nicht in jeder Installation als verfügbar betrachtet werden.

## Häufige Probleme

- **Leeres Wetter:** Stellen Sie den Ort ein, drücken Sie **Testen**, dann **Speichern**.
- **Benachrichtigungen verspätet oder fehlend:** Prüfen Sie Kategorien, Push-Autorisierung, Berechtigungen des Telefons und globales Intervall; testen Sie mit **Test senden**.
- **Akku des Tablets nicht aktualisiert:** Prüfen Sie, ob das Tablet eingeschaltet, die App aktiv und die Steckdose erreichbar ist; öffnen Sie den 24-Stunden-Verlauf.
- **Ein Gast sieht den Kartenhintergrund:** Das ist für berechtigte Benutzer vorgesehen, zusammen mit den freigegebenen Markierungen; um Gästen den Grundriss nicht zu zeigen, stelle das neutrale Schema als Hintergrund ein.
