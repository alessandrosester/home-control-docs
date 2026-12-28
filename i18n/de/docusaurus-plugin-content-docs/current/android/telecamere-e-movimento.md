---
title: "Kameras und Bewegung"
description: "Verbindung der Kameras zu Hause und aus der Ferne, Bewegungsbenachrichtigungen pro Kanal, Ausschlussbereich, Verlauf, Bewohner, Aufzeichnungen und Brücke für das Web."
sidebar_position: 5
---

# Kameras und Bewegung

Dieser Teil betrifft das für die lokale KI aktivierte Gerät (in der Regel das Tablet im Haus), wenn das Kamera-Plugin für dein Haus aktiv ist. Die Registerkarte heißt **Dahua**; ohne dieses Plugin bleibt nur der Abschnitt der Brücke für die lokale KI (Registerkarte **Bridge AI**). Die Zugangsdaten der Kameras bleiben geschützt auf dem Gerät und werden während der Tests nicht an die Website gesendet.

## Verbindung zum Rekorder

Zu Hause verwendet die App sofort die lokale Verbindung; außer Haus übernimmt, falls aktiv, die Remote-Verbindung, andernfalls ist das WLAN des Hauses oder ein VPN nötig.

| Steuerelement | Werte (Standard) | Wirkung |
|---|---|---|
| **Adresse des Rekorders (DVR)** | Wird vom Installateur bereitgestellt | Lokale Adresse des Kamera-Rekorders. |
| **HTTP-Port** | 1–65535 (80) | Port der lokalen Verbindung. |
| **DVR-Nutzer** | Standardmäßig „admin“ | Nutzer des Rekorders; besser ein dedizierter Nutzer nur zum Ansehen. |
| **DVR-Passwort** | Maskiertes Feld | Geschützt auf dem Gerät gespeichert. Wenn du das Passwort am Rekorder änderst, aktualisiere es auch hier. |
| **Zu diagnostizierende aktive Kanäle** (z. B. 1,2,3,4,5) | Wird vom Web-Dashboard synchronisiert | Liste der aktiven Kamerakanäle, hier korrigierbar. |
| Schaltfläche **«Kameras konfigurieren»** | — | Öffnet die Konfiguration der Bewegungsbenachrichtigungen pro Kanal (unten). |
| Schaltfläche **«Intervall und Berichte»** | — | Öffnet das Standardintervall zwischen Warnungen und die Störungsberichte (unten). |
| Schaltfläche **«DVR testen · Kanal 1»** | — | Direkte Prüfung von Adresse, Port, Authentifizierung und Bild von Kanal 1; das Ergebnis zeigt die Bildgröße oder die Abhilfen. Speichert nichts und sendet das Passwort nicht an die Website. |
| ☑ **Remote-Verbindung (P2P) aktivieren, wenn der Rekorder im lokalen Netzwerk nicht erreichbar ist** | Standardmäßig aus | Erreicht den Rekorder außer Haus (mobiles Netzwerk oder anderes WLAN) über seinen Remote-Dienst, mit denselben Zugangsdaten und ohne Ports am Router zu öffnen. Der Rekorder muss in seinem Dienst online sein; die erste Verbindung außer Haus kann einige Sekunden dauern. |
| **Seriennummer (SN) des DVR** | — | Für die Remote-Verbindung nötig. |
| Schaltfläche **«Remote-Verbindung testen»** | — | Testet die Remote-Verbindung auch von zu Hause aus, mit echtem Bild von Kanal 1. Kann lange Wartezeiten erfordern; das Ergebnis ist in einfacher Sprache formuliert. |

Weitere Tests und detaillierte Diagnosen (Stabilität der Remote-Verbindung, Prüfung aller Kanäle, Status der lokalen Streams) sind dem Support/Installateur im Entwicklermodus vorbehalten.

:::warning
Erfasse nur dein Eigentum, informiere Familienmitglieder und Gäste, schütze die Zugangsdaten des Rekorders wie die des Hauses und verwende die Ausschlussbereiche für Straßen und das Eigentum der Nachbarn.
:::

## Bewegungsbenachrichtigungen pro Kamera

Über die Schaltfläche **«Kameras konfigurieren»** öffnet sich die Liste **«Bewegungsbenachrichtigungen»** mit den Kanälen (Kameraname oder „Kanal N“). Tippe auf einen Kanal, um sein Fenster zu öffnen:

| Steuerelement | Standard | Wirkung |
|---|---|---|
| **Kameraname** | Leer | In Benachrichtigungen und im Verlauf angezeigter Name (z. B. „Eingang“). |
| ☑ **Personen** | Aus | Warnt, wenn eine Person erkannt wird. |
| ☑ **Fahrzeuge** | Aus | Warnt bei Fahrzeugen. |
| ☑ **Fahrräder** | Folgt Personen/Fahrzeugen, bis du sie einstellst | Warnt bei Fahrrädern. |
| ☑ **Tiere** | Aus | Warnt bei Tieren. |
| Schaltfläche **«Roter Ausschlussbereich»** | — | Öffnet den Editor der zu ignorierenden Zone (unten). Erfordert eine gewählte lokale KI-Engine und ein aktives Modell auf dem Tablet; andernfalls erscheint ein erklärender Hinweis. |
| **Sperre neuer Bewegungen auf dem Kanal (Sekunden)** | 60 (0–3600) | Mindestintervall zwischen einer Warnung und der nächsten auf demselben Kanal, um keine Benachrichtigungssalven zu erhalten. |

In internen Testversionen sind die Schwellen des lokalen Detektors für Tag und Nacht getrennt einstellbar (Standard jeweils **70 %**) und bleiben unabhängig von den Cloud-Schwellen. Der echte Beginn und das echte Ende der Bewegung sind vom Intervall zwischen Benachrichtigungen zu unterscheiden: Die Wartezeit zwischen einer Warnung und der nächsten löscht das Ereignis nicht, das im Verlauf bleibt.
| ☑ **Immer** (Benachrichtigungszeiten) | Ein | Warnungen zu jeder Uhrzeit. Wenn du es deaktivierst, erscheinen die Zeiten des Zeitfensters. |
| **Von / Bis** (Zeitauswahl) | 22:00–07:00 | Zeitfenster, in dem die Warnungen erlaubt sind; die beiden Zeiten müssen verschieden sein. |
| ☑ **Außerhalb des Zeitfensters senden, wenn die Alarmanlage scharf geschaltet ist** | Aus | Ausnahme: Bei scharf geschalteter Alarmanlage werden die Warnungen auch außerhalb des Zeitfensters gesendet. |
| **Abbrechen / Speichern** | — | „Speichern“ wendet die Änderungen nur auf diesen Kanal an. |

Das Fenster **«Intervall und Berichte»** gilt für alle Kameras:

| Steuerelement | Werte (Standard) | Wirkung |
|---|---|---|
| **Standardintervall pro Kamera (Sekunden)** | 0–3600 (60) | Für die Kanäle vorgeschlagenes Intervall zwischen Warnungen. |
| ☑ **E-Mail-Bericht senden, wenn eine Störung auftritt** | — | Sendet im Störungsfall einen Bericht an den im Web konfigurierten Empfänger. |
| **Abbrechen / Speichern** | — | Wendet die globalen Änderungen an oder verwirft sie. |

Die Empfänger der Warnungen verwaltet das Konto auf der Web-Seite: Hier wird kein Smartphone ausgewählt.

### Roter Ausschlussbereich

Zeigt die Vorschau der Kamera. Tippe **vier Eckpunkte in Reihenfolge** entlang des Umrisses der auszuschließenden Zone an (zum Beispiel die Straße, ein sich bewegendes Tor, ein geparktes Fahrzeug).

| Schaltfläche | Wirkung |
|---|---|
| **«Neu zeichnen»** | Löscht die Eckpunkte, um von vorne zu beginnen. |
| **Abbrechen** | Schließt, ohne zu speichern. |
| **Speichern** | Speichert die Zone: Subjekte, die sich vollständig im roten Bereich befinden, erzeugen keine Warnungen. |

## Bewegungsverlauf

Die Liste **«Bewegungsverlauf»** zeigt die Ereignisse mit Kameraname und Uhrzeit („Kein Ereignis aufgezeichnet“, wenn leer).

| Schaltfläche | Wirkung |
|---|---|
| **«Frühere Ereignisse»** / **«Neuere»** | Blättern die Liste in der Zeit. |
| **«Schließen»** | Schließt den Verlauf. |

Die Detailansicht eines Ereignisses (Titel = Kameraname) zeigt Beschreibung, **Status der Benachrichtigung** (veröffentlicht, angenommen, wird gesendet, außerhalb des Zeitfensters, Intervall aktiv, Kategorie deaktiviert, kein Empfänger; Foto angehängt, fehlend oder nicht bestätigt), Analyse- und Zustellzeiten, eine eventuelle Bestätigung des lokalen Detektors und die Bilder **«Personenausschnitt»** und **«Vollbild»** mit den Aufnahmezeiten.

Mit **«Einbeziehen»** und **«Ausschließen»** bringst du dem System bei, nützliche von unnötigen Warnungen zu unterscheiden:

| Aktion | Gründe im Dropdown-Menü | Wirkung |
|---|---|---|
| **«Einbeziehen»** | Korrekte Warnung · Zu meldende Person · Zu meldendes Fahrzeug · Person mit Paket · Kurier mit Transporter · Gäste · Briefträger · Techniker | Bestätigt, dass das Ereignis zu melden war. |
| **«Ausschließen»** | Auszuschließende Warnung · Keine Person oder kein Fahrzeug · Foto zu dunkel oder unsicher · Bewegung des Tors · Geparktes Fahrzeug · Person aus dem Haus | Meldet eine falsche Warnung. |

In beiden Fällen kannst du einen **optionalen Grund** in freiem Text hinzufügen, dann **Abbrechen** oder **Speichern** („Korrektur gespeichert“). **«Schließen»** kehrt zur Liste zurück.

## Bewohner auf dem Tablet

Falls für dein Haus/Gerät vorhanden, hilft das Fenster **«Bewohner auf dem Tablet»** dabei, die Personen aus dem Haus zu erkennen und unnötige Warnungen zu verringern (Grund „Person aus dem Haus“ im Verlauf).

| Steuerelement | Wirkung |
|---|---|
| Liste der Profile (Name · Anzahl der Beispielfotos) | Tippe auf ein Profil, um es zu öffnen. |
| **«Bewohner erstellen»** | Fragt den **Namen des Bewohners** ab (Abbrechen/Speichern). |
| **«Foto hinzufügen»** | Fügt Fotos über die Android-Auswahl hinzu. Es sind mindestens **drei scharfe und unterschiedliche Fotos** pro Profil nötig. |
| **«Löschen»** | Entfernt Profil und bestätigte Fotos vom Tablet, nach Bestätigung. |
| **«Exportieren»** | Speichert eine Datei mit Namen und bestätigten Fotos am mit **«Datei auswählen»** gewählten Ziel. |
| **«Importieren»** | Liest eine von dir gewählte Datei und meldet, wie viele Beispielfotos importiert wurden. |
| **«Schließen»** | Schließt das Fenster. |

:::warning
Verwende die Fotos der Bewohner nur mit dem Einverständnis der Betroffenen. Die exportierte Datei enthält Namen und Fotos: Bewahre sie wie ein Ausweisdokument auf. Die Fotos bleiben auf dem Tablet; der Export erfolgt nur, wenn du ihn verlangst.
:::

## Aufzeichnungen

Das Fenster **«DVR-Aufzeichnung»** pro Kanal ruft die Aufzeichnung vom Rekorder oder aus dem Speicher ab und spielt sie im Videobereich ab. Die Zustände werden klar angegeben: wird abgespielt, abgeschlossen, nicht unterstützt oder nicht verfügbar mit den Abhilfen (Verbindung, Uhrzeit, Aufzeichnung überschrieben).

| Schaltfläche | Wirkung |
|---|---|
| **«Video herunterladen»** | Speichert das Video im Ordner Download/Home Control des Geräts. Wenn das Originalformat nicht umwandelbar ist, wird das Original heruntergeladen. |
| **«MP4 teilen»** | Bereitet das Video vor und öffnet das Teilen unter Android. |
| **«Schließen»** | Schließt das Fenster. |

## Kamera-Brücke für das Web

Das Tablet im Haus kann als **Brücke** dienen: Es bleibt im WLAN des Hauses und stellt die Bilder der Kameras dem Web-Dashboard bereit, wenn du außer Haus bist, ohne Ports am Router zu öffnen. Es werden aktualisierte Einzelbilder gesendet (kein kontinuierliches Video) und nur, solange ein autorisierter Browser mit Google-Anmeldung und PIN sie anfordert.

| Steuerelement | Wirkung |
|---|---|
| ☑ **Dieses Gerät als Kamera-Brücke für Home Control Web aktivieren** | Aktiviert die Brücke (ohne Kamera-Plugin spricht die Beschriftung von einer gemeinsamen Brücke für Home Control und lokale KI). |
| Status und **zugeordnetes Web-Konto** | Zeigt, ob die Brücke verbunden ist (mit den angeforderten Kanälen), auf einen Browser wartet, mit dem Grund offline ist, widerrufen wurde oder auf einem Kanal einen Fehler hat; und welchem Konto sie zugeordnet ist oder „nicht zugeordnet“. |
| Schaltfläche **«Camera Bridge erneut meinem Google-Konto zuordnen»** | Beim Drücken von „Speichern“ ordnet sich das Tablet mit der in der App aktiven Google-Anmeldung und PIN erneut zu. |

Bei der ersten Aktivierung ordnet sich die Brücke dem in der App geöffneten Web-Konto zu: Speichere zuerst eine eventuelle neue Adresse des Dashboards, dann aktiviere die Brücke. Wenn das Haus übertragen oder geteilt wurde (falls für dein Haus aktiv), verlangt die vom Web geführte Zuordnung Adresse, Port und Zugangsdaten des Rekorders, mit eventueller Seriennummer für die Remote-Ersatzverbindung; die Zugangsdaten bleiben nur für diese Zuordnung geschützt.
