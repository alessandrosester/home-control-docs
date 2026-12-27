---
title: "Browser-Erweiterung für die Kameras"
description: "Die Dahua-Kameras vom Desktop-Browser zu Hause sehen, ohne den Rekorder zum Internet zu exponieren."
sidebar_position: 8
---

# Browser-Erweiterung für die Kameras

## Wozu sie dient

Die **Browser-Erweiterung** erlaubt es dem Dashboard, das im Browser des Heimcomputers, im selben Heimnetzwerk, geöffnet ist, das lokale Video des Dahua-Rekorders anzuzeigen. So sieht man die Kameras live, ohne den Rekorder zum Internet zu exponieren und ohne seine Sicherheitskonfiguration zu ändern.

Sie ist auf kompatiblen Desktop-Browsern aktiv; sie funktioniert **nicht** auf dem Browser des Smartphones. Von außerhalb des Zuhauses geht die Sicht über das Heim-Tablet als Brücke oder über ein häusliches virtuelles privates Netzwerk, niemals indem man den Rekorder exponiert.

## Wer sie konfiguriert

Der **Eigentümer** oder der **autorisierte Installateur**, auf dem Heimcomputer. Der Benutzer verwendet sie einfach, indem er das Dashboard und die Registerkarte Kameras öffnet.

## Was vorher gebraucht wird

- Heimcomputer im selben Heimnetzwerk wie der Rekorder, mit kompatiblem Desktop-Browser.
- Dahua-Plugin bereits in Home Control konfiguriert, mit zugeordneten und angezeigten Kanälen: siehe [Dahua](./dahua.md).
- Zugangsdaten des Rekorders, vorzugsweise der dedizierte Benutzer nur zur Ansicht.
- Dashboard bereits geöffnet und mit erfolgtem Zugriff.

## Installation und Verbindung

1. Drücke in **Einstellungen → Dahua** auf **Komponente für Desktop-Browser herunterladen**.
2. Entpacke das heruntergeladene Paket in einen stabilen Ordner des Computers, den du nicht verschieben wirst: Ihn zu verschieben kann die Einstellungen der Erweiterung verloren gehen lassen.
3. Öffne im Browser die Verwaltung der Erweiterungen, aktiviere den Entwicklermodus und lade die Erweiterung aus dem entpackten Ordner, gemäß den Angaben des Browsers.
4. Öffne das Dashboard von Home Control und führe den Zugriff aus.
5. Öffne das Panel der Erweiterung und gib die geforderten Daten ein, um den Rekorder im lokalen Netzwerk zu erreichen.
6. Drücke **Mit dem geöffneten Dashboard verbinden** und autorisiere nur die vorgeschlagenen Zugriffe: das Dashboard und den Rekorder.
7. Kehre zur Registerkarte Kameras zurück und prüfe das Video.

Die Daten des Rekorders müssen auch in der Erweiterung eingegeben werden: Sie werden nicht vom Dashboard abgerufen und nicht an den Server von Home Control gesendet.

## Bedienelemente

| Bedienelement | Wirkung |
| --- | --- |
| Felder für lokale Verbindungsdaten des Rekorders | Zeigen der Erweiterung, wo sich der Rekorder befindet und mit welchem Benutzer eingetreten werden soll. Bevorzuge den Benutzer nur zur Ansicht. |
| Passwortfeld | Zugangsdaten des Rekorders für die Erweiterung. |
| Kontrollkästchen **Passwort in Chrome auf diesem Gerät merken** | Wenn angekreuzt, behält der Browser das Passwort auf diesem Computer. Auf gemeinsam genutzten Computern kreuze es **nicht** an: Die lokale Speicherung des Browsers ist kein vollständiger Schutz. |
| **Mit dem geöffneten Dashboard verbinden** | Verbindet die Erweiterung mit dem bereits geöffneten und authentifizierten Dashboard und fordert die Autorisierung für das Dashboard und den Rekorder an. |
| Statuszeile | Sagt, ob die Erweiterung verbunden ist oder ob es ein Problem gibt. |
| Im Dashboard: **Video erneut versuchen** | Versucht erneut, das Video eines Kanals im Fehler zu laden. |
| Im Dashboard: Ansichten **1 / 4 / 6**, Vergrößerung, Quellenwechsel | Wie viele Kameras zu sehen sind, Fokus auf einen Kanal und Auswahl zwischen lokalem Netzwerk und Tablet, wenn beide verfügbar sind. |

## Verhalten und Zeiten

- Beim Vergrößern einer Kamera werden die verborgenen Ströme ausgesetzt und bei der Rückkehr ins Raster wieder aufgenommen: So wird der Rekorder nicht gesättigt.
- Ein blockierter Strom wird nach etwa **12 Sekunden** unterbrochen.
- Wenn das kontinuierliche Video abgelehnt wird, geht man zu Einzelbildern etwa alle **3 Sekunden** über, die in der Karte gekennzeichnet sind.
- Die automatischen Versuche für einen Kanal im Fehler sind begrenzt; verwende **Video erneut versuchen**, nachdem du Netzwerk und Rekorder geprüft hast.
- Außerhalb des lokalen Netzwerks erscheint eine ausdrückliche Meldung und die Anfragen halten an, statt endlos erneut zu versuchen.

## Funktionsprüfung

1. Die Statuszeile der Erweiterung zeigt die erfolgreiche Verbindung an.
2. Im Dashboard zeigt das Kameraraster das Live-Video der sichtbaren Kanäle.
3. Vergrößere einen Kanal und kehre ins Raster zurück: Das Video wird fortgesetzt.
4. Schließe und öffne den Browser erneut: Wenn du gewählt hast, das Passwort zu merken, wird die Verbindung wiederhergestellt; andernfalls gib die Daten erneut ein.

## Grenzen und Offline

- Kompatibilität auf dem genauen Rekordermodell und auf dem eigenen Netzwerk zu prüfen: Nicht alle Modelle verhalten sich gleich.
- Behalte denselben Ordner der Erweiterung, um die Einstellungen zu erhalten.
- Nach einer Aktualisierung der Erweiterung verbinde sie aus ihrem Panel erneut und lade das Dashboard neu.
- Wenn die Erweiterung abwesend oder getrennt ist, meldet das Dashboard dies; es bleiben der Tablet-Weg und die Android-App möglich.
- Die Anzahl gleichzeitiger Ströme ist durch den Rekorder begrenzt.

## Sicherheit und Datenschutz

- Verwende den Rekorder-Benutzer nur zur Ansicht, nicht den Administrator-Benutzer.
- Merke auf gemeinsam genutzten Computern das Passwort nicht und schließe die Sitzung am Ende der Verwendung.
- Autorisiere nur die vorgeschlagenen Zugriffe für Dashboard und Rekorder; wenn die Erweiterung anderes fordert, halte an und frage den Installateur.
- Exponiere den Rekorder nicht zum Internet, um „von außerhalb zu sehen“: Verwende das Brücken-Tablet oder ein häusliches privates Netzwerk.

## Häufige Probleme

- **Dashboard meldet Erweiterung abwesend:** Prüfe, ob sie im Browser installiert und aktiv ist, dann verbinde sie aus dem Panel mit geöffnetem Dashboard erneut.
- **Video in Einzelbildern statt kontinuierlich:** Der kontinuierliche Strom wurde abgelehnt; prüfe lokales Netzwerk und Last des Rekorders, verringere die angezeigten Kanäle.
- **Kanal im Fehler:** Verwende **Video erneut versuchen** einmal; wenn es anhält, prüfe Kanal und Berechtigungen des Benutzers nur zur Ansicht auf dem Rekorder.
- **Nach dem Verschieben des Ordners funktioniert es nicht mehr:** Lade die Erweiterung aus der neuen Position erneut und verbinde sie erneut mit dem Dashboard.
