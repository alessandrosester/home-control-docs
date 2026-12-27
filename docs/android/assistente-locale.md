---
title: "Assistente locale e modelli AI"
description: "Assistente vocale sul dispositivo, visione locale delle telecamere, gestione dei modelli AI sul tablet, catalogo, feedback e privacy."
sidebar_position: 7
---

# Assistente locale e modelli AI

Se attivo per la tua casa/dispositivo, il tablet abilitato per l'AI locale diventa il "cervello" in casa: analizza le immagini delle telecamere e ospita i modelli di intelligenza artificiale, così l'elaborazione resta in casa invece di andare su servizi esterni. L'abilitazione del dispositivo si fa in [Impostazioni](./impostazioni.md) › Generali › AI locale.

## Assistente vocale

Si attiva dalla dashboard Web. L'ascolto usa il **riconoscimento vocale sul dispositivo** (funziona anche senza rete; richiede un Android recente e il servizio disponibile, altrimenti compare «Riconoscimento offline non disponibile»). Le risposte vengono **lette ad alta voce** nella tua lingua e possono essere interrotte.

| Situazione / controllo | Effetto |
|---|---|
| Primo uso | L'app chiede il **permesso microfono**. Se lo neghi, un messaggio spiega che senza microfono non ci sono comandi vocali. Se lo concedi mentre l'app non è in primo piano, tocca di nuovo per riprovare. |
| Esportazione risposte/trascrizioni | Puoi salvare risposte e trascrizioni in un file di testo scelto da te con il selettore Android. |

L'elenco dei comandi vocali è quello della parte Web/assistente della tua casa: chiedi all'installatore quali frasi sono attive per la tua installazione.

## Visione locale

Il tablet abilitato analizza i fotogrammi delle telecamere — persone, veicoli, biciclette, animali, residenti di casa, zone di esclusione — per decidere quali avvisi inviare, con eventuale verifica tramite un modello più capace. Nello [storico movimenti](./telecamere-e-movimento.md) vedi l'esito e le eventuali verifiche. La scelta del motore e della strategia si fa sul lato Web; nell'app gestisci dispositivo e modelli. Senza un modello attivo, alcune funzioni (area rossa di esclusione, verifica sul tablet) mostrano l'avviso di scegliere prima il motore in AI locale.

## Finestra «AI locale» — i modelli

Si apre con **«Modelli compatibili e Automazioni»** in Generali. Un modello è il "motore" che il tablet usa per capire testi e immagini: modelli diversi hanno pesi e capacità diverse.

### Scegliere e leggere la scheda

| Elemento | Significato |
|---|---|
| Menu **Modelli AI locali** | Elenco dei modelli con il loro stato: Disponibile, Attivo, Disattivato, Da scaricare, Scaricato, download in attesa/in pausa/in corso/da ripetere, Provato sul dispositivo; durante il download vedi la percentuale. |
| Scheda del modello | Uso (chat, immagini, oppure solo comandi senza immagini), peso (Leggero/Medio/Pesante), contesto, dimensione del download e spazio occupato, revisione più recente, dimensione immagini supportata e, quando disponibile, l'ultima prova sul dispositivo (tempi di caricamento e risposta, velocità, memoria, stato termico). |

### Uso del modello

| Pulsante | Effetto |
|---|---|
| **«Attiva»** | Rende il modello selezionabile nelle impostazioni Web (chat, strategia AI o agente, secondo il tipo di modello). |
| **«Disattiva»** | Lo rimuove dalle selezioni Web. |

### Installazione

| Pulsante | Effetto |
|---|---|
| **«Scarica modello selezionato»** | Scarica il modello; è richiesta la **Wi-Fi**. Prima può comparire la **licenza del modello** con **«Leggi licenza»**, **«Annulla»** e **«Accetto e scarico»**: leggi e accetta solo se sei d'accordo. |
| **«Annulla download»** | Interrompe il download in corso. |
| **«Aggiorna modello»** | Chiede conferma con il nome del modello; la revisione precedente resta installata finché la nuova non è verificata e assegnata. |
| **«Installa da file»** | Per i modelli con licenza da accettare presso il fornitore: accetta la licenza sul sito del fornitore, scarica il pacchetto ufficiale e selezionalo con **«Scegli file»** (il pulsante verso il sito esterno e **Annulla** completano la finestra). Il file viene verificato prima dell'uso. |
| **«Elimina modello selezionato»** | Dopo conferma rimuove download e cache e dichiara lo spazio liberato. Se il modello è attivo o assegnato, l'app chiede prima di disattivarlo e aggiornare le assegnazioni sul Web. |

Errori guidati segnalano spazio insufficiente, file incompleto o non valido, download da ripetere, ponte non disponibile, limite di modelli in chat o sincronizzazione in attesa.

### Catalogo

| Pulsante | Effetto |
|---|---|
| **«Aggiorna catalogo»** | Rilegge l'elenco dei modelli disponibili; richiede dashboard aperta con accesso Google e PIN sbloccato. |
| **«Frequenza e notifiche»** | Apre: campo **Intervallo in ore (1–168)** per il controllo periodico del catalogo; casella ☑ **Invia una notifica push per nuovi modelli compatibili e aggiornamenti** (arriva sul dispositivo già configurato per le notifiche); **Annulla**/**Salva**. |
| **«Ordina modelli»** | Scelta singola dell'ordinamento: Catalogo · Peso · Immagini · Novità · Prestazioni · Attivazione; **Annulla** chiude senza cambiare. |
| **«Chiudi»** | Chiude la finestra AI locale. |

### Feedback (supporto)

Il gruppo **Feedback** è riservato al supporto, con modalità sviluppatore verificata e tablet collegato: **«Esporta feedback»** e **«Importa feedback»**, con scelta **«Solo risposte e correzioni»** oppure **«Includi le foto delle prove»**, avanzamento, pulsante **«Interrompi»** ed esiti con conteggi. Le correzioni Includi/Escludi dello storico movimenti alimentano questo feedback.

## Privacy

- L'elaborazione locale avviene sul tablet: immagini e domande restano in casa quando la regola della tua installazione lo consente.
- Scarica modelli solo dal catalogo o da file ufficiale del fornitore, accettandone la licenza.
- Esporta feedback **con le foto** solo se sei consapevole del contenuto: può includere immagini delle prove e delle telecamere.
- Lo spazio occupato da modelli, cache e feedback è visibile in [Impostazioni](./impostazioni.md) › Gestione archiviazione, dove questi dati sono protetti dalla pulizia automatica.
