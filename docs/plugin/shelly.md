---
title: "Shelly"
description: "Collegare dispositivi Shelly per cancelli, basculanti, luci, sensori e presa del tablet."
sidebar_position: 2
---

# Shelly

## A cosa serve

Il plugin Shelly comanda e legge dispositivi Shelly già aggiunti alla casa nell'app ufficiale del produttore. In dashboard alimenta:

- **Cancelli** e **Basculanti**: pulsanti a impulso;
- **Luci**: accensione, luminosità e temperatura colore dove supportata;
- **Box piccolo** nella scheda Cancelli: sensore di contatto in sola lettura (massimo 1);
- **Orologio & meteo**: sensore temperatura e umidità in casa;
- **Presa del tablet** in Altri dispositivi: sola lettura dello stato di alimentazione.

## Chi lo configura

Il **proprietario** o l'**installatore autorizzato**. L'utente usa i comandi in dashboard; l'utente invitato solo quelli concessi.

## Cosa serve prima

- Dispositivi già aggiunti e verificati online nell'app ufficiale Shelly, con il tuo account ufficiale del produttore.
- Sensori senza fili associati a un dispositivo ponte compatibile e visibili nel servizio del produttore.
- Per cancelli e basculanti: relè adatto all'impulso, con **spegnimento automatico attivo tra 1,40 e 1,70 secondi**, verificato direttamente sul dispositivo dall'installatore. Home Control legge quella durata e non la duplica. Non associare a un impulso un dispositivo non adatto.
- Connessione Internet: il collegamento passa dal servizio del produttore.

## Collegamento passo passo

1. Attiva il plugin Shelly in **Impostazioni → Plugin**.
2. Nell'account ufficiale del produttore, abilita l'accesso tramite il suo servizio e recupera i dati di collegamento richiesti.
3. In **Impostazioni → Shelly**, scheda **Connessione**, inserisci i dati richiesti e salva.
4. Premi **Test collegamento**: è una verifica in sola lettura e conferma quanti dispositivi risultano.
5. Nella scheda **Dispositivi**, premi **Rileva dispositivi** e usa **Scegli** sul dispositivo da aggiungere.
6. Controlla nome visibile e area, poi premi **Associa**.
7. Ripeti per ogni dispositivo e verifica in dashboard.

Non servono la password dell'account Shelly né dati locali del singolo relè: servono solo i dati di collegamento forniti dal portale ufficiale del produttore.

## Controlli

### Configurazione

| Controllo | Effetto |
| --- | --- |
| Campi dati di collegamento, con mostra/nascondi | Collegano l'account del produttore. Il valore già salvato non viene rimostrato; mostra/nascondi rivela solo ciò che stai digitando. |
| **Salva nuova chiave** | Salva i nuovi dati di collegamento. |
| **Test collegamento** | Verifica in sola lettura che il collegamento funzioni e quanti dispositivi risultano. |
| **Scollega** | Rimuove il collegamento: le schede Shelly smettono di leggere e comandare finché non ricolleghi. |
| **Rileva dispositivi** | Elenca i dispositivi dell'account, con nome e modello; quelli già associati sono marcati. |
| **Scegli** | Precompila il modulo di associazione con quel dispositivo. |
| Campo identificativo dispositivo | Indica quale dispositivo associare; normalmente è precompilato da **Scegli**. |
| **Nome visibile** (massimo 70 caratteri) | Nome mostrato in dashboard e sulla mappa. |
| Menu **Area** | Cancelli, Cancelli → Box piccolo (massimo 1), Basculanti, Termostato, Telecamere, Luci, Altri dispositivi, Orologio & meteo → sensore temperatura e umidità. Sensore clima solo in Orologio & meteo; lampadine solo in Luci; presa tablet solo in Altri dispositivi e solo se già abbinata dall'app. |
| Menu **Telecamera dopo l'impulso** | Per cancelli e basculanti: **Nessuna**, oppure una telecamera visibile da ingrandire dopo un impulso confermato. |
| **Verifica identificativo** | Legge lo stato prima dell'associazione: online, contatto, luminosità, batteria, inclinazione; per il sensore clima conferma temperatura, umidità e batteria. |
| **Associa** | Rende il dispositivo visibile in dashboard nell'area scelta. |
| **Scollega** (sensore clima) | Disassocia il sensore da Orologio & meteo. |
| Menu **Durata** anteprima telecamera: 5, 10, 15, 20, 30, 45 o 60 secondi (predefinito 15) e **Salva durata** | Per quanto tempo la telecamera associata resta ingrandita dopo un impulso confermato, con conto alla rovescia e pulsante **✕ Chiudi**. |
| Interruttore **Vibrazione comandi**, **Prova vibrazione**, **Salva comandi** | Attiva la vibrazione di conferma ai comandi, la prova e salva la scelta. |

### Dashboard

| Controllo | Effetto |
| --- | --- |
| Pulsante rotondo cancello/basculante | Invia **un singolo impulso** dopo verifica automatica; si disabilita durante l'invio e in caso di blocco. |
| Box piccolo | Sola lettura: contatto **Aperto/Chiuso/Non noto**, luminosità, batteria e inclinazione; segnala se la lettura è vecchia. |
| Sensore meteo | Temperatura, umidità e batteria del sensore in Orologio & meteo. |
| Luce: **Accendi/Spegni** | Accende o spegne la lampadina. |
| Cursore **Luminosità** 1–100% | Regola l'intensità; attivo solo a luce accesa e stato fresco. |
| Cursore **Temperatura colore** 2700–6500 K, se supportata | Regola il tono della luce; pulsanti rapidi **Calda** (2700 K), **Neutra** (4600 K), **Fredda** (6500 K). |
| **Aggiorna** (luci) | Rilegge lo stato della lampadina. Consumo istantaneo e modalità notturna sono mostrati se il dispositivo li espone. |
| Presa tablet | Sola lettura: alimentazione attiva o sospesa, ultima lettura, **Storico 24 ore** e **Aggiorna**. La dashboard non comanda la presa: la gestisce l'app sul tablet. |

## Tempi e soglie

- Impulso: spegnimento automatico del relè tra **1,40 e 1,70 secondi**, verificato dall'installatore.
- Sensore di contatto: lettura considerata non aggiornata dopo circa **75 secondi**, nascosta dopo **5 minuti** senza lettura.
- Luci: nessuna interrogazione continua, per contenere il traffico verso il servizio del produttore; dopo un comando lo stato viene riletto dopo circa **1,6 secondi**.
- Anteprima telecamera dopo impulso: **5–60 secondi**, predefinito 15.

## Verifica di funzionamento

1. **Test collegamento** riuscito e numero di dispositivi atteso.
2. Ogni dispositivo associato compare nell'area giusta con stato fresco.
3. Una luce risponde ad accensione e cursori.
4. Un impulso su cancello o basculante viene accettato e, se associata, la telecamera si ingrandisce. Verifica sempre di persona la posizione reale.

## Limiti e offline

- Senza Internet o con dispositivo offline, i comandi non partono e lo stato risulta non disponibile.
- «Comando accettato» conferma l'accettazione, **non la posizione fisica** di cancello o basculante: senza sensore fisico non c'è conferma di chiusura.
- Richieste troppo frequenti possono essere temporaneamente limitate dal produttore: attendi, senza ripetere test in continuazione.
- Scollegando il servizio, i dispositivi continuano a funzionare con comandi locali e app del produttore.

## Sicurezza e privacy

I dati di collegamento danno accesso ai dispositivi dell'account: conservali riservati, inseriscili solo in Home Control e nel portale ufficiale del produttore, e rigenerali dal portale se sospetti una fuga. Concedi l'impulso su cancelli e basculanti solo a chi ne ha davvero bisogno.

## Problemi comuni

- **Dispositivo non rilevato:** verificalo online nell'app ufficiale; i sensori senza fili devono essere visibili tramite il loro dispositivo ponte.
- **Impulso rifiutato:** lo spegnimento automatico del relè potrebbe non essere nella durata sicura: fallo verificare dall'installatore, non forzare.
- **Stato vecchio o assente:** controlla connessione e alimentazione del dispositivo; attendi una lettura fresca prima di comandare.
- **Luci non reagiscono ai cursori:** devono essere accese e raggiungibili; premi **Aggiorna** e riprova una volta.
