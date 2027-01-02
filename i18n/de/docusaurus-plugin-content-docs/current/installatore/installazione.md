---
title: "Installation"
description: "Szenarien, Voraussetzungen und geführte Erstinstallation von Home Control, wenn die Verteilung autorisiert ist."
sidebar_position: 1
---

# Installation

:::caution Autorisierte Verteilung
Diese Seite beschreibt das vorgesehene Verfahren für Personen, die Home Control über eine **autorisierte Verteilung** erhalten. Die Wiki allein berechtigt nicht dazu, die Software zu erhalten, zu kopieren, für Dritte zu installieren oder weiterzuverteilen, und sie enthält keine Downloads der Software. Einige Verfahren für eine unabhängige Verteilung befinden sich noch **in Prüfung**: Wenn ein Schritt in deiner Installation nicht verfügbar ist, halte an und frage die Person, die sie dir bereitgestellt hat, ohne nach Abkürzungen zu suchen.
:::

Programmieren ist nicht erforderlich: Die Erstinstallation erfolgt über ein geführtes Verfahren. Erforderlich sind jedoch Vorbereitung, echte Daten und die Möglichkeit anzuhalten, wenn etwas nicht stimmt. Home Control ist weder eine zertifizierte Alarmanlage noch ein Notfallsystem: Lass immer einen manuellen Zugang und unabhängige physische Maßnahmen bestehen.

## Mögliche Szenarien

| Szenario | Was es bedeutet | Wer was tut |
|---|---|---|
| Haus bereits bereit | Jemand hat die Installation bereits vorbereitet und lädt dich als Eigentümer, Familienmitglied oder Installateur eines Hauses ein | Du meldest dich mit deinem Google-Konto und der Haus-PIN an; du installierst nichts neu |
| Neue autorisierte Installation | Ein vertrauenswürdiger Betreiber bereitet einen neuen, leeren Bereich vor und übergibt dir die Daten für das geführte Verfahren | Du schließt die sieben Schritte ab und wirst Administrator dieser Installation und Eigentümer des ersten Hauses |
| Bestehende Installation, die korrigiert werden muss | Das Haus funktioniert bereits, aber etwas muss in Ordnung gebracht werden | Die Erstinstallation wird nicht wiederholt: Verwendet werden Verwaltung, Diagnose und Backup |
| Verteilung an Dritte | Du möchtest Home Control für andere Personen installieren oder es anderen anbieten | Das wird von dieser Wiki nicht versprochen: Erforderlich sind eine ausdrückliche Genehmigung und geprüfte Verfahren |

Dieselbe Person kann in verschiedenen Häusern unterschiedliche Rollen haben. Administrator einer Installation zu sein, gewährt keinen Zugang zu den Häusern anderer; Installateur eines Hauses zu sein, erlaubt es nicht, die gesamte Installation zu verwalten.

## Allgemeine Voraussetzungen

Vor Beginn muss der Betreiber, der die Installation vorbereitet, Folgendes bereitgestellt haben:

- eine endgültige Website-Adresse, die über eine gültige sichere Verbindung (HTTPS) erreichbar ist;
- einen geeigneten Hosting-Bereich mit einer **eigenen, leeren Datenbank** und einem eigenen Benutzer dafür: niemals die Datenbank einer anderen Anwendung oder eines anderen Hauses;
- einen privaten Bereich außerhalb der öffentlichen Seiten für Konfiguration, Schlüssel und Sicherungskopien;
- ein unversehrtes und geprüftes offizielles Paket, das nur über die autorisierte Verteilung erhalten wurde;
- einen **Einmalcode** für die Installation, der vom Betreiber privat übergeben wird, innerhalb seiner kurzen Gültigkeit zu verwenden ist und niemals weitergegeben oder aufgezeichnet werden darf;
- die Möglichkeit, in einem eigenen Google-Projekt den Google-Zugang für diese Installation zu erstellen;
- ein persönliches Google-Konto, das auch mit einer Bestätigung in zwei Schritten geschützt ist und zum Administrator wird;
- die echten Daten der Person, die die Installation betreibt: Betreiber, Hosting, Land der Datenbank und der Sicherungskopien, Aufbewahrungszeiten, Kontakt für den Datenschutz und gegebenenfalls eine Support-E-Mail-Adresse;
- einen Plan für Sicherungskopien und Wiederherstellung, der bereits an einer isolierten Kopie erprobt wurde.

Wenn auch nur eines dieser Elemente fehlt, beginne nicht. Eine erreichbare Installationsseite bedeutet nicht, dass irgendjemand die Installation für sich beanspruchen kann: Ohne gültigen Einmalcode geht das Verfahren nicht weiter.

## Vorbereitung im Browser

Ab Web 1.7.50 sind weder Befehlszeile noch Servereinstellungen nötig.

1. Laden Sie den Inhalt des Ordners `webroot` aus dem Paket in den öffentlichen Ordner Ihres Hostings.
2. Öffnen Sie die Website. Die erste Seite prüft PHP, Erweiterungen, HTTPS und Ordner und zeigt, was fehlt.
3. Drücken Sie die Schaltfläche, um den privaten Ordner neben dem öffentlichen anzulegen.
4. Öffnen Sie mit dem Dateimanager des Hostings `setup-code.php` im privaten Ordner, kopieren Sie den Code und fügen Sie ihn auf der Seite ein. Der Code belegt, dass das Hosting Ihnen gehört.

Erlaubt das Hosting keinen Ordner neben dem öffentlichen, muss ein Betreiber die Installation vorbereiten.

## Geführtes Verfahren in sieben Schritten

Das Verfahren zeigt immer, in welchem Schritt du dich befindest, und meldet Fehler in allgemeiner Form, ohne private Daten offenzulegen. Die Oberfläche ist in Italienisch, Englisch, Französisch, Spanisch und Deutsch vorbereitet.

### Schritt 1 — Sprache und Einmalcode

| Steuerelement | Wirkung |
|---|---|
| Menü **Sprache** | Wählt die Sprache des Verfahrens aus Englisch, Italienisch, Deutsch, Spanisch und Französisch |
| Schaltfläche **Sprache wählen** | Wendet die gewählte Sprache an |
| Feld **Einmaliger Installationscode** | Maskiertes Pflichtfeld: Nimmt den vom Betreiber übergebenen privaten Code entgegen |
| Schaltfläche **Weiter** | Prüft den Code und reserviert die Installation für dieses Verfahren; mit einem ungültigen Code geht es nicht weiter |

### Schritt 2 — Prüfung des Google-Kontos

Hier verknüpfst du das Google-Konto, das die Installation verwalten wird. Die Anweisungen auf dem Bildschirm führen dich bei der Erstellung des Google-Zugangs für diese Installation: Die angezeigte autorisierte Herkunft muss genau kopiert werden, und **das Geheimnis des Google-Zugangs darf niemals eingegeben werden**.

| Steuerelement | Wirkung |
|---|---|
| Schreibgeschütztes Feld **Autorisierte Herkunft** | Zeigt den genauen Wert an, der in die Google-Konfiguration zu kopieren ist |
| Feld **Kennung für den Google-Zugang** | Pflichtfeld, in das die für diese Installation erstellte Kennung einzufügen ist |
| Schaltfläche **Weiter** | Speichert die Kennung und zeigt die Schaltfläche für die Google-Anmeldung an |
| Schaltfläche für die Google-Anmeldung | Startet die Prüfung der Identität mit dem gewählten Konto |
| Wartemeldung | Zeigt an, dass das Verfahren auf die Google-Anmeldung wartet |

Wenn du die Prüfung später wiederholst, muss es dasselbe Google-Konto sein, das bereits mit dem Verfahren verknüpft ist: Ein anderes Konto wird abgelehnt.

### Schritt 3 — Offizielle Dokumente

| Steuerelement | Wirkung |
|---|---|
| Aufklappbarer Bereich **Offizielle Lizenz** | Zeigt den vollständigen Text der Lizenz an, schreibgeschützt |
| Aufklappbarer Bereich **Nutzungsbedingungen** | Zeigt den in dieser Phase angezeigten offiziellen Text an, schreibgeschützt |
| Kontrollkästchen **Ich akzeptiere die offizielle Lizenz und die offiziellen Bedingungen** | Pflichtfeld: Ohne Häkchen geht es nicht weiter |
| Schaltfläche **Weiter** | Zeichnet die Annahme auf, verknüpft mit deinem Konto und der Version der angezeigten Dokumente |

Die offiziellen Dokumente sind von den lokalen Dokumenten deiner Installation getrennt und werden nicht lokal geändert. Wenn ein Text als Entwurf oder in Überarbeitung gekennzeichnet ist, darf er anderen nicht als bereits gültig dargestellt werden.

### Schritt 4 — Eigene, leere Datenbank

Das Verfahren prüft nur, ob die Verbindung funktioniert, ob die Berechtigungen ausreichen und ob die Datenbank leer ist. Eine Datenbank, die bereits von etwas anderem verwendet wird, ist nicht geeignet.

| Steuerelement | Wirkung |
|---|---|
| Feld **Host** | Adresse der vom Betreiber bereitgestellten Datenbank; Pflichtfeld |
| Feld **Port** | Port der Datenbank; Pflichtfeld, mit einem bereits vorgeschlagenen Anfangswert |
| Feld **Datenbankname** | Name der eigenen, leeren Datenbank; Pflichtfeld |
| Feld **Benutzer** | Eigener Benutzer für diese Datenbank; Pflichtfeld |
| Feld **Passwort** | Maskiertes Pflichtfeld; darf Familienmitgliedern oder Installateuren des Hauses nicht mitgeteilt werden |
| Schaltfläche **Weiter** | Führt die Prüfungen aus und geht nur weiter, wenn die Datenbank geeignet und leer ist |

### Schritt 5 — Daten der Installation und des Betreibers

Diese Daten fließen in die lokalen Datenschutz- und Bedingungsdokumente ein: Sie müssen die Realität beschreiben und dürfen nicht erfunden oder aus einer anderen Installation kopiert werden.

| Steuerelement | Wirkung |
|---|---|
| Schreibgeschütztes Feld **Website-Adresse** | Zeigt die vom Betreiber festgelegte endgültige Adresse an; sie wird hier nicht geändert |
| Menü **Art des Betreibers** | Wählt zwischen **Natürliche Person** und **Unternehmen** |
| Felder **Name**, **Adresse**, **Datenschutzkontakt** | Kennzeichnen, wer die Installation betreibt; Pflichtfelder |
| Feld **Registrierungsdaten** | Daten der Tätigkeit, sofern zutreffend; optional |
| Feld **Support-E-Mail-Adresse** | Lokale Adresse für Meldungen; optional und erstellt keinerlei Zugang zu den Häusern |
| Felder **Hosting-Anbieter**, **Land der Datenbank**, **Land der Backups** | Geben an, wo sich Installation, Daten und Sicherungskopien befinden |
| Feld **Tage der Backup-Aufbewahrung** | Gibt an, für wie viele Tage die Kopien aufbewahrt werden |
| Menü **Übermittlungsmechanismus** | Gibt die Grundlage der Datenübermittlung an: Europäischer Wirtschaftsraum, Angemessenheitsbeschluss, Standardvertragsklauseln, beides, anderes oder noch festzulegen |
| Feld **Referenz der Übermittlung** | Einzelheit oder Referenz des gewählten Mechanismus |
| Schaltfläche **Weiter** | Erstellt die Vorschau der zu prüfenden lokalen Dokumente |

Hosting und Sicherungskopien in den Dokumenten anzugeben, erstellt keine Kopien und stellt sie auch nicht wieder her: Der tatsächliche Schutz bleibt in der Verantwortung der Person, die die Installation betreibt.

### Schritt 6 — Prüfung der lokalen Dokumente und Start

Lies die Dokumente in allen Sprachen, die du verwenden wirst. Wenn die Vorlagen deine Situation nicht korrekt beschreiben, brich ab und lass sie von einem Fachmann prüfen, bevor du sie veröffentlichst.

| Steuerelement | Wirkung |
|---|---|
| Aufklappbare Bereiche der lokalen Dokumente | Zeigen Datenschutz und lokale Bedingungen in jeder Sprache an |
| Kontrollkästchen **Ich habe geprüft und genehmige die Veröffentlichung** | Pflichtfeld: Bestätigt die Prüfung und die Genehmigung zur Veröffentlichung |
| Kontrollkästchen **Ich habe die lokale Datenschutzerklärung zur Kenntnis genommen** | Pflichtfeld |
| Kontrollkästchen **Ich akzeptiere die lokalen Nutzungsbedingungen** | Pflichtfeld |
| Schaltfläche **Zurück zu den Einstellungen** | Führt zu Schritt 5 zurück, ohne etwas zu starten |
| Schaltfläche **Installation initialisieren** | Startet die Initialisierung nur der eigenen, leeren Datenbank; sie überschreibt oder löscht keine vorhandenen Daten |

### Schritt 7 — Abschluss

| Element | Bedeutung |
|---|---|
| Titel **Installation abgeschlossen** | Das erste Haus ist bereit und die Registrierung bleibt geschlossen |
| **Projektkennung** | Stabile Nummer, die das Haus kennzeichnet; sie ist kein Passwort und gewährt keinen Zugang |
| Link **Admin öffnen** | Führt zum Administrationsbereich der Installation |

Am Ende ist das geprüfte Google-Konto Administrator der Installation und Eigentümer des ersten Hauses. Der Hausbereich bleibt getrennt und erfordert die Google-Anmeldung und die PIN.

## Erneute Prüfung und Sperren

In den Schritten 3 bis 6 ist die Schaltfläche **Google erneut prüfen** vorhanden. Sie führt zu Schritt 2 zurück und verwirft die erfassten Datenbankdaten und Annahmen, damit Geheimnisse oder Einwilligungen nicht über eine neue Identitätsprüfung hinaus aufbewahrt werden; Sprache, Code und das bereits verknüpfte Konto bleiben an das Verfahren gebunden.

| Situation | Was zu tun ist |
|---|---|
| Verfahren nicht verfügbar oder blockiert | Kontaktiere die Person, die das Hosting betreibt; erzwinge keine neuen Versuche |
| Installation bereits vorhanden | Sie wird nicht neu initialisiert: Verwende Verwaltung und Diagnose |
| Unterbrechung während des Starts | Lösche keine Daten oder Konfigurationen, um es erneut zu versuchen: Erforderlich sind Diagnose und lokale Wiederherstellung durch den Betreiber |
| Datenbank nicht leer oder nicht geeignet | Halte an: Erforderlich ist eine eigene, leere Datenbank, die vom Betreiber vorbereitet wurde |
| Lokale Dokumente nicht geeignet | Brich ab und lass sie vor der Veröffentlichung prüfen |

## Benachrichtigungen aktivieren

Benachrichtigungen laufen über einen zentralen Dienst des Autors von Home Control. Öffnen Sie Admin, Reiter **Benachrichtigungen**, und kopieren Sie den Anfragecode. Senden Sie ihn dem Autor: Sie erhalten einen Aktivierungscode, der nur für Ihre Installation gilt. Fügen Sie ihn auf derselben Seite ein. Melden Sie sich danach auf jedem Telefon in der Android-App an und erlauben Sie Benachrichtigungen.

## Unmittelbar nach der Installation

1. Betritt den Admin-Bereich und prüfe Projekt, Status und geschlossene Registrierung.
2. Prüfe die angegebenen Daten des Betreibers, des Supports, des Hostings und der Sicherungskopien.
3. Lies die veröffentlichten lokalen Dokumente in den verwendeten Sprachen erneut.
4. Betritt den Hausbereich, schütze die PIN und schließe die anfängliche Anleitung des leeren Hauses ab.
5. Verknüpfe jeweils eine Integration, indem du Konto des Herstellers, Berechtigungen und Status vor der ersten Aktion prüfst.
6. Öffne die Registrierung nicht, solange Dokumente, Sicherungskopien, Support und Zulassungsregeln nicht bereit sind.
7. Bewahre Konfiguration, Schlüssel und Sicherungskopien außerhalb der öffentlichen Seiten auf; der verwendete Einmalcode darf nicht wiederverwendet oder weitergegeben werden.
