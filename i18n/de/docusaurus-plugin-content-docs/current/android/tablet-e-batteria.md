---
title: "Wandtablet und Akku"
description: "Gesteuertes Laden des Tablets über eine intelligente Steckdose, Schwellenwerte, Sicherheitstimer, Warnung bei niedrigem Akkustand, Verlauf und Verwendung als Wandpanel."
sidebar_position: 6
---

# Wandtablet und Akku

Ein Tablet, das ständig am Ladegerät angeschlossen ist, bleibt monatelang bei 100 %, und der Akku leidet darunter. Wenn das Steckdosen-Plugin für dein Haus aktiv ist, schaltet die Registerkarte **Shelly** in den Einstellungen (nur auf dem Tablet, nicht auf dem Telefon) das Ladegerät über eine **intelligente Steckdose** je nach Akkustand ein und aus.

Die Funktion arbeitet auch bei ausgeschaltetem Bildschirm, solange Android den Hintergrunddienst zulässt (du siehst eine dezente dauerhafte Benachrichtigung, die ihn anzeigt). Der Schlüssel des Steckdosendienstes bleibt auf der Web-Seite des Hauses, nicht auf dem Tablet.

## Ladeoptimierung

| Bedienelement | Werte (Standard) | Wirkung |
|---|---|---|
| ☑ **Akkuladen auf diesem Tablet optimieren** | Standardmäßig aus | Aktiviert die regelmäßige Prüfung und die Steckdose. Beim Aktivieren kann die Benachrichtigungsberechtigung angefragt werden. |
| Schaltfläche **„Android-Akkuverwaltung öffnen“** | — | Öffnet die Android-Einstellungen der App, um Hintergrundaktivität zuzulassen. Alternativ: Android-Einstellungen › Apps › Home Control › Akku. |
| Menü **Zugeordnete Steckdose (nur eine)** | Liste der Steckdosen | Die Steckdose, die das Ladegerät des Tablets mit Strom versorgt. |
| Schaltfläche **„Geräte aus dem Shelly-Web-Konto suchen“** | — | Listet die verfügbaren Steckdosen mit Name und Modell auf. Wenn etwas fehlt, nennt die Fehlermeldung die Abhilfen (Google-Anmeldung, entsperrte PIN, auf dem Web konfigurierter Schlüssel). |
| Schaltfläche **„Steckdose neu zuordnen“** | — | Bereitet eine neue, auf die gewählte Steckdose beschränkte Autorisierung vor, die beim Drücken von „Speichern“ angewendet wird (eine aktive Google-Anmeldung im Dashboard ist erforderlich). Zu verwenden, wenn die Sitzung der Steckdose abgelaufen ist. |
| **Wieder einschalten bei (%)** | 20–70 (40) | Unterhalb dieses Schwellenwerts schaltet sich die Steckdose wieder ein und das Tablet lädt. |
| **Ausschalten bei (%)** | 50–95 (80) | Oberhalb dieses Schwellenwerts schaltet sich die Steckdose aus. Die beiden Schwellenwerte müssen mindestens **15 Punkte** auseinanderliegen. |
| **Prüfen alle (Min.)** | 5–30 (10) | Alle wie viele Minuten die App den Akku prüft. |
| **Sicherheitstimer Plug (Min.)** | 30–180 (120) | Wenn Tablet oder Netzwerk nicht antworten, schaltet sich die Steckdose innerhalb dieser Zeit wieder ein, damit das Tablet nicht leer bleibt. Der Timer wird bei jeder Prüfung oberhalb des Mindestschwellenwerts erneuert. |

Das Statusfeld zeigt den aktuellen Akkustand, die letzte Prüfung (oder „Keine Prüfung durchgeführt“), das Ergebnis (Stromversorgung aktiviert oder pausiert, Timer erneuert, Plugin pausiert bei eingeschalteter Stromversorgung, Wiederherstellungshinweise) und eine Sicherheitserinnerung.

Beim Speichern mit aktiver Funktion prüft die App das Modell der Steckdose und den Status des Dienstes: Die Fehler sind geführt (Google-Anmeldung, PIN, Verbindung, nicht geeignetes Modell, auf dem Web wieder zu aktivierendes Plugin, auszuwählende Steckdose). Wenn du die Funktion deaktivierst, während die Steckdose ausgeschaltet ist, schaltet die App sie wieder ein; wenn die Wiederherstellung nicht bestätigt wird, weist sie dich darauf hin, sie manuell wieder einzuschalten.

:::warning
Verwende nur die für das Tablet vorgesehene Steckdose und das vorgesehene Ladegerät, prüfe, dass der Sicherheitstimer eingestellt ist, und vertraue dieser Funktion keine anderen kritischen Lasten als das Tablet an.
:::

## Warnung bei niedrigem Akkustand

| Bedienelement | Werte | Wirkung |
|---|---|---|
| Feld **Push senden unter (%)** | 1–100 | Unterhalb dieses Prozentwerts geht eine Warnung an die für Automationen autorisierten Geräte. |
| Schaltfläche **„Test Akku-Push senden“** | — | Sendet eine Testbenachrichtigung auf dem Kanal **Home Control · Warnungen Tablet-Akku** und zeigt das Ergebnis an. |

## Verlauf Akku und Steckdosen

Supportbereich: Protokoll der Messwerte und der Befehle an die Steckdose.

| Bedienelement | Werte (Standard) | Wirkung |
|---|---|---|
| ☑ **Vollständiges Protokoll aktivieren (Messwerte, Shelly-Befehle, Fehler)** | — | Zeichnet die Aktivität im Detail auf (zeitlich begrenzt, wenn das Entwicklerzentrum aktiv ist). |
| **Protokoll aufbewahren für (Tage)** | 1–365 (30) | Wie lange der Verlauf auf dem Tablet bleibt. |
| Schaltfläche **„Akku-/Shelly-Protokoll anzeigen“** | — | Öffnet das Fenster „Ladeverlauf“ mit den aufbewahrten Tagen. |
| Schaltfläche **„Protokoll per E-Mail senden“** | — | Sendet nach Bestätigung die letzten 500 Zeilen an den auf dem Web konfigurierten Empfänger; verifizierte E-Mail und entsperrte PIN sind erforderlich. |

## Das Tablet als Wandpanel

Für die Verwendung an der Wand kombiniere diese Einstellungen (Details in [Einstellungen](./impostazioni.md) und [Alltägliche Nutzung](./uso-quotidiano.md)):

- **Bildschirmschoner mit Uhr und Wetter** aktiv, mit erforderlicher Authentifizierung zum Beenden: Wer vorbeigeht, sieht Uhrzeit und Wetter, nicht das Haus.
- **Ruhehelligkeit** niedrig und reduzierte Nachtdeckkraft, um den Raum nachts nicht zu erhellen.
- **Inaktivität vor dem Ruhezustand** kurz, damit das Panel bald in den Ruhezustand zurückkehrt.
- **Optimiertes Laden** aktiv, mit Schwellenwerten zum Beispiel 40 %–80 %, um den Akku langfristig zu schonen.
- Berechtigung für **Hintergrundaktivität** an Android erteilt, andernfalls können Akkuprüfung und Kamerabrücke vom System pausiert werden.
