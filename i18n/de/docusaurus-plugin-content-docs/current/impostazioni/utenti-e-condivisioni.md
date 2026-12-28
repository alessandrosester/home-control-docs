---
title: "Benutzer und Freigaben"
description: "Familienmitglieder und Installateure mit Berechtigungen pro Gerät einladen, die Zuhause verwalten und die Grenzen der in Vorbereitung befindlichen Funktionen verstehen."
sidebar_position: 4
---

# Benutzer und Freigaben

Home Control unterscheidet drei Rollen im Zuhause:

- **Eigentümer**: konfiguriert das Zuhause, verbindet die Hersteller, lädt andere Personen ein und entscheidet über die Berechtigungen.
- **Autorisierter Installateur**: greift auf die für dieses Zuhause gewährte technische Konfiguration zu, ohne Eigentümer zu werden.
- **Eingeladener Benutzer (Unterbenutzer)**: sieht und verwendet nur die gewährten Geräte und Aktionen, plus seine eigenen persönlichen Einstellungen.

Eine Einladung ist wie ein begrenzter Schlüssel: Gewähre nur das Notwendige und widerrufe sie, wenn sie nicht mehr gebraucht wird. Der Zugriff auf ein Zuhause gibt keinen Zugriff auf andere Zuhause.

:::note
Die Mehrbenutzer- und Delegierungsfunktionen sind in Vorbereitung und Prüfung und können in manchen Installationen nicht verfügbar sein. Diese Seite beschreibt das vorgesehene Verhalten, wo die Funktion aktiv ist; gehe nicht davon aus, dass sie verfügbar ist, solange sie nicht angekündigt wurde.
:::

## Unterbenutzer (nur Eigentümer)

In **Einstellungen → Unterbenutzer** verwaltet der Eigentümer Einladungen und Berechtigungen.

| Bedienelement | Wirkung |
| --- | --- |
| **Neuer Unterbenutzer** | Öffnet die Erstellung einer neuen Einladung. |
| **Aktualisieren** | Liest die Liste der Einladungen und Status erneut ein. |
| Liste der Einladungen/Zugriffe | Zeigt, wer eingeladen wurde, und den Status jedes Zugriffs; die Zustände angenommen und abgelaufen sind auf einen Blick zu unterscheiden. Die Liste zeigt keine Zähler für Plugins oder Geräte. |
| **Bearbeiten / Berechtigungen bearbeiten** | Öffnet den Berechtigungseditor dieser Person erneut. |
| **Einladung senden** | Wo aktiv, sendet eine Einladung mit einem Einmalcode, der **7 Tage** gültig ist. Der bestehende Familienweg mit 6-stelliger Familien-PIN bleibt für bereits genutzte Zugriffe. |
| E-Mail erneut senden (ausstehende Einladungen, wo aktiv) | Sendet die E-Mail mit einem Ersatzcode erneut, weiterhin 7 Tage gültig; der vorherige Code darf nicht mehr verwendet werden. |
| **Dashboard-Vorschau** | Zeigt das Dashboard so, wie es dieser Unterbenutzer sehen würde: nützlich, um die Berechtigungen vor dem Senden zu prüfen. |
| **Widerrufen / Zugriff widerrufen** | Löscht die Einladung und die zugehörigen Freigaben: Dieselbe E-Mail-Adresse kann danach erneut eingeladen werden. Befehle, die ein Gerät vor dem Widerruf bereits angenommen hat, können möglicherweise nicht mehr zurückgenommen werden. |
| Feld Code/Einladung nur zum Lesen | Code oder Link zum Kopieren und Aushändigen an die Person, falls die Einladungs-E-Mail nicht versendet wird. |
| Abschnitt Anleitungen Android-App | Aufklappbare Anleitungen, um dem Unterbenutzer beim Installieren und Verwenden der App zu helfen. |

### Berechtigungseditor

| Bedienelement | Wirkung |
| --- | --- |
| Feld **E-Mail** (maximal 254 Zeichen) | Google-Adresse der eingeladenen Person. Nach der Erstellung bleibt sie gesperrt: Um die Person zu wechseln, ist eine neue Einladung nötig. |
| Schalter pro Dienst (Shelly, Tuya, Dahua, Combivox, VeSync) | Zeigen oder verbergen die Geräte dieses Dienstes im Editor, um deren Berechtigungen festzulegen. |
| Menü Berechtigung pro Gerät: **Verweigern** | Das Gerät ist für diese Person verborgen. Das ist die umsichtige Voreinstellung. |
| Menü Berechtigung: **Nur lesen** | Die Person sieht den Status, kann aber nicht steuern. |
| Menü Berechtigung: **Impuls** | Die Person kann den Impuls senden, nur wo anwendbar, zum Beispiel bei einem Tor. Gewähre ihn nur denen, die ihn wirklich brauchen. |
| **Speichern** (Berechtigungseditor) | Wendet die im Editor gewählten Berechtigungen an. |

Tipps: Beginne mit **Verweigern** für alles, füge **Nur lesen** hinzu, wo Information gebraucht wird, und **Impuls** nur für die unverzichtbaren Geräte. Prüfe das Ergebnis mit **Dashboard-Vorschau** und prüfe regelmäßig erneut, wer noch Zugriff hat.

## Was der eingeladene Benutzer sieht

| Bedienelement | Wirkung |
| --- | --- |
| Feld **Einladungscode** (maximal 64 Zeichen) und **Annehmen** | Wo aktiv, gibt der Gast zuerst den erhaltenen Einmalcode ein und bestätigt dann mit dem eigenen Google-Konto: Er betritt nur den freigegebenen Bereich, ohne die PIN des Eigentümers (Web und Android, wo aktiv). |
| Auswahl des freigegebenen Zuhauses | Wählt aus, in welches eingeladene Zuhause eingetreten werden soll. Für bestehende Zugriffe über den Familien-/Legacy-Weg ist die PIN dieses Zuhauses nötig; für aktive Code-Einladungen gilt die oben beschriebene Google-Bestätigung. |
| Zugewiesene Geräte | Nur die gewährten, nur zum Lesen oder mit Impulsbefehl je nach Berechtigungen. |
| **Status lesen** | Für Geräte nur zum Lesen liest er den aktualisierten Status erneut ein. |
| Persönliche Einstellungen: Design | Dunkel, Hell oder Automatisch, nur für sich selbst. |
| Persönliche Einstellungen: Sprache und **Speichern** | Sprache der Oberfläche, nur für sich selbst. |
| Benachrichtigungen pro Kategorie (Personen, Fahrzeuge, Fahrräder, Tiere) mit Schalter **Alle** | Persönliche Hinweise für dieses Zuhause. |
| Schaltfläche zur Autorisierung von Push-Benachrichtigungen | Autorisiert die Benachrichtigungen auf dem eigenen Telefon. |
| **Support** | Öffnet den Support. |
| **Abmelden** | Schließt den Zugriff auf diesem Gerät. |

Der eingeladene Benutzer ändert keine technischen Einstellungen, lädt keine anderen Personen ein, ändert keine Berechtigungen und sieht keine nicht zugewiesenen Geräte, Bilder oder Protokolle. Nach Ablauf, Deaktivierung oder Entfernung kann er nicht mehr eintreten.

## Freigabe des Zuhauses und Installateurrolle

Wo die Verwaltung der Zuhause aktiv ist, findet der Eigentümer für jedes Zuhause seine eigene Rolle (Eigentümer, Installateur oder Gast) und die Verwaltungsschaltflächen. Die sichtbaren Einträge hängen von der Rolle und vom Einführungsstand der Funktion ab.

| Bedienelement | Wirkung |
| --- | --- |
| **Konfiguration des Zuhauses** | Name des Zuhauses, Name des Dashboards, Zeitzone, Gerätebeschriftungen und Karteneditor. Für technische Rollen auch: Sekunden der Inaktivität (15–86400, voreingestellt 60), Helligkeit im Ruhezustand (0–100 %, voreingestellt 20), aktive Helligkeit (0–100 %, voreingestellt 70), Schalter **Vibration** und Schaltfläche **Anwenden**. |
| **Mitglieder** | Liste der Mitglieder des Zuhauses. Mit Feld für die Bestätigungs-PIN, **Installateurrolle gewähren** und **Installateurrolle widerrufen** für jedes Mitglied. |
| **Neue Einladung** (Freigabe) | Öffnet das Formular für die Einladung in das Zuhause. |
| **Berechtigungen bearbeiten / Erneut einladen** | Ändert die Berechtigungen einer Einladung oder sendet sie erneut. |
| **Zugriff widerrufen** | Nimmt den mit dieser Einladung verbundenen Zugriff. |
| E-Mail-Feld des Einladungsformulars (maximal 254 Zeichen) | Einzuladende Person. |
| Menü **Rolle**: Gast / Installateur | Entscheidet, ob die Person als Gast oder als Installateur des Zuhauses eintritt. |
| Menü Berechtigung pro Gerät: Keine / Nur lesen / Impuls | Berechtigung für jedes in der Einladung enthaltene Gerät. |
| Kontrollkästchen **E-Mail senden** | Wenn angekreuzt, wird die Einladung auch per E-Mail gesendet. |
| PIN-Feld und Schaltflächen **Anwenden / Abbrechen** | Bestätigt mit PIN und speichert, oder bricht ohne Änderungen ab. |
| Einladungscode oder -link, wenn erzeugt | Der eingeladenen Person auszuhändigen; behandle ihn wie einen Schlüssel. |
| **Techniker** und **Entwicklermodus** | Technische Ansichten, die autorisierten Rollen vorbehalten sind; siehe [Erweitert und Support](./avanzate-e-assistenza.md). |

Der Installateur darf nur für das Zuhause und die Dauer des Einsatzes autorisiert werden. Nach Abschluss der Arbeit deaktiviert oder entfernt der Eigentümer den Zugriff und prüft, dass keine wirksamen Gewährungen zurückbleiben. Der Installateur verwaltet die Plattform nicht, lädt keine anderen Benutzer ein und liest keine vertraulichen Daten im Klartext.

## Übertragung des Zuhauses: noch nicht verfügbar

Die Übertragung des Eigentums am Zuhause an eine andere Person ist **in Vorbereitung und darf nicht als verfügbar angesehen werden**. Wo Einträge zur Übertragung erscheinen, dürfen sie nur verwendet werden, wenn die Funktion für deine Installation als aktiv angekündigt wurde.

Zur Orientierung unterscheidet der vorgesehene Ablauf, wer sendet und wer empfängt, erfordert eine Bestätigung mit PIN, verwendet einen Code mit Ablauf und erlaubt es, ausstehende Angebote zu widerrufen. Persönliche Identität, PIN und Einstellungen werden nicht mit dem Zuhause übertragen: Der neue Eigentümer verwendet sein eigenes Konto und seine eigenen Einstellungen.

Solange die Funktion nicht aktiv ist, wende dich, um zu ändern, wer ein Zuhause verwaltet, an den Support oder an den Installateur deines Vertrauens, statt Konten und PINs zu teilen.

## Sicherheit der Einladungen

- Lade nur die tatsächliche Adresse der Person ein und prüfe, dass sie es ist, die annimmt.
- Teile PINs und Einladungscodes nicht in Gruppenchats oder mit nicht autorisierten Personen.
- Denke bei Toren, Schwingtoren und Kameras zweimal nach, bevor du Steuerung oder Sicht gewährst.
- Wenn eine Zusammenarbeit endet, widerrufe den Zugriff sofort; wenn du vermutest, dass die PIN verbreitet wurde, ändere sie.
