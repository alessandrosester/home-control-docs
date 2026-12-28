---
title: "Zugang und Rollen"
description: "Zugang mit Google-Konto und Haus-PIN, Rollen, Einladungen und praktische Grenzen."
sidebar_position: 2
---

# Zugang und Rollen

Ein Haus zu betreten erfordert zwei unterschiedliche Elemente: **wer du bist** und **den Schlüssel des Hauses**.

1. **Google-Konto.** Legt die Identität der Person fest. Eine weitergeleitete Einladung oder eine angegebene Adresse genügen nicht.
2. **PIN des Hauses.** Nach der Google-Anmeldung wird, bevor die Daten des Hauses zu sehen sind, die PIN verlangt. Familienmitglieder und Installateure verwenden die PIN des Hauses des Eigentümers, nicht eine von ihnen erfundene PIN. Ausnahme, wo aktiv: Wer eine Einladung mit Einmalcode annimmt, bestätigt mit dem eigenen Google-Konto und betritt nur den freigegebenen Bereich, ohne die PIN des Eigentümers (Web und Android, wo aktiv); der Familien-/Legacy-Weg mit PIN bleibt für bestehende Zugriffe.

In der Android-App erfolgt die Google-Anmeldung im externen Browser des Telefons oder Tablets, dann kehrt man zur Überprüfung in die App zurück. Beim Start verdeckt die App den Bildschirm, bis die PIN bestätigt ist: Kein Inhalt ist vor der Entsperrung sichtbar. Wenn das Netzwerk fehlt, erscheint ein Bildschirm „Netzwerk nicht verfügbar“ mit der Schaltfläche **Erneut versuchen**, und die Steuerungen bleiben gesperrt, um Befehle ins Leere zu vermeiden. In internen Testversionen bestätigt ein Gast mit Code per Google ohne die PIN des Eigentümers für den freigegebenen Bereich; der klassische Weg bleibt mit PIN.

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
| Geteilte Häuser öffnen | Wählt ein Haus, in das man eingeladen ist | Das Haus zu wechseln erfordert die PIN des neuen Hauses, außer für den durch eine aktive Code-Einladung freigegebenen Bereich |

Praktische Regeln:

- Die PIN nicht außerhalb der autorisierten Personen teilen: Wer Konto und PIN kennt, könnte als diese Person handeln. Behandle die Einladung wie einen begrenzten Hausschlüssel.
- Schütze das Google-Konto mit einem starken Passwort und Zwei-Faktor-Überprüfung.
- Auf einem geteilten Gerät die Sitzung am Ende der Nutzung schließen. Wenn ein Telefon verloren geht oder weitergegeben wird, seine Zugänge und die besonderen Autorisierungen widerrufen.
- Wenn du vermutest, dass die PIN verbreitet wurde, ändere sie und überprüfe Mitglieder und Installateure erneut.
- Für sensible Vorgänge — einem Installateur den Zugang gewähren, Mitglieder entfernen — können PIN und eine neue, frische Google-Überprüfung verlangt werden.

## Die Rollen

| Rolle | Darf | Darf nicht |
|---|---|---|
| Eigentümer des Hauses | Das eigene Haus steuern und konfigurieren, Familienmitglieder und Installateure mit genauen Berechtigungen einladen, Zugänge deaktivieren oder entfernen | Andere Häuser sehen; die gesamte Installation verwalten, wenn er nicht auch deren Administrator ist; PIN oder Zugangsdaten anderer lesen |
| Familienmitglied / Eingeladener | Die Karte und die gewährten Geräte sehen, nur die gewährten Befehle ausführen, die eigenen Einstellungen und Benachrichtigungen verwalten | Technische Einstellungen ändern, andere einladen, nicht zugewiesene Geräte oder Bilder sehen, nach Ablauf oder Entfernung bleiben |
| Installateur des Hauses | Reduzierte und maskierte technische Ansicht eines einzigen Hauses, Diagnose innerhalb des zugewiesenen Perimeters, wenige erlaubte technische Parameter | Die Plattform verwalten, Benutzer verwalten, das Eigentum übertragen, Zugangsdaten im Klartext lesen, Geräte steuern, wenn nicht gewährt |
| Administrator der Installation | Plattform, Registrierung, lokale Dokumente und Aktualisierungen verwalten | Die Häuser betreten, Kameras sehen oder Geräte steuern ohne eine Rolle in diesem Haus |

Es gibt keine Support-Rolle mit Zugang zu den Häusern: Für einen technischen Einsatz braucht es trotzdem die Installateur-Gewährung des Eigentümers, begrenzt auf dieses Haus.

Die Berechtigungen eines Eingeladenen sind **pro Gerät und pro Aktion**: verweigern (Gerät verborgen), nur lesen oder Impuls, wo anwendbar. Im Zweifelsfall — Rolle, Ablauf oder Autorisierung nicht sicher — wird der Vorgang abgelehnt.

## Einladungen

Die Einladung ist persönlich und begrenzt:

- sie ist an das reale Google-Konto der Person gerichtet;
- sie enthält einen genauen Plan von Geräten und Berechtigungen;
- wo aktiv, ist die Einladung mit Einmalcode 7 Tage gültig: Der Gast gibt zuerst den Code ein, bestätigt dann mit dem eigenen Google-Konto und betritt nur den freigegebenen Bereich, ohne die PIN des Eigentümers; der Familien-/Legacy-Weg mit PIN bleibt für bestehende Zugriffe;
- der Eigentümer kann die E-Mail mit einem Ersatzcode erneut senden (weiterhin 7 Tage gültig), die Zustände angenommen und abgelaufen unterscheiden und eine Einladung widerrufen, indem er sie samt ihren Freigaben löscht: Dieselbe E-Mail-Adresse kann danach erneut eingeladen werden. Mehrbenutzer- und Delegationsfunktionen bleiben in schrittweiser Prüfung und sind nicht überall verfügbar;
- die Berechtigungen zu ändern erstellt eine neue Revision: Die alten Gewährungen, insbesondere die als Installateur, reaktivieren sich nicht von selbst;
- Deaktivierung, Entfernung oder Ablauf schließen die nachfolgenden Zugänge. Ein bereits vor dem Widerruf vom Gerät angenommener Befehl könnte sich jedoch vollenden.

Gute Praktiken für den Eigentümer: Gewähre das nötige Minimum, zuerst das Lesen und dann etwaige Befehle; für Tore und sensible Zugänge gewähre die Steuerung nur dem, der sie wirklich braucht; überprüfe periodisch Mitglieder und Installateure erneut; nach beendetem Einsatz deaktiviere den Zugang des Installateurs und überprüfe, dass keine operativen Gewährungen bleiben.

## Grenzen, die man kennen sollte

- Die öffentliche Registrierung neuer Häuser ist geschlossen: Man tritt in ein bestehendes Haus durch Einladung oder Konfiguration des Eigentümers ein. Die offene Registrierung ist als allgemeine Funktion **noch nicht verfügbar**.
- Die Übertragung des Eigentums an einem Haus ist vorbereitet, aber **noch nicht verfügbar**: Identität, PIN und persönliche Einstellungen übertragen sich ohnehin nicht mit dem Haus.
- Die Verbindung oder die Kennung eines Hauses zu kennen gewährt keinen Zugang: Es braucht ein autorisiertes Google-Konto und die Zugehörigkeit zum Haus, mit PIN oder, wo aktiv, mit dem durch eine per Google bestätigte Code-Einladung freigegebenen Bereich.
