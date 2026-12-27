---
title: "KI-Assistent"
description: "Chat und Stimme, um Informationen über das Haus zu erfragen, lokale und externe Motoren, Datenschutz, Kosten und Grenzen."
sidebar_position: 7
---

# KI-Assistent

Der Assistent ist ein Chat, um Informationen über das Haus in natürlicher Sprache zu erfragen: Status der Geräte, Bewegungen der Nacht, Akkus, Verbräuche der Leuchten, Anomalien der geplanten Kontrollen, Erklärung der Automationen. Wenn der Eigentümer es aktiviert, kann er auch Befehle auf dem Haus vorschlagen, die nur nach deiner ausdrücklichen Bestätigung starten.

Er wird über die schwebende Schaltfläche **KI-Assistent** geöffnet, wenn für das Haus und für deine Rolle aktiviert.

## Steuerelemente des Chats

| Steuerelement | Wozu es dient | Anmerkungen |
|---|---|---|
| Schnelle Vorschläge | Bereite Fragen zum Berühren: allgemeine Kontrolle, Status der Geräte, Bewegungen von heute, Status von Thermostat und Alarmanlage und andere | Erscheinen bei leerem Chat |
| Schnelle Befehle | Bereite Aktionen, zum Beispiel die Temperatur um ein Grad zu erhöhen oder ein Tor zu steuern | Nur wenn aktiviert; für Tore und Garagentore gelten die Warnungen in [Tore und Zugänge](cancelli-e-accessi.md) |
| Feld Schreibe eine Nachricht | Die Frage als freier Text | Begrenzte Länge; kürzer mit angehängtem Foto |
| Senden | Schickt die Frage | Auf dem Computer auch mit der Eingabetaste |
| Verarbeitung unterbrechen | Stoppt die laufende Antwort | Erscheint während der Verarbeitung |
| Angehängtes Foto und Foto entfernen | Frage zu einem Einzelbild eines Ereignisses oder einer Kontrolle | Vorschau und Beschriftung vor dem Senden sichtbar |
| Mikrofon | Sprachdiktat der Frage | Wenn aktiviert und vom Gerät unterstützt; wird zu „Diktat stoppen“ |
| Menü Sprache der Stimme | Sprache von Diktat und Vorlesen | Italienisch, Englisch, Deutsch, Französisch, Spanisch |
| Vorlesen stoppen | Unterbricht das Vorlesen der Antwort mit lauter Stimme | |
| Verlauf der Gespräche / Neues Gespräch | Nimmt ein Gespräch wieder auf oder beginnt eines | |
| Gespräch exportieren | Lädt den Text des Gesprächs herunter | Kann die zitierten Quellen enthalten |
| Dieses löschen / Alle löschen | Löscht eines oder alle Gespräche | Die Gespräche werden für die vom Eigentümer eingestellten Tage aufbewahrt |
| Chat verkleinern / Chat schließen | Verbirgt oder schließt das Fenster | |
| Kopieren, Vorlesen, Korrekt / Nicht korrekt | Aktionen zu jeder Antwort | Bei negativer Bewertung kannst du eine Korrektur hinzufügen |
| Aktion bestätigen / Abbrechen | Genehmigt oder lehnt einen vorgeschlagenen Befehl auf dem Haus ab | Kein Befehl startet ohne Bestätigung |

Erweiterbare Details verbinden die Antwort mit Ereignissen und Fotos: **Fotodetails**, **Video öffnen**, **Ereignisdetails**, **Foto anzeigen** für die Torkontrollen.

## Stimme

In der Android-App verwendet der Sprachassistent die Erkennung auf dem Gerät, wenn verfügbar auch ohne Netzwerk, und liest die Antworten in der Sprache des Benutzers. Bei der ersten Verwendung fragt er die Mikrofonerlaubnis: ohne sie keine Sprachbefehle. Wenn die Erkennung ohne Netzwerk auf dem Gerät nicht verfügbar ist, erklärt die App das.

## Lokal oder extern: wer die Fragen verarbeitet

Der Eigentümer wählt den Motor für Chat, Bewegungsanalyse und geplante Kontrollen:

- **Lokales Modell auf dem Haustablet:** Fragen und Einzelbilder bleiben im Haus, wenn die Regel es erlaubt. Verfügbarkeit und Leistung hängen vom spezifischen Tablet und von den aktivierten Modellen ab: Einige lokale Modelle sind in Entwicklung und im Allgemeinen **noch nicht verfügbar**.
- **Externe Dienste mit persönlichem Schlüssel des Eigentümers:** Gesendete Fragen, Fotos von Ereignissen und Einzelbilder verlassen das Haus zum gewählten Anbieter und bringen Kosten oder Kontingente nach seinem Plan mit sich. Automatisch geleitete kostenlose Modelle können als Reserve ausgewählt werden.
- **Gemischte Strategie:** Hauptmotor und Reserve unterschiedlich für Bewegungen und Automationen; wenn das Kontingent erschöpft ist oder das Netzwerk fehlt, stoppt die Analyse oder fällt nach der Strategie zurück, während die manuellen Steuerungen verfügbar bleiben.

Erkannte Personen des Hauses werden nur lokal und nach Einwilligung überprüft. Die Zugangsdaten zu den externen Diensten sind nur in den entsprechenden Bildschirmen vom Eigentümer einzugeben und niemals zu teilen.

## Grenzen, klar gesagt

- Der Assistent kann Fehler machen, keine frischen Daten haben oder ein Foto falsch interpretieren: Für wichtige Befehle überprüfe immer auf dem Hauptbildschirm.
- Er ersetzt keine Sensoren und Schutzvorrichtungen: Eine visuelle Bewertung eines geschlossenen Tores ist keine physische Bestätigung.
- Ohne Schlüssel, ohne Netzwerk oder mit erschöpftem Kontingent stoppen die externen Antworten; das Haus bleibt von Hand steuerbar.
- Aktivierungsschalter — Assistent aktiv, Befehle auf dem Haus, Spracheingang, Vorlesen der Antworten — verwaltet der Eigentümer in den KI-Einstellungen, jeder mit seiner Erklärung.
