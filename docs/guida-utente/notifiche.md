---
title: "Notifiche"
description: "Avvisi sul telefono ed email, categorie, intervalli e che cosa fare se non arrivano."
sidebar_position: 6
---

# Notifiche

Home Control avvisa su movimenti delle telecamere, esiti dei controlli programmati, batteria del tablet bassa, antifurto e aggiornamenti, secondo le preferenze di ciascuna persona. Gli avvisi arrivano come notifiche sul telefono tramite l'app Android e, per i controlli programmati, anche via email se configurata.

Le notifiche aiutano a sapere, ma **non sono garantite in tempo reale** e non sono un allarme: rete, risparmio energetico e permessi del telefono possono ritardarle o bloccarle. Per la sicurezza restano centrale antifurto, misure fisiche e accesso manuale.

## Categorie e preferenze

In **Generali → Notifiche** ogni persona sceglie le proprie categorie:

| Controllo | A cosa serve | Note |
|---|---|---|
| Interruttore Tutte | Attiva o disattiva tutte le categorie insieme | Mostra il conteggio attive/totali |
| Persone / Veicoli / Biciclette / Animali | Avvisi di movimento per categoria | Compaiono solo le categorie attive per la casa |
| Automazioni | Esiti dei controlli visivi programmati | Vedi [Automazioni](automazioni.md) |
| Batteria | Batteria del tablet sotto la soglia impostata | Arriva ai dispositivi autorizzati |
| Aggiornamenti | Avvisi di aggiornamento, quando previsti | |
| Riprova | Ricarica le preferenze dopo un errore | |

Le preferenze riguardano l’account e il dispositivo in uso. Verifica separatamente telefono e tablet. Senza plugin autorizzati non ricevi avvisi operativi. Le categorie disponibili dipendono dai plugin concessi.

## Notifiche su questo dispositivo

| Controllo | A cosa serve | Note |
|---|---|---|
| Attiva notifiche | Autorizza questo telefono o tablet a ricevere avvisi | Android chiede il permesso: senza, nessun avviso visibile |
| Proprietario ·  Invia prova | Invia una notifica di prova | L'esito riporta invii riusciti o dispositivi non più validi |
| Disattiva | Spegne le notifiche su questo dispositivo | Storico e schermata principale restano consultabili |

Sul telefono, ogni tipo di avviso ha un **canale** separato nelle impostazioni Android dell'app — automazioni, movimento telecamere, batteria tablet — con suono e importanza regolabili uno per uno. Le notifiche di movimento possono includere una foto di anteprima: valuta se mostrarla a schermo bloccato. Toccando la notifica si apre il dettaglio dell'evento, dopo lo sblocco con PIN o biometria.

## Orari e intervalli

Per non essere sommersi di avvisi, la casa può limitare gli avvisi di movimento:

- **Fascia oraria per telecamera:** sempre, oppure solo in una fascia — per esempio di notte — con eccezione facoltativa se l'antifurto è inserito.
- **Intervallo minimo per telecamera:** tempo minimo tra un avviso e il successivo sullo stesso canale.
- **Intervallo globale:** dopo la prima notifica di movimento, le successive alla stessa persona vengono raggruppate o bloccate per l'intervallo impostato, anche da telecamere diverse. Gli eventi restano comunque nello storico; prove, antifurto e automazioni non sono soggetti a questo intervallo.

Queste impostazioni le configura il proprietario o l'installatore. Nello storico movimenti, ogni evento dichiara perché una notifica è partita o no: fuori fascia, intervallo attivo, categoria disattivata, nessun destinatario, foto allegata o mancante. Vedi [Telecamere ed eventi](telecamere-ed-eventi.md).

## Email

Le email riguardano soprattutto i controlli programmati: per ogni orario si sceglie se inviare anche un riepilogo email, solo in caso di anomalia oppure sempre, con i fotogrammi analizzati. Richiedono la posta in uscita configurata e verificata dal proprietario; le notifiche sul telefono funzionano anche senza email. Un rapporto email può essere previsto anche in caso di guasto delle telecamere, se attivato.

## Se le notifiche non arrivano

Controlla in quest'ordine:

1. **Permesso Android:** nelle impostazioni del telefono, le notifiche dell'app sono consentite e il canale non è silenziato?
2. Le preferenze riguardano l’account e il dispositivo in uso. Verifica separatamente telefono e tablet. Senza plugin autorizzati non ricevi avvisi operativi. Le categorie disponibili dipendono dai plugin concessi.
3. Controlla che le notifiche siano attive su questo dispositivo.
4. **Fasce e intervalli:** l'evento era fuori fascia oraria o dentro l'intervallo minimo? Lo storico lo dichiara.
5. **Rete e batteria:** telefono con Internet, app non bloccata dal risparmio energetico; tablet di casa acceso e sulla rete domestica per eventi e controlli programmati.
6. **Sessione e ruolo:** accesso Google valido e permessi ancora attivi per quella casa.

Se la prova arriva ma gli eventi no, il problema è quasi sempre in categorie, fasce orarie o analisi degli eventi: confronta l'esito registrato nello storico prima di cambiare impostazioni a caso.
