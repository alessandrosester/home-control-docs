---
title: "Estensione browser per le telecamere"
description: "Vedere le telecamere Dahua dal browser desktop di casa senza esporre il registratore a Internet."
sidebar_position: 8
---

# Estensione browser per le telecamere

## A cosa serve

L'**estensione browser** permette alla dashboard aperta nel browser del computer di casa, sulla stessa rete domestica, di mostrare il video locale del registratore Dahua. Così le telecamere si vedono in diretta senza esporre il registratore a Internet e senza modificarne la configurazione di sicurezza.

È attiva sui browser desktop compatibili; **non** funziona sul browser dello smartphone. Da fuori casa la visione passa dal tablet di casa come ponte o da una rete privata virtuale domestica, mai esponendo il registratore.

## Chi la configura

Il **proprietario** o l'**installatore autorizzato**, sul computer di casa. L'utente la usa semplicemente aprendo la dashboard e la scheda Telecamere.

## Cosa serve prima

- Computer di casa sulla stessa rete domestica del registratore, con browser desktop compatibile.
- Plugin Dahua già configurato in Home Control, con canali associati e mostrati: vedi [Dahua](./dahua.md).
- Dati di accesso del registratore, preferibilmente l'utente dedicato di sola visualizzazione.
- Dashboard già aperta e con accesso effettuato.

## Installazione e collegamento

1. In **Impostazioni → Dahua**, premi **Scarica componente per browser desktop**.
2. Estrai il pacchetto scaricato in una cartella stabile del computer, che non sposterai: spostarla può far perdere le impostazioni dell'estensione.
3. Nel browser, apri la gestione delle estensioni, attiva la modalità sviluppatore e carica l'estensione dalla cartella estratta, secondo le indicazioni del browser.
4. Apri la dashboard di Home Control ed effettua l'accesso.
5. Apri il pannello dell'estensione e inserisci i dati richiesti per raggiungere il registratore in rete locale.
6. Premi **Collega alla dashboard aperta** e autorizza solo gli accessi proposti: la dashboard e il registratore.
7. Torna alla scheda Telecamere e verifica il video.

I dati del registratore vanno inseriti anche nell'estensione: non vengono recuperati dalla dashboard e non vengono inviati al server di Home Control.

## Controlli

| Controllo | Effetto |
| --- | --- |
| Campi dati di collegamento locale del registratore | Indicano all'estensione dove si trova il registratore e con quale utente entrare. Preferisci l'utente di sola visualizzazione. |
| Campo password | Dato di accesso del registratore per l'estensione. |
| Casella **Ricorda password in Chrome su questo dispositivo** | Se spuntata, il browser conserva la password su questo computer. Su computer condivisi **non** spuntarla: la memorizzazione locale del browser non è una protezione completa. |
| **Collega alla dashboard aperta** | Collega l'estensione alla dashboard già aperta e autenticata, chiedendo l'autorizzazione per la dashboard e il registratore. |
| Riga di stato | Dice se l'estensione è collegata o se c'è un problema. |
| In dashboard: **Riprova video** | Riprova a caricare il video di un canale in errore. |
| In dashboard: viste **1 / 4 / 6**, ingrandimento, cambio sorgente | Quante telecamere vedere, focus su un canale e scelta tra rete locale e tablet quando entrambe disponibili. |

## Comportamento e tempi

- Ingrandendo una telecamera, i flussi nascosti vengono sospesi e ripresi al ritorno alla griglia: così il registratore non viene saturato.
- Un flusso bloccato viene interrotto dopo circa **12 secondi**.
- Se il video continuo viene rifiutato, si passa a fotogrammi singoli circa ogni **3 secondi**, segnalati nella scheda.
- I tentativi automatici per un canale in errore sono limitati; usa **Riprova video** dopo aver controllato rete e registratore.
- Fuori dalla rete locale compare un messaggio esplicito e le richieste si fermano, invece di riprovare all'infinito.

## Verifica di funzionamento

1. La riga di stato dell'estensione indica il collegamento riuscito.
2. In dashboard, la griglia Telecamere mostra il video in diretta dei canali visibili.
3. Ingrandisci un canale e torna alla griglia: il video riprende.
4. Chiudi e riapri il browser: se hai scelto di ricordare la password, il collegamento si ripristina; altrimenti reinserisci i dati.

## Limiti e offline

- Compatibilità da verificare sul modello esatto di registratore e sulla propria rete: non tutti i modelli si comportano allo stesso modo.
- Mantieni la stessa cartella dell'estensione per conservare le impostazioni.
- Dopo un aggiornamento dell'estensione, ricollegala dal suo pannello e ricarica la dashboard.
- Se l'estensione è assente o scollegata, la dashboard lo segnala; restano possibili la via tablet e l'app Android.
- Il numero di flussi contemporanei è limitato dal registratore.

## Sicurezza e privacy

- Usa l'utente del registratore di sola visualizzazione, non l'utente amministratore.
- Su computer condivisi non ricordare la password e chiudi la sessione a fine uso.
- Autorizza solo gli accessi proposti per dashboard e registratore; se l'estensione chiede altro, fermati e chiedi all'installatore.
- Non esporre il registratore a Internet per «vedere da fuori»: usa il tablet ponte o una rete privata domestica.

## Problemi comuni

- **Dashboard segnala estensione assente:** verifica che sia installata e attiva nel browser, poi ricollegala dal pannello con la dashboard aperta.
- **Video a fotogrammi invece che continuo:** il flusso continuo è stato rifiutato; controlla rete locale e carico del registratore, riduci i canali mostrati.
- **Canale in errore:** usa **Riprova video** una volta; se persiste, verifica canale e permessi dell'utente di sola visualizzazione sul registratore.
- **Dopo aver spostato la cartella non funziona più:** ricarica l'estensione dalla nuova posizione e ricollegala alla dashboard.
