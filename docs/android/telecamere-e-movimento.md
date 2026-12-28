---
title: "Telecamere e movimento"
description: "Collegamento telecamere in casa e da remoto, notifiche di movimento per canale, area di esclusione, storico, residenti, registrazioni e ponte per il Web."
sidebar_position: 5
---

# Telecamere e movimento

Questa parte riguarda il dispositivo abilitato per l'AI locale (di solito il tablet in casa), se il plugin telecamere è attivo per la tua casa. La scheda si chiama **Dahua**; senza quel plugin resta solo la sezione del ponte per l'AI locale (scheda **Bridge AI**). Le credenziali delle telecamere restano protette sul dispositivo e non vengono inviate al sito durante le prove.

## Collegamento al registratore

In casa l'app usa subito il collegamento locale; fuori casa, se attivo, subentra il collegamento remoto, altrimenti serve la Wi-Fi di casa o una VPN.

| Controllo | Valori (default) | Effetto |
|---|---|---|
| **Indirizzo del registratore (DVR)** | Fornito dall'installatore | Indirizzo locale del registratore delle telecamere. |
| **Porta HTTP** | 1–65535 (80) | Porta del collegamento locale. |
| **Utente DVR** | "admin" di default | Utente del registratore; meglio un utente dedicato di sola visualizzazione. |
| **Password DVR** | Campo mascherato | Salvata in modo protetto sul dispositivo. Se cambi la password sul registratore, aggiornala anche qui. |
| **Canali attivi da diagnosticare** (es. 1,2,3,4,5) | Sincronizzato dalla dashboard Web | Elenco dei canali telecamera attivi, correggibile qui. |
| Pulsante **«Configura telecamere»** | — | Apre la configurazione delle notifiche di movimento per canale (sotto). |
| Pulsante **«Intervallo e rapporti»** | — | Apre intervallo predefinito tra avvisi e rapporti di guasto (sotto). |
| Pulsante **«Testa DVR · Canale 1»** | — | Verifica diretta di indirizzo, porta, autenticazione e immagine del canale 1; l'esito mostra la dimensione dell'immagine oppure i rimedi. Non salva e non invia la password al sito. |
| ☑ **Attiva collegamento remoto (P2P) quando il registratore non è raggiungibile in rete locale** | Spento di default | Fuori casa (rete mobile o altra Wi-Fi) raggiunge il registratore tramite il suo servizio remoto, con le stesse credenziali e senza aprire porte sul router. Il registratore deve risultare online nel suo servizio; la prima connessione fuori casa può richiedere alcuni secondi. |
| **Numero seriale (SN) del DVR** | — | Necessario per il collegamento remoto. |
| Pulsante **«Test collegamento remoto»** | — | Prova il collegamento remoto anche da casa, con immagine reale del canale 1. Può richiedere attese lunghe; l'esito è in linguaggio semplice. |

Altre prove e diagnostiche dettagliate (stabilità del collegamento remoto, verifica di tutti i canali, stato dei flussi locali) sono riservate al supporto/installatore in modalità sviluppatore.

:::warning
Inquadra solo la tua proprietà, informa familiari e ospiti, proteggi le credenziali del registratore come quelle di casa e usa le aree di esclusione per strade e proprietà dei vicini.
:::

## Notifiche di movimento per telecamera

Dal pulsante **«Configura telecamere»** si apre l'elenco **«Notifiche movimento»** con i canali (nome telecamera o «Canale N»). Tocca un canale per aprire la sua finestra:

| Controllo | Default | Effetto |
|---|---|---|
| **Nome telecamera** | Vuoto | Nome mostrato nelle notifiche e nello storico (es. «Ingresso»). |
| ☑ **Persone** | Spento | Avvisa quando viene rilevata una persona. |
| ☑ **Veicoli** | Spento | Avvisa per i veicoli. |
| ☑ **Biciclette** | Segue persone/veicoli finché non la imposti | Avvisa per le biciclette. |
| ☑ **Animali** | Spento | Avvisa per gli animali. |
| Pulsante **«Area rossa di esclusione»** | — | Apre l'editor della zona da ignorare (sotto). Richiede motore AI locale scelto e modello attivo sul tablet; altrimenti compare un avviso esplicativo. |
| **Blocco nuovi movimenti sul canale (secondi)** | 60 (0–3600) | Intervallo minimo tra un avviso e il successivo sullo stesso canale, per non ricevere raffiche di notifiche. |

Nelle versioni di prova interne, le soglie del rilevatore locale per giorno e notte sono configurabili separatamente (predefinite **70%** ciascuna) e restano indipendenti dalle soglie cloud. L'inizio e la fine reali del movimento sono distinti dall'intervallo tra notifiche: l'attesa tra un avviso e il successivo non cancella l'evento, che resta nello storico.
| ☑ **Sempre** (orari notifiche) | Acceso | Avvisi a ogni ora. Disattivandolo compaiono gli orari di fascia. |
| **Dalle / Alle** (selettori ora) | 22:00–07:00 | Fascia oraria in cui gli avvisi sono consentiti; i due orari devono essere diversi. |
| ☑ **Invia fuori fascia se l'antifurto è inserito** | Spento | Eccezione: con antifurto inserito gli avvisi partono anche fuori fascia. |
| **Annulla / Salva** | — | «Salva» applica le modifiche solo a questo canale. |

La finestra **«Intervallo e rapporti»** vale per tutte le telecamere:

| Controllo | Valori (default) | Effetto |
|---|---|---|
| **Intervallo predefinito per telecamera (secondi)** | 0–3600 (60) | Intervallo tra avvisi proposto per i canali. |
| ☑ **Invia un rapporto email quando si verifica un guasto** | — | Invia un rapporto al destinatario configurato sul Web in caso di guasto. |
| **Annulla / Salva** | — | Applica o scarta le modifiche globali. |

I destinatari degli avvisi li gestisce l'account sul lato Web: qui non si sceglie un telefono.

### Area rossa di esclusione

Mostra l'anteprima della telecamera. Tocca **quattro vertici in ordine** lungo il contorno della zona da escludere (per esempio la strada, un cancello che si muove, un veicolo parcheggiato).

| Pulsante | Effetto |
|---|---|
| **«Ridisegna»** | Cancella i vertici per ricominciare. |
| **Annulla** | Chiude senza salvare. |
| **Salva** | Salva la zona: i soggetti interamente dentro l'area rossa non generano avvisi. |

## Storico movimenti

L'elenco **«Storico movimento»** mostra gli eventi con nome telecamera e ora («Nessun evento registrato» se vuoto).

| Pulsante | Effetto |
|---|---|
| **«Eventi precedenti»** / **«Più recenti»** | Scorrono l'elenco nel tempo. |
| **«Chiudi»** | Chiude lo storico. |

Il dettaglio di un evento (titolo = nome telecamera) mostra descrizione, **stato della notifica** (pubblicata, accettata, in invio, fuori fascia oraria, intervallo attivo, categoria disattivata, nessun destinatario; foto allegata, mancante o non confermata), tempi di analisi e consegna, eventuale conferma del rilevatore locale e le immagini **«Ritaglio persona»** e **«Fotogramma completo»** con i tempi di acquisizione.

Con **«Includi»** ed **«Escludi»** insegni al sistema a distinguere gli avvisi utili da quelli inutili:

| Azione | Motivi nel menu a tendina | Effetto |
|---|---|---|
| **«Includi»** | Avviso corretto · Persona da segnalare · Veicolo da segnalare · Persona con pacco · Corriere con furgone · Ospiti · Postino · Tecnico | Conferma che l'evento era da segnalare. |
| **«Escludi»** | Avviso da escludere · Nessuna persona o veicolo · Foto troppo buia o incerta · Movimento del cancello · Veicolo parcheggiato · Persona di casa | Segnala un falso avviso. |

In entrambi i casi puoi aggiungere un **motivo facoltativo** in testo libero, poi **Annulla** o **Salva** («Correzione salvata»). **«Chiudi»** torna all'elenco.

## Residenti sul tablet

Se presente per la tua casa/dispositivo, la finestra **«Residenti sul tablet»** aiuta a riconoscere le persone di casa e ridurre gli avvisi inutili (motivo «Persona di casa» nello storico).

| Controllo | Effetto |
|---|---|
| Elenco profili (nome · numero di foto di esempio) | Tocca un profilo per aprirlo. |
| **«Crea residente»** | Chiede il **nome del residente** (Annulla/Salva). |
| **«Aggiungi foto»** | Aggiunge foto tramite il selettore Android. Servono almeno **tre foto nitide e diverse** per profilo. |
| **«Elimina»** | Rimuove profilo e foto confermate dal tablet, dopo conferma. |
| **«Esporta»** | Salva un file con nomi e foto confermate nella destinazione scelta con **«Scegli file»**. |
| **«Importa»** | Legge un file scelto da te e riporta quante foto di esempio sono state importate. |
| **«Chiudi»** | Chiude la finestra. |

:::warning
Usa le foto dei residenti solo con il consenso degli interessati. Il file esportato contiene nomi e foto: custodiscilo come un documento d'identità. Le foto restano sul tablet; l'esportazione avviene solo se la chiedi tu.
:::

## Registrazioni

La finestra **«Registrazione DVR»** per canale recupera la registrazione dal registratore o dalla memoria e la riproduce nel riquadro video. Gli stati sono dichiarati in chiaro: in riproduzione, completata, non supportata, oppure non disponibile con i rimedi (connessione, orario, registrazione sovrascritta).

| Pulsante | Effetto |
|---|---|
| **«Scarica video»** | Salva il video nella cartella Download/Home Control del dispositivo. Se il formato originale non è convertibile, viene scaricato l'originale. |
| **«Condividi MP4»** | Prepara il video e apre la condivisione Android. |
| **«Chiudi»** | Chiude la finestra. |

## Ponte telecamere per il Web

Il tablet in casa può fare da **ponte**: resta sulla Wi-Fi di casa e fornisce le immagini delle telecamere alla dashboard Web quando sei fuori, senza aprire porte sul router. Partono fotogrammi aggiornati (non video continuo) e solo mentre un browser autorizzato con accesso Google e PIN li richiede.

| Controllo | Effetto |
|---|---|
| ☑ **Abilita questo dispositivo come ponte telecamere per Home Control Web** | Attiva il ponte (senza plugin telecamere la dicitura parla di ponte condiviso per Home Control e AI locale). |
| Stato e **account Web associato** | Mostra se il ponte è connesso (con i canali richiesti), in attesa di browser, offline con il motivo, revocato o in errore su un canale; e a quale account è associato, oppure «non associato». |
| Pulsante **«Riassocia Camera Bridge al mio account Google»** | Alla pressione di «Salva» il tablet si riassocia con l'accesso Google e il PIN attivi nell'app. |

Alla prima attivazione il ponte si associa all'account Web aperto nell'app: salva prima un eventuale nuovo indirizzo della dashboard, poi attiva il ponte. Se la casa è stata trasferita o condivisa (se attivo per la tua casa), l'associazione guidata dal Web chiede indirizzo, porta e credenziali del registratore, con eventuale numero seriale per il collegamento remoto di riserva; le credenziali restano protette solo per quella associazione.
