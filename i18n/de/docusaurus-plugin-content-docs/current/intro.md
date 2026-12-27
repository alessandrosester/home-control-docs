---
title: "Home Control"
description: "Was Home Control ist, seine Philosophie und wie diese Anleitung zu lesen ist."
sidebar_position: 1
---

# Home Control

Home Control führt die vernetzten Geräte eines Hauses auf einem einzigen Bildschirm zusammen: Tore und Garagentore, Kameras, Thermostat, Leuchten, Luftreiniger und andere kompatible Geräte. Es wird im Browser auf Computer und Smartphone oder über die Android-App auf Telefon und Tablet verwendet. Ein im Haus belassenes Tablet kann zum Wandpanel werden, mit Uhr und Wetter im Ruhezustand.

Diese Anleitung ist für diejenigen geschrieben, die das Haus täglich nutzen, und für den Installateur, der es konfiguriert. Sie erklärt, was man sieht, was jede Schaltfläche tut und was zu erwarten ist, wenn etwas nicht erreichbar ist. Es ist nicht nötig zu kennen, wie das Programm intern funktioniert.

## HMS-Philosophie und Integrationen {#hms-philosophy}

HMS steht für **Home Management System**: ein modulares System für die intelligente und zentrale Verwaltung des eigenen Zuhauses, das Geräte, Anlagen, Dienste und Automatisierungen verschiedener Hersteller in einer einzigen Umgebung zusammenführt. Home Control soll eine zugänglichere und unmittelbarere Alternative zu herkömmlichen Hausautomationsplattformen bieten und dabei Flexibilität, Autonomie und Erweiterbarkeit erhalten.

Die Philosophie beruht auf sechs Grundprinzipien:

1. **Local First** — lokale Verarbeitung und Verwaltung bevorzugen und die Kontrolle über Daten und Anlage in den Händen des Eigentümers lassen.
2. **Cloud Connected** — externe Cloud-Dienste nutzen, wenn sie nötig sind, etwa für Push-Benachrichtigungen, Authentifizierung oder Integrationen, die die Infrastruktur der Hersteller erfordern.
3. **Privacy by Design** — die Weitergabe von Daten begrenzen, Zugangsdaten schützen und persönliche Informationen von externen Diensten trennen.
4. **Plugin Based** — modulare Integrationen nutzen, um Geräte und Dienste verschiedener Firmen zu verbinden, ohne das ganze System an einen einzigen Hersteller zu binden.
5. **AI Local First** — künstliche Intelligenz bevorzugen, die lokal ausgeführt wird, und Cloud-Modelle allenfalls als Unterstützung oder Alternative einsetzen.
6. **User Ownership** — dem Eigentümer die Kontrolle über seine Installation, die Benutzer, die Berechtigungen und die verbundenen Geräte lassen.

### Architektur in Kürze

Home Control besteht aus zwei sich ergänzenden Anwendungen:

- **Home Control Web** ist die Verwaltungszentrale für Anlage, Integrationen, Automatisierungen, Benutzer und Konfigurationen.
- **Home Control Android** erlaubt es, die Funktionen des Systems von Smartphone und Tablet aus zu nutzen, Benachrichtigungen zu erhalten und mit dem eigenen Zuhause zu interagieren.

Das Android-Tablet kann außerdem die Rolle eines **lokalen Hubs** übernehmen, wenn die installierte Konfiguration dies unterstützt, und Verbindungsdienste, KI-Verarbeitung und Unterstützungsfunktionen bereitstellen.

## Die Philosophie: das Haus als Perimeter

Die Grundidee, zusammengefasst in der Abkürzung HMS, ist einfach: **ein Haus, ein Perimeter**. Geräte, Karte, Bilder, Automationen und Benachrichtigungen gehören zu diesem einen Haus. In einem Haus autorisiert zu sein, gibt keinen Zugang zu einem anderen, und jeder zusätzliche Zugang entsteht aus einer genauen, begrenzten und widerrufbaren Gewährung.

Aus dieser Idee ergeben sich einige Entscheidungen, die du in der ganzen Anleitung wiederfinden wirst:

- **Minimaler Zugang.** Einem Familienmitglied oder einem Installateur wird nur das gewährt, was er braucht: einige Geräte, nur lesend oder mit Steuerung, für die nötige Zeit.
- **Ehrlicher Status, niemals erfunden.** Wenn ein Gerät nicht antwortet oder ein Wert alt ist, erklärt die Oberfläche das — „nicht verfügbar“, „nicht aktualisiert“, „nicht überprüfbar“ — und deaktiviert die Steuerungen, statt einen vermuteten Status anzuzeigen. „Befehl angenommen“ bedeutet nicht „Tor geschlossen“: Ohne einen physischen Sensor gibt es keine Bestätigung der Position.
- **Lokal zuerst, Cloud deklariert.** Die Kameras bleiben im Heimnetzwerk und werden nicht dem Internet ausgesetzt. Die Dienste der Gerätehersteller und etwaige externe Motoren für künstliche Intelligenz werden nur verwendet, wenn der Eigentümer sie verbindet, und die Anleitung sagt das deutlich, wo es geschieht.
- **Physische Sicherheit vor der Automation.** Home Control ist keine zertifizierte Alarmanlage und kein Notfallsystem. Es braucht immer einen manuellen Zugang, unabhängige physische Maßnahmen und Sicherheitskopien. Benachrichtigungen helfen, sind aber nicht in Echtzeit garantiert.

## Drei Ebenen, die nicht zu verwechseln sind

Home Control unterscheidet drei getrennte Ebenen. Keine Rolle impliziert die anderen.

| Ebene | Was sie betrifft | Beispiel |
|---|---|---|
| Installation | Die Plattform als Ganzes: Registrierung, vorhandene Projekte, Dokumente, Aktualisierungen | Wer die Installation verwaltet, entscheidet, ob die Registrierung geöffnet wird |
| Haus | Geräte, Karte, Mitglieder und Installateur dieses einen Hauses | Der Eigentümer lädt ein Familienmitglied ein, nur einige Geräte zu sehen |
| Persönliches Konto | Google-Identität, Sprache, Design, Einstellungen und PIN | Die Sprache zu ändern gewährt keine neuen Berechtigungen |

Wer die Installation verwaltet, sieht deshalb nicht die Häuser, die Kameras oder die Steuerungen. Der Installateur eines Hauses verwaltet die Plattform nicht. Ein Eingeladener wird nicht zum Eigentümer. Dieselbe Person kann in verschiedenen Häusern verschiedene Rollen haben: Jedes Mal wählt sie ausdrücklich, auf welchem Haus sie tätig wird. Die Details stehen in [Zugang und Rollen](primi-passi/accesso-e-ruoli.md).

## Bereiche, keine Räume

Der Hauptbildschirm ist nach anpassbaren **Bereichen** organisiert — Tore, Garagentore, Thermostat, Kameras, Alarmanlage, Leuchten, Andere Geräte, Uhr und Wetter — und nicht nach Räumen. Es gibt keine allgemeinen Szenen oder Makros: Die vorgesehenen Automationen sind die geplanten visuellen Kontrollen von Toren und Garagentoren, beschrieben in [Automationen](guida-utente/automazioni.md). Jeder Bereich erscheint nur, wenn er verbundene und aktive Geräte für dieses Haus enthält.

## Wer macht was

- **Eigentümer des Hauses:** steuert die Geräte, konfiguriert Verbindungen und Bereiche, entscheidet über Einladungen und Berechtigungen.
- **Familienmitglied oder Eingeladener:** nutzt nur die gewährten Geräte und Aktionen, mit den eigenen persönlichen Einstellungen.
- **Installateur:** greift für die Dauer des Einsatzes auf eine reduzierte technische Ansicht eines einzigen Hauses zu.
- **Administrator der Installation:** verwaltet die Plattform, ohne impliziten Zugang zu den Häusern.

## Stand des Projekts, klar gesagt

Home Control ist ein persönliches und demonstratives Projekt in Entwicklung. Einige in dieser Anleitung beschriebene Funktionen hängen von den verbundenen Geräten, von der Rolle des Kontos und davon ab, was für das einzelne Haus aktiv ist: Wenn ein Abschnitt nicht erscheint, bedeutet das gewöhnlich, dass die entsprechende Verbindung nicht aktiv ist oder dass deine Rolle ihn nicht vorsieht.

Andere Funktionen sind vorbereitet, aber noch **nicht für alle verfügbar** — zum Beispiel die öffentliche Registrierung neuer Häuser, die Übertragung des Eigentums an einem Haus, die Nutzung aus dem Auto und die Verbindung mit externen Hausassistenten. Wo nötig, weist die Anleitung sie als noch nicht verfügbar aus, statt sie zu versprechen.

## Sprachen und Geräte

Die Oberfläche ist auf Italienisch, Englisch, Französisch, Spanisch und Deutsch vorbereitet; die persönliche Sprache folgt dem Konto. Dasselbe Haus kann über Desktop-Browser, Smartphone, Tablet und Android-App verfolgt werden, mit den praktischen Unterschieden, die in [Überblick](primi-passi/panoramica.md) erklärt werden.

## Wie diese Anleitung zu lesen ist

- **Erste Schritte** erklärt Ökosystem, Zugang und erste Konfiguration eines leeren Hauses.
- **Benutzeranleitung** beschreibt den täglichen Gebrauch: Hauptbildschirm, Tore, Kameras, Klima und Leuchten, Karte, Benachrichtigungen, Assistent und Automationen.
- Die Tabellen „Steuerelement | Wozu es dient | Anmerkungen“ führen Schaltflächen, Kontrollkästchen, Menüs und Felder so auf, wie sie auf dem Bildschirm erscheinen. Die Beschriftungen können je nach Sprache und Konfiguration leicht abweichen.
- Die Hinweise zur physischen Sicherheit sind zu lesen, bevor Tore und Garagentore gesteuert werden: Ein Impuls bewegt einen realen Zugang, mit Personen und Fahrzeugen in der Umgebung.

Zum Beginnen: [Überblick](primi-passi/panoramica.md), dann [Zugang und Rollen](primi-passi/accesso-e-ruoli.md) und [Erste Konfiguration](primi-passi/prima-configurazione.md).
