---
title: "Diagnose"
description: "Praktische Prüfungen für Installateur und Administrator, wenn etwas offline ist oder nicht antwortet, ohne Geheimnisse offenzulegen."
sidebar_position: 4
---

# Diagnose

Home Control gibt seinen eigenen Status ehrlich an: Wenn ein Dienst unerreichbar ist oder ein Datum alt ist, kennzeichnet die Oberfläche ihn als nicht verfügbar, nicht aktualisiert oder nicht prüfbar und deaktiviert die Befehle, statt einen vermuteten Status anzuzeigen. „Befehl akzeptiert“ bedeutet nicht „Tor geschlossen“: Ohne einen physischen Sensor gibt es keine Positionsbestätigung.

Arbeite durch Ausschluss, vom Einfachsten zum Spezifischsten, und notiere Uhrzeit und Symptom, bevor du Einstellungen änderst. Es ist kein Notfallsystem: Wenn ein physisches Risiko besteht, verwende den manuellen Zugang und unabhängige Maßnahmen.

## Praktische Prüfungen

### Zugang und Netzwerk

| Symptom | Prüfungen |
|---|---|
| Bildschirm „Netzwerk nicht verfügbar“ | Prüfe WLAN oder mobile Daten des Geräts; warte auf die automatische erneute Verbindung und verwende **Erneut versuchen**. Die Befehle bleiben gesperrt, solange das Netzwerk nicht zurückkehrt, um Befehle ins Leere zu vermeiden |
| Google-Zugang wird nicht abgeschlossen | Verwende dasselbe autorisierte Konto; in der Android-App läuft die Genehmigungsanfrage nach wenigen Minuten ab, wiederhole sie daher über die Anmeldeschaltfläche im externen Browser |
| PIN abgelehnt | Melden Sie sich mit dem Google-Konto der zugelassenen Gmail-Adresse an und geben Sie die Haus-PIN ein. Fragen Sie den Eigentümer vertraulich danach. Wählen Sie bei mehreren Häusern vor der PIN-Eingabe das richtige Haus aus. |
| Haus nicht mehr sichtbar | Das Dashboard zeigt freigegebene Plugins mit verfügbaren Geräten oder Funktionen. Prüfen Sie bei leerem Dashboard Ihr Konto und bitten Sie den Eigentümer, die Plugins zu prüfen. Sprache, Design und Benachrichtigungen können Sie selbst anpassen. Der Eigentümer verwaltet die Hauskonfiguration. |
| App-Verbindung zu bestätigen | Vergleiche den von der App angezeigten Verbindungsabdruck mit dem vom Administrator bereitgestellten, bevor du bestätigst; verbinde dich niemals mit Adressen, die du von Unbekannten erhalten hast |

### Plugins und Geräte offline

| Symptom | Prüfungen |
|---|---|
| Eine gesamte Integration ist offline | Prüfe, ob der Dienst des Herstellers für das Haus aktiv ist, ob das Konto des Herstellers das richtige ist und ob seine Genehmigungen nicht abgelaufen oder widerrufen sind |
| Ein einzelnes Gerät antwortet nicht | Prüfe Stromversorgung und Netzwerk des Geräts und aktualisiere dann den Status: Wenn das Datum alt ist, muss die Oberfläche das angeben |
| Befehl akzeptiert, aber keine Bewegung | Die Rückmeldung bestätigt die Annahme, nicht die physische Position: Prüfe vor Ort, Stromversorgung und Mechanik, ohne Impulse blind zu wiederholen |
| Bereich in der Android-App abwesend | Die Bereiche folgen aktiven Plugins, Rolle und Gerätetyp: Eine Akku-Registerkarte zum Beispiel ist auf dem Tablet sinnvoll und nicht auf dem Telefon |

### Benachrichtigungen

| Symptom | Prüfungen |
|---|---|
| Keine Benachrichtigung auf dem Telefon | Prüfe die Android-Benachrichtigungsberechtigung, die für das Haus aktiven Kategorien und ob das Gerät unter den autorisierten Empfängern ist |
| Benachrichtigung mit fehlendem Foto | Im Verlauf des Ereignisses ist angegeben, ob das Foto angehängt, fehlend oder nicht bestätigt war, und warum eine Benachrichtigung nicht gesendet wurde: außerhalb des Zeitfensters, Intervall aktiv, Kategorie deaktiviert oder kein Empfänger |
| Akkuwarnungen des Tablets abwesend | Prüfe den eingestellten Schwellenwert, die Benachrichtigungsberechtigung und ob der Hintergrunddienst des Tablets von Android erlaubt ist |

Benachrichtigungen sind nicht in Echtzeit garantiert: Stütze die physische Sicherheit nicht auf sie.

### Kameras

| Symptom | Prüfungen |
|---|---|
| Kameras zu Hause sichtbar, aber nicht außerhalb | Zu Hause wird das lokale Netzwerk verwendet; außerhalb des Hauses ist das aktive Brücken-Tablet im Haus-WLAN oder die Remote-Verbindung des Rekorders erforderlich, sofern konfiguriert. Kein Port darf dem Internet ausgesetzt werden |
| Bilder stehen still oder verzögert | Außerhalb des Hauses kommen aktualisierte Einzelbilder an, während ein autorisierter Browser sie anfordert, kein kontinuierliches Video: Eine Verzögerung ist normal, eine längere Blockade ist zu melden |
| Zugang zu den Kameras abgelehnt | Die Zugangsdaten des Rekorders bleiben auf dem Gerät oder im Haus geschützt: Wenn sich das Passwort des Rekorders ändert, muss es auch dort aktualisiert werden, wo es konfiguriert ist, durch den Eigentümer oder die autorisierte Person |
| Seltsame Bewegungsereignisse | Prüfe aktive Kategorien pro Kanal, Zeitfenster, Intervall zwischen Warnungen und Ausschlussbereiche; korrigiere die Ereignisse mit Einschließen/Ausschließen, statt alles zu deaktivieren |

### Tablet, Akku und lokale künstliche Intelligenz

| Symptom | Prüfungen |
|---|---|
| Lade-Steckdose folgt den Schwellenwerten nicht | Prüfe zugeordnete Steckdose, Schwellenwerte für erneutes Einschalten und Ausschalten, Prüfintervall und Sicherheitstimer; wenn du die Funktion bei ausgeschalteter Steckdose deaktivierst und die Wiederherstellung nicht bestätigt ist, schalte sie manuell wieder ein |
| Lokale Analyse startet nicht | Prüfe, ob das Tablet das für die lokale Analyse aktivierte Gerät ist, ob ein Modell aktiv ist und ob freier Speicherplatz vorhanden ist; ohne aktives Modell zeigen einige Funktionen einen erklärenden Hinweis an |
| App langsam oder Speicherplatz voll | Prüfe den Speicherplatz des Geräts und die Bereinigung alter temporärer Dateien: Modelle, Konfigurationen und Verläufe sind geschützt und dürfen nicht von Hand gelöscht werden |

## Entwicklermodus: nur auf Anfrage des Supports

Der Entwicklermodus schaltet detaillierte Protokolle, Tests und technische Berichte frei. Aktiviere ihn **nur auf Anfrage des vertrauenswürdigen Supports** und deaktiviere ihn nach dem Eingriff. Die exportierten Berichte sind von Geheimnissen bereinigt, können aber Uhrzeiten, Gerätenamen und Ereignisverlauf enthalten: Sende sie nur an den offiziellen Support oder den autorisierten Installateur, niemals an öffentliche Orte.

## Was für den Support zu sammeln ist, ohne Geheimnisse

Eine gute Meldung enthält:

- was du erwartet hast und was geschehen ist, mit Datum und Uhrzeit;
- Haus und Rolle, mit der du eingetreten warst (Eigentümer, Familienmitglied, Installateur, Administrator), ohne Zugangsdaten;
- verwendetes Gerät (Telefon, Tablet, Computer) und ob du zu Hause oder außerhalb warst;
- genaues Symptom: angezeigte Meldung, angegebener Status, betroffenes Gerät oder Kanal;
- was du bereits versucht hast und mit welchem Ergebnis;
- Fotos oder kurze Videos nur, wenn freiwillig ausgewählt und ohne Personen oder nicht notwendige private Einzelheiten.

Sende niemals: PINs, Passwörter, Einmalcodes, Zugangsdaten der Hersteller oder des Rekorders, Schlüssel, Sicherungskopien, vollständige Exporte von Benutzern oder Annahmebeweisen, nicht notwendige private Bilder. Wenn der Support dich um ein Geheimnis bittet, halte an und prüfe, wer dich darum bittet.
