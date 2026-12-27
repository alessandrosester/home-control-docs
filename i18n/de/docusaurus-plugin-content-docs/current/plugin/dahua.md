---
title: "Dahua"
description: "Dahua-Kameras im lokalen Netzwerk, Kanäle, Bewegungsereignisse und Aufzeichnungen."
sidebar_position: 4
---

# Dahua

## Wozu es dient

Das Dahua-Plugin zeigt im Dashboard die Kameras, die mit dem Dahua-Rekorder des Heimnetzwerks verbunden sind, erlaubt es, einen Kanal zu vergrößern, sammelt die Bewegungsereignisse mit Foto und Klassifizierung (Person, Fahrzeug, Fahrrad, Tier) und lässt, wenn der Zugangsweg es unterstützt, die mit den Ereignissen verbundenen Aufzeichnungen erneut ansehen.

## Wer es konfiguriert

Der **Eigentümer** oder der **autorisierte Installateur**. Der Benutzer sieht sich die gewährten Kameras an; der eingeladene Benutzer nur die ihm zugewiesenen Kanäle.

## Was vorher gebraucht wird

- Dahua-Rekorder eingeschaltet und im Heimnetzwerk erreichbar, mit bereits konfigurierten Kameras, die in seiner Oberfläche sichtbar sind.
- Auf dem Rekorder: stabile lokale Adresse und ein **dedizierter Benutzer mit nur Ansichtsberechtigungen** auf den notwendigen Kanälen.
- Zugangsdaten des Rekorders, nicht die der mobilen App des Herstellers.
- Für den Desktop-Browser: die [Browser-Erweiterung](./estensione-browser.md) auf dem Heimcomputer.
- Um von außerhalb des Zuhauses zu sehen: das Heim-Tablet als Brücke oder ein häusliches virtuelles privates Netzwerk.

:::danger
Öffne die Ports des Rekorders nicht zum Internet. Von außerhalb des Zuhauses geht man über das Heim-Tablet oder über ein häusliches virtuelles privates Netzwerk, niemals indem man den Rekorder exponiert.
:::

## Verbindung Schritt für Schritt

Die Sichtwege ergänzen einander:

1. **Desktop-Browser im lokalen Netzwerk** mit der Browser-Erweiterung: Live-Video im Dashboard.
2. **Heim-Tablet als Brücke**: liefert Einzelbilder auf Anfrage auch von außerhalb des Zuhauses; es ist kein kontinuierlicher Strom.
3. **Android-App**: lokale Sicht und, wenn der Rekorder es unterstützt, Fernzugriff über den Dienst des Herstellers; die Kompatibilität hängt von Modell und Aktualisierungen des Rekorders ab und ist nicht garantiert.

In Home Control:

1. Aktiviere das Dahua-Plugin in **Einstellungen → Plugins**.
2. Gib in **Einstellungen → Dahua**, Registerkarte **Verbindung**, die geforderten Daten ein, um den Rekorder im lokalen Netzwerk zu erreichen, und speichere.
3. Gib in der Registerkarte **Kameras** jedem Kanal einen Namen, kreuze **Zuordnen** und **Anzeigen** für diejenigen an, die im Dashboard gesehen werden sollen.
4. Drücke **Sichtbare Kameras speichern**.
5. Kehre ins Dashboard zurück und prüfe das Videoraster; verwende bei Bedarf **Video erneut versuchen**.

## Bedienelemente

### Konfiguration

| Bedienelement | Wirkung |
| --- | --- |
| Verbindungsmodus: **Nur lokales Netzwerk** | Fest: Der Rekorder wird nur aus dem Heimnetzwerk erreicht. |
| Felder für lokale Verbindungsdaten und dedizierten Benutzer | Zeigen Home Control, wo sich der Rekorder befindet und mit welchem Benutzer nur zur Ansicht eingetreten werden soll. Das leer gelassene geschützte Feld behält den gespeicherten Wert. |
| Menü **Protokoll** | Lokale Verbindung oder sichere Verbindung mit gültigem Zertifikat, je nach Konfiguration des Rekorders. |
| **Verbindung speichern** | Wendet die Verbindungsdaten an. |
| **Trennen** | Nimmt die Verbindung in Home Control weg; löscht keine Aufzeichnungen auf dem Rekorder. |
| **Rekorder-Oberfläche öffnen** | Öffnet die lokale Oberfläche des Rekorders für Prüfungen und Konfigurationen des Herstellers. |
| **Komponente für Desktop-Browser herunterladen** | Lädt die Browser-Erweiterung für das lokale Video auf dem Heimcomputer herunter. |
| Tablet-Brücke: **Status aktualisieren** | Prüft, ob das Brücken-Tablet online ist. |
| Tablet-Brücke: **Brücke widerrufen** | Unterbricht den Fernzugriff über dieses Tablet. Eine neue Zuordnung ersetzt die vorherige. |
| Pro Kanal: **Name** (maximal 70 Zeichen) | Name der Kamera im Dashboard. |
| Pro Kanal: **Kanal** 1–32 | Nummer des Kanals auf dem Rekorder. |
| Kontrollkästchen **Zuordnen** | Verbindet diesen Kanal mit Home Control. |
| Kontrollkästchen **Anzeigen** | Macht den Kanal im Dashboard sichtbar. Nur zugeordnete und angezeigte Kanäle erscheinen. |
| **Sichtbare Kameras speichern** | Wendet Namen, Zuordnungen und Sichtbarkeit an. Die bearbeitbaren Zeilen sind 8; andere bereits zugeordnete Kanäle bleiben unverändert. |
| **Video erneut versuchen** | Kehrt ins Dashboard zurück und startet die Sicht neu. |
| **Aufzeichnungen**: Sekunden **vorher** 0–30 (voreingestellt 5) und **nachher** 5–30 (voreingestellt 15), mit **Speichern** | Wie viel Video vor und nach dem Ereignis in den verbundenen Aufzeichnungen enthalten sein soll. |

### Dashboard und Bewegungsverlauf

| Bedienelement | Wirkung |
| --- | --- |
| Schaltflächen **1**, **4**, **6** | Wie viele Kameras zusammen im Raster angezeigt werden sollen. |
| Berührung auf einer Kamera oder Vergrößerungssymbol | Bringt diesen Kanal auf das ganze Feld; erneute Berührung oder **✕** kehrt ins Raster zurück, ohne zusätzliche Ströme zu öffnen. |
| **Erweitern** | Vollbild. |
| Wechsel der Videoquelle | Wenn beide verfügbar sind, wählt er zwischen lokalem Netzwerk und über Tablet. |
| **Video erneut versuchen** | Versucht erneut, das Video nach einem Fehler zu laden. |
| Pfeile **Vorherige / Nächste** und „Gruppe X von Y“ | Blättern die Kanäle über die sichtbaren hinaus durch. |
| Bewegungsfilter: **Alles / Personen / Fahrzeuge / Fahrräder / Tiere** | Zeigen nur die Ereignisse dieser Kategorie; die Filter erscheinen nur für die aktiven Kategorien. |
| Kontrollkästchen **Nur benachrichtigte** | Nur Ereignisse, die eine Benachrichtigung erzeugt haben. |
| **Aufbewahrung des Verlaufs**: Modus (nur aktivierte Kategorien / alle Ereignisse), Tage 1–30, **Speichern** | Wie lange die Ereignisse bleiben. Die Tage zu verringern erfordert eine Bestätigung, weil es die älteren Ereignisse löscht. |
| **Detail** des Ereignisses | Foto, Kamera, Uhrzeit, erkanntes Subjekt, Ergebnis der Benachrichtigung und verbundene Aufzeichnung. |
| **Abspielen**, **Herunterladen**, **Teilen** der Aufzeichnung | Sieh dir das Video des Ereignisses erneut an, speichere oder teile es, wenn verfügbar. Die Originalformate können den Player des Herstellers erfordern. |
| **Einbeziehen / Ausschließen** mit Menü **Grund**, Notiz und **Korrektur speichern** | Lehrt Home Control, welche Ereignisse in Zukunft gemeldet oder ignoriert werden sollen; ändert nicht das ursprüngliche Ergebnis und sendet keine rückwirkenden Benachrichtigungen. |
| **Ereignis löschen** mit Bestätigung, **Schließen** | Löscht die einzelne Meldung aus dem Verlauf oder schließt das Detail. |
| **In KI-Chat fragen** | Stellt dem Assistenten eine Frage zum Foto oder zum Ereignis. |

## Zeiten und Schwellen

- Mit der Browser-Erweiterung geht man, wenn der kontinuierliche Strom nicht möglich ist, zu Einzelbildern etwa alle **3 Sekunden** über, die als solche gekennzeichnet sind.
- Blockierte Ströme werden nach etwa **12 Sekunden** unterbrochen.
- Außerhalb des lokalen Netzwerks, ohne Brücken-Tablet oder privates Netzwerk, halten die Anfragen an und die Karte zeigt „außerhalb des lokalen Netzwerks nicht verfügbar“ mit der Schaltfläche **Erneut versuchen**.
- Ereignisse werden **1–30 Tage** je nach Auswahl aufbewahrt; Aufzeichnungen mit **0–30 Sekunden vorher** und **5–30 Sekunden nachher** in Bezug auf das Ereignis.

## Funktionsprüfung

1. Im lokalen Netzwerk zeigt das Raster die zugeordneten und angezeigten Kanäle, mit korrekten Namen.
2. Vergrößere einen Kanal und kehre ohne Fehler ins Raster zurück.
3. Erzeuge eine Bewegung vor einer Kamera und prüfe, ob das Ereignis im Verlauf mit Foto und Kategorie erscheint.
4. Wenn du das Brücken-Tablet verwendest, zeigt **Status aktualisieren** es online und von außerhalb des Zuhauses kommen die Einzelbilder auf Anfrage an.

## Grenzen und Offline

- Die Anzahl gleichzeitiger Ströme ist durch den Rekorder begrenzt: Zu viele offene Kanäle können ihn sättigen.
- Die Klassifizierung der Ereignisse kann sich irren: Prüfe Foto und Ergebnis, bevor du handelst.
- Aufzeichnungen über die Brücke und Fernzugriff des Herstellers für delegierte oder übertragene Zuhause sind in Prüfung und **dürfen nicht als verfügbar angesehen werden**.
- Generische Kameras anderer Marken sind keine aktive Kompatibilität.
- Wenn der Rekorder ausgeschaltet oder außerhalb des Netzwerks ist, zeigen die Felder Warten, Fehler oder nicht verfügbar; der vorherige Verlauf bleibt einsehbar und der Rekorder zeichnet weiter gemäß seinen Einstellungen auf, wenn er eingeschaltet ist.

## Sicherheit und Datenschutz

Die Bilder des Zuhauses sind sensible Daten: Verwende einen Benutzer nur zur Ansicht, begrenze Benutzer und Berechtigungen, teile den Zugriff auf den Rekorder nicht und bewerte die Informationspflichten gegenüber aufgenommenen Familienmitgliedern, Gästen und Nachbarn. Exponiere den Rekorder nicht zum Internet.

## Häufige Probleme

- **Kanal im Dashboard abwesend:** Prüfe die Kontrollkästchen **Zuordnen** und **Anzeigen** und ob du gespeichert hast.
- **Video stillstehend oder in Einzelbildern:** langsames lokales Netzwerk oder abgelehnter Strom; verwende **Video erneut versuchen** und verringere die zusammen angezeigten Kanäle.
- **Von außerhalb des Zuhauses sieht man nichts:** Es braucht das Brücken-Tablet online oder ein häusliches privates Netzwerk; prüfe den Status der Brücke.
- **Ereignisse ohne Kategorie oder mit falscher Kategorie:** Korrigiere mit **Einbeziehen/Ausschließen** und prüfe Bildausschnitt und Beleuchtung der Kamera.
