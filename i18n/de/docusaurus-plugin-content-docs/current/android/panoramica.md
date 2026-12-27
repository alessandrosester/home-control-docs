---
title: "Android-App — Übersicht"
description: "Wozu die Android-App von Home Control dient, Unterschied zwischen Smartphone und Tablet, Produktphilosophie, Voraussetzungen und Sprachen."
sidebar_position: 1
---

# Android-App — Übersicht

Die Android-App ist die **mobile Zugangstür und der Wandzugang** zu deinem Home Control-Haus. Sie zeigt das Dashboard deiner Installation, schützt es mit Google-Anmeldung und Haus-PIN und fügt die Funktionen hinzu, die nur ein Android-Gerät im Haus bieten kann: Benachrichtigungen mit Foto, lokale Kameras, Steuerung des Aufladens des Tablets, Sprachassistent und lokale künstliche Intelligenz auf dem Tablet und — falls für dein Haus/Gerät aktiv — Android Auto.

:::info
Einige in diesem Abschnitt beschriebene Funktionen erscheinen nur, wenn sie für dein Haus/Gerät aktiv sind: Sie hängen von den im Web-Teil aktivierten Plugins, von der Rolle deines Kontos und vom Gerätetyp (Smartphone oder Tablet) ab. Wenn ein Eintrag nicht vorhanden ist, bedeutet das in der Regel, dass diese Funktion für dich nicht aktiv ist.
:::

## Ein Gerät, eine Rolle

| Gerät | Typische Rolle | Was es zusätzlich kann |
|---|---|---|
| **Smartphone** | Aus der Ferne steuern und Warnungen erhalten | Bewegungsbenachrichtigungen mit Foto, Automatisierungs- und Akkuwarnungen, Android-Auto-Autorisierung, falls aktiv |
| **Tablet im Haus** | Wandpanel und lokales „Gehirn“ | Bildschirmschoner mit Uhr und Wetter, Brücke für die Kameras zum Web, lokale Bildanalyse, Steuerung des Aufladens des Akkus über eine intelligente Steckdose |

Die technischen Einstellungen erscheinen nur dort, wo sie sinnvoll sind: Zum Beispiel gibt es die Registerkarte für den Tablet-Akku auf dem Smartphone nicht, und die Kamera-Abschnitte erscheinen nur auf dem für die lokale KI aktivierten Gerät.

## Die Produktphilosophie

- **Sicherheit in Schichten.** Die Verbindung zum Haus wird mit einem Fingerabdruck überprüft, der mit dem vom Administrator bereitgestellten abzugleichen ist; die Google-Anmeldung erfolgt im externen Browser; die Haus-PIN wird vom Haus selbst überprüft; die Biometrie ist optional und gilt nur auf diesem Gerät. Die speziellen Autorisierungen (Android Auto, Kamera-Brücke, Steckdose für den Akku) sind begrenzt und widerrufbar.
- **Privatsphäre im Haus.** Die Zugangsdaten der Kameras bleiben geschützt auf dem Gerät; die Bilder verlassen das Haus nur, wenn ein autorisierter Browser sie anfordert, oder als Vorschau einer Benachrichtigung. Die lokale KI verarbeitet die Bilder auf dem Tablet. Die automatische Android-Sicherung der App-Daten ist deaktiviert.
- **Keine Überraschungen.** Jeder Abschnitt der Einstellungen hat ein Informationssymbol, das in einfacher Sprache erklärt, was er tut. Heikle Vorgänge verlangen eine Bestätigung und erklären die Folgen, bevor sie ausgeführt werden.
- **Ehrlicher Status.** Wenn das Netzwerk fehlt oder das Haus nicht antwortet, sagt die App das klar und blockiert die Befehle, statt so zu tun, als würde alles funktionieren.
- **Hardware unter Kontrolle.** Wenn du das Haus/den Server wechselst, werden die Hardware-Autorisierungen nicht stillschweigend übertragen: Sie müssen ausdrücklich erneut bestätigt werden.

Home Control ist weder eine zertifizierte Alarmanlage noch ein Notfallsystem: Es ist eine Hilfe, um das Haus zu sehen und zu steuern, die immer mit manuellem Zugang und unabhängigen physischen Maßnahmen zu ergänzen ist.

## Was du brauchst

| Voraussetzung | Warum |
|---|---|
| Installations-ID und sichere Adresse (HTTPS) des Hauses | Werden vom Administrator/Installateur bereitgestellt und für die erste Verbindung benötigt |
| Für dieses Haus autorisiertes Google-Konto | Es ist die Identität, mit der du dich im Dashboard anmeldest |
| 6-stellige Haus-PIN | Zweite Schutzebene, auf der Web-Seite konfiguriert |
| Netzwerkverbindung (WLAN des Hauses oder mobile Daten) | Um das Dashboard zu erreichen und Benachrichtigungen zu erhalten |
| Tablet im Haus (optional) | Für Wandpanel, Kamera-Brücke, lokale KI und gesteuertes Aufladen |

## Sprachen

Die Oberfläche ist auf **Italienisch, Englisch, Französisch, Spanisch und Deutsch** verfügbar. Die Sprache folgt, wenn verfügbar, der Einstellung deines Kontos/Dashboards, andernfalls der des Systems; wenn die Systemsprache nicht zu den unterstützten gehört, verwendet die App Italienisch. Auch die Benachrichtigungen und — falls aktiv — Android Auto folgen der gewählten Sprache. Einige kleinere Fenster sind möglicherweise noch nicht in alle Sprachen übersetzt.

## Wo du beginnen kannst

1. [Erster Start und Verbindung zum Haus](./primo-avvio.md)
2. [Tägliche Nutzung](./uso-quotidiano.md)
3. [Einstellungen](./impostazioni.md)
