---
title: "Sicherheit und Datenschutz"
description: "Zugriffsebenen, PIN, widerrufbare Berechtigungen, Kameras, künstliche Intelligenz und gute Praktiken in Home Control."
sidebar_position: 1
---

# Sicherheit und Datenschutz

Home Control ist ein privates digitales Haus, kein zentralisiertes Bedienfeld, in dem der Autor die Wohnungen der anderen sieht. Jedes Haus ist getrennt: Geräte, Karte, Integrationen, Bilder und Benachrichtigungen gehören zu einem einzigen Haus, und der Zugriff auf ein Haus gewährt keinen Zugriff auf andere.

Es ist keine zertifizierte Alarmanlage, kein Notdienst, kein Brandschutzsystem und keine sicherheitskritische Steuerung. Die Einbruchmeldeanlage ist, wo vorhanden, nur lesend und wird aus den Benachrichtigungen abgeleitet; die visuellen Automationen kontrollieren, betätigen aber nichts; Benachrichtigungen werden nicht in Echtzeit garantiert. Manueller Zugang, unabhängige physische Maßnahmen und Sicherungskopien sind immer erforderlich.

## Zugriffsebenen

| Ebene | Wozu sie dient |
|---|---|
| Verifiziertes Google-Konto | Stellt fest, wer die Person ist; eine weitergeleitete Einladung oder eine angegebene Adresse reichen nicht aus |
| Haus-PIN | Nach der Google-Anmeldung, bevor die Daten des Hauses sichtbar werden; für Familienmitglieder und Installateure gilt die Haus-PIN des Eigentümers |
| Zugehörigkeit und Berechtigungen | Persönliche Einladungen, für genaue Geräte und Aktionen: verweigert, nur lesend oder Impuls |
| Bestätigungen für sensible Aktionen | Gewährungen, Entfernungen und heikle Vorgänge können die PIN und eine neue, aktuelle Google-Verifizierung erfordern |
| Separate Admin-Sitzung | Die Verwaltung der Installation ist vom Hausbereich getrennt und gewährt keinen Zugriff auf die Häuser |
| Verifizierte App-Verbindung | Die Android-App vergleicht den vom Administrator bereitgestellten Verbindungsfingerabdruck, bevor sie einem Standort vertraut |
| Biometrie auf dem Gerät | Optionale Entsperrung mit Fingerabdruck oder starker Biometrie, nur auf diesem Gerät; die PIN bleibt verifiziert und immer verfügbar |

Der Wechsel des Hauses macht den vorherigen PIN-Nachweis ungültig. Wenn ein Haus widerrufen wird, kehrt man zur Auswahl der noch autorisierten Häuser zurück. Persönliche Identität, PIN, Sitzungen und Präferenzen werden nicht mit dem Haus übertragen und nicht von einem neuen Eigentümer geerbt.

## PIN und Konto: die Hausschlüssel

- Verwende eine nicht banale PIN und teile sie nicht außerhalb der autorisierten Personen, niemals in öffentlichen Nachrichten.
- Schütze das Google-Konto mit einem robusten Passwort und der Zwei-Faktor-Verifizierung.
- Wenn du vermutest, dass die PIN verbreitet wurde, ändere sie nach dem Verfahren des Hauses und überprüfe Mitglieder und Installateure erneut.
- Wenn du die PIN änderst, wird die biometrische Entsperrung auf dem Gerät deaktiviert und muss in den Einstellungen wieder aktiviert werden.
- Schließe auf gemeinsam genutzten Geräten den Hausbereich und das Admin-Bedienfeld; wenn ein Telefon weitergegeben wird oder verloren geht, widerrufe seine Autorisierungen.

## Minimale und widerrufbare Berechtigungen

Jeder zusätzliche Zugriff entsteht aus einer Einladung oder einer genauen Gewährung und kann deaktiviert oder entfernt werden. Bei Zweifel an Zugehörigkeit, Rolle, Ablauf oder Autorisierung wird der Vorgang abgelehnt.

| Rolle | Kann | Kann nicht |
|---|---|---|
| Eigentümer des Hauses | Das eigene Haus steuern und konfigurieren, Personen einladen und entfernen | Andere Häuser sehen oder die gesamte Installation verwalten, wenn er nicht auch Administrator ist |
| Eingeladenes Familienmitglied | Nur gewährte Geräte und Aktionen verwenden | Technische Einstellungen ändern, andere einladen, sehen, was ihm nicht zugewiesen ist |
| Installateur des Hauses | Reduzierte und maskierte technische Ansicht eines einzigen Hauses, wenige erlaubte Parameter, Diagnose innerhalb des Rahmens | Die Plattform verwalten, Benutzer verwalten, Zugangsdaten im Klartext lesen, andere Häuser sehen |
| Administrator der Installation | Projekte, Registrierung, lokale Dokumente, Aktualisierungen, Benutzer in administrativer Form | Häuser betreten, Kameras ansehen oder Geräte steuern ohne eine Rolle in diesem Haus |

Gute Praktiken für den Eigentümer: Lade nur die echte Google-Adresse der Person ein; gewähre zuerst das Lesen und dann etwaige Steuerungen; gewähre für Tore und sensible Aktuatoren die Steuerung nur denen, die sie wirklich brauchen; autorisiere den Installateur für die notwendige Zeit und das notwendige Haus und entferne den Zugriff nach Abschluss der Arbeit; überprüfe regelmäßig Mitglieder und Installateure. Der Widerruf verhindert nachfolgende Zugriffe, aber ein vor dem Widerruf bereits vom Gerät akzeptierter Befehl ist möglicherweise nicht zurückzuziehen.

Es gibt keine Support-Rolle mit Zugriff auf die Häuser: Es gibt eine konfigurierbare lokale Support-E-Mail und, wenn nötig, einen vom Eigentümer für ein bestimmtes Haus autorisierten Installateur.

## Kameras und Bilder

Die Kameras arbeiten im lokalen Netzwerk: vom Computer mit der dedizierten Erweiterung oder über das Haus-Tablet als Brücke, ohne den Rekorder dem Internet auszusetzen und ohne Ports auf dem Router zu öffnen. Außerhalb des Hauses werden die Bilder nur gesendet, während ein autorisierter Browser mit Google-Konto und PIN sie anfordert, als aktualisierte Einzelbilder und nicht als kontinuierliches Video. Die Zugangsdaten der Kameras bleiben auf dem Gerät oder im Haus geschützt und dürfen nicht an diejenigen weitergegeben werden, die mit der maskierten Ansicht arbeiten können.

- Erfasse nur dein Eigentum und informiere Familienmitglieder und Gäste nach den anwendbaren Regeln.
- Gewähre nur die notwendigen Kanäle und verwende die Ausschlusszonen für öffentliche Bereiche oder die der Nachbarn.
- Bewerte Aufbewahrungszeiten von Verlauf, Fotos und Aufzeichnungen; korrigiere Ereignisse, statt sie anzuhäufen.
- Die Fotos der Bewohner auf dem Tablet erfordern, wo sie verwendet werden, die Einwilligung der Betroffenen: Ein Export enthält Namen und Fotos und ist wie ein Ausweisdokument aufzubewahren.
- Veröffentliche keine Bilder oder Aufzeichnungen des Hauses.

## Künstliche Intelligenz: lokal oder Cloud, deklariert

Die lokale Analyse auf dem Tablet bleibt im Haus, wenn die Regel es erlaubt: Das aktivierte Tablet analysiert die Einzelbilder, um über Warnungen zu entscheiden, und die Spracherkennung kann auf dem Gerät stattfinden. Die Cloud-Dienste der Hersteller und die Cloud-Engines der künstlichen Intelligenz werden nur verwendet, wenn sie vom Eigentümer verbunden wurden, mit seinen persönlichen Schlüsseln: In diesem Fall verlassen die für die Funktion notwendigen Daten das Haus zu diesem Anbieter, nach dessen Bedingungen.

- Wähle bewusst zwischen lokaler Engine und Cloud-Engine für Automationen und Bewegungen und kontrolliere die etwaige Ersatz-Engine.
- Lade Modelle nur aus dem Katalog oder von offiziellen Quellen herunter und akzeptiere ihre Lizenz; Feedback-Exporte mit Fotos dürfen nur gemacht werden, wenn du weißt, was sie enthalten.
- Die Korrekturen Einschließen/Ausschließen lehren das System, ohne rückwirkende Benachrichtigungen zu senden.

## Benachrichtigungen mit Foto

Bewegungsbenachrichtigungen können eine Foto-Vorschau enthalten, die je nach Telefoneinstellungen auch auf dem gesperrten Bildschirm sichtbar ist. Bewerte Vorschauen und Töne Kanal für Kanal — Automationen, Bewegung, Tablet-Akku — und gewähre die Benachrichtigungsberechtigung nur den Geräten, die Warnungen erhalten müssen. Im Verlauf kannst du überprüfen, warum eine Benachrichtigung gesendet wurde oder nicht gesendet wurde.

## Einwilligungen und Dokumente

Die Kenntnisnahme des Datenschutzes und die Annahme der Bedingungen sind von der Marketing-Einwilligung getrennt, die optional, nicht vorausgewählt und widerrufbar ist und die wesentliche Nutzung nicht bedingen darf. Wer eine Installation verwaltet, ist für Identität, Hosting, Sicherungskopien und echte Datenschutzhinweise verantwortlich; Vorlagen ersetzen keine professionelle Prüfung, und Entwurfstexte dürfen nicht als geltende Texte dargestellt werden.

## Was du niemals teilen darfst

- PIN, Passwörter, Einmalcodes und Zugangsdaten der Hersteller oder des Rekorders;
- Schutzschlüssel, Sicherungskopien und vollständige Exporte von Benutzern oder Annahmenachweisen;
- Bilder, Aufzeichnungen und Diagnoseberichte an öffentlichen Orten: Auch von Geheimnissen bereinigt können sie Uhrzeiten, Namen und Verläufe enthalten;
- den Zugang zum Haus mit nicht autorisierten Personen, auch „nur für einen Moment“: Erstelle eine begrenzte und widerrufbare Einladung.
