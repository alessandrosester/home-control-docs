---
title: "Benachrichtigungen"
description: "Hinweise auf dem Telefon und per E-Mail, Kategorien, Abstände und was zu tun ist, wenn sie nicht ankommen."
sidebar_position: 6
---

# Benachrichtigungen

Home Control weist auf Bewegungen der Kameras, Ergebnisse der programmierten Kontrollen, niedrigen Tablet-Akku, Alarmanlage und Aktualisierungen hin, entsprechend den Vorlieben jeder Person. Die Hinweise kommen als Benachrichtigungen auf dem Telefon über die Android-App und, für die programmierten Kontrollen, auch per E-Mail, wenn konfiguriert.

Die Benachrichtigungen helfen zu wissen, sind aber **nicht in Echtzeit garantiert** und kein Alarm: Netzwerk, Energiesparen und Berechtigungen des Telefons können sie verzögern oder blockieren. Für die Sicherheit bleiben Alarmzentrale, physische Maßnahmen und manueller Zugang.

## Kategorien und Vorlieben

In **Allgemein → Benachrichtigungen** wählt jede Person ihre eigenen Kategorien:

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Schalter Alle | Aktiviert oder deaktiviert alle Kategorien zusammen | Zeigt die Zählung aktiv/gesamt |
| Personen / Fahrzeuge / Fahrräder / Tiere | Bewegungshinweise nach Kategorie | Es erscheinen nur die für das Haus aktiven Kategorien |
| Automatisierungen | Ergebnisse der programmierten visuellen Kontrollen | Siehe [Automatisierungen](automazioni.md) |
| Akku | Tablet-Akku unter der eingestellten Schwelle | Kommt bei den autorisierten Geräten an |
| Aktualisierungen | Aktualisierungshinweise, wenn vorgesehen | |
| Erneut versuchen | Lädt die Vorlieben nach einem Fehler neu | |

Die Einstellungen gelten für das aktuelle Konto und Gerät. Prüfen Sie Telefon und Tablet getrennt. Ohne freigegebene Plugins erhalten Sie keine Betriebsmeldungen. Die Kategorien hängen von den freigegebenen Plugins ab.

## Benachrichtigungen auf diesem Gerät

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Benachrichtigungen aktivieren | Autorisiert dieses Telefon oder Tablet, Hinweise zu empfangen | Android fragt die Berechtigung: Ohne sie kein sichtbarer Hinweis |
| Eigentümer ·  Test senden | Sendet eine Testbenachrichtigung | Das Ergebnis meldet erfolgreiche Sendungen oder nicht mehr gültige Geräte |
| Deaktivieren | Schaltet die Benachrichtigungen auf diesem Gerät aus | Verlauf und Hauptbildschirm bleiben einsehbar |

Auf dem Telefon hat jede Hinweisart einen separaten **Kanal** in den Android-Einstellungen der App — Automatisierungen, Kamerabewegung, Tablet-Akku — mit einzeln einstellbarem Ton und Wichtigkeit. Bewegungsbenachrichtigungen können ein Vorschaubild enthalten: Überlege, ob es auf dem Sperrbildschirm gezeigt werden soll. Beim Tippen auf die Benachrichtigung öffnet sich das Detail des Ereignisses, nach dem Entsperren mit PIN oder Biometrie.

## Zeiten und Abstände

Um nicht von Hinweisen überflutet zu werden, kann das Haus die Bewegungshinweise begrenzen:

- **Zeitfenster pro Kamera:** immer oder nur in einem Zeitfenster — zum Beispiel nachts — mit optionaler Ausnahme, wenn die Alarmanlage scharf ist.
- **Mindestabstand pro Kamera:** Mindestzeit zwischen einem Hinweis und dem nächsten auf demselben Kanal.
- **Globaler Abstand:** Nach der ersten Bewegungsbenachrichtigung werden die folgenden an dieselbe Person für den eingestellten Abstand gruppiert oder blockiert, auch von verschiedenen Kameras. Die Ereignisse bleiben trotzdem im Verlauf; Tests, Alarmanlage und Automatisierungen unterliegen diesem Abstand nicht.

Diese Einstellungen konfiguriert der Eigentümer oder der Installateur. Im Bewegungsverlauf erklärt jedes Ereignis, warum eine Benachrichtigung gesendet wurde oder nicht: außerhalb des Zeitfensters, aktiver Abstand, deaktivierte Kategorie, kein Empfänger, Foto angehängt oder fehlend. Siehe [Kameras und Ereignisse](telecamere-ed-eventi.md).

## E-Mail

Die E-Mails betreffen vor allem die programmierten Kontrollen: Für jede Uhrzeit wird gewählt, ob auch eine E-Mail-Zusammenfassung gesendet wird, nur im Fall einer Anomalie oder immer, mit den analysierten Einzelbildern. Sie erfordern die vom Eigentümer konfigurierte und geprüfte ausgehende Post; die Benachrichtigungen auf dem Telefon funktionieren auch ohne E-Mail. Ein E-Mail-Bericht kann auch im Fall eines Kameradefekts vorgesehen sein, wenn aktiviert.

## Wenn die Benachrichtigungen nicht ankommen

Prüfe in dieser Reihenfolge:

1. **Android-Berechtigung:** Sind in den Telefoneinstellungen die Benachrichtigungen der App erlaubt und ist der Kanal nicht stummgeschaltet?
2. Die Einstellungen gelten für das aktuelle Konto und Gerät. Prüfen Sie Telefon und Tablet getrennt. Ohne freigegebene Plugins erhalten Sie keine Betriebsmeldungen. Die Kategorien hängen von den freigegebenen Plugins ab.
3. Prüfen Sie, ob Benachrichtigungen auf diesem Gerät aktiviert sind.
4. **Zeitfenster und Abstände:** War das Ereignis außerhalb des Zeitfensters oder innerhalb des Mindestabstands? Der Verlauf erklärt es.
5. **Netzwerk und Akku:** Telefon mit Internet, App nicht durch Energiesparen blockiert; Haustablet eingeschaltet und im Hausnetzwerk für Ereignisse und programmierte Kontrollen.
6. **Sitzung und Rolle:** Gültige Google-Anmeldung und noch aktive Berechtigungen für dieses Haus.

Kommt der Test an, die Ereignisse aber nicht, liegt das Problem fast immer in Kategorien, Zeitfenstern oder Ereignisanalyse: Vergleiche das im Verlauf aufgezeichnete Ergebnis, bevor du Einstellungen wahllos änderst.
