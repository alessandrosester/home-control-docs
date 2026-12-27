---
title: "Erweitert und Support"
description: "Sicherung der Konfiguration, ausgehende E-Mail, Entwicklermodus für den Support, Support und Dokumentation."
sidebar_position: 6
---

# Erweitert und Support

Der Bereich **Erweitert** sammelt heikle Werkzeuge: PIN und Sperre, Sicherung der Konfiguration, ausgehende E-Mail für Berichte und Benachrichtigungen und den Entwicklermodus für die Diagnose. Es sind Werkzeuge des **Eigentümers** und, für die Diagnose, des **berechtigten Installateurs**. Der eingeladene Benutzer verwendet sie nicht.

PIN und Sperre bei Inaktivität werden in [Allgemeine Einstellungen](./generali.md#pin-lock) erklärt.

## Sicherung der Konfiguration

Die Sicherung bewahrt die Konfiguration des Hauses, um sie wiederherstellen zu können. Sie ist durch eine PIN und einen von dir gewählten Schutzsatz geschützt: Ohne diesen Satz lässt sich die Sicherung nicht wieder öffnen.

| Bedienelement | Wirkung |
| --- | --- |
| **Sicherung exportieren** | Öffnet das Exportfenster. |
| PIN-Feld (6 Ziffern) | Bestätigt, dass du es bist, der exportiert oder wiederherstellt. |
| Feld Schutzsatz (mindestens 12 Zeichen) | Satz, der die Sicherung schützt. Bewahre ihn an einem sicheren Ort auf, getrennt von der Sicherung selbst. |
| **Exportieren** | Erstellt die zu bewahrende geschützte Sicherung. |
| **Sicherung importieren** | Öffnet das Fenster zur Wiederherstellung. |
| Auswahl der Sicherungsdatei | Wählt die wiederherzustellende Sicherung aus. |
| **Wiederherstellen** | Ersetzt die aktuelle Konfiguration durch die der Sicherung, mit Bestätigung. Die nach der Sicherung gemachten Änderungen gehen verloren. |
| **Abbrechen** | Schließt, ohne zu exportieren oder wiederherzustellen. |

Ratschläge: Exportiere eine Sicherung nach jeder wichtigen Konfiguration und vor bedeutsamen Änderungen; bewahre sie außerhalb des Geräts zu Hause auf; überprüfe, ob du dich an den Schutzsatz erinnerst. Eine nie getestete Sicherung ist eine Hoffnung, keine Garantie: Teste wenn möglich die Wiederherstellung mit dem Installateur.

## Ausgehende E-Mail für Benachrichtigungen und Berichte

Home Control kann E-Mails für die Ergebnisse der geplanten Automatisierungen und für einige Berichte senden. Die Konfiguration erfordert die Daten des vom Eigentümer gewählten E-Mail-Dienstes; es ist eine Aufgabe für Eigentümer oder Installateur, einmal zu erledigen und dann in Ruhe zu lassen.

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Aktivieren** | Aktiviert oder deaktiviert das Senden von E-Mails. Wenn aus, geht keine E-Mail raus; die Push-Benachrichtigungen funktionieren weiter. |
| Felder des E-Mail-Dienstes (Server, Port, Benutzer, vertrauliche Daten, Absender, Empfänger) | Daten, die dein E-Mail-Dienst bereitstellt. Das vertrauliche Feld zeigt den bereits gespeicherten Wert nicht: Leer bedeutet «den vorherigen behalten». |
| Menü **Sicherheit** | Wählt die Art des Verbindungsschutzes unter den vorgeschlagenen Optionen; sie muss dem entsprechen, was der E-Mail-Dienst angibt. |
| **Speichern** | Wendet die Konfiguration an. |
| **Test senden** | Sendet eine Test-E-Mail an den Empfänger, um zu überprüfen, ob alles funktioniert. |

Wenn der Test nicht ankommt, kontrolliere eingegebene Daten, Spam-Ordner und Limits des E-Mail-Dienstes, bevor du es viele Male erneut versuchst. Ohne konfigurierte E-Mail kann die Schaltfläche zum Senden der Supportmeldungen deaktiviert bleiben.

## Wartung und Datenarchiv

In einigen Installationen erscheinen Registerkarten für **Wartung** und **Datenarchiv**, die dem Eigentümer vorbehalten sind. Sie betreffen periodische Kontrollen von Aktualisierung und Dienstverbindungen: Es sind Werkzeuge zur Verwaltung der Installation, werden im täglichen Gebrauch nicht benötigt und dürfen nur auf Anweisung des Supports oder des Installateurs geändert werden. Die vorhandenen Schalter und Menüs entscheiden, ob und mit welcher Häufigkeit die Kontrollen ausgeführt werden; die Testschaltflächen führen eine sofortige Überprüfung aus, ohne die gespeicherte Konfiguration zu ändern.

## Entwicklermodus: nur für Support und Diagnose

Der Entwicklermodus schaltet zusätzliche technische Bereiche frei: detaillierte Protokolle, Diagnose pro Dienst, Zähler und erweiterte Schwellen. Er dient dem Installateur oder dem Support, um ein Problem zu verstehen; er wird **nicht** benötigt, um das Haus zu verwenden, und darf nicht ohne Grund aktiv gelassen werden.

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Entwicklermodus** | Zeigt oder verbirgt die zusätzlichen technischen Bereiche. |
| Schalter **Detailliertes Protokoll** | Zeichnet detailliertere Informationen für die Diagnose auf. |
| **Anwenden** | Wendet die beiden Auswahlen an. |
| Menü **Zeitraum**: 1 / 7 / 30 Tage | Zeitraum der gezeigten Protokolle. |
| Menü **Dienstfilter** | Zeigt nur die Protokolle eines Dienstes (zum Beispiel Shelly, Dahua, Wetter) oder alle. |
| Feld **Suchen** (maximal 100 Zeichen) | Sucht ein Wort in den Protokollen. |
| **Aktualisieren** | Liest die Protokolle erneut. |
| **Kopieren**, **Herunterladen**, **Teilen** | Kopieren, laden herunter oder teilen die Protokolle, um sie an den Support zu senden. |
| **Weitere laden** | Zeigt ältere Protokolle. |
| Diagnose-Schaltflächen pro Dienst | Überprüfungen nur zum Lesen für jeden verbundenen Hersteller. |

Bevor du Protokolle an den Support sendest, erinnere dich, dass sie Uhrzeiten und Gewohnheiten zu Hause enthalten können: Sende sie nur an den, der dir hilft, und nur, wenn sie angefordert werden. Füge niemals PIN oder Zugangsdaten in die Meldungen ein.

## Support

In **Einstellungen → Support** findest du zwei Wege:

| Bedienelement | Wirkung |
| --- | --- |
| **Support-Chat** | Öffnet den AI-Assistenten für die häufigsten Fragen. Im geteilten Panel kann ein Frageformular (maximal 500 Zeichen) mit Schaltfläche **Senden** und Antworten mit Quellen erscheinen. |
| **Betreff** (maximal 120 Zeichen, Pflichtfeld) | Kurzer Titel des gemeldeten Problems. |
| **Nachricht** (maximal 6000 Zeichen, Pflichtfeld) | Beschreibung des Problems: was du getan hast, was du erwartet hast, was passiert ist, seit wann. |
| **Anhänge** | Bilder oder Videos zur Unterstützung der Meldung; Limits für Anzahl und Größe werden auf dem Bildschirm gezeigt. |
| **Senden** | Sendet die Meldung. Es ist nur aktiv, wenn der E-Mail-Dienst konfiguriert ist. |

Eine gute Meldung sagt: betroffenes Gerät oder betroffene Registerkarte, Uhrzeit des Problems, genaue Fehlermeldung und ob sich das Problem wiederholt. Schreibe keine PIN, keine Zugangsdaten zu den Herstellern oder andere Geheimnisse: Der Support wird dich nie danach fragen.

Es gibt keinen Support, der in dein Haus eintreten, die Kameras sehen oder deine Daten lesen kann, ohne deine ausdrückliche Freigabe: Wenn ein technischer Eingriff nötig ist, berechtige einen Installateur für dieses Haus und widerrufe den Zugang nach getaner Arbeit.

## Dokumentation

| Bedienelement | Wirkung |
| --- | --- |
| **In der Dokumentation suchen** | Sucht ein Wort oder ein Thema in den Anleitungen. |
| Aufklappbare Bereiche | Öffnen die Themen mit den Links zu den Hilfeseiten. |
| **Den Assistenten fragen** | Übergibt die Frage an den AI-Assistenten. |

Die Anleitungen zur Verbindung der einzelnen Hersteller befinden sich auch in ihren Bereichen in **Einstellungen → Dienste**, mit nummerierten Schritten.
