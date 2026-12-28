---
title: "Amministrazione"
description: "Il pannello Admin di Home Control, scheda per scheda, con l'effetto di ogni controllo."
sidebar_position: 2
---

# Amministrazione

Il pannello **Admin** gestisce l'intera installazione: progetti, registrazione, utenti in forma amministrativa, documenti legali locali e aggiornamenti. È separato dall'area casa e usa una sessione propria: uscire dall'Admin non equivale a uscire dall'area casa e viceversa, quindi su un dispositivo condiviso chiudi entrambe le sessioni.

L'amministratore vede solo dati amministrativi minimi — progetto, proprietario, ruolo, stato, scadenze, accettazioni — e **non** entra nelle case, non guarda telecamere, non comanda dispositivi e non legge credenziali o PIN altrui. Se deve intervenire in una casa altrui, serve comunque una concessione da installatore per quella casa.

Prima delle schede può comparire una schermata legale obbligatoria, quando devi prendere visione o accettare documenti aggiornati.

| Controllo | Effetto |
|---|---|
| Elenco documenti con testo espandibile | Mostra i documenti applicabili e la loro versione |
| Casella privacy | Obbligatoria: registra la presa visione dell'informativa |
| Casella condizioni | Obbligatoria: registra l'accettazione delle condizioni |
| Casella marketing | Facoltativa e separata: non condiziona l'uso essenziale |
| Pulsante **Continua** | Registra le scelte e, se complete, apre il pannello |

Le schede sono sei: **Generale, Database, Progetti, Utenti, Documenti legali, Aggiornamenti**. Alcune voci compaiono solo quando la relativa funzione è attiva nell'installazione: registrazione pubblica, deleghe generalizzate e altre funzioni chiuse o in verifica non vanno promesse come disponibili.

## Scheda Generale

### Indirizzo del sito

| Controllo | Effetto |
|---|---|
| Campo **Indirizzo del sito** | Mostra l'indirizzo definitivo dell'installazione; può essere di sola lettura |
| Pulsante **Anteprima** | Mostra in anteprima indirizzo principale, indirizzo Admin e origine da autorizzare per l'accesso Google, senza cambiare nulla |
| ID di installazione portatile | Un unico ID da fornire al proprietario per il collegamento Android della sua casa: contiene i dati pubblici di instradamento e verifica necessari. Trattalo comunque come un dato da consegnare solo al proprietario, non da pubblicare o inoltrare ad altri. |

Cambiare indirizzo non si fa modificando questo campo: richiede la procedura di migrazione con l'operatore.

### Supporto

| Controllo | Effetto |
|---|---|
| Campo **Email di supporto** | Indirizzo locale per le segnalazioni; può restare vuoto se non offri supporto via email |
| Indicazione invio posta | Dice se l'invio è pronto o manca la configurazione |
| Pulsante **Applica** | Salva l'indirizzo; disattivato finché i dati non sono caricati |

Impostare un'email di supporto non crea un ruolo di supporto e non concede accesso alle case.

### Gestore locale, hosting e copie dichiarate

Questi dati alimentano i documenti legali locali e devono descrivere la realtà.

| Controllo | Effetto |
|---|---|
| Menu **Tipo di gestore** | Sceglie tra **Persona fisica** e **Azienda** |
| Campi **Nome**, **Indirizzo**, **Contatto privacy**, **Dati di registrazione** | Identificano chi gestisce l'installazione |
| Campi **Fornitore di hosting**, **Paese del database**, **Paese dei backup** | Dichiarano dove stanno installazione, dati e copie di sicurezza |
| Campo **Giorni di conservazione dei backup** | Dichiara i giorni di conservazione, da 0 a 3650 |
| Menu **Meccanismo di trasferimento** | Sceglie tra da definire, spazio economico europeo, decisione di adeguatezza, clausole contrattuali standard, entrambe o altro |
| Campo **Riferimento del trasferimento** | Dettaglio del meccanismo scelto |
| Pulsante **Applica** | Salva dati del gestore e dell'hosting; disattivato se la gestione legale non è attiva |

Questi campi dichiarano la situazione nei documenti: non creano copie di sicurezza, non le ripristinano e non spostano dati.

## Scheda Database

Serve a verificare e, solo quando consentito, aggiornare il collegamento al database. Non è uno strumento per sfogliare o modificare i dati delle case.

| Controllo | Effetto |
|---|---|
| Campi **Host**, **Porta**, **Nome database**, **Utente database** | Parametri di collegamento; tutti obbligatori |
| Campo **Password database** | Campo mascherato: non mostra quella esistente e si svuota dopo l'invio |
| Pulsante **Prova** | Verifica i parametri inseriti senza applicare il cambio |
| Pulsante **Aggiorna database** | Applica i nuovi parametri dopo conferma esplicita; disattivato quando l'aggiornamento non è consentito |
| Messaggio di stato | Riporta esito della prova o del salvataggio |

Prova sempre prima di aggiornare, tieni a portata di mano i parametri precedenti e una copia di sicurezza verificata: un cambio errato può rendere l'installazione irraggiungibile. Mai inserire i dati di un'altra installazione e mai comunicare la password a familiari o installatori.

## Scheda Progetti

### Preparazione e registrazione

La registrazione di nuovi progetti è **chiusa per impostazione predefinita** e, in molte installazioni, resta chiusa o controllata finché la distribuzione non è annunciata. Non presentarla come disponibile se l'interruttore non è attivo.

| Controllo | Effetto |
|---|---|
| Pulsante **Prepara struttura progetti** | Visibile solo quando serve su un'installazione esistente: prepara in modo additivo la struttura per più progetti, preservando i dati; non apre la registrazione e non trasferisce proprietà |
| Pulsanti **Annulla** / **Applica** nella conferma | Annullano oppure applicano la preparazione |
| Testo di stato registrazione | Dice se la registrazione è aperta o chiusa |
| Interruttore **Consenti registrazione pubblica** | Apre o chiude nuovi progetti su questa installazione; resta disattivato finché i documenti legali richiesti non sono pubblicati. Spegnendolo, i progetti esistenti non vengono cancellati |

Ogni nuovo registrato, quando la registrazione è attiva, riceve una casa vuota e separata, senza dispositivi o contenuti copiati da altri, e non diventa amministratore.

### Modalità e indirizzi autorizzati

Questa parte compare solo quando la politica degli indirizzi autorizzati è presente.

| Controllo | Effetto |
|---|---|
| Menu **Modalità** | Sceglie tra **Registrazione aperta** e **Solo indirizzi autorizzati** |
| Campo **Email** | Indirizzo Google da autorizzare; obbligatorio |
| Campo **Scadenza** | Data oltre la quale l'autorizzazione non vale più; obbligatoria |
| Campo **Fuso orario** | Fuso con cui interpretare la scadenza; obbligatorio |
| Pulsante **Aggiungi** | Inserisce l'indirizzo nell'elenco |
| Campi data e fuso di una riga esistente | Permettono di modificare scadenza e fuso di quell'indirizzo |
| Pulsante **Rinnova** | Salva la nuova scadenza; non riattivare in silenzio un'autorizzazione revocata per sicurezza |
| Pulsante **Revoca** | Chiede conferma e revoca l'autorizzazione; disattivato se già revocata |

Ogni riga mostra anche lo stato: in attesa, attivo, scaduto o revocato. Scadenza o revoca devono bloccare gli accessi collegati, senza cancellare automaticamente progetto e prove storiche.

### Elenco progetti e scadenze di progetto

| Controllo | Effetto |
|---|---|
| Riga progetto | Mostra proprietario e identificativo numerico stabile del progetto |
| Interruttore **Attivo/Inattivo** | Attiva o disattiva il progetto dopo conferma; disattivato quando non modificabile da qui. Disattivare non cancella |
| Campo **Data** della scadenza di progetto | Imposta la scadenza di accesso dell'intero progetto; obbligatorio |
| Campo **Fuso orario** | Fuso con cui interpretare la data; obbligatorio |
| Pulsante **Salva** scadenza | Chiede conferma e imposta o rinnova la scadenza del progetto |
| Pulsante **Revoca** scadenza | Chiede conferma e rimuove la concessione a scadenza; disattivato se non c'è scadenza |

La scadenza di progetto riguarda l'intera casa; la scadenza di un indirizzo autorizzato riguarda la singola persona. Nessuna delle due cancella il progetto.

## Scheda Utenti

| Controllo | Effetto |
|---|---|
| Menu **Progetto** | Filtra l'elenco: **Tutti** oppure un singolo progetto |
| Testo di stato | Spiega se la gestione membri è attiva o l'elenco è di sola lettura |
| Riga utente | Mostra account, progetto, ruolo — amministratore, proprietario, installatore o familiare — e stato: attivo, inattivo, disabilitato o rimosso |
| Interruttore di abilitazione | Spegnere disabilita la persona, accendere la riattiva; compare solo quando modificabile |
| Pulsante **Rimuovi** | Avvia la rimozione dell'appartenenza; compare solo quando modificabile |

Disabilitazione, riattivazione e rimozione aprono una finestra di conferma:

| Controllo | Effetto |
|---|---|
| Campo **PIN** | PIN numerico obbligatorio a conferma dell'operazione |
| Pulsante **Annulla** | Chiude senza modificare nulla |
| Pulsante **Applica** | Esegue l'operazione scelta |

Proprietari e amministratori non sono disabilitabili o rimovibili da questi controlli, e non si può eliminare l'unico amministratore da questa interfaccia. La rimozione deve revocare subito autorizzazioni, sessioni e dispositivi collegati, conservando solo le prove storiche richieste.

Anche il proprietario di una casa ha una vista membri limitata al proprio progetto, con gli stessi interruttore, pulsante di rimozione e conferma con PIN. Chi entra come installatore vede solo il proprio ruolo e i limiti del suo accesso, non l'elenco gestibile.

## Scheda Documenti legali

Gestisce i documenti **locali** dell'installazione. I documenti ufficiali dell'autore restano separati e non modificabili localmente; testi in bozza non vanno presentati come vigenti.

| Controllo | Effetto |
|---|---|
| Stato documento | Mostra versione e data di pubblicazione, oppure bozza o non disponibile |
| Menu tipo documento | Sceglie tra **Informativa privacy**, **Condizioni d'uso** e **Marketing** |
| Aree di testo per lingua | Testo del documento in italiano, inglese, francese, spagnolo e tedesco; disattivate se la gestione legale non è attiva |
| Sezione **Anteprima** | Mostra il testo risultante nelle cinque lingue, con i dati del gestore inseriti |
| Pulsante **Salva bozza** | Salva senza pubblicare |
| Pulsante **Pubblica** | Rende corrente la nuova versione; versioni precedenti e accettazioni storiche restano immutabili |

Privacy e condizioni complete e pubblicate sono necessarie prima di aprire la registrazione; il marketing resta facoltativo per l'utente. Una modifica sostanziale può richiedere nuova presa visione o accettazione. Se i modelli non descrivono correttamente l'installazione, fermati e falli revisionare da un professionista.

### Prove di accettazione

| Controllo | Effetto |
|---|---|
| Elenco account | Mostra per ciascun account ruolo e stato delle scelte su privacy, condizioni e marketing, con versione e data quando presenti |
| Pulsante **Esporta tutto** | Scarica le prove di accettazione di tutti gli account |
| Pulsante di esportazione per riga | Scarica le prove del singolo account, quando presente |

Le esportazioni contengono dati personali e prove legali: conservale in un luogo protetto, non inviarle a familiari o installatori e non pubblicarle.

## Scheda Aggiornamenti

| Controllo | Effetto |
|---|---|
| Riga **Versione installata** | Mostra la versione attualmente in uso |
| Riga **Versione disponibile** | Mostra l'ultima versione compatibile rilevata, o un trattino se sconosciuta |
| Stato e data di verifica | Dicono se c'è un aggiornamento, se è già aggiornato, incompatibile o non disponibile, e quando è stato controllato |
| Sezione **Note di rilascio** | Mostra le note, solo se presenti |
| Pulsante **Controlla** | Forza una nuova verifica; disattivato durante un'operazione in corso |
| Pulsante **Scarica** | Scarica e prepara il pacchetto ufficiale disponibile; preparare non installa ancora |
| Campo **File pacchetto** | Accetta solo il tipo di archivio previsto, per il caricamento manuale |
| Pulsante **Carica** | Invia il pacchetto scelto per verifica e preparazione |
| Pulsante **Installa aggiornamento verificato** | Dopo conferma, mette in coda il pacchetto verificato per l'installazione locale qualificata; il sito potrebbe entrare in manutenzione |

Usa solo pacchetti ufficiali verificati: un archivio non è affidabile solo per il suo tipo. Prima di aggiornare servono copia di sicurezza ripristinabile e avviso agli utenti. L'aggiornamento automatico senza intervento non va promesso: il browser prepara e mette in coda, l'applicazione spetta al processo locale dell'hosting qualificato. Dettagli in [Aggiornamenti e migrazione](aggiornamenti-e-migrazione).
