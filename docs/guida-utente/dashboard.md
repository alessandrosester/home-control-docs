---
title: "Schermata principale"
description: "Barra superiore, aree, orologio e meteo, stato dei dispositivi e comportamento fuori rete."
sidebar_position: 1
---

# Schermata principale

La schermata principale — la «dashboard» — è la casa a colpo d'occhio: schede per area, distribuite su più pagine, con gli stessi controlli su computer, smartphone e tablet. Una scheda compare solo se contiene dispositivi collegati e attivi; l'antifurto compare solo se la sua scheda è abilitata. Se una sezione manca, di solito il relativo collegamento non è attivo o il tuo ruolo non la prevede.

## Barra superiore

| Controllo | A cosa serve | Note |
|---|---|---|
| Logo Home Control | Torna alla prima pagina della schermata principale | Accanto possono comparire nome della casa e numero di dispositivi configurati |
| Mappa 2D | Apre la mappa a tutto schermo | Solo se la mappa è abilitata; vedi [Mappa](mappa.md) |
| Schermata X di Y | Indica la pagina corrente | Le schede proseguono sulle pagine successive |
| Riordina | Attiva il riordino delle schede | Diventa **Fine** per uscire; le modifiche si salvano da sole |
| Indicatore batteria tablet | Mostra la carica del tablet di casa | Solo quando il dispositivo la espone |
| Aggiorna pagina | Ricarica la schermata con i dati più recenti | Utile dopo una configurazione |
| Schermo intero | Attiva o disattiva la visualizzazione a tutto schermo | Nell'app Android può aprire le impostazioni dell'app |
| Impostazioni (ingranaggio) | Apre la configurazione | Dentro le impostazioni diventa **Indietro** |
| Assistente AI | Apre la chat dell'assistente | Pulsante galleggiante, se abilitato; vedi [Assistente AI](assistente-ai.md) |

In basso trovi frecce **Pagina precedente / Pagina successiva** con puntini toccabili, le scorciatoie **Storico: Movimenti** e **Storico: Automazioni** e, su mobile, il pulsante mappa. Tra le pagine ci si sposta anche con il gesto di scorrimento. Nell'app Android, una pressione prolungata sulla pagina la ricarica; le impostazioni dell'app si aprono con una pressione prolungata del tasto Volume +.

## Aree e riordino

Le aree predefinite sono **Cancelli**, **Basculanti**, **Termostato**, **Telecamere**, **Antifurto**, **Luci**, **Altri dispositivi** e **Orologio e meteo**. Nomi e icone sono personalizzabili dal proprietario; non è un'organizzazione per stanze.

| Controllo | A cosa serve | Note |
|---|---|---|
| Riordina | Mostra su ogni scheda maniglia di trascinamento e frecce ‹ › | Le schede si spostano anche tra pagine diverse |
| Fine | Chiude il riordino | Il nuovo ordine è già salvato |
| Tocco sulla scheda compatta | Apre la finestra con gli stessi pulsanti | Con **Chiudi** e, per il proprietario, **Associa dispositivi** |
| Messaggi in basso | Conferme ed errori delle azioni | Le azioni distruttive chiedono conferma con **Annulla / OK** |

## Orologio e meteo

La scheda mostra ora e data correnti, icona e descrizione del meteo, temperatura e località. Se è associato un sensore di temperatura e umidità in casa, i suoi valori reali e la sua batteria sostituiscono il dato esterno, mentre la condizione meteo resta quella del fornitore scelto.

| Controllo | A cosa serve | Note |
|---|---|---|
| ↻ Aggiorna meteo | Rilegge subito il meteo | In automatico si aggiorna circa ogni mezz'ora; l'orologio ogni secondo |
| Indicatore batteria sensore | Carica del sensore clima in percentuale | Se il sensore non risponde, il dato risulta vecchio o assente |

Senza località configurata il meteo resta non configurato; il dato esterno è una stima per la località, non una misura in casa. Sul tablet a riposo, salvaschermo con orologio e meteo mostra anche umidità e batteria del tablet: un tocco lo risveglia, chiedendo PIN o biometria se così impostato.

## Stato dei dispositivi: onesto per principio

Ogni scheda dichiara ciò che sa davvero:

- **Stato aggiornato:** il dispositivo ha risposto di recente e i comandi sono attivi.
- **Non aggiornato / dato vecchio:** l'ultima lettura è di un po' di tempo fa; la scheda lo segnala e può bloccare i comandi finché la lettura non torna affidabile.
- **Non disponibile:** il servizio del produttore o il dispositivo non rispondono; i comandi restano disabilitati e nessun stato viene inventato.
- **Comando accettato:** il dispositivo ha ricevuto l'ordine. Per cancelli e basculanti non è una conferma di posizione: vedi [Cancelli e accessi](cancelli-e-accessi.md).

Le letture si aggiornano quando serve — aprendo la schermata, su richiesta con **Aggiorna**, o a intervalli contenuti — per non consumare le quote dei servizi dei produttori. Dopo un comando, lo stato viene riletto dopo pochi secondi.

## Fuori rete e sessione scaduta

- **Rete assente:** schermata bloccante «Rete non disponibile» con pulsante **Riprova**; i controlli restano bloccati per evitare comandi a vuoto. La riconnessione è automatica quando la rete torna.
- **Server lento:** messaggio di attesa con nuovi tentativi automatici; tocca per riprovare subito.
- **Sessione Google scaduta:** schermata di riconnessione per accedere di nuovo, poi pulsante per riprovare.
- **Blocco per inattività:** se attivato dal proprietario, dopo il tempo scelto la schermata si blocca e richiede di nuovo il PIN.

In tutti questi casi i dispositivi fisici continuano a funzionare con i loro comandi locali e con le app dei produttori: Home Control è una finestra sulla casa, non l'unico modo per usarla.
