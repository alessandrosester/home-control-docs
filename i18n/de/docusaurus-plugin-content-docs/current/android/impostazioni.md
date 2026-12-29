---
title: "Einstellungen der App"
description: "Struktur der Android-Einstellungen mit drei Registerkarten und vollständige Registerkarte Allgemein — Projekt-ID, lokale KI, Biometrie, Bildschirm, Speicher und Diagnose."
sidebar_position: 4
---

# Einstellungen der App

Sie werden mit dem **langen Drücken der Taste Lautstärke +** vom Dashboard aus geöffnet (gegebenenfalls mit vorheriger Entsperrung, wenn der geschützte Bildschirmschoner aktiv ist).

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

Das Dashboard zeigt freigegebene Plugins mit verfügbaren Geräten oder Funktionen. Prüfen Sie bei leerem Dashboard Ihr Konto und bitten Sie den Eigentümer, die Plugins zu prüfen. Sprache, Design und Benachrichtigungen können Sie selbst anpassen. Der Eigentümer verwaltet die Hauskonfiguration.

In den App-Einstellungen können Sie die biometrische Entsperrung für dieses Konto, Haus und Gerät aktivieren. Android akzeptiert die auf dem Gerät hinterlegten biometrischen Merkmale. Verwenden Sie bei gemeinsam genutzten Telefonen die PIN, wenn andere Personen Fingerabdrücke hinterlegt haben. Nach Änderungen an PIN oder Fingerabdrücken kann eine erneute Aktivierung erforderlich sein.

## Eigentümer

Die obere Leiste ist fest: Sie zeigt den Namen der App mit der installierten Version und zwei Schaltflächen.

| Schaltfläche | Wirkung |
|---|---|
| **«Schließen»** | Beendet, **ohne** die ausstehenden Änderungen zu **speichern**. |
| **«Speichern»** | Prüft und wendet alles an; oben erscheint das Ergebnis (✓ alles in Ordnung, ⚠ etwas zu korrigieren). |

Jeder Abschnitt hat ein **Informationssymbol**, das die Erklärung in einfacher Sprache öffnet. Der Zugang zu den technischen Einstellungen kann durch die Rolle deines Kontos eingeschränkt sein: Um bereits zugeordnete Hardware zu ändern, sind eine aktive Google-Anmeldung und eine entsperrte PIN nötig.

## Die drei Registerkarten

| Registerkarte | Wann sie erscheint | Inhalt |
|---|---|---|
| **Allgemein** | Immer | Projekt-ID, lokale KI, Speicher, Diagnose, Sicherheit/Biometrie, Bildschirm, Android Auto (falls aktiv). |
| **Shelly** | Nur auf dem Tablet (nicht auf dem Smartphone) und mit aktivem Steckdosen-Plugin | Optimierung des Aufladens des Akkus, Warnung bei niedrigem Akku, Verlauf. Siehe [Tablet und Akku](./tablet-e-batteria.md). |
| **Dahua** (oder **Bridge AI**, wenn das Kamera-Plugin nicht aktiv ist) | Nur, wenn das Gerät für die lokale KI aktiviert ist | Kameras, Bewegungsbenachrichtigungen, Kamera-Brücke. Siehe [Kameras und Bewegung](./telecamere-e-movimento.md). |

Wenn eine Registerkarte fehlt, ist die entsprechende Funktion für dein Haus/Gerät nicht aktiv.

## Registerkarte Allgemein

### Projekt-ID

| Steuerelement | Wirkung |
|---|---|
| **Projekt-ID** | Kennnummer des Hauses, auswählbar und kopierbar. Nur nach Google-Anmeldung und PIN-Entsperrung sichtbar (andernfalls erscheint „Melde dich an und entsperre das Dashboard, um die ID anzuzeigen“). Nützlich, um sie dem Support mitzuteilen. |
| Schaltfläche **«Mit ID verbinden»** | Erscheint nur bei bestehenden, noch nicht geprüften Installationen: Prüft die Identität des aktuellen Hauses mit Abgleich des Fingerabdrucks (siehe [Erster Start](./primo-avvio.md)), ohne Hardware oder lokale Daten zurückzusetzen. |

### Lokale KI (Einstieg)

Nur auf geeigneten Geräten sichtbar.

| Steuerelement | Wirkung |
|---|---|
| Schaltfläche **«Für lokale KI aktiviertes Gerät»** (mit Gerätename) | Öffnet die Einzelauswahl: **«Kein Gerät»** oder **dieses Gerät**. Dieses Gerät zu aktivieren macht es zum KI-Tablet des Hauses und lässt die Registerkarte Kameras/Brücke und die Schaltfläche für die Modelle erscheinen; es zu deaktivieren blendet sie aus. |
| Schaltfläche **«Kompatible Modelle und Automatisierungen»** | Öffnet die Verwaltung der lokalen KI-Modelle (siehe [Lokaler Assistent](./assistente-locale.md)). |

### Sicherheit — biometrische Entsperrung

Der Status steht im Klartext da: aktiv, deaktiviert oder starke Biometrie auf diesem Gerät nicht verfügbar (in diesem Fall wird die PIN verwendet).

| Schaltfläche | Wirkung |
|---|---|
| **«Biometrische Entsperrung aktivieren»** | Verlangt die 6-stellige PIN („Home Control-PIN bestätigen“, maskiertes Feld, Schaltflächen **Abbrechen**/**Weiter**), dann die biometrische Prüfung durch Android. Die Aktivierung ist sofort wirksam, unabhängig von „Speichern“. |
| **«Biometrische Entsperrung deaktivieren»** | Verlangt eine Bestätigung und erinnert daran, dass die herkömmliche PIN verfügbar bleibt. |

Die Biometrie ist optional, gilt nur auf diesem Gerät (Fingerabdruck oder andere starke Biometrie) und ersetzt die PIN nicht: Die PIN wird weiterhin vom Haus überprüft und bleibt mit „PIN verwenden“ immer als Alternative verfügbar. Wenn sich die Haus-PIN ändert, deaktiviert sich die Biometrie und muss hier erneut aktiviert werden.

### Bildschirm und Helligkeit

| Steuerelement | Werte (Standard) | Wirkung |
|---|---|---|
| **Normal (%)** | 1–100 (80) | Helligkeit während der Nutzung. |
| **Ruhe (%)** | 0–100 (20) | Helligkeit im Ruhezustand, tagsüber und nachts gleich. |
| **Deckkraft tagsüber (%)** | 0–100 (100) | Intensität von Texten, Symbolen, Wetter und Akku des Bildschirmschoners am Tag, ohne die Displayhelligkeit zu ändern. |
| **Deckkraft nachts (%)** | 0–100 (70) | Wie oben, nachts. |
| **Inaktivität vor dem Ruhezustand (Sekunden)** | 5–3600 (60) | Nach wie vielen Sekunden ohne Berührungen Ruhezustand oder Bildschirmschoner startet. |
| ☑ **Bildschirm mit Android ausschalten statt ihn abzudunkeln** | Standardmäßig aus | Überlässt das Ausschalten Android. Schließt den Bildschirmschoner mit Uhr aus. |
| ☑ **Bildschirmschoner mit Uhr und Wetter (tippen zum Entsperren)** | Standardmäßig aus | Aktiviert den in [Tägliche Nutzung](./uso-quotidiano.md) beschriebenen Bildschirmschoner. Schließt das native Ausschalten aus: Eines zu aktivieren deaktiviert das andere. |
| ☑ **Authentifizierung zum Verlassen des Bildschirmschoners verlangen (PIN oder Biometrie)** | Standardmäßig ein | Das Antippen sperrt die Sitzung und verlangt die Entsperrung. Wenn die Biometrie nicht verfügbar ist, lautet die Beschriftung „immer PIN“. |

Der Bildschirmschoner funktioniert bei geöffneter App; Android kann sie trotzdem anhalten.

### Speicherverwaltung

Zeigt, wie viel Platz die App belegt, und ermöglicht eine vorsichtige Bereinigung nur der alten temporären Dateien.

| Element | Bedeutung / Wirkung |
|---|---|
| Tabelle **Gerätespeicher** | Gesamter Android-Speicher, Größe der App, Nutzerdaten, Cache und freier Speicher. |
| **Detail der gefundenen Dateien** | Schätzung nach Kategorie: heruntergeladene KI-Modelle, geschützter Cache der KI-Engines, geschützte KI-Rückmeldungen und -Referenzen, Dashboard, Sitzungsdateien der Remote-Kameras, Konfigurationen, anderer Cache/andere Daten. Außerhalb der App gespeicherte Downloads sind nicht enthalten. |
| Status der automatischen Bereinigung | Gibt die tägliche Bereinigung und die letzte Ausführung an, mit entfernten Dateien und freigegebenem Speicher. Android kann die automatische Bereinigung verschieben. |
| Schaltfläche **«Speicher aktualisieren»** | Liest die angezeigten Werte erneut. |
| Schaltfläche **«Temporäre Dateien älter als 7 Tage bereinigen»** | Sofortige Entfernung nur der seit über 7 Tagen ungenutzten temporären Dateien. Modelle, KI-Cache, Rückmeldungen, Referenzen, Konfigurationen, Verläufe und unbekannte Dateien sind **geschützt** und werden nicht angefasst. |

### App-Diagnose (Überblick)

Der Diagnose-Abschnitt ist für den Support gedacht: App-Protokoll, zeitlich begrenzte Aufbewahrung, Versand des Protokolls per E-Mail an den im Web konfigurierten Empfänger und Löschung des Verlaufs. Die detaillierten Steuerelemente erscheinen im Entwicklermodus; die Schaltfläche **«Entwicklerzentrum»** bleibt auch bei ausgeschaltetem Modus erreichbar, wenn deine Rolle es unterstützt. Aktiviere diese Funktionen nur auf Anfrage des Supports: siehe [Berechtigungen und Diagnose](./permessi-e-diagnostica.md).

### Android Auto

Falls für dein Haus/Gerät aktiv, findest du am Ende der Registerkarte Allgemein den Abschnitt zur Autorisierung für das Auto: Auswahl der Tore/Schwingtore, Dauer und Widerruf. Er ist in [Android Auto](./android-auto.md) beschrieben.
