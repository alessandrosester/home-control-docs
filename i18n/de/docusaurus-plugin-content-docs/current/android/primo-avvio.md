---
title: "Erster Start und Verbindung zum Haus"
description: "Die Android-App mit ID und Fingerabdruck mit dem eigenen Haus verbinden, Google-Anmeldung, PIN, Biometrie und was ohne Netzwerk geschieht."
sidebar_position: 2
---

# Erster Start und Verbindung zum Haus

Beim ersten Start weiß die App noch nicht, mit welchem Haus sie sich verbinden soll. Die Verbindung wird nur einmal eingerichtet, in der Regel mit Hilfe des Installateurs oder des Administrators des Hauses, der **Installations-ID** und **sichere Adresse (HTTPS)** des Hauses bereitstellt.

## 1. Mit ID verbinden

Der Startbildschirm zeigt den Titel „Home Control“ und die Schaltfläche **«Mit ID verbinden»**, die das Verbindungsfenster öffnet. Wenn du es abbrichst, bleibt der Bildschirm verfügbar, um es erneut zu versuchen.

| Steuerelement | Wirkung |
|---|---|
| Feld **Installations-ID** | Identifiziert das zu verbindende Haus; die Buchstaben werden automatisch in Großbuchstaben umgewandelt. Kopiere sie genau so, wie sie dir der Administrator bereitgestellt hat. |
| Feld **HTTPS-URL (Pflichtfeld)** | Sichere Adresse des Hauses. Ohne diese Angabe kannst du nicht fortfahren. |
| Schaltfläche **«Verbindung prüfen»** | Prüft, ob das Haus antwortet und ob seine Identität mit der eingegebenen ID übereinstimmt. Während der Prüfung sind die Felder gesperrt. |
| Schaltfläche **«Abbrechen»** | Schließt das Fenster, ohne etwas zu speichern. |

Wenn etwas nicht stimmt, sagt die App das klar: Haus nicht erreichbar (prüfe das Netzwerk), Identitätsprüfung fehlgeschlagen (prüfe Code und Adresse), Verbindungsdienst nicht verfügbar (wende dich an den Administrator) oder Speichern fehlgeschlagen.

## 2. Den Fingerabdruck bestätigen

Wenn die Prüfung gelingt, erscheint das Fenster **«Verbindung bestätigen»** mit dem geprüften Haus und dem **Fingerabdruck des Schlüssels**: einer Zeichenfolge, die dein Haus eindeutig identifiziert.

:::warning
Vergleiche den Fingerabdruck vor dem Bestätigen immer mit dem vom Administrator bereitgestellten. Er ist der Schutz vor Verbindungen zu falschen oder gefälschten Häusern. Verbinde das Gerät niemals mit Adressen, die du von Fremden erhalten hast.
:::

| Schaltfläche | Wirkung |
|---|---|
| **«Mit ID verbinden»** | Bestätigt und speichert die Verbindung. |
| **«Abbrechen»** | Geht zurück, ohne zu speichern. |

Wenn du auf einem bereits verbundenen Gerät das **Haus/den Server wechselst**, erklärt ein Hinweis, dass eine neue Google-Anmeldung und die PIN nötig sein werden und dass die Hardware-Autorisierungen und Android Auto (falls aktiv) erneut bestätigt werden müssen. Die lokalen Konfigurationen werden nicht automatisch auf ein anderes Haus übertragen.

## 3. Google-Anmeldung

Nach der Verbindung führt ein Vollbildschirm durch die Anmeldung mit dem für das Haus autorisierten Google-Konto.

| Schaltfläche | Wirkung |
|---|---|
| **«Google im Browser öffnen»** | Öffnet den externen Browser des Geräts, um dich mit dem autorisierten Google-Konto anzumelden und auf „Home Control Android autorisieren“ zu tippen. Die Anfrage läuft nach **5 Minuten** ab: Wenn sie abläuft, wiederhole den Vorgang. |
| **«Ich habe autorisiert · Zugang prüfen»** | Erscheint nur bei laufender Anfrage: Prüft, ob die Autorisierung erteilt wurde, und aktiviert die Sitzung im Dashboard. |
| **«Einstellungen»** | Öffnet die technischen Einstellungen der App; erscheint nur, wenn deine Rolle/dein Gerät es zulässt. |

Die Meldungen auf dem Bildschirm führen durch jede Phase: Vorbereitung, Warten auf die Autorisierung, Prüfung läuft, Sitzung wird aktiviert, Anfrage abgelaufen, kein Netzwerk, Haus antwortet nicht. Wenn auf dem Gerät ein Browser fehlt, meldet die App das. Bei einem Fehler wegen verweigerten Zugangs prüfe, ob du das richtige Google-Konto verwendest und ob die Adresse des Hauses die vom Administrator bereitgestellte sichere Adresse ist.

## 4. Haus-PIN und Biometrie

Nach der Google-Anmeldung verlangt das Dashboard die für das Haus konfigurierte **6-stellige PIN**. Beim Start verdeckt die App das Dashboard, bis der PIN-Bildschirm bestätigt ist: Vor dem Entsperren ist kein Inhalt sichtbar.

Wenn du die **biometrische Entsperrung** aktiviert hast (siehe [Einstellungen](./impostazioni.md)), erscheint die Android-Anfrage für Fingerabdruck oder eine andere starke Biometrie mit dem Titel „Home Control entsperren“ und der Schaltfläche **«PIN verwenden»** als Alternative. Die PIN wird in jedem Fall vom Haus überprüft; wenn sich die Haus-PIN ändert, deaktiviert sich die Biometrie und muss in den Einstellungen erneut aktiviert werden.

Praktische Tipps:

- Wähle eine nicht banale 6-stellige PIN (vermeide Geburtsdaten und offensichtliche Folgen).
- Schütze das Google-Konto mit der Bestätigung in zwei Schritten: Google-Konto und PIN sind die Schlüssel zum Haus.
- Wenn du das Gerät abgibst oder verlierst, lasse den Zugang und die Autorisierungen auf der Web-Seite widerrufen.

## 5. Wenn das Netzwerk nicht verfügbar ist

Ohne Netzwerk erscheint ein blockierender Bildschirm **„Netzwerk nicht verfügbar“**, der das Problem erklärt (prüfe WLAN oder mobile Daten; die Wiederverbindung erfolgt automatisch).

| Schaltfläche | Wirkung |
|---|---|
| **«Erneut versuchen»** | Versucht die Verbindung sofort erneut. |
| **«Einstellungen»** | Öffnet die technischen Einstellungen, wenn die Rolle/das Gerät es zulässt. |

Die Steuerelemente des Dashboards bleiben gesperrt, bis das Netzwerk zurückkehrt, um Befehle „ins Leere“ zu vermeiden. Varianten der Meldung zeigen eine laufende Verbindung oder ein langsames Haus an, mit automatischem erneutem Versuch.
