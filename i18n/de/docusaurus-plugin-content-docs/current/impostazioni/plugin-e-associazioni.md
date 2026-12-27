---
title: "Plugins und Gerätezuordnungen"
description: "Plugins aus dem Katalog aktivieren und die zugeordneten Geräte in den Bereichen des Dashboards organisieren."
sidebar_position: 2
---

# Plugins und Gerätezuordnungen

Ein **Plugin** verbindet Home Control mit einem Hersteller oder einem Dienst, zum Beispiel Shelly oder Dahua. Die **Zuordnung** entscheidet, welche bereits verbundenen Geräte im Dashboard erscheinen, mit welchem Namen und in welchem Bereich.

Das sind zwei verschiedene Dinge:

- ein Plugin zu aktivieren verbindet noch kein Gerät;
- das Herstellerkonto zu verbinden zeigt nicht automatisch alles im Dashboard;
- ein Gerät zuzuordnen macht es sichtbar und, wo vorgesehen, steuerbar;
- eine Zuordnung zu entfernen nimmt das Gerät aus Home Control, löscht es aber nicht aus der App des Herstellers.

Die Konfiguration ist Aufgabe des **Eigentümers** oder des **autorisierten Installateurs**. Der eingeladene Benutzer verwendet nur die Geräte, die der Eigentümer ihm gewährt hat.

## Plugin-Katalog

In **Einstellungen → Plugins** findest du die Karten der fünf verbindbaren Dienste: Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox und Levoit / VeSync. Jede Karte zeigt Name, Beschreibung und einen Link zur offiziellen Website des Herstellers.

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Aktiv/Inaktiv** auf einer Karte | Aktiviert oder deaktiviert die Einstellung für diesen Hersteller im Dashboard und in den Einstellungen. |
| Link **Website** | Öffnet die offizielle Website des Herstellers in einem neuen Tab. |
| **Aktualisieren** | Liest die Liste und den Status der Plugins erneut ein. |
| Menü **Gerät** der Vorschau: Desktop / Tablet / Smartphone | Ändert die simulierte Anordnung der Dashboard-Vorschau. |
| Menü **Profil** der Vorschau: Aktuell / Neuer Benutzer | Zeigt die Vorschau mit dem aktuellen Zuhause oder so, wie sie ein neues, leeres Zuhause sehen würde. |

:::note
Die vollständige Anwendung der Plugin-Einstellungen wird schrittweise eingeführt. In manchen Installationen speichert der Schalter die Einstellung und aktualisiert die Vorschau, aber bereits konfigurierte Karten können sichtbar bleiben, bis die Einführung abgeschlossen ist: der Hinweis oben auf der Seite zeigt die Situation an. Uhrzeit und Wetter bleiben auch ohne aktive Plugins verfügbar.
:::

Ein Plugin zu deaktivieren trennt **nicht** das Herstellerkonto und löscht **nicht** die Geräte. Um einen Hersteller wirklich zu trennen, verwendet man die Schaltfläche zum Trennen auf der Karte des einzelnen Dienstes, in **Einstellungen → Dienste**.

## Wo Geräte hinzugefügt werden

Neue Geräte werden in den Abschnitten der einzelnen Dienste hinzugefügt, nicht auf der Seite der Zuordnungen. Im Allgemeinen ist der Ablauf immer derselbe:

1. Aktiviere das Plugin aus dem Katalog, falls es noch nicht aktiv ist.
2. Öffne den Abschnitt des Herstellers und folge seiner integrierten Verbindungsanleitung.
3. Verbinde das offizielle Herstellerkonto nur mit den auf diesem Bildschirm geforderten Daten.
4. Verwende **Verbindung testen**, wenn vorhanden: Das ist eine reine Leseprüfung und steuert nichts.
5. Erkenne die Geräte und wähle diejenigen aus, die zugeordnet werden sollen.
6. Gib jedem einen erkennbaren Namen und weise es dem richtigen Bereich des Dashboards zu.
7. Kehre ins Dashboard zurück und prüfe, ob Status und Befehle reagieren.

Geschützte Felder zeigen niemals den bereits gespeicherten Wert: Lässt man sie leer, bleibt der vorherige Wert erhalten. Die Schaltfläche zum Anzeigen dessen, was du gerade eingibst, offenbart nur den in diesem Moment eingegebenen Text.

## Gerätezuordnungen

In **Einstellungen → Gerätezuordnungen** sind die Geräte nach Bereich gruppiert, mit der Anzahl jeder Gruppe. Von hier aus kann man eine Zuordnung neu ordnen, umbenennen, in einen anderen Bereich verschieben oder entfernen.

| Bedienelement | Wirkung |
| --- | --- |
| Pfeile **↑ ↓** der Gruppe | Verschieben den gesamten Block dieses Bereichs. Ändert auch die Reihenfolge im Dashboard. |
| Pfeile **↑ ↓** des Geräts | Verschieben das Gerät innerhalb seines Bereichs. Es kann auch gezogen werden. |
| **Bearbeiten** | Öffnet das Fenster zum Bearbeiten des Geräts. |
| **Löschen** | Entfernt die Zuordnung aus Home Control, mit Bestätigung. Das Gerät bleibt im ursprünglichen Dienst des Herstellers. |
| **Reihenfolge speichern** | Speichert die gewählte Reihenfolge für Gruppen und Geräte. |
| Zeile Klimasensor: **Bearbeiten** | Bearbeitet den der Karte Uhr & Wetter zugeordneten Sensor. |
| Zeile Klimasensor: **Löschen** | Hebt die Zuordnung des Sensors zu Uhr & Wetter auf; die Karte verwendet wieder die externen Wetterdaten. |

### Fenster Gerät bearbeiten

| Bedienelement | Wirkung |
| --- | --- |
| **Sichtbarer Name** (maximal 70 Zeichen) | Im Dashboard und auf der Karte angezeigter Name. Wähle einen klaren Namen, zum Beispiel „Eingangstor“. |
| Menü **Dashboard-Bereich** | Entscheidet, auf welcher Karte das Gerät erscheint. Für Sensoren sind auch die Sonderziele „Tore → Kleines Box“ und „Uhr & Wetter → Temperatur und Luftfeuchtigkeit“ vorgesehen. Lichter und die Tablet-Steckdose haben einen festen Bereich. |
| Angezeigter Dienst und Kennung | Informationen nur zum Lesen: Sie sagen, von welchem Hersteller das Gerät stammt. Sie sind hier nicht änderbar. |
| Menü **Mit dem Impuls verbundene Kamera** | Für Tore und Schwingtore: **Keine Kamera** oder eine der verfügbaren Kameras, die nach einem bestätigten Impuls vergrößert werden soll. |
| **Abbrechen** | Schließt ohne zu speichern. |
| **Änderungen speichern** | Wendet Name, Bereich und verbundene Kamera an. |

## Praktische Tipps

- Gib kurze und eindeutige Namen: Im Dashboard und auf der Karte müssen sie auf einen Blick verständlich sein, auch für ein Familienmitglied.
- Ordne nur die Geräte zu, die in Home Control wirklich gebraucht werden: weniger Karten, weniger Verwirrung und weniger zu verwaltende Berechtigungen.
- Nachdem du ein Gerät in einen anderen Bereich verschoben hast, prüfe auch die Berechtigungen der eingeladenen Benutzer: Ein gewährtes Gerät bleibt gewährt, auch wenn es die Karte wechselt.
- Wenn ein Gerät nicht unter den erkannten erscheint, prüfe es zuerst in der offiziellen App des Herstellers: Es muss dort vorhanden und erreichbar sein.
- Wenn ein Befehl nicht startet, wiederhole Tests und Impulse nicht ständig: Prüfe Status, Verbindung und die angezeigten Meldungen.

## Häufige Probleme

- **Ich habe das Plugin aktiviert, sehe aber keine Geräte:** Es fehlt die Verbindung des Kontos oder die Zuordnung der einzelnen Geräte.
- **Ich habe das Plugin deaktiviert, aber die Karten bleiben:** Das ist die Wirkung der schrittweisen Einführung, die im Hinweis auf der Seite beschrieben ist; um den Hersteller zu trennen, verwende das Trennen auf seiner Karte.
- **Ein Gerät ist im falschen Bereich:** Verwende **Bearbeiten** und ändere den Bereich, dann speichere.
- **Ich habe eine Zuordnung versehentlich gelöscht:** Das Gerät existiert noch in der App des Herstellers; ordne es aus dem Abschnitt des Dienstes erneut zu.
