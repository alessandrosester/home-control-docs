---
title: "Uso quotidiano"
description: "Dashboard a tutto schermo, gesto per le impostazioni, salvaschermo con orologio e meteo, notifiche e canali Android."
sidebar_position: 3
---

# Uso quotidiano

## La dashboard

La schermata principale è la **dashboard della casa a tutto schermo**: contenuti, aree e comandi sono gli stessi della parte Web (cancelli, basculanti, telecamere, luci e così via, secondo i plugin attivi per la tua casa). L'app la carica dal sito della tua installazione.

| Gesto / azione | Effetto |
|---|---|
| **Pressione prolungata sulla pagina** | Ricarica la dashboard. Utile se una sezione sembra non aggiornata. |
| **Pressione prolungata del tasto Volume +** | Apre le **Impostazioni** dell'app. Se il salvaschermo protetto è attivo, prima avvia lo sblocco con PIN/biometria. |
| **Tocco di una notifica di movimento** | Apre il dettaglio dell'evento, dopo l'eventuale sblocco e il recupero della rete. |

:::tip
Non c'è un pulsante fisso per le impostazioni dell'app: il gesto da ricordare è la **pressione prolungata di Volume +**. È pensato così per non ingombrare la dashboard, soprattutto sul tablet a parete.
:::

Dalla dashboard, quando attive per la tua casa/dispositivo, si possono anche aprire: impostazioni tecniche, stato tecnico della casa, autorizzazione Android Auto, associazione del ponte telecamere, assistente vocale, registrazioni delle telecamere e storico dei movimenti. Per il supporto puoi allegare volontariamente foto o video (massimo 3 file) scelti con il selettore Android: nessun accesso permanente alla galleria.

Luminosità e riposo seguono le [impostazioni schermo](./impostazioni.md): dopo l'inattività impostata la luminosità scende oppure parte il salvaschermo.

## Salvaschermo con orologio e meteo

Tipico del tablet a parete, se attivo per il tuo dispositivo. Mostra:

- ora in grande;
- icona e temperatura meteo, condizioni attuali e località (se disponibili; altrimenti «Meteo non disponibile»);
- umidità e batteria del sensore meteo, se disponibili;
- percentuale batteria del tablet, con colore diverso durante la ricarica;
- scritta **«Tocca per sbloccare»**.

Il meteo si aggiorna periodicamente. Al tocco:

| Situazione | Effetto |
|---|---|
| Autenticazione richiesta | La sessione viene bloccata e compare la schermata PIN (o biometria). Messaggi di stato guidano le fasi («Preparazione sblocco PIN…», «Apertura schermata PIN…»); in caso di errore l'app invita a riprovare. |
| Autenticazione non richiesta | Il tocco risveglia direttamente la dashboard. |

Palette giorno/notte e opacità si regolano separatamente nelle impostazioni schermo; la luminosità di riposo è unica. Il salvaschermo funziona con l'app aperta: Android può comunque sospenderla secondo le sue regole di risparmio energetico.

## Notifiche

L'app usa **tre canali di notifica Android separati**, ognuno con suono e importanza regolabili nelle impostazioni Android dell'app (Impostazioni Android › App › Home Control › Notifiche):

| Canale | Contenuto |
|---|---|
| **Home Control · Automazioni** | Avvisi dei controlli automatici di cancelli e basculanti. |
| **Home Control · Movimento** (telecamere) | Avvisi per persone e veicoli rilevati, con foto quando disponibile. |
| **Home Control · Avvisi batteria tablet** | Batteria del tablet sotto soglia e notifiche di prova. |

Da sapere:

- Il **permesso notifiche** Android viene chiesto quando serve (per esempio attivando l'ottimizzazione batteria del tablet). Senza permesso, gli avvisi non compaiono.
- Le notifiche di movimento possono includere un'**anteprima fotografica**: toccandole si apre il dettaglio dell'evento (vedi [Telecamere e movimento](./telecamere-e-movimento.md)). Nello storico vedi anche se la foto era allegata e, se una notifica non è partita, il motivo (fuori fascia oraria, intervallo tra avvisi attivo, categoria disattivata, nessun destinatario).
- L'avviso di batteria bassa del tablet raggiunge i dispositivi autorizzati per le automazioni; sul telefono puoi attivare il flash di notifica nelle impostazioni Android.
- Se attiva, arriva anche una notifica per **nuovi modelli AI locali** compatibili o aggiornamenti (vedi [Assistente locale](./assistente-locale.md)).
- I servizi in background (controllo batteria, ponte telecamere) mostrano una **notifica permanente discreta** che dichiara la funzione attiva: è normale ed è richiesta da Android.
- Le anteprime con foto possono essere visibili anche a schermo bloccato, secondo le tue impostazioni Android: valuta canale per canale cosa mostrare.
