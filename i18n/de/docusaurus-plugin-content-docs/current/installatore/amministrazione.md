---
title: "Verwaltung"
description: "Der Admin-Bereich von Home Control, Registerkarte für Registerkarte, mit der Wirkung jedes Steuerelements."
sidebar_position: 2
---

# Verwaltung

Der **Admin**-Bereich verwaltet die gesamte Installation: Projekte, Registrierung, Benutzer in administrativer Form, lokale Rechtsdokumente und Aktualisierungen. Er ist vom Hausbereich getrennt und verwendet eine eigene Sitzung: Sich aus dem Admin-Bereich abzumelden ist nicht dasselbe wie sich aus dem Hausbereich abzumelden und umgekehrt, daher schließe auf einem gemeinsam genutzten Gerät beide Sitzungen.

Der Administrator sieht nur minimale administrative Daten — Projekt, Eigentümer, Rolle, Status, Fristen, Annahmen — und betritt **nicht** die Häuser, schaut sich keine Kameras an, steuert keine Geräte und liest keine Zugangsdaten oder PINs anderer. Wenn er in einem fremden Haus eingreifen muss, ist dennoch eine Installateur-Gewährung für dieses Haus erforderlich.

Vor den Registerkarten kann ein verpflichtender rechtlicher Bildschirm erscheinen, wenn du aktualisierte Dokumente zur Kenntnis nehmen oder akzeptieren musst.

| Steuerelement | Wirkung |
|---|---|
| Dokumentenliste mit aufklappbarem Text | Zeigt die anwendbaren Dokumente und ihre Version an |
| Kontrollkästchen Datenschutz | Pflichtfeld: Zeichnet die Kenntnisnahme der Datenschutzerklärung auf |
| Kontrollkästchen Bedingungen | Pflichtfeld: Zeichnet die Annahme der Bedingungen auf |
| Kontrollkästchen Marketing | Optional und getrennt: Es bedingt die wesentliche Nutzung nicht |
| Schaltfläche **Weiter** | Zeichnet die Auswahl auf und öffnet, wenn sie vollständig ist, den Bereich |

Die Registerkarten sind sechs: **Allgemein, Datenbank, Projekte, Benutzer, Rechtsdokumente, Aktualisierungen**. Einige Einträge erscheinen nur, wenn die jeweilige Funktion in der Installation aktiv ist: Öffentliche Registrierung, verallgemeinerte Delegationen und andere geschlossene oder in Prüfung befindliche Funktionen dürfen nicht als verfügbar versprochen werden.

## Registerkarte Allgemein

### Website-Adresse

| Steuerelement | Wirkung |
|---|---|
| Feld **Website-Adresse** | Zeigt die endgültige Adresse der Installation an; sie kann schreibgeschützt sein |
| Schaltfläche **Vorschau** | Zeigt in der Vorschau die Hauptadresse, die Admin-Adresse und die für den Google-Zugang zu autorisierende Herkunft an, ohne etwas zu ändern |
| Portable Installations-ID | Eine einzige ID, die dem Eigentümer für die Android-Verbindung seines Zuhauses zu geben ist: Sie enthält die nötigen öffentlichen Routing- und Prüfdaten. Behandle sie trotzdem als Angabe, die nur dem Eigentümer zu übergeben ist, nicht zu veröffentlichen oder an andere weiterzuleiten. |

Die Adresse zu ändern erfolgt nicht durch Ändern dieses Felds: Erforderlich ist das Migrationsverfahren mit dem Betreiber.

### Support

| Steuerelement | Wirkung |
|---|---|
| Feld **Support-E-Mail-Adresse** | Lokale Adresse für Meldungen; sie kann leer bleiben, wenn du keinen Support per E-Mail anbietest |
| Anzeige zum E-Mail-Versand | Sagt, ob der Versand bereit ist oder die Konfiguration fehlt |
| Schaltfläche **Anwenden** | Speichert die Adresse; deaktiviert, solange die Daten nicht geladen sind |

Eine Support-E-Mail-Adresse einzustellen, erstellt keine Support-Rolle und gewährt keinen Zugang zu den Häusern.

### Lokaler Betreiber, Hosting und angegebene Kopien

Diese Daten fließen in die lokalen Rechtsdokumente ein und müssen die Realität beschreiben.

| Steuerelement | Wirkung |
|---|---|
| Menü **Art des Betreibers** | Wählt zwischen **Natürliche Person** und **Unternehmen** |
| Felder **Name**, **Adresse**, **Datenschutzkontakt**, **Registrierungsdaten** | Kennzeichnen, wer die Installation betreibt |
| Felder **Hosting-Anbieter**, **Land der Datenbank**, **Land der Backups** | Geben an, wo sich Installation, Daten und Sicherungskopien befinden |
| Feld **Tage der Backup-Aufbewahrung** | Gibt die Tage der Aufbewahrung an, von 0 bis 3650 |
| Menü **Übermittlungsmechanismus** | Wählt zwischen noch festzulegen, Europäischer Wirtschaftsraum, Angemessenheitsbeschluss, Standardvertragsklauseln, beides oder anderes |
| Feld **Referenz der Übermittlung** | Einzelheit des gewählten Mechanismus |
| Schaltfläche **Anwenden** | Speichert die Daten des Betreibers und des Hostings; deaktiviert, wenn die rechtliche Verwaltung nicht aktiv ist |

Diese Felder geben die Situation in den Dokumenten an: Sie erstellen keine Sicherungskopien, stellen sie nicht wieder her und verschieben keine Daten.

## Registerkarte Datenbank

Sie dient dazu, die Verbindung zur Datenbank zu prüfen und, nur wenn erlaubt, zu aktualisieren. Sie ist kein Werkzeug, um die Daten der Häuser zu durchsuchen oder zu ändern.

| Steuerelement | Wirkung |
|---|---|
| Felder **Host**, **Port**, **Datenbankname**, **Datenbankbenutzer** | Verbindungsparameter; alle Pflichtfelder |
| Feld **Datenbankpasswort** | Maskiertes Feld: Es zeigt das vorhandene nicht an und wird nach dem Absenden geleert |
| Schaltfläche **Testen** | Prüft die eingegebenen Parameter, ohne die Änderung anzuwenden |
| Schaltfläche **Datenbank aktualisieren** | Wendet die neuen Parameter nach ausdrücklicher Bestätigung an; deaktiviert, wenn die Aktualisierung nicht erlaubt ist |
| Statusmeldung | Meldet das Ergebnis des Tests oder des Speicherns |

Teste immer, bevor du aktualisierst, halte die vorherigen Parameter und eine geprüfte Sicherungskopie bereit: Eine fehlerhafte Änderung kann die Installation unerreichbar machen. Gib niemals die Daten einer anderen Installation ein und teile das Passwort niemals Familienmitgliedern oder Installateuren mit.

## Registerkarte Projekte

### Vorbereitung und Registrierung

Die Registrierung neuer Projekte ist **standardmäßig geschlossen** und bleibt in vielen Installationen geschlossen oder kontrolliert, solange die Verteilung nicht angekündigt ist. Stelle sie nicht als verfügbar dar, wenn der Schalter nicht aktiv ist.

| Steuerelement | Wirkung |
|---|---|
| Schaltfläche **Projektstruktur vorbereiten** | Nur sichtbar, wenn sie bei einer bestehenden Installation erforderlich ist: Sie bereitet die Struktur für mehrere Projekte in additiver Weise vor und bewahrt die Daten; sie öffnet die Registrierung nicht und überträgt kein Eigentum |
| Schaltflächen **Abbrechen** / **Anwenden** in der Bestätigung | Brechen die Vorbereitung ab oder wenden sie an |
| Statustext der Registrierung | Sagt, ob die Registrierung offen oder geschlossen ist |
| Schalter **Öffentliche Registrierung erlauben** | Öffnet oder schließt neue Projekte auf dieser Installation; er bleibt deaktiviert, solange die erforderlichen Rechtsdokumente nicht veröffentlicht sind. Durch Ausschalten werden bestehende Projekte nicht gelöscht |

Jede neu registrierte Person erhält, wenn die Registrierung aktiv ist, ein leeres und getrenntes Haus, ohne von anderen kopierte Geräte oder Inhalte, und wird nicht Administrator.

### Modus und autorisierte Adressen

Dieser Teil erscheint nur, wenn die Richtlinie der autorisierten Adressen vorhanden ist.

| Steuerelement | Wirkung |
|---|---|
| Menü **Modus** | Wählt zwischen **Offene Registrierung** und **Nur autorisierte Adressen** |
| Feld **E-Mail** | Zu autorisierende Google-Adresse; Pflichtfeld |
| Feld **Frist** | Datum, nach dem die Genehmigung nicht mehr gilt; Pflichtfeld |
| Feld **Zeitzone** | Zeitzone, mit der die Frist zu interpretieren ist; Pflichtfeld |
| Schaltfläche **Hinzufügen** | Fügt die Adresse in die Liste ein |
| Datums- und Zeitzonenfelder einer bestehenden Zeile | Erlauben es, Frist und Zeitzone dieser Adresse zu ändern |
| Schaltfläche **Verlängern** | Speichert die neue Frist; reaktiviere nicht stillschweigend eine aus Sicherheitsgründen widerrufene Genehmigung |
| Schaltfläche **Widerrufen** | Fordert eine Bestätigung an und widerruft die Genehmigung; deaktiviert, wenn sie bereits widerrufen ist |

Jede Zeile zeigt auch den Status an: ausstehend, aktiv, abgelaufen oder widerrufen. Frist oder Widerruf müssen die verbundenen Zugänge sperren, ohne Projekt und historische Beweise automatisch zu löschen.

### Projektliste und Projektfristen

| Steuerelement | Wirkung |
|---|---|
| Projektzeile | Zeigt Eigentümer und stabile numerische Kennung des Projekts an |
| Schalter **Aktiv/Inaktiv** | Aktiviert oder deaktiviert das Projekt nach Bestätigung; deaktiviert, wenn es von hier aus nicht änderbar ist. Deaktivieren löscht nicht |
| Feld **Datum** der Projektfrist | Legt die Zugangsfrist des gesamten Projekts fest; Pflichtfeld |
| Feld **Zeitzone** | Zeitzone, mit der das Datum zu interpretieren ist; Pflichtfeld |
| Schaltfläche **Speichern** Frist | Fordert eine Bestätigung an und legt die Projektfrist fest oder verlängert sie |
| Schaltfläche **Widerrufen** Frist | Fordert eine Bestätigung an und entfernt die befristete Gewährung; deaktiviert, wenn es keine Frist gibt |

Die Projektfrist betrifft das gesamte Haus; die Frist einer autorisierten Adresse betrifft die einzelne Person. Keine der beiden löscht das Projekt.

## Registerkarte Benutzer

| Steuerelement | Wirkung |
|---|---|
| Menü **Projekt** | Filtert die Liste: **Alle** oder ein einzelnes Projekt |
| Statustext | Erklärt, ob die Mitgliederverwaltung aktiv ist oder die Liste schreibgeschützt ist |
| Benutzerzeile | Zeigt Konto, Projekt, Rolle — Administrator, Eigentümer, Installateur oder Familienmitglied — und Status an: aktiv, inaktiv, deaktiviert oder entfernt |
| Aktivierungsschalter | Ausschalten deaktiviert die Person, Einschalten reaktiviert sie; er erscheint nur, wenn änderbar |
| Schaltfläche **Entfernen** | Startet die Entfernung der Zugehörigkeit; sie erscheint nur, wenn änderbar |

Deaktivierung, Reaktivierung und Entfernung öffnen ein Bestätigungsfenster:

| Steuerelement | Wirkung |
|---|---|
| Feld **PIN** | Verpflichtende numerische PIN zur Bestätigung des Vorgangs |
| Schaltfläche **Abbrechen** | Schließt, ohne etwas zu ändern |
| Schaltfläche **Anwenden** | Führt den gewählten Vorgang aus |

Eigentümer und Administratoren können über diese Steuerelemente nicht deaktiviert oder entfernt werden, und der einzige Administrator kann über diese Oberfläche nicht gelöscht werden. Die Entfernung muss Genehmigungen, Sitzungen und verbundene Geräte sofort widerrufen und nur die erforderlichen historischen Beweise aufbewahren.

Auch der Eigentümer eines Hauses hat eine auf sein eigenes Projekt beschränkte Mitgliederansicht, mit demselben Schalter, derselben Schaltfläche zum Entfernen und derselben Bestätigung mit PIN. Wer als Installateur eintritt, sieht nur seine eigene Rolle und die Grenzen seines Zugangs, nicht die verwaltbare Liste.

## Registerkarte Rechtsdokumente

Sie verwaltet die **lokalen** Dokumente der Installation. Die offiziellen Dokumente des Autors bleiben getrennt und lokal nicht änderbar; Entwurfstexte dürfen nicht als gültig dargestellt werden.

| Steuerelement | Wirkung |
|---|---|
| Dokumentstatus | Zeigt Version und Veröffentlichungsdatum an, oder Entwurf oder nicht verfügbar |
| Menü Dokumenttyp | Wählt zwischen **Datenschutzerklärung**, **Nutzungsbedingungen** und **Marketing** |
| Textbereiche pro Sprache | Text des Dokuments in Italienisch, Englisch, Französisch, Spanisch und Deutsch; deaktiviert, wenn die rechtliche Verwaltung nicht aktiv ist |
| Bereich **Vorschau** | Zeigt den resultierenden Text in den fünf Sprachen an, mit den eingefügten Daten des Betreibers |
| Schaltfläche **Entwurf speichern** | Speichert, ohne zu veröffentlichen |
| Schaltfläche **Veröffentlichen** | Macht die neue Version zur aktuellen; vorherige Versionen und historische Annahmen bleiben unveränderlich |

Vollständige und veröffentlichte Datenschutz- und Bedingungsdokumente sind erforderlich, bevor die Registrierung geöffnet wird; Marketing bleibt für den Benutzer optional. Eine wesentliche Änderung kann eine erneute Kenntnisnahme oder Annahme erfordern. Wenn die Vorlagen die Installation nicht korrekt beschreiben, halte an und lass sie von einem Fachmann prüfen.

### Annahmebeweise

| Steuerelement | Wirkung |
|---|---|
| Kontenliste | Zeigt für jedes Konto Rolle und Status der Entscheidungen zu Datenschutz, Bedingungen und Marketing an, mit Version und Datum, sofern vorhanden |
| Schaltfläche **Alles exportieren** | Lädt die Annahmebeweise aller Konten herunter |
| Export-Schaltfläche pro Zeile | Lädt die Beweise des einzelnen Kontos herunter, sofern vorhanden |

Die Exporte enthalten personenbezogene Daten und rechtliche Beweise: Bewahre sie an einem geschützten Ort auf, sende sie nicht an Familienmitglieder oder Installateure und veröffentliche sie nicht.

## Registerkarte Aktualisierungen

| Steuerelement | Wirkung |
|---|---|
| Zeile **Installierte Version** | Zeigt die aktuell verwendete Version an |
| Zeile **Verfügbare Version** | Zeigt die letzte erkannte kompatible Version an, oder einen Strich, wenn unbekannt |
| Status und Prüfdatum | Sagen, ob es eine Aktualisierung gibt, ob sie bereits aktuell, inkompatibel oder nicht verfügbar ist, und wann geprüft wurde |
| Bereich **Versionshinweise** | Zeigt die Hinweise an, nur wenn vorhanden |
| Schaltfläche **Prüfen** | Erzwingt eine neue Prüfung; deaktiviert während eines laufenden Vorgangs |
| Schaltfläche **Herunterladen** | Lädt das verfügbare offizielle Paket herunter und bereitet es vor; Vorbereiten installiert noch nicht |
| Feld **Paketdatei** | Akzeptiert nur den vorgesehenen Archivtyp, für das manuelle Hochladen |
| Schaltfläche **Hochladen** | Sendet das gewählte Paket zur Prüfung und Vorbereitung |
| Schaltfläche **Geprüfte Aktualisierung installieren** | Stellt nach Bestätigung das geprüfte Paket für die qualifizierte lokale Installation in die Warteschlange; die Website könnte in Wartung gehen |

Verwende nur geprüfte offizielle Pakete: Ein Archiv ist nicht allein aufgrund seines Typs vertrauenswürdig. Vor der Aktualisierung sind eine wiederherstellbare Sicherungskopie und ein Hinweis an die Benutzer erforderlich. Die automatische Aktualisierung ohne Eingriff darf nicht versprochen werden: Der Browser bereitet vor und stellt in die Warteschlange, die Anwendung obliegt dem lokalen Prozess des qualifizierten Hostings. Einzelheiten in [Aktualisierungen und Migration](aggiornamenti-e-migrazione).
