---
title: "Allgemeine Einstellungen"
description: "Navigation der Einstellungen, Design, Sprache, Berechtigungen, Benachrichtigungen, Uhrzeit und Wetter, PIN und Sperre bei Inaktivität."
sidebar_position: 1
---

# Allgemeine Einstellungen

Die Einstellungen dienen dazu, das Haus und den eigenen Zugang anzupassen. Der **Eigentümer** sieht die vollständige Konfiguration des Hauses. Der **berechtigte Installateur** sieht nur den freigegebenen technischen Teil. Der **eingeladene Benutzer** betritt die vollständigen Einstellungen nicht: Er kann nur seine persönlichen Vorlieben ändern, wie Design, Sprache und Benachrichtigungen.

:::caution
Das Ändern einer Einstellung des Hauses kann alle Benutzer dieses Hauses betreffen. Die persönlichen Vorlieben dagegen betreffen nur das eigene Konto oder Gerät.
:::

## Sich in den Einstellungen bewegen

Tippe auf das Zahnradsymbol, um die Einstellungen zu öffnen. In den Einstellungen findest du **← Zurück zum Dashboard**, um zum Hauptbildschirm zurückzukehren. Das Menü kann mit der entsprechenden Schaltfläche komprimiert werden; auf dem Smartphone scrollt es horizontal.

| Gruppe | Einträge | Wozu es dient |
| --- | --- | --- |
| Allgemein | Allgemein, Plugins, Gerätezuordnungen, Dashboard-Bereiche, Unterbenutzer, 2D-Karte | Haus, Geräte, Personen und Karte organisieren. Unterbenutzer ist dem Eigentümer vorbehalten. |
| Erweitert | Erweitert, AI, Bewegungen, Automatisierungen | Sicherheit des Zugangs, AI-Assistent, Bewegungsverlauf und geplante Kontrollen. |
| Dienste | Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox, Levoit / VeSync | Die verbundenen Hersteller konfigurieren. Es erscheinen nur die aktivierten Dienste. |
| Konto | Support, Dokumentation, Logout / Abmelden | Hilfe erbitten, die Anleitungen lesen und sich abmelden. |

Jeder Bereich hat Titel und Beschreibung. Wo vorhanden, öffnet die Schaltfläche **ⓘ** eine Erklärung; **Schließen** schließt sie, ohne etwas zu ändern.

## Registerkarte Allgemein

Der Bereich Allgemein ist in vier interne Registerkarten unterteilt: **Grundeinstellungen**, **Berechtigungen**, **Benachrichtigungen**, **Uhrzeit und Wetter**.

### Grundeinstellungen

| Bedienelement | Wirkung |
| --- | --- |
| Konto | Zeigt die verifizierte E-Mail-Adresse, mit der du dich angemeldet hast. Dient dazu zu kontrollieren, ob du das richtige Konto verwendest. |
| **Abmelden** | Schließt den Zugang auf diesem Gerät. |
| **Name des Hauses** (maximal 50 Zeichen) | Name, an dem du das Haus erkennst. Ändert weder Geräte noch Berechtigungen. |
| **Name des Dashboards** (maximal 50 Zeichen) | Name, der im Hauptbildschirm gezeigt wird. |
| **Automatische Aktualisierung** (0–1440 Minuten, Standard 60) | Alle wie viele Minuten sich die Seite von selbst neu lädt. **0** deaktiviert die automatische Aktualisierung. Ein niedriger Wert aktualisiert häufiger, kann aber unterbrechen, was du gerade ansiehst. |
| **Speichern** | Wendet Name des Hauses, Name des Dashboards und automatische Aktualisierung an. |
| Design: **Dunkel** | Dunkles Aussehen immer aktiv. |
| Design: **Hell** | Helles Aussehen immer aktiv. |
| Design: **Automatisch** | Folgt dem auf dem Gerät gewählten Aussehen. |
| Design: **Tag-Nacht** | Folgt Sonnenaufgang und Sonnenuntergang des eingestellten Wetterorts. |
| **Sprache** | Wähle zwischen Italiano, English, Français, Español und Deutsch. |
| **Sprache speichern** | Wendet die gewählte Sprache auf deine Oberfläche an. |
| Schalter für Marketingkommunikation, wenn vorhanden | Aktiviert oder deaktiviert die optionalen Kommunikationen. Betrifft nicht die Sicherheitsbenachrichtigungen des Hauses. |
| **Anwenden** (Information) | Speichert die Auswahl zu den optionalen Kommunikationen. |

Wenn mehrere Häuser oder geteilte Häuser aktiv sind, kann in dieser Registerkarte die Liste der Häuser mit deiner Rolle und den Schaltflächen für Konfiguration, Mitglieder und Teilen erscheinen. Siehe [Benutzer und Freigaben](./utenti-e-condivisioni.md).

### Berechtigungen

Hier kontrollierst du, welche Geräte für dein Konto berechtigt bleiben können. Es ist eine wichtige Registerkarte, wenn du das Telefon gewechselt oder einen Computer verwendet hast, der nicht deiner ist.

| Bedienelement | Wirkung |
| --- | --- |
| Liste der berechtigten Geräte | Zeigt Name und letzten Zugang jedes erkannten Geräts. |
| **Widerrufen** bei einem Gerät | Nimmt diesem Gerät die Berechtigung: Es muss erneut berechtigt werden. |
| **Name des Geräts** (maximal 80 Zeichen) | Erkennbarer Name für das Gerät, das du verwendest, zum Beispiel «Persönliches Telefon». |
| **Umbenennen** | Speichert den neuen Namen des aktuellen Geräts. |
| **Alle widerrufen** (frühere Zugänge) | Schließt die älteren Zugänge, die im eigenen Bereich aufgelistet sind. |
| Feld Bestätigungs-PIN | Für sensible Aktionen erforderlich: Bestätigt, dass du es bist, der die Änderung verlangt. |
| **Aktualisieren** | Liest die Liste der Berechtigungen erneut. |
| **Alle Zugänge widerrufen** | Nimmt allen Geräten die Berechtigung. Verwende es, wenn du einen Zugang vermutest, der nicht deiner ist; melde dich danach nur von vertrauenswürdigen Geräten wieder an. |
| Status der Autoberechtigung und **Widerrufen**, wenn vorhanden | Zeigt, ob der Zugang vom Auto aktiv oder abgelaufen ist, und erlaubt, ihn mit Bestätigung zu widerrufen. Der Zugang vom Auto ist in Vorbereitung und darf nicht in jeder Installation als verfügbar gelten. |

### Benachrichtigungen

Die Benachrichtigungen sind persönlich: Jeder Benutzer wählt seine eigenen Kategorien und berechtigt sein eigenes Telefon.

| Bedienelement | Wirkung |
| --- | --- |
| Schalter **Alle** | Aktiviert oder deaktiviert die verfügbaren Kategorien zusammen. Der Zähler zeigt, wie viele von der Gesamtzahl aktiv sind. |
| **Personen** | Hinweise für als Person klassifizierte Bewegungen. |
| **Fahrzeuge** | Hinweise für Fahrzeuge. |
| **Fahrräder** | Hinweise für Fahrräder. |
| **Tiere** | Hinweise für Tiere. |
| **Automatisierungen** | Ergebnisse der geplanten Kontrollen an Toren und Schwingtoren. |
| **Batterie** | Hinweise zur Batterie des Tablets zu Hause. |
| **Aktualisierungen** | Hinweise zu Aktualisierungen, wenn verfügbar. |
| **Erneut versuchen** | Lädt die Vorlieben erneut, wenn das Laden fehlgeschlagen ist. |
| **Benachrichtigungen aktivieren** | Berechtigt Push-Benachrichtigungen auf diesem Gerät. Das Telefon kann eine weitere Bestätigung verlangen. |
| **Deaktivieren** | Hört auf, Push-Benachrichtigungen an dieses Gerät zu senden. Der Verlauf bleibt einsehbar. |
| **Test senden** | Sendet eine Testbenachrichtigung, um zu überprüfen, ob sie ankommt. |
| **Test** bei einem registrierten Gerät | Sendet den Test nur an dieses Gerät. |
| **Widerrufen** bei einem registrierten Gerät | Dieses Gerät wird keine Push-Benachrichtigungen mehr erhalten. |

Die Zustellung ist nicht in Echtzeit garantiert: Netzwerk, Energiesparen und Berechtigungen des Telefons können sie verzögern. Die Benachrichtigungen ersetzen keinen Alarm.

### Uhrzeit und Wetter

| Bedienelement | Wirkung |
| --- | --- |
| **Zeitzone** | Zeitzone, die für Uhrzeit und Zeiten des Hauses verwendet wird. Lass die vorgeschlagene, wenn das Haus in Italien ist. |
| **Uhrzeitformat: 24 Stunden / 12 Stunden** | Wählt, wie die Uhrzeit in der Registerkarte Uhr & Wetter gezeigt wird. |
| **Wetterort** (maximal 75 Zeichen) | Stadt oder Ort, für den das Wetter gezeigt werden soll. Ohne Ort bleibt das Wetter nicht konfiguriert. |
| **Wetterquelle** | Wählt zwischen den beiden vorgeschlagenen Quellen: aktuelle Bedingungen oder Vorhersagen, gemäß der gezeigten Bezeichnung. |
| Kachel **Klimasensor** | Zeigt den zugeordneten Temperatur- und Feuchtigkeitssensor oder gibt an, dass es keinen gibt. Der Sensor wird aus dem Bereich Shelly zugeordnet. |
| **Speichern** | Wendet Zeitzone, Uhrzeitformat, Ort und Wetterquelle an. |
| **Test** | Überprüft den Ort und zeigt die erkannte Temperatur, so kontrollierst du, ob du den richtigen Ort geschrieben hast. |

Wenn ein Klimasensor im Haus zugeordnet ist, ersetzen die echten Temperatur- und Feuchtigkeitswerte des Sensors die externen Daten; die Wetterbedingung bleibt die der gewählten Quelle. Das externe Wetter ist eine Schätzung für den Ort, keine Messung im Haus.

## PIN und Sperre bei Inaktivität {#pin-lock}

Nach dem Zugang mit dem Google-Konto ist das Haus durch eine **6-stellige PIN** geschützt. Beim ersten Mal erstellst du sie und bestätigst sie; danach gibst du sie zum Entsperren ein. Wer eine kürzere PIN hatte, wird angeleitet, sie durch eine 6-stellige zu ersetzen.

| Bedienelement | Wirkung |
| --- | --- |
| Ziffernblock 0–9 | Gibt die Ziffern der PIN auf dem Bildschirm ein. |
| Löschen / Rücktaste | Korrigiert die zuletzt eingegebene Ziffer. |
| PIN zeigen/verbergen | Zeigt oder verbirgt die Ziffern, während du sie tippst. Verwende es nur, wenn niemand auf den Bildschirm schaut. |
| Schalter **Automatische Sperre bei Inaktivität** | Wenn aktiv, sperrt sich das Dashboard nach der gewählten Zeit und verlangt erneut die PIN. |
| **Sekunden der Inaktivität** (15–86400) | Zeit ohne Aktivität vor der Sperre. Niedrige Werte schützen mehr, verlangen die PIN aber häufiger. |
| Schalter **Entsperren beim erneuten Öffnen** | Merkt sich das Gerät beim erneuten Öffnen. Erfordert eine Bestätigung mit PIN, um ihn zu aktivieren, und ist nicht mit der Sperre bei Inaktivität kompatibel. Aktiviere ihn nur auf persönlichen Geräten. |
| **Speichern** | Wendet die Auswahl zur Sperre an. |
| **PIN ändern**: aktuelle PIN, neue PIN, Bestätigung | Ersetzt die PIN. Alle Felder sind 6-stellig. |
| **PIN ändern** | Bestätigt die Änderung. Ab diesem Moment gilt nur die neue PIN. |

Teile die PIN nicht außerhalb der berechtigten Personen: Sie ist ein Schlüssel des Hauses. Wenn du denkst, sie wurde verbreitet, ändere sie und kontrolliere berechtigte Geräte und eingeladene Benutzer erneut.

## Häufige Probleme

- **Ich sehe einen Menüeintrag nicht:** Es kann von der Rolle, einem nicht aktiven Plugin oder einer in dieser Installation nicht aktivierten Funktion abhängen.
- **Die Benachrichtigungen kommen nicht an:** Kontrolliere Kategorieschalter, Push-Berechtigung auf diesem Gerät, Benachrichtigungsberechtigungen des Telefons und probiere es mit **Test senden**.
- **Das Wetter ist leer:** Stelle den Ort ein, drücke **Test**, dann **Speichern**.
- **Das Dashboard sperrt sich zu oft:** Erhöhe die Sekunden der Inaktivität, ohne den Schutz auf geteilten Geräten zu deaktivieren.
