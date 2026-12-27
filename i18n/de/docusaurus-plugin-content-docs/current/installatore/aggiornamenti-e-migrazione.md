---
title: "Aktualisierungen und Migration"
description: "Geprüfte Aktualisierungen, Sicherungskopien, Migration, Übertragung und Schließung, mit der erforderlichen Vorsicht."
sidebar_position: 3
---

# Aktualisierungen und Migration

Eine Installation zu aktualisieren, zu verschieben oder zu schließen sind Vorgänge des lokalen Administrators und des Hosting-Betreibers, nicht der Familienmitglieder oder des Installateurs eines Hauses. Einige dieser Verfahren befinden sich für die Verteilung an Dritte noch in Prüfung: Wenn deine Installation sie nicht anzeigt oder die Person, die sie dir bereitgestellt hat, sie nicht genehmigt hat, improvisiere nicht.

## Aktualisierungen

Die Registerkarte **Aktualisierungen** des Admin-Bereichs unterscheidet vier Momente: Prüfung, Herunterladen oder Hochladen mit Vorbereitung, Einstellen in die Warteschlange und tatsächliche Installation durch den qualifizierten lokalen Prozess des Hostings. Ein vorbereitetes Paket ist noch nicht installiert, und die automatische Aktualisierung ohne Eingriff darf nicht versprochen werden.

| Steuerelement | Wirkung |
|---|---|
| Schaltfläche **Prüfen** | Erzwingt eine neue Prüfung der Verfügbarkeit |
| Schaltfläche **Herunterladen** | Lädt das verfügbare offizielle Paket herunter und bereitet es vor, ohne es zu installieren |
| Feld **Paketdatei** und Schaltfläche **Hochladen** | Senden ein manuell gewähltes Paket zur Prüfung und Vorbereitung |
| Schaltfläche **Geprüfte Aktualisierung installieren** | Stellt nach Bestätigung das geprüfte Paket in die Warteschlange; die Website könnte in Wartung gehen |
| Prozessstatus | Zeigt eine ausstehende oder in der Warteschlange befindliche Installation, eine vom lokalen Prozess installierte oder eine abgebrochene mit Wiederherstellung der vorherigen Version an |

Praktische Regeln:

- Verwende nur geprüfte offizielle Pakete: Unversehrtheit, Kompatibilität und Herkunft zählen mehr als der Archivtyp; misstraue Paketen, die von Dritten erhalten oder geändert wurden;
- Bereite vor der Aktualisierung eine wiederherstellbare Sicherungskopie vor und weise die Benutzer auf die mögliche Wartung hin;
- Private Konfiguration, Daten, Schlüssel und Inhalte der Installation müssen bewahrt werden;
- Wenn die Aktualisierung fehlschlägt, muss die Wiederherstellung auf die vorherige geprüfte Version eingreifen: Prüfe den Status, bevor du die normale Nutzung wieder öffnest, und erzwinge keine wiederholten Installationen auf einem unsicheren System;
- Die Android-App folgt ihrem getrennten Kanal: Die Website zu aktualisieren, aktualisiert Telefone und Tablets nicht.

## Sicherungskopien: Verantwortung des Betreibers

Im Admin-Bereich **gibt es keine Schaltfläche für Kopie oder Wiederherstellung**: Die Felder zu Land und Aufbewahrungstagen dienen nur dazu, die Richtlinie in den Rechtsdokumenten anzugeben. Die Sicherungskopie liegt in der Verantwortung der Person, die die Installation betreibt, zusammen mit dem Hosting-Betreiber.

Eine nützliche Kopie muss in geschützter und kohärenter Form Folgendes enthalten:

- die Daten der Installation;
- die private Konfiguration und den ursprünglichen Schutzschlüssel: Ohne ihn können Profile, Zugangsdaten und geschützte Referenzen auch bei unversehrten Daten unlesbar werden;
- die zu bewahrenden dauerhaften Inhalte, wie Referenzbilder und private Karte, sofern vorhanden;
- die Serverregeln und die geplanten Aufgaben;
- die für die Wiederherstellung erforderlichen Benachrichtigungs- und Integrationskonfigurationen.

Bewahre die Kopien verschlüsselt, mit beschränktem Zugang und außerhalb der öffentlichen Seiten auf. Erprobe die Wiederherstellung an einer isolierten Kopie, bevor du sie brauchst: Eine niemals erprobte Kopie ist keine Garantie. Füge Kopien, Schlüssel oder Zugangsdaten niemals in Meldungen oder öffentliche Archive ein.

## Migration auf eine andere Adresse oder ein anderes Hosting

Die Migration ist ein Vorgang für den Betreiber, keine Schaltfläche für den Endbenutzer. In sicherer Zusammenfassung:

1. Bereite eine geprüfte Kopie und eine isolierte Testkopie vor, mit getrennter Adresse und Datenbank.
2. Verwende am neuen Standort nur das über eine autorisierte Verteilung erhaltene geprüfte Paket und halte Konfiguration und Daten außerhalb der öffentlichen Seiten.
3. Stelle Daten und Inhalte mit demselben ursprünglichen Schutzschlüssel wieder her; generiere ihn nicht neu.
4. Aktualisiere endgültige Adresse, Genehmigungen für den Google-Zugang, sichere Verbindung, geplante Aufgaben und Benachrichtigungskonfigurationen.
5. Prüfe Google-Zugang, PIN, Projekt, Geräte, Benachrichtigungen, Kameras und Widerrufe, ohne nicht geplante echte Befehle zu senden.
6. Bestätige in der Android-App ausdrücklich, dass der neue Standort dieselbe Installation ist, bevor du die neue Adresse speicherst: Sitzungen und Genehmigungen werden ohne neue Prüfung nicht übertragen, und die Hardware kann eine ausdrückliche erneute Zuordnung erfordern.
7. Vereinbare ein Stillstandsfenster, den endgültigen Übergang und einen Rückkehrplan; behalte den alten Standort bei, bis der neue stabil ist, und vermeide doppelte Automatisierungen.

Die Kennungen der Installation und des Projekts helfen dabei, die Kontinuität zu erkennen, aber sie gewähren allein keinen Zugang und beweisen nicht, dass ein neuer Standort vertrauenswürdig ist. Wenn die Kontinuitätsprüfung fehlschlägt, bleibe bei der alten Konfiguration und sende keine Zugangsdaten an den neuen Standort.

## Übertragung eines Hauses: mit Vorsicht

Die Übertragung des Eigentums an einem Haus und die der allgemeinen Verwaltung sind zwei getrennte Vorgänge. Sie sind vorbereitet, aber **noch nicht allgemein verfügbar**: Diese Wiki verspricht sie nicht und nennt keine Daten. Solange sie nicht aktiviert und angekündigt werden, gibt es kein Verfahren, dem eigenständig zu folgen wäre.

Das vorgesehene Verhalten wird, wenn es aktiviert wird, beide Seiten schützen: Einmalige Einladung mit kurzer Frist an einen geprüften Empfänger, doppelte Bestätigung mit Google-Prüfung und PIN unter Anzeige von Identität und Haus, Möglichkeit des Widerrufs vor der Annahme, Kennung und Daten des Hauses bewahrt, Identität, PIN, Sitzungen und persönliche Vorlieben des alten Eigentümers nicht übertragen, vorherige Einladungen und Genehmigungen widerrufen, Hardware-Verbindungen mit den Zugangsdaten des neuen Eigentümers erneut zuzuordnen und historische Zugangsdaten niemals im Klartext übergeben.

## Entfernungen und Schließung

| Aktion | Wirkung | Was sie nicht tut |
|---|---|---|
| Eine Person deaktivieren | Sperrt ihren Zugang und behält die Registrierung für eine eventuelle kontrollierte Reaktivierung | Sie löscht die historischen Beweise nicht |
| Eine Person reaktivieren | Stellt nur den vorgesehenen aktuellen Zugang wieder her | Sie lässt widerrufene oder abgelaufene Gewährungen nicht wieder aufleben |
| Eine Person entfernen | Schließt die Zugehörigkeit und muss Sitzungen, Geräte und verbundene Genehmigungen widerrufen | Ein vom Gerät vor dem Widerruf bereits akzeptierter Befehl könnte dennoch abgeschlossen werden |
| Die Registrierung ausschalten | Verhindert neue Projekte | Sie löscht die bestehenden nicht |
| Eine Adresse widerrufen oder eine Frist festlegen | Sperrt die verbundenen Zugänge | Sie löscht Projekt und Beweise nicht automatisch |
| Ein Projekt deaktivieren | Macht es nach Bestätigung inaktiv | Es ist keine endgültige Löschung |

Jeder Vorgang an einer Person erfordert eine Bestätigung mit PIN. Prüfe nach der Entfernung, dass die Person das Haus nicht mehr sieht und dass Benachrichtigungsgeräte und besondere Zugänge widerrufen wurden.

:::caution Keine endgültige Löschung über die Oberfläche
Es ist keine Funktion zur Deinstallation, Kontolöschung oder endgültigen Löschung eines Hauses über den Admin-Bereich dokumentiert, und Löschzeiten dürfen nicht versprochen werden. Die App vom Telefon oder Tablet zu entfernen, löscht das Haus nicht und widerruft allein die Einladungen nicht.
:::

Vor der Stilllegung einer Installation muss der Betreiber mindestens: Eigentümer und Mitglieder benachrichtigen und Einladungen, Installateure und Genehmigungen widerrufen; nur das exportieren, was für rechtliche oder buchhalterische Pflichten erforderlich ist, unter Schutz der Annahmebeweise; mit den Eigentümern über das Schicksal von Daten, Bildern, Aufzeichnungen, Kopien und Zugangsdaten der Hersteller entscheiden; bei den Herstellern die nicht mehr erforderlichen Genehmigungen trennen oder widerrufen; private Konfiguration, Schlüssel, Daten, Inhalte und Kopien gemäß der angegebenen Richtlinie und den anwendbaren Regeln sicher entfernen; prüfen, dass Adresse, App und Geräte nicht mehr auf eine entfernte oder ersetzte Installation zeigen.
