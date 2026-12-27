---
title: "Levoit / VeSync"
description: "Levoit-Luftreiniger über das VeSync-Konto verbinden und sie von Home Control aus steuern."
sidebar_position: 6
---

# Levoit / VeSync

## Wozu es dient

Das Plugin Levoit / VeSync zeigt und steuert die Levoit-Luftreiniger, die mit deinem VeSync-Konto verbunden sind, in der Registerkarte **Andere Geräte**: Status, Luftqualität, wenn exponiert, Lebensdauer des Filters und Hauptbefehle.

## Wer es konfiguriert

Der **Eigentümer**. Der Benutzer verwendet die Befehle im Dashboard; der eingeladene Benutzer nur die gewährten.

## Was vorher gebraucht wird

- Luftreiniger gekoppelt und in der offiziellen VeSync-App geprüft, mit deinem offiziellen Herstellerkonto.
- Zugriff auf das Konto mit direkt verwendbarer E-Mail und Passwort: Wenn du in der App nur über einen externen Anbieter eintrittst, prüfe vorher, ob du mit den Zugangsdaten des VeSync-Kontos zugreifen kannst.
- Korrekte Region des Kontos: Europa für europäische Konten, übrige Welt andernfalls.

Es werden keine Projekte auf dem Portal des Herstellers und keine zusätzlichen Schlüssel gebraucht.

## Verbindung Schritt für Schritt

1. Aktiviere das Plugin in **Einstellungen → Plugins**.
2. Gib in **Einstellungen → Levoit / VeSync** E-Mail und Passwort deines offiziellen Kontos ein.
3. Wähle **Region** und **Ländercode** übereinstimmend mit der Registrierung des Kontos.
4. Lasse das voreingestellte **Leseintervall**, außer bei besonderen Erfordernissen.
5. Drücke **Speichern**, dann **Verbindung testen**.
6. Drücke **Geräte importieren / aktualisieren** und verwende **Zuordnen** für jeden anzuzeigenden Luftreiniger.
7. Prüfe im Dashboard, in Andere Geräte. Die Luftreiniger können umbenannt und unter den Zuordnungen neu geordnet werden.

## Bedienelemente

### Konfiguration

| Bedienelement | Wirkung |
| --- | --- |
| E-Mail-Feld des Kontos | Offizielles VeSync-Konto, mit dem die Luftreiniger gekoppelt sind. |
| Passwortfeld | Leer gelassen behält es das gespeicherte, das nicht erneut gezeigt wird. |
| Menü **Region**: Europa / Übrige Welt | Muss mit der Registrierung des Kontos übereinstimmen. |
| Feld **Ländercode** (2 Buchstaben) | Land des Kontos, übereinstimmend mit der Registrierung. |
| **Leseintervall** 60–3600 Sekunden, in Schritten von 30 (voreingestellt 300) | Wie oft Home Control den Status erneut liest, während du die Registerkarte ansiehst. Kürzer bedeutet frischerer Status, aber mehr Verkehr zum Dienst des Herstellers. |
| **Speichern** | Wendet Konto, Region und Intervall an. |
| **Verbindung testen** | Prüft, ob der Zugriff auf das Konto funktioniert. |
| **Geräte importieren / aktualisieren** | Listet die Luftreiniger des Kontos mit Modell und Bereitschaft der Befehle auf. |
| **Zuordnen** auf einem Luftreiniger | Macht ihn in Andere Geräte sichtbar. Wenn bereits verbunden, ist er als solcher angezeigt. |
| **Trennen** | Nimmt die Verbindung weg; die Luftreiniger fahren mit lokalen Einstellungen und offizieller App fort. |

### Dashboard

| Bedienelement | Wirkung |
| --- | --- |
| **Einschalten/Ausschalten** | Nur mit frischem Status und Gerät online aktiv. |
| Modi **Automatisch / Nacht / Manuell** | Nur wenn das Modell sie exponiert; erfordert eingeschalteten Luftreiniger. |
| Ventilatorgeschwindigkeit **1 / 2 / 3** | Im manuellen Modus, wenn unterstützt. |
| Schalter **Display** | Schaltet das Display des Luftreinigers ein oder aus, wenn unterstützt. |
| Luftqualität | Angezeigter Bereich: Ausgezeichnet, Gut, Mittel, Schlecht oder Nicht verfügbar. Bei deaktivierten Bedienelementen ist es die letzte bekannte. |
| Balken **Lebensdauer des Filters** in % | Wie viel bis zum Austausch des Filters bleibt. |
| Zeit seit der letzten Lesung und **Aktualisieren** | Sagt, wie frisch die Lesung ist, und liest sie sofort erneut. |

## Zeiten und Schwellen

- Keine kontinuierliche Abfrage im Hintergrund: Die Lesung aktualisiert sich, während du die Registerkarte ansiehst, unter Einhaltung des konfigurierten Intervalls (**60–3600 Sekunden**, voreingestellt 300).
- Nach einem Befehl wird der Status nach etwa **2 Sekunden** erneut gelesen.

## Funktionsprüfung

1. **Verbindung testen** erfolgreich.
2. **Geräte importieren / aktualisieren** listet die erwarteten Luftreiniger auf.
3. Nach **Zuordnen** zeigt die Registerkarte Status, Luftqualität und Filter übereinstimmend mit der offiziellen App.
4. Einschalten, Modus und Geschwindigkeit reagieren und spiegeln sich in der offiziellen App wider.

## Grenzen und Offline

- Die Funktionen hängen vom Modell ab: Modi, Geschwindigkeit, Display und Luftqualität erscheinen nur, wenn sie exponiert werden.
- Die Verbindung verwendet **nicht offizielle** Schnittstellen des Dienstes des Herstellers, die der Hersteller ändern und die Kompatibilität ohne Vorwarnung unterbrechen kann.
- Bei wiederholten Fehlern bestehe nicht auf kontinuierlichen Zugriffen: Prüfe zuerst in der offiziellen App.
- Wenn der Dienst nicht erreichbar ist oder der Luftreiniger offline ist, zeigt die Registerkarte nicht aktualisierten oder nicht verfügbaren Status und deaktiviert die Befehle; der Luftreiniger fährt lokal und über die offizielle App fort.

## Sicherheit und Datenschutz

Die eingegebenen Zugangsdaten sind die vollständigen deines Kontos: Verwende ein dediziertes Passwort, gib es nur in Home Control und in der offiziellen App ein und teile es nicht mit Familienmitgliedern oder Installateuren. Wenn du ein Leck vermutest, ändere das Passwort aus der offiziellen App und aktualisiere die Verbindung.

## Häufige Probleme

- **Verbindung testen fehlgeschlagen:** Prüfe E-Mail, Passwort, Region und Ländercode; versuche den Zugriff in der offiziellen App.
- **Luftreiniger nicht importiert:** Prüfe ihn gekoppelt und online in der offiziellen App, dann drücke **Geräte importieren / aktualisieren**.
- **Befehle deaktiviert:** Status nicht frisch oder Gerät offline; drücke **Aktualisieren** und warte die Lesung ab.
- **Fehlende Funktionen:** Das Modell könnte sie nicht exponieren; vergleiche mit dem, was die offizielle App zeigt.
