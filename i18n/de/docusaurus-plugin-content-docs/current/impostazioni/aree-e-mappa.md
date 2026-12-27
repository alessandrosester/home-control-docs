---
title: "Dashboard-Bereiche und 2D-Karte"
description: "Namen, Symbole und Farben der Bereiche anpassen und die Karte des Hauses mit den Markierungen der Geräte konfigurieren."
sidebar_position: 3
---

# Dashboard-Bereiche und 2D-Karte

Home Control organisiert das Haus nach **Bereichen**, nicht nach Räumen: Tore, Schwingtore, Thermostat, Kameras, Alarmanlage, Lichter, Andere Geräte und Uhr & Wetter. Jeder Bereich ist eine Registerkarte des Dashboards; eine Registerkarte erscheint nur, wenn sie Geräte enthält. Die **2D-Karte** zeigt dieselben Geräte als Markierungen auf einem Grundriss oder auf einem neutralen Schema.

Bereiche und Karte konfigurieren der **Eigentümer** oder der **berechtigte Installateur**. Der eingeladene Benutzer sieht die Karte nur, wenn sie geteilt ist, und nur mit den ihm freigegebenen Geräten; über die Karte erhält er keine neuen Befehle.

## Dashboard-Bereiche

In **Einstellungen → Dashboard-Bereiche** passt du jeden Bereich an, einschließlich Uhr & Wetter.

| Bedienelement | Wirkung |
| --- | --- |
| **Name des Bereichs** (maximal 40 Zeichen) | Name der Registerkarte im Dashboard und in der Legende der Karte. |
| Menü **Symbol** | Symbol des Bereichs. Optionen: Tor, Garage, Schild, Thermometer, Kamera, Glühbirne, Haus, Steckdose, Uhr, Wi-Fi, Zahnrad, Regler, Liste, Telefon, Anderes. |
| **Farbe auf der Karte** | Farbe der Symbole der Geräte dieses Bereichs auf der Karte. |
| **Automatisch** | Kehrt zur automatischen Farbe für diesen Bereich zurück. |
| **Bereiche speichern** | Wendet Namen, Symbole und Farben aller Bereiche an. |
| **Namen, Symbole und Farben zurücksetzen** | Bringt die Bereiche auf die Standardwerte zurück, mit Bestätigung. Berührt weder Geräte noch Zuordnungen. |

Die Reihenfolge der Registerkarten im Dashboard ändert man mit **Neu ordnen** im Hauptbildschirm: Ziehgriff oder Pfeile ‹ ›, um eine Registerkarte auch zwischen Seiten zu verschieben; die Änderungen werden automatisch gespeichert und **Fertig** schließt den Modus. Die Reihenfolge der Geräte innerhalb eines Bereichs ändert man dagegen in [Gerätezuordnungen](./plugin-e-associazioni.md).

## Konfiguration der 2D-Karte

In **Einstellungen → 2D-Karte** entscheidest du, ob die Karte aktiv ist, welcher Hintergrund verwendet wird und wo die Markierungen stehen.

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Karte aktivieren** | Zeigt oder verbirgt die Karte und ihre Schaltfläche zum Öffnen. |
| Schalter **Hintergrund mit den Gästen teilen** | Wenn aktiv, sehen die Gäste auch das Hintergrundbild. Wenn aus, sehen sie nur die Markierungen. Das Teilen mit den delegierten Benutzern wird schrittweise eingeführt. |
| **Bild hochladen** | Lädt den Grundriss als Hintergrund hoch (Bild, maximal 8 MB). Das Ersetzen des Bildes setzt die Positionen der Markierungen zurück, mit Bestätigung. |
| **Schema/Raster zurücksetzen** | Kehrt zum neutralen Standardschema zurück, ohne echten Grundriss. |
| **Vorgeschlagene Tore positionieren** | Schlägt Anfangspositionen für die Tore vor, die danach von Hand zu korrigieren sind. |
| **Vorschau** | Zeigt, wie die Karte aussehen wird, vor dem Speichern. |
| Menü **Zu positionierendes Gerät** | Listet die Geräte mit ihrem Bereich auf und gibt an, welche bereits positioniert sind. |
| Schloss-Schaltfläche | Der Editor startet **gesperrt**, um versehentliche Verschiebungen zu vermeiden: Das Schloss entsperrt oder sperrt die Änderungen erneut. |
| Tippen auf die Karte (Editor entsperrt) | Positioniert oder verschiebt die Markierung des ausgewählten Geräts an den angetippten Punkt. |
| **+ Zoom / − Zoom / Zentrieren** | Vergrößern, verkleinern oder setzen den Bildausschnitt während der Bearbeitung zurück. |
| **Entfernen** | Nimmt die Position des ausgewählten Geräts weg. Das Gerät bleibt im Dashboard. |
| Geräteliste mit **Löschen** | Zeigt, wer positioniert ist und wer nicht; **Löschen** entfernt die einzelne Position. |
| Zähler der positionierten Geräte | Sagt, wie viele Geräte von der Gesamtzahl eine Markierung haben. |
| **Karte speichern** | Speichert Hintergrund, Schalter und Positionen. |

### Empfohlener Ablauf

1. Aktiviere **Karte aktivieren**.
2. Wähle den Hintergrund: hochgeladener Grundriss oder neutrales Schema.
3. Wenn du Tore hast, probiere **Vorgeschlagene Tore positionieren** als Ausgangspunkt.
4. Entsperre den Editor mit dem Schloss.
5. Für jedes Gerät: Wähle es aus dem Menü aus und tippe auf den richtigen Punkt auf der Karte.
6. Kontrolliere den Zähler und verwende **Vorschau**.
7. Drücke **Karte speichern** und sperre den Editor erneut.

## Die Karte verwenden

Die Karte öffnet sich über die Kartenschaltfläche oben oder unten oder durch Tippen auf den Namen des Hauses auf dem Desktop.

| Bedienelement | Wirkung |
| --- | --- |
| **+** und **−** | Zoom vor und zurück. Auch die Zwei-Finger-Geste funktioniert. |
| **Zentrieren** | Setzt den anfänglichen Bildausschnitt zurück. |
| Ziehen | Verschiebt die Ansicht auf der Karte. |
| **Legende** | Öffnet die Liste der vorhandenen Bereiche mit Symbol und Farbe; **✕** schließt sie. |
| Tippen auf eine Markierung | Öffnet das Panel des Geräts mit denselben Bedienelementen wie im Dashboard: Impuls für Tor oder Schwingtor, Lichter, Thermostat, Luftreiniger, Tablet-Steckdose, Klimasensor nur zum Lesen, Registerkarte Alarmanlage mit **Verlauf**, einzelne Kamera. |
| **✕** des Panels | Schließt das Panel des Geräts und kehrt zur Karte zurück. |
| **✕** der Karte | Schließt die Karte und kehrt zum Dashboard zurück. |

Nach einem von der Karte gegebenen Impuls wird, wenn dem Gerät eine Kamera zugeordnet ist, diese in einer zeitlich begrenzten Vorschau mit Countdown und Schaltfläche **✕ Schließen** gezeigt, wie im Dashboard.

## Datenschutz und Ratschläge

- Ein echter Grundriss offenbart die Aufteilung des Hauses: Lade ihn nur hoch, wenn nötig, und erwäge das neutrale Schema, besonders für Demonstrationsinstallationen.
- Teile den Hintergrund nicht ohne Grund mit den Gästen: Die Markierungen reichen aus, um die freigegebenen Befehle zu verwenden.
- Geräte deaktivierter Plugins oder Geräte, die einem Benutzer nicht freigegeben sind, erscheinen nicht auf seiner Karte oder sind von dort nicht steuerbar.
- Wenn du den Hintergrund ersetzt, bereite dich darauf vor, alle Markierungen neu zu positionieren: Die alten Positionen werden zurückgesetzt.

## Häufige Probleme

- **Ich kann eine Markierung nicht verschieben:** Der Editor ist gesperrt; entsperre ihn mit dem Schloss.
- **Ein Gerät ist nicht im Menü:** Es muss zuerst im Dashboard zugeordnet werden; kontrolliere [Plugins und Zuordnungen](./plugin-e-associazioni.md).
- **Die Karte öffnet sich nicht:** Überprüfe, ob **Karte aktivieren** aktiv ist und ob du gespeichert hast.
- **Ein Gast sieht die Markierungen, aber nicht den Hintergrund:** Das ist die gewollte Wirkung des ausgeschalteten Schalters **Hintergrund mit den Gästen teilen**.
