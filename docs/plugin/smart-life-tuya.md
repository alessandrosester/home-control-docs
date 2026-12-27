---
title: "Smart Life / Tuya"
description: "Collegare termostati Smart Life / Tuya e usarli nella scheda Termostato."
sidebar_position: 3
---

# Smart Life / Tuya

## A cosa serve

Il plugin Smart Life / Tuya legge e imposta i termostati già abbinati nell'app ufficiale del produttore, nella scheda **Termostato** della dashboard: temperatura ambiente e impostata, modalità automatica o manuale, riscaldamento stimato, protezione antigelo, batteria e accensione dove supportata. Sono supportati più termostati, sfogliabili uno alla volta.

## Chi lo configura

Il **proprietario** o l'**installatore autorizzato**: il collegamento richiede anche la configurazione sul portale ufficiale del produttore, quindi è un'operazione da fare una volta con calma. L'utente regola poi la temperatura in dashboard.

## Cosa serve prima

- Termostato abbinato e funzionante nell'app ufficiale Smart Life, con il tuo account ufficiale del produttore.
- Configurazione completata sul portale ufficiale del produttore per la casa intelligente, con i servizi necessari attivi e l'account dell'app collegato secondo la guida integrata in Home Control.
- Regione coerente: il centro dati scelto deve corrispondere alla regione dell'account dell'app (Europa centrale o Europa occidentale).
- Piano del produttore attivo: quote e scadenze dei piani gratuiti o di prova possono fermare letture e comandi.

Il solo account dell'app non basta: senza la configurazione sul portale ufficiale, Home Control non può leggere il termostato. La password dell'app Smart Life non va inserita in Home Control.

## Collegamento passo passo

Esistono due vie, secondo la configurazione disponibile per il tuo account: la **condivisione dispositivo** e il **collegamento ufficiale**. La guida integrata nella sezione del servizio indica i passi numerati.

### Condivisione dispositivo

1. Attiva il plugin in **Impostazioni → Plugin** e apri **Impostazioni → Smart Life / Tuya**.
2. Nella scheda di condivisione, inserisci il codice utente mostrato dall'app ufficiale.
3. Premi **Genera QR di collegamento** e inquadra il codice con l'app ufficiale.
4. Dopo l'approvazione nell'app, premi **Ho approvato**.
5. Rileva i dispositivi, associa il termostato e verifica la lettura con **Prova lettura**.
6. Attiva **Abilita** e, se vuoi comandare da Home Control, l'interruttore **Comandi termostato**.

### Collegamento ufficiale

1. Sul portale ufficiale del produttore completa la configurazione e recupera i dati di collegamento richiesti.
2. In Home Control scegli il centro dati coerente con l'account dell'app e inserisci i dati richiesti, poi salva.
3. Premi **Test collegamento**: verifica in sola lettura.
4. Premi **Rileva dispositivi**, usa **Scegli** sul termostato e **Leggi stato** per confermare la lettura.
5. Dai un nome visibile, lascia l'area **Termostato** e premi **Associa**.
6. Facoltativo: collega un secondo progetto come riserva e associa a ciascun termostato il dispositivo corrispondente nel progetto di riserva.

## Controlli

### Configurazione

| Controllo | Effetto |
| --- | --- |
| Schede interne del servizio | Separano condivisione, collegamento ufficiale e dispositivi, con indicatore di stato. |
| Campo codice utente dell'app | Identifica l'account da collegare nella via di condivisione. |
| **Genera QR di collegamento** | Crea il codice da inquadrare con l'app ufficiale. |
| **Ho approvato** | Conferma che hai approvato il collegamento nell'app. |
| **Scollega** | Toglie il collegamento; il termostato continua a funzionare in locale e dall'app ufficiale. |
| Per termostato: **Prova lettura**, **Abilita**, interruttore **Comandi termostato** | Verifica la lettura, attiva il termostato in Home Control e decide se sono consentiti i comandi o solo la lettura. |
| **Rileva**, campi identificativo e nome, **Associa al termostato** | Trova i dispositivi condivisi e associa quello scelto. |
| **Aggiorna termostato ora** | Forza una rilettura immediata. |
| Menu **Area geografica**: Europa centrale / Europa occidentale | Centro dati del collegamento ufficiale; deve corrispondere alla regione dell'account dell'app. |
| Campi dati di collegamento principale e di riserva, con mostra/nascondi | Collegano i progetti configurati sul portale ufficiale. I valori salvati non vengono rimostrati. |
| **Salva**, **Test collegamento**, **Scollega** (principale e riserva) | Salva i dati, verifica in sola lettura, scollega quel progetto. |
| **Verifica stato** | Controlla la raggiungibilità dei progetti principale e di riserva. |
| **Rileva dispositivi**, **Scegli**, **Leggi stato**, **Associa** | Elenca i dispositivi, precompila l'associazione, conferma la lettura e rende il termostato visibile. L'associazione richiede una lettura di stato riuscita. |
| **Nome visibile** (massimo 70 caratteri) e menu **Area** (predefinita Termostato) | Nome e scheda del termostato in dashboard. |
| Associazione di riserva: **Rileva riserva**, menu di scelta, **Associa riserva**, **Rimuovi riserva** | Collega o scollega lo stesso termostato nel progetto di riserva. |
| Indicatore **Quota mensile** | Stima locale delle richieste mensili usate e rimanenti (riferimento circa 26.000 al mese): non è il saldo ufficiale del produttore. |

### Dashboard e dettaglio

| Controllo | Effetto |
| --- | --- |
| Temperatura impostata, ambiente, **Riscaldamento**, **Antigelo** | Stato del termostato. «Riscaldamento acceso/spento» è una stima dal confronto tra ambiente e temperatura impostata, non la conferma del contatto caldaia. |
| Pulsanti **−** e **+** | Abbassano o alzano la temperatura impostata di un passo; passo, minimo e massimo dipendono dal termostato. Disabilitati se lo stato non è fresco. |
| **Automatico** / **Manuale** | Modalità del termostato, solo se le espone entrambe. |
| **Accendi/Spegni** | Solo se il dispositivo lo espone. Da spento la scheda mostra **OFF**. |
| Indicatore batteria | Livello batteria del termostato, se esposto. |
| Frecce ‹ › e contatore «1 / N» | Passano da un termostato all'altro, se ce n'è più d'uno. |
| Dettaglio: **Controlli** con interruttori, menu e campi numerici, ciascuno con **Applica** | Funzioni aggiuntive esposte dal modello. Funzioni delicate come ripristino, calibrazione, programmi e timer sono escluse. |
| **Valori letti**, **Aggiorna dati**, **Chiudi**, **Torna alla dashboard** | Valori correnti, rilettura immediata e chiusura del dettaglio. |
| **Configura temperature mostrate** con **Annulla / Salva mappatura** | Sceglie quali valori usare per temperatura attuale e impostata, riscaldamento, antigelo e decimali (0–3), quando il modello espone più valori. Da usare con l'installatore. |

## Tempi e soglie

- Lettura aggiornata a intervalli tra **10 e 300 secondi** (predefinito 15), soprattutto mentre usi la dashboard, per contenere la quota del produttore.
- Stato più vecchio di circa **10 minuti**: trattato come non fresco, comandi bloccati finché non arriva una lettura nuova.
- Note a piè di scheda segnalano dati vecchi, irraggiungibilità o funzioni non supportate.

## Verifica di funzionamento

1. **Test collegamento** o **Prova lettura** riusciti.
2. La scheda Termostato mostra ambiente e temperatura impostata coerenti con l'app ufficiale.
3. **−** e **+** cambiano la temperatura impostata e il nuovo valore si riflette anche nell'app ufficiale.
4. Modalità e accensione, se presenti, rispondono.

## Limiti e offline

- A quota esaurita o piano scaduto, letture e comandi si fermano finché il piano non viene rinnovato; il progetto di riserva non garantisce una quota indipendente.
- Funzioni e scale di temperatura dipendono dal modello: se il termostato non espone temperatura impostabile o modalità, i pulsanti restano disabilitati con messaggio esplicito.
- Se il servizio è irraggiungibile, la scheda mostra l'ultimo stato come non aggiornato o l'errore del produttore; il termostato continua in locale e dall'app ufficiale.

## Sicurezza e privacy

Inserisci i dati di collegamento solo in Home Control e sul portale ufficiale del produttore; non condividerli con familiari o installatori. Chi li possiede può accedere ai dispositivi dell'account. La password dell'app non serve e non va inserita.

## Problemi comuni

- **Termostato non rilevato:** verifica che compaia nell'app ufficiale e che regione e centro dati coincidano.
- **Lettura riuscita ma comandi bloccati:** stato non fresco, interruttore **Comandi termostato** spento o funzione non esposta dal modello.
- **Tutto fermo da un giorno all'altro:** possibile quota o piano del produttore scaduto; controlla l'indicatore di quota e il portale ufficiale.
- **Temperature incoerenti:** controlla con l'installatore la configurazione delle temperature mostrate nel dettaglio.
