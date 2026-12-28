---
title: "AI-Assistent und AI-Einstellungen"
description: "Chat, AI-Anbieter, Strategie, Modelle, Verlauf Einschließen/Ausschließen, Kosten und Datenschutz konfigurieren."
sidebar_position: 5
---

# AI-Assistent und AI-Einstellungen

Der AI-Assistent hilft zu verstehen, was zu Hause passiert: Er beantwortet Fragen zum Status der Geräte, fasst Bewegungen und Kontrollen zusammen, analysiert Fotos der Ereignisse und schlägt, nur wenn aktiviert, zu bestätigende Befehle vor. Die AI kann auch die Fotos der Kamerabewegungen und der geplanten Kontrollen an Toren und Schwingtoren bewerten.

Die AI **kann sich irren** oder keine frischen Daten haben. Überprüfe wichtige Befehle immer im Dashboard. Die Konfiguration obliegt dem **Eigentümer** oder dem **berechtigten Installateur**; der Benutzer nutzt den Chat innerhalb der erhaltenen Berechtigungen.

## Der Chat

Der Chat öffnet sich über die schwebende Schaltfläche **AI-Assistent**, wenn aktiviert.

| Bedienelement | Wirkung |
| --- | --- |
| **Nachricht schreiben** (maximal 1200 Zeichen; 600 mit angehängtem Foto) | Feld für die Frage. Auf dem Desktop sendet man auch mit der Eingabetaste der Tastatur. |
| **Senden** | Sendet die Frage an den Assistenten. |
| **Verarbeitung unterbrechen** | Stoppt die laufende Antwort. |
| Schnelle Vorschläge | Fertige Fragen bei leerem Chat, zum Beispiel allgemeine Kontrolle, Gerätestatus, Batterien, Bewegungen von heute, Status von Thermostat oder Alarmanlage. |
| Schnelle Befehle, wenn aktiviert | Im Chat vorgeschlagene Aktionen, zum Beispiel die Temperatur um ein Grad erhöhen oder einen Befehl an ein Tor senden. Sie erfordern trotzdem eine Bestätigung. |
| Angehängtes Foto mit **Foto entfernen** | Hängt das Foto eines Ereignisses oder einer Kontrolle an, um dazu eine Frage zu stellen; **Foto entfernen** nimmt es vor dem Senden weg. |
| Mikrofon | Sprachdiktat, wenn aktiviert; während des Diktats wird es zur Schaltfläche, um es zu stoppen. |
| Menü **Sprache der Stimme** | Italiano, English, Deutsch, Français, Español für Diktat und Vorlesen. |
| **Vorlesen stoppen** | Unterbricht das Vorlesen der Antwort. |
| Menü **Gesprächsverlauf** | Öffnet ein früheres Gespräch erneut. |
| **Neues Gespräch** | Beginnt ein leeres Gespräch. |
| **Gespräch exportieren** | Lädt den Text des Gesprächs herunter. |
| **Dieses Gespräch löschen** | Löscht das geöffnete Gespräch. |
| **Alle Gespräche löschen** | Löscht den gesamten Chatverlauf. |
| **Chat verkleinern** / **Chat schließen** | Verkleinert oder schließt das Fenster, ohne die Gespräche zu löschen. |
| **Kopieren** bei einer Antwort | Kopiert den Text der Antwort. |
| **Vorlesen / Vorlesen stoppen** bei einer Antwort | Liest die Antwort laut vor oder stoppt das Vorlesen, wenn die Sprachsynthese aktiv ist. |
| Bewertung **Richtig / Nicht richtig** | Meldet, ob die Antwort richtig war; hilft, die Bewertungen zu verbessern. |
| **Korrektur hinzufügen/bearbeiten** mit Textfeld (maximal 1200 Zeichen), **Speichern**, **Abbrechen** | Erklärt nach einer negativen Bewertung, was falsch war. |
| **Aktion bestätigen / Abbrechen** | Wenn der Assistent eine Aktion am Haus vorschlägt, geschieht nichts, bis du bestätigst. **Abbrechen** verwirft den Vorschlag. |
| Aufklappbare Details mit **Fotodetails / Video öffnen / Ereignisdetails / Foto zeigen** | Zeigen mit der Antwort verbundene Ereignisse, Fotos und Kontrollen. |

## Registerkarten der AI-Einstellungen

In **Einstellungen → AI** findest du die Registerkarten **AI-Chat**, **OpenAI**, **OpenRouter**, **AI-Strategie**, **Modelle aktualisieren** (nur Eigentümer) und **Verlauf Einschließen/Ausschließen**. Einige technische Einträge erscheinen nur im Entwicklermodus: Sie sind für den Support und werden im normalen Gebrauch nicht benötigt.

### AI-Chat

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Assistent aktivieren** | Zeigt oder verbirgt den Chat. Wenn aus, ist der Assistent nicht nutzbar. |
| Schalter **Befehle am Haus** | Wenn aktiv, kann der Assistent Befehle vorschlagen, immer mit Bestätigung. Wenn aus, antwortet er nur auf Fragen. |
| Sprachschalter: Spracheingabe, Antworten vorlesen, automatisches Vorlesen, Cloud-Stimme | Aktivieren Diktat, Vorlesen, automatisches Vorlesen der Antworten und Stimme über einen externen Dienst. Jeder Schalter hat eine ⓘ-Schaltfläche zur Erklärung. |
| **Aufbewahrung der Gespräche (Tage)** (1–180) | Für wie viele Tage die Gespräche bleiben, bevor sie gelöscht werden. |
| **Speichern** | Wendet Schalter und Aufbewahrung an. |
| Menü Standardmodell für Text und für Foto | Wählt, welches Modell Textfragen beantwortet und welches die Fotos analysiert, unter denen, die für dein Konto verfügbar sind. |
| Schalter automatische kostenlose Reserve | Wenn aktiv, wird bei einem Limit des gewählten Modells auf ein verfügbares kostenloses Modell zurückgegriffen. |
| **Chat-Einstellungen speichern** | Wendet Modelle und Reserve an. |
| Schalter **Agent aktivieren**, Modellmenü, **Maximale Zeit** (5–60 Sekunden), **Limit der Lesevorgänge** (1–6) | Konfigurieren den Agenten, der Informationen sammelt, bevor er antwortet. Höhere Zeiten und Limits geben vollständigere, aber langsamere Antworten. |
| **Speichern**, **Vollständiger Test**, **Bericht herunterladen**, **Bericht senden** (Agent) | Speichert die Konfiguration, führt einen vollständigen Test aus und erlaubt, den Testbericht herunterzuladen oder an den Support zu senden. |

### OpenAI und OpenRouter: die AI-Anbieter

OpenAI und OpenRouter sind externe AI-Dienste. Sie werden mit einem **persönlichen Konto des Eigentümers** genutzt, das auf dem offiziellen Portal des Anbieters erstellt wird: Von dort erhält man die Zugangsdaten, die in den entsprechenden Bildschirmen von Home Control einzugeben sind. Home Control stellt das Konto nicht bereit und bezahlt den Verbrauch nicht an deiner Stelle.

| Bedienelement | Wirkung |
| --- | --- |
| Vertrauliches Feld für Zugangsdaten (OpenAI) | Verbindet dein OpenAI-Konto. Leer gelassen, behält es den bereits gespeicherten Wert, der nie erneut angezeigt wird. |
| Menü **Basismodell** und **Erweitertes Modell** (OpenAI) | Auswahl der Modelle unter denen, die aus deinem Konto gelesen werden. Die Liste garantiert nicht, dass jedes Modell Fotos analysiert: Das überprüft die echte Kontrolle. |
| Menü zur Wahl des bevorzugten Modells: Basis oder Erweitert (OpenAI, Standard: Basis) | Legt fest, welches der beiden OpenAI-Modelle oben Automatisierungen und Dahua-Kameras verwenden, wenn in der **AI-Strategie** OpenAI als Engine gewählt ist. Der Chat nutzt eigene Modelle und folgt dieser Wahl nicht. |
| **Speichern** (OpenAI) | Speichert Zugangsdaten und Modelle. |
| **Schlüssel überprüfen** (OpenAI) | Kontrolliert, ob die eingegebenen Daten funktionieren. |
| **Modelle aktualisieren** | Liest die Liste der für dein Konto verfügbaren Modelle erneut. |
| Vertrauliche Felder Haupt- und Nebendaten (OpenRouter) | Verbinden das OpenRouter-Konto; das zweite ist optional und dient als Reserve. |
| Kontrollkästchen **Nebenschlüssel entfernen** | Wenn vorhanden und beim Speichern angekreuzt, löscht es die gespeicherten Nebendaten. |
| Menü **Automatisierungsmodell**, **Bewegungsmodell**, **Reservemodell** (OpenRouter) | Modelle, die für geplante Kontrollen, Bewegungsanalyse und Reserve bei einem Limit verwendet werden. Die Reserve kann ein kostenloses Modell oder die automatische Auswahl sein. |
| **Speichern**, **Test**, **Modelle aktualisieren** (OpenRouter) | Speichert, führt einen Test aus und aktualisiert die Modellliste. |
| Modell für den Chat mit **Modell speichern** | Wählt das im Chat verwendete OpenRouter-Modell. |
| **Funktionsaufrufe** (nur Eigentümer): Menü kostenloses Modell, **Modell speichern**, **Kandidaten aktualisieren**, **Test** | Konfiguriert das Modell, das die im Chat vorgeschlagenen Aktionen vorbereitet. Der **Test** ist demonstrativ und führt keine echten Aktionen aus. |

Statistiken und Entscheidungsschwellen, wo sichtbar, sind Werkzeuge für Eigentümer und Support: Ändere sie nicht ohne Grund.

Der Status der kostenlosen Modelle unterscheidet aktuelle echte Ergebnisse von täglichen oder manuellen Tests: Home Control sperrt ein Modell nicht mehr lokal für eine bestimmte Zeit. Grenzen und Kontingente des Anbieters sowie eine konfigurierte Reserve gelten weiterhin.

### AI-Strategie

Die Strategie entscheidet, **welche Engine** Automatisierungen und Bewegungen analysiert: lokales Modell auf dem Tablet zu Hause, OpenRouter oder OpenAI, mit einer eventuellen Reserve-Engine.

| Bedienelement | Wirkung |
| --- | --- |
| Menü **Haupt-Engine** für **Automatisierungen** | Engine, die die Fotos der geplanten Kontrollen an Toren und Schwingtoren bewertet. |
| Menü **Haupt-Engine** für **Kamerabewegungen** | Engine, die die Fotos der Bewegungsereignisse klassifiziert. |
| Menü **Reserve-Engine** | Engine, die verwendet wird, wenn die Haupt-Engine nicht verfügbar ist; kann **Kein Fallback** sein, das heißt keine Reserve. |
| **Strategie speichern** | Wendet die Auswahl an. |
| Schalter Referenzfotos ignorieren (Automatisierungen) | Wenn aktiv, vergleicht die Bewertung nicht mit den hochgeladenen Referenzfotos. |
| Schalter **Automatische Verbesserung von Personenfotos** | Wenn aktiv, verbessert er Fotos mit Personen vor der Analyse automatisch. |
| Schalter **Verbessertes Foto in der Benachrichtigung verwenden** | Wenn aktiv, zeigt die Benachrichtigung das verbesserte Foto statt des Originals. |
| **Globales Intervall für Push-Benachrichtigungen** (0–120 Sekunden, Standard 10) | Nach der ersten Bewegungsbenachrichtigung werden die folgenden an denselben Empfänger für dieses Intervall gruppiert oder blockiert, auch von verschiedenen Kameras. **0** deaktiviert die Gruppierung. Die Ereignisse bleiben trotzdem im Verlauf; Tests, Alarmanlage und Automatisierungen sind ausgeschlossen. |

### Modellaktualisierung (nur Eigentümer)

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Wöchentliche Kontrolle** | Kontrolliert alle 7 Tage die Modelle und sendet einen Bericht per E-Mail. Er ersetzt die Modelle nie automatisch. |
| **Speichern** | Wendet die Auswahl zur wöchentlichen Kontrolle an. |
| **Jetzt kontrollieren** | Startet sofort eine Kontrolle. |
| **Status aktualisieren** | Liest den Status der letzten Kontrolle erneut. |
| Bereiche **Letzter Bericht** und **Verlauf der Kontrollen** | Zeigen das jüngste Ergebnis und die früheren Kontrollen. |

Die lokalen Modelle auf dem Tablet und die Qualifikationen der kostenlosen Modelle entwickeln sich weiter und hängen von Tests auf dem spezifischen Gerät ab: Gehe nicht von der Verfügbarkeit oder Leistung eines bestimmten Modells aus.

### Verlauf Einschließen / Ausschließen

Wenn du ein Bewegungsereignis mit **Einschließen** oder **Ausschließen** korrigierst (zum Beispiel «Person aus dem Haus», die nicht zu melden ist, oder «persönliches Fahrzeug»), merkt sich Home Control die Regel für die folgenden Bewertungen. Die Korrektur ändert das ursprüngliche Ergebnis nicht und sendet keine rückwirkenden Benachrichtigungen.

| Bedienelement | Wirkung |
| --- | --- |
| Registerkarten **Korrigierte Ereignisse** / **Regeln** | Trennen die korrigierten Ereignisse von den erstellten Regeln. |
| Filter **Alle / Einschließen / Ausschließen** | Zeigt alle Einträge, nur die einzuschließenden oder nur die auszuschließenden. |
| Bearbeitungsaktionen bei den Einträgen | Korrigieren eine bestehende Regel. |
| Kontrollkästchen **Aktiv/Deaktiviert** pro Regel | Eine deaktivierte Regel wird nicht angewendet, löscht aber nichts. |
| Löschen einer Regel | Löscht endgültig auch die mit dieser Regel verbundenen Ereignisse. Verwende es nur, wenn du sicher bist. |

## Kosten und Datenschutz

- **Kosten:** Fragen, Fotoanalyse und Stimme über externe Anbieter verbrauchen den Plan deines Kontos bei diesem Anbieter, gemäß seinen Tarifen und Quoten. Bei erschöpfter Quote stoppen Antworten und Analysen oder greifen gemäß der Strategie auf die Reserve-Engine zurück; die manuellen Befehle im Dashboard bleiben verfügbar.
- **Datenschutz:** Fragen, Fotos von Ereignissen und Einzelbilder, die an eine externe Engine gesendet werden, verlassen das Haus zum gewählten Anbieter. Die lokalen Überprüfungen auf dem Tablet bleiben zu Hause, wenn die Regel es erlaubt. Die Erkennung der Personen aus dem Haus erfolgt nur lokal und nur nach Zustimmung; für das persönliche Fahrzeug können einige Referenzfotos von den berechtigten externen Engines verwendet werden.
- **Zugangsdaten:** Gib sie nur in den AI-Bildschirmen von Home Control und im offiziellen Portal des Anbieters ein. Teile sie nicht mit Familienmitgliedern oder Installateuren: Wer sie besitzt, kann deinen Plan verbrauchen.
- Ohne verbundenes AI-Konto oder ohne Netzwerk funktionieren der Chat und die externen Analysen nicht; Dashboard und manuelle Befehle bleiben nutzbar.
