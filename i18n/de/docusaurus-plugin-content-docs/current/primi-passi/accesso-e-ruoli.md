---
title: "Zugang und Rollen"
description: "Zugang mit Gmail und Haus-PIN"
sidebar_position: 2
---

# Zugang und Rollen

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

Melden Sie sich mit dem Google-Konto der zugelassenen Gmail-Adresse an und geben Sie die Haus-PIN ein. Fragen Sie den Eigentümer vertraulich danach. Wählen Sie bei mehreren Häusern vor der PIN-Eingabe das richtige Haus aus.

In der Android-App erfolgt die Google-Anmeldung im externen Browser des Telefons oder Tablets, dann kehrt man zur Überprüfung in die App zurück. Beim Start verdeckt die App den Bildschirm, bis die PIN bestätigt ist: Kein Inhalt ist vor der Entsperrung sichtbar. Wenn das Netzwerk fehlt, erscheint ein Bildschirm „Netzwerk nicht verfügbar“ mit der Schaltfläche **Erneut versuchen**, und die Steuerungen bleiben gesperrt, um Befehle ins Leere zu vermeiden.

## Anmeldung abgelehnt oder gesperrt

Wähle **Erneut versuchen** und verwende das freigegebene Gmail-Konto. Bitte den Eigentümer, die Adresse zu prüfen. Nach fünf abgelehnten Google-Anmeldungen bleibt das Konto gesperrt, bis der Administrator es entsperrt. PIN-Fehler werden separat behandelt.

Unter **Admin → Sperrliste** sieht der Administrator die Adresse, die Anzahl der Versuche, Zeitpunkt und Herkunft des letzten Versuchs und den Beginn der Sperre. **Aktualisieren** lädt die Liste neu. Wähle **Entsperren** und bestätige, um den Zähler zurückzusetzen. Der Eigentümer muss die Adresse weiterhin freigeben.

## Steuerelemente für den Zugang

| Steuerelement | Wozu es dient | Anmerkungen |
|---|---|---|
| Mit Google fortfahren | Startet die Überprüfung der Identität | Das autorisierte persönliche Google-Konto verwenden |
| Google im Browser öffnen | Öffnet in der Android-App den externen Browser, um den Zugang zu autorisieren | Die Anfrage läuft nach wenigen Minuten ab: Wenn sie abläuft, erneut versuchen |
| Ich habe autorisiert · Zugang überprüfen | Überprüft die Autorisierung und aktiviert die Sitzung | Erscheint nur bei laufender Anfrage |
| PIN-Feld und numerisches Tastenfeld | Entsperrt das Haus nach der Google-Anmeldung | Beim ersten Mal wird die PIN mit Bestätigungsfeld erstellt; Schaltfläche zum Anzeigen oder Verbergen der eingegebenen Ziffern |
| PIN verwenden | Alternative zur biometrischen Entsperrung in der App | Die Biometrie ist optional und nur auf dem Gerät; die PIN bleibt immer verfügbar und wird überprüft |
| Erneut versuchen | Neuer Versuch, wenn Netzwerk oder Sitzung nicht antworten | Wenn die Google-Sitzung abgelaufen ist, meldet man sich zuerst erneut an |
| Kontrollkästchen Datenschutz und Bedingungen | Kenntnisnahme und Annahme, wenn verlangt | Erforderlich, um fortzufahren; die Marketing-Einwilligung ist getrennt, optional und widerrufbar |

Praktische Regeln:

- Die PIN nicht außerhalb der autorisierten Personen teilen: Wer Konto und PIN kennt, könnte als diese Person handeln.
- Schütze das Google-Konto mit einem starken Passwort und Zwei-Faktor-Überprüfung.
- Auf einem geteilten Gerät die Sitzung am Ende der Nutzung schließen. Wenn ein Telefon verloren geht oder weitergegeben wird, seine Zugänge und die besonderen Autorisierungen widerrufen.
- Wenn du vermutest, dass die PIN verbreitet wurde, ändere sie und überprüfe Mitglieder und Installateure erneut.
- Für sensible Vorgänge — einem Installateur den Zugang gewähren, Mitglieder entfernen — können PIN und eine neue, frische Google-Überprüfung verlangt werden.

## Die Rollen

| Rolle | Darf | Darf nicht |
|---|---|---|
| Eigentümer des Hauses | Konfiguration und Benutzerverwaltung | Andere Häuser sehen; die gesamte Installation verwalten, wenn er nicht auch deren Administrator ist; PIN oder Zugangsdaten anderer lesen |
| Unterbenutzer | Freigegebene Plugins und persönliche Einstellungen | Konfiguration und Benutzerverwaltung |
| Installateur des Hauses | Reduzierte und maskierte technische Ansicht eines einzigen Hauses, Diagnose innerhalb des zugewiesenen Perimeters, wenige erlaubte technische Parameter | Die Plattform verwalten, Benutzer verwalten, das Eigentum übertragen, Zugangsdaten im Klartext lesen, Geräte steuern, wenn nicht gewährt |
| Administrator der Installation | Plattform, Registrierung, lokale Dokumente und Aktualisierungen verwalten | Die Häuser betreten, Kameras sehen oder Geräte steuern ohne eine Rolle in diesem Haus |

Es gibt keine Support-Rolle mit Zugang zu den Häusern: Für einen technischen Einsatz braucht es trotzdem die Installateur-Gewährung des Eigentümers, begrenzt auf dieses Haus.

## Hauszugang

Der Eigentümer öffnet **Einstellungen → Unterbenutzer**, gibt die persönliche Gmail-Adresse ein und wählt **Hinzufügen**. Die Zeile erscheint sofort. Home Control versendet weder E-Mails noch Codes.

Das Dashboard zeigt freigegebene Plugins mit verfügbaren Geräten oder Funktionen. Prüfen Sie bei leerem Dashboard Ihr Konto und bitten Sie den Eigentümer, die Plugins zu prüfen. Sprache, Design und Benachrichtigungen können Sie selbst anpassen. Der Eigentümer verwaltet die Hauskonfiguration.

## Grenzen, die man kennen sollte

- Die Übertragung des Eigentums an einem Haus ist vorbereitet, aber **noch nicht verfügbar**: Identität, PIN und persönliche Einstellungen übertragen sich ohnehin nicht mit dem Haus.
- Der Link allein gewährt keinen Zugriff. Du brauchst ein freigegebenes Konto und die Haus-PIN.
