---
title: "Übersicht der Plugins"
description: "Die fünf aktiven Plugins von Home Control, wie man sie aktiviert, Kompatibilität und Verhalten ohne Verbindung."
sidebar_position: 1
---

# Übersicht der Plugins

Home Control vereint Geräte verschiedener Hersteller in einem einzigen Dashboard. Jeder Hersteller wird über ein **Plugin** verbunden: Sie aktivieren das Plugin, verbinden das offizielle Konto des Herstellers und verknüpfen die Geräte, die Sie sehen und steuern möchten.

Einen Hersteller zu verbinden ist Aufgabe des **Eigentümers** oder des **autorisierten Installateurs**. Der alltägliche **Benutzer** verwendet die Bedienelemente im Dashboard; der eingeladene Benutzer sieht nur das, was der Eigentümer ihm gewährt hat.

## Die fünf aktiven Plugins

| Plugin | Wozu es dient | Seite |
| --- | --- | --- |
| **Shelly** | Tore und Schwingtore per Impuls, Lichter, Kontaktsensor, Temperatur- und Feuchtigkeitssensor, Steckdose des Tablets nur zum Lesen. | [Shelly](./shelly.md) |
| **Smart Life / Tuya** | Thermostate: Temperatur, automatischer/manueller Modus, Einschalten, wo unterstützt. | [Smart Life / Tuya](./smart-life-tuya.md) |
| **Dahua** | Kameras des Rekorders zu Hause, Bewegungsereignisse und Aufzeichnungen, wenn verfügbar. | [Dahua](./dahua.md) |
| **Simplya / Combivox** | Status der Alarmanlage nur zum Lesen, aus den Benachrichtigungen abgeleitet. Steuert die Zentrale nicht. | [Simplya / Combivox](./simplya-combivox.md) |
| **Levoit / VeSync** | Luftreiniger: Status, Luftqualität, Filter und Hauptbedienelemente. | [Levoit / VeSync](./levoit-vesync.md) |

Neben den Plugins gibt es übergreifende Dienste — Wetter, Benachrichtigungen, Karte, Akku des Tablets, Anmeldung mit Google-Konto —, die unter [Wetter und Dienste](./meteo-e-servizi.md) beschrieben sind. Um die Kameras über den Browser des Computers zu Hause zu sehen, wird die [Browser-Erweiterung](./estensione-browser.md) benötigt.

**Google Home ist nicht verfügbar**: Es ist nicht möglich, die Geräte von Home Control über Google Home oder den Google Assistant zu steuern. Die Anmeldung mit Google-Konto ist dagegen aktiv und dient nur dazu, sich bei Home Control anzumelden.

## Wie man ein Plugin aktiviert

1. Aktivieren Sie unter **Einstellungen → Plugin** den Schalter des Herstellers.
2. Öffnen Sie den Bereich des Herstellers unter **Einstellungen → Dienste** und lesen Sie die integrierte Verbindungsanleitung.
3. Bereiten Sie die Geräte in der offiziellen App des Herstellers vor: Sie müssen dort vorhanden sein und funktionieren, bevor Sie sie hier verbinden.
4. Verbinden Sie das offizielle Konto des Herstellers, indem Sie nur die auf dem Bildschirm von Home Control angeforderten Daten eingeben.
5. Führen Sie **Verbindung testen** aus, wenn vorhanden: Es handelt sich um eine Prüfung nur zum Lesen.
6. Erkennen Sie die Geräte, wählen Sie die zu verknüpfenden aus, geben Sie ihnen einen klaren Namen und weisen Sie sie dem richtigen Bereich zu.
7. Kehren Sie zum Dashboard zurück und überprüfen Sie Status und Bedienelemente.

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Aktiv/Inaktiv** auf der Plugin-Karte | Aktiviert oder deaktiviert die Einstellung für diesen Hersteller. |
| Link **Webseite** | Öffnet die offizielle Webseite des Herstellers. |
| **Aktualisieren** | Liest Liste und Status der Plugins erneut ein. |
| Menüs **Gerät** und **Profil** der Vorschau | Simulieren das Dashboard auf Desktop, Tablet oder Smartphone, mit dem aktuellen Profil oder als neues Zuhause. |
| **Verbindung testen** auf der Karte des Dienstes | Prüft nur lesend, ob die Verbindung funktioniert; steuert nichts. |
| **Trennen / Verbindung trennen** auf der Karte des Dienstes | Entfernt die Verbindung mit dem Hersteller tatsächlich. |
| **Geräte erkennen** und **Auswählen** | Listen die Geräte des Kontos auf und füllen die Verknüpfung des ausgewählten Geräts vorab aus. |
| **Verknüpfen** | Macht das Gerät im Dashboard im ausgewählten Bereich sichtbar. |

:::note
Die vollständige Anwendung der Plugin-Einstellungen wird schrittweise eingeführt: In einigen Installationen speichert der Schalter die Einstellung und aktualisiert die Vorschau, aber bereits konfigurierte Karten können sichtbar bleiben. Ein Plugin zu deaktivieren trennt das Konto nicht und löscht die Geräte nicht; zum Trennen verwenden Sie die Trennung auf der Karte des Dienstes. Uhrzeit und Wetter bleiben auch ohne Plugin verfügbar.
:::

## Kompatibilität: Was bestätigt ist und was nicht

Die Kompatibilität hängt vom Modell, von den vom Gerät bereitgestellten Funktionen und vom Tarif des Kontos des Herstellers ab. Deshalb unterscheiden wir drei Stufen:

- **Bestätigt**: Funktionen, die auf den Seiten der Plugins beschrieben und in der tatsächlichen Nutzung der Installation geprüft wurden.
- **Grundsätzlich unterstützt**: Geräte desselben Herstellers, die bereits in der offiziellen App vorhanden sind und von Home Control erkannt werden; die verfügbaren Funktionen hängen vom Modell ab und können teilweise sein.
- **Nicht geprüft**: Modelle, Funktionen oder Zugangswege, die nie an echter Hardware getestet wurden. Betrachten Sie sie nicht als funktionsfähig, bis sie angekündigt oder in Ihrer Installation getestet wurden.

Praktische Regeln:

- Wenn eine Funktion vom Gerät nicht bereitgestellt wird (zum Beispiel ein Modus des Thermostats), bleibt die entsprechende Schaltfläche deaktiviert oder fehlt, mit ausdrücklicher Meldung.
- Generische Kameras anderer Marken sind keine aktive Kompatibilität: Die verwalteten Kameras sind die Kanäle des konfigurierten Dahua-Rekorders.
- Einige Verbindungen nutzen Dienste des Herstellers mit Kontingenten oder Ablaufdaten: Bei erschöpftem Kontingent stoppen Ablesungen und Befehle, bis der Tarif erneuert wird.
- Bevor Sie ein Gerät für Home Control kaufen, prüfen Sie, ob es in der offiziellen App des Herstellers funktioniert, und bitten Sie den Installateur um Bestätigung.

## Wenn etwas offline ist

Home Control erfindet keine Status: Wenn ein Dienst nicht erreichbar ist oder ein Wert alt ist, weist es darauf hin und deaktiviert die Bedienelemente, bis die Ablesung wieder zuverlässig ist.

| Situation | Sichtbare Wirkung | Was weiter funktioniert |
| --- | --- | --- |
| Dienst des Herstellers nicht erreichbar | Nicht aktualisierte Status, deaktivierte Bedienelemente oder ausdrückliche Fehler. | Geräte mit lokalen Bedienelementen und App des Herstellers. |
| Kamera-Rekorder ausgeschaltet oder nicht im Netzwerk | Kanäle nicht verfügbar mit Schaltfläche **Erneut versuchen**; vorheriger Verlauf einsehbar. | Andere Plugins; lokale Aufzeichnung, wenn der Rekorder eingeschaltet ist. |
| Tablet zu Hause ausgeschaltet oder entladen | Keine Remote-Standbilder der Kameras, geplante Kontrollen nicht prüfbar, lokale Analyse gestoppt. | Lokales Dashboard und Bedienelemente über die Dienste der Hersteller. |
| Telefon, das die Alarmanlagen-Benachrichtigungen weiterleitet, ausgeschaltet | Status der Alarmanlage beim letzten bekannten Ereignis stehen geblieben. | Alarmanlagen-Zentrale und ihre App, eigenständig. |
| Plugin im Katalog deaktiviert | Einstellung gespeichert; visuelle Wirkung je nach schrittweiser Einführung. | Verbindung zum Hersteller, bis Sie **Trennen** verwenden. |
| Dienst auf seiner Karte getrennt | Ablesungen und Befehle dieses Herstellers gestoppt, bis Sie erneut verbinden. | Geräte mit App und lokalen Bedienelementen des Herstellers. |

## Allgemeine Sicherheit

- Geben Sie die Zugangsdaten der Hersteller nur auf den Bildschirmen von Home Control oder in den offiziellen Apps ein, niemals in Chats oder E-Mails.
- Verwenden Sie nach Möglichkeit dedizierte Konten mit minimalen Berechtigungen, zum Beispiel nur Ansehen für die Kameras.
- Vertrauliche Felder zeigen den gespeicherten Wert nicht erneut an: Leer bedeutet „den vorherigen behalten“.
- Wenn Sie vermuten, dass Zugangsdaten verbreitet wurden, ändern Sie sie über das offizielle Portal des Herstellers und verbinden Sie den Dienst erneut.
