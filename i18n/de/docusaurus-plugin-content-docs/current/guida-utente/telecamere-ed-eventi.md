---
title: "Kameras und Ereignisse"
description: "Live-Ansicht mit 1, 4 oder 6 Kameras, Bewegungsverlauf, Korrekturen Einschließen/Ausschließen und Aufzeichnungen."
sidebar_position: 3
---

# Kameras und Ereignisse

Die Registerkarte **Kameras** zeigt die Bilder des Rekorders zu Hause. Die Kameras bleiben im Heimnetzwerk: Vom Computer zu Hause aus sieht man sie live mit dem Browser-Add-on; von außerhalb des Hauses kommen sie über das Tablet zu Hause als Brücke, in auf Anfrage aktualisierten Einzelbildern und nur, solange ein berechtigter Benutzer sie ansieht. Es werden keine Ports des Rekorders zum Internet geöffnet.

## Live-Ansicht

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Schaltflächen 1 / 4 / 6 | Wählt, wie viele Kameras gleichzeitig angezeigt werden | Jede Kachel zeigt Name und Kanalnummer |
| Tippen auf eine Kamera | Bringt sie auf die ganze Kachel; erneut tippen oder ✕, um zum Raster zurückzukehren | Vergrößern öffnet keine zusätzlichen Streams auf dem Rekorder |
| Erweitern | Vollbild der Kamerakachel | Nützlich auf dem Wandtablet |
| Vorherige / Nächste | Blättert durch die Kameragruppen über die sichtbaren hinaus | Anzeige «Gruppe X von Y» |
| Quelle wechseln | Wechselt zwischen lokalem Netzwerk und Brücken-Tablet | Nur, wenn beide Wege verfügbar sind |
| Video erneut versuchen | Startet die Ansicht nach einem Fehler neu | In der Android-App und wenn die Registerkarte es vorschlägt |

Mögliche Status: «freier Platz» und «keine Kamera sichtbar» weisen auf nicht konfigurierte oder für deine Rolle nicht freigegebene Kanäle hin; «außerhalb des lokalen Netzwerks nicht verfügbar» bedeutet, dass du nicht zu Hause bist und das Brücken-Tablet nicht aktiv oder nicht erreichbar ist. Wenn der kontinuierliche Stream nicht möglich ist, wechselt die Ansicht zu einzelnen Bildern etwa alle 3 Sekunden, die als solche gekennzeichnet sind. Zu viele gleichzeitig geöffnete Kanäle können den Rekorder überlasten: Die Ansicht mit 1 Kamera ist die leichteste.

In der Android-App wird zu Hause sofort das lokale Netzwerk verwendet; außerhalb des Hauses kann die Fernverbindung des Rekorders übernehmen, wenn sie aktiv ist und vom Modell unterstützt wird, andernfalls sind Heimnetzwerk oder privates Heimnetzwerk erforderlich. Die Kompatibilität hängt vom Rekorder ab und ist nicht garantiert.

## Bewegungsverlauf

Jede erkannte Bewegung wird zu einem Ereignis mit Vorschau, Kamera, Uhrzeit, erkanntem Subjekt — Person, Fahrzeug, Fahrrad, Tier — und Ergebnis der Benachrichtigung. Das Tippen auf die Benachrichtigung auf dem Telefon öffnet nach dem Entsperren die Ereignisdetails.

Die Filter des Verlaufs sind kompakt, um mehr Platz für die Ereignisse zu lassen. Auf Telefon und Tablet halten die Fenster für Erkennung und Filter sowie das Fenster zur Klassifizierung mit den kostenlosen Modellen das schließende **✕** und die Hauptaktion (zum Beispiel die sofortige Analyse) sichtbar, während der mittlere Inhalt scrollt.

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Filter Alles / Personen / Fahrzeuge / Fahrräder / Tiere | Zeigt nur eine Kategorie | Es erscheinen nur die für das Haus aktiven Kategorien |
| Kontrollkästchen Nur benachrichtigte | Nur Ereignisse, die eine Benachrichtigung erzeugt haben | Nützlich, um zu verstehen, warum ein Hinweis nicht gesendet wurde |
| Vorherige / Nächste | Blättert durch die Ereignisseiten | Zwanzig Ereignisse pro Seite |
| Details | Öffnet Foto, Ergebnis und Aktionen zum einzelnen Ereignis | Enthält den Benachrichtigungsstatus: veröffentlicht, außerhalb des Zeitfensters, Intervall aktiv, Kategorie deaktiviert, kein Empfänger, Foto angehängt oder fehlend |
| Im AI-Chat fragen | Frage an den Assistenten zum Foto des Ereignisses | Siehe [AI-Assistent](assistente-ai.md) |
| Ereignis löschen | Löscht das Ereignis aus dem Verlauf | Fragt nach Bestätigung |
| Aufbewahrung des Verlaufs | Modus und Aufbewahrungstage, von 1 bis 30 | Das Verringern der Tage löscht die älteren Ereignisse und fragt nach Bestätigung |

Die automatische Klassifizierung kann sich irren: Überprüfe Foto und Ergebnis, bevor du handelst, und verwende die Ereignisse nicht als einzigen Sicherheitsalarm.

Wo sie angezeigt werden, kann der Eigentümer die Schwellen des lokalen Detektors getrennt für **Tag** und **Nacht** einstellen (Standard jeweils **70 %**): Sie sind unabhängig von den Schwellen der Cloud-Engines. Eine Schwelle zu erhöhen verringert unsichere Erkennungen, kann aber echte Subjekte verpassen; sie zu senken bewirkt das Gegenteil. Keine Schwelle garantiert eine bestimmte Genauigkeit.

## Dem System beibringen: Einschließen und Ausschließen

In den Ereignisdetails zeichnen **Einschließen** und **Ausschließen** deine Korrektur auf und verbessern künftige Hinweise. Die Korrektur ändert das ursprüngliche Ergebnis nicht und sendet keine rückwirkenden Benachrichtigungen.

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Einschließen | «Dieser Hinweis war richtig / zu melden» | Typische Gründe: korrekter Hinweis, zu meldende Person oder zu meldendes Fahrzeug, Kurier, Postbote, Techniker, Gäste |
| Ausschließen | «Dieser Hinweis war nicht nötig» | Typische Gründe: keine Person oder kein Fahrzeug, Foto zu dunkel oder unsicher, Bewegung des Tors, geparktes Fahrzeug, Person aus dem Haus |
| Menü Grund | Klassifiziert die Korrektur | Pflichtfeld; die Einträge können zwischen Web-Bildschirm und App variieren |
| Notiz / private Bezeichnung | Freies Detail zur Korrektur | Für Personen aus dem Haus können eine Bezeichnung und die Zustimmung nötig sein: Der Abgleich erfolgt nur lokal auf dem Tablet |
| Korrektur speichern | Zeichnet die Korrektur auf | Es erscheint die Bestätigung «Korrektur gespeichert» |
| Kontrollkästchen Aktiv/Deaktiviert bei den Regeln | Schaltet eine gelernte Regel für diese Kamera ein oder aus | Deaktivieren löscht nichts |

Um unnötige Hinweise zu verringern, gibt es auch die **Ausschlussbereiche**: Zonen des Bildausschnitts — Straße, sich bewegendes Tor, geparktes Fahrzeug —, deren Subjekte keine Hinweise erzeugen. Der Eigentümer oder der Installateur zeichnet sie, indem er vier Eckpunkte auf dem auszuschließenden Umriss antippt, wenn die lokale Analyse auf dem Tablet aktiv ist.

## Aufzeichnungen

Wenn der Zugangsweg es unterstützt, kann man in den Ereignisdetails die Aufzeichnung des Rekorders rund um die Bewegung erneut ansehen.

| Bedienelement | Wozu es dient | Hinweise |
|---|---|---|
| Abspielen | Startet das Video des Ereignisses | Konfigurierbares Intervall: Sekunden vor und nach dem Ereignis |
| Video herunterladen | Speichert die Aufzeichnung auf dem Gerät | Wenn das Originalformat nicht konvertierbar ist, wird das Original heruntergeladen, das den Player des Herstellers erfordern kann |
| Teilen | Bereitet das Video vor und öffnet das Teilen | Teile nur mit denen, die es sehen müssen: Es sind Bilder von zu Hause |
| Schließen | Kehrt zum Verlauf zurück | Die Status «nicht unterstützt / nicht verfügbar» weisen auf Verbindung, Uhrzeit oder Überschreibung hin, die zu überprüfen sind |

Aufzeichnungen über das Brücken-Tablet und einige Wiedergabewege für geteilte Häuser werden geprüft und sind allgemein **noch nicht verfügbar**: Wenn die Schaltfläche nicht erscheint oder die Wiedergabe nicht unterstützt wird, zeichnet der Rekorder trotzdem gemäß seinen Einstellungen weiter auf.

## Datenschutz und gute Nutzung

Richte die Kameras nur auf dein Eigentum, informiere Familienmitglieder und Gäste, verwende die Ausschlussbereiche für öffentliche Bereiche und Nachbarn und gib Eingeladenen und dem Installateur nur die nötigen Kanäle frei. Die Vorschauen in den Benachrichtigungen können je nach Telefoneinstellungen auf dem Sperrbildschirm sichtbar sein: Bewerte sie Kanal für Kanal. Siehe [Benachrichtigungen](notifiche.md).
