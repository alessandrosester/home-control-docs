---
title: "Installazione"
description: "Scenari, prerequisiti e procedura guidata di prima installazione di Home Control, quando la distribuzione è autorizzata."
sidebar_position: 1
---

# Installazione

:::caution Distribuzione autorizzata
Questa pagina descrive la procedura prevista per chi riceve Home Control tramite una **distribuzione autorizzata**. La wiki da sola non autorizza a ottenere, copiare, installare per terzi o ridistribuire il software, e non contiene download del software. Alcune procedure di distribuzione indipendente sono ancora **in verifica**: se un passaggio non è disponibile nella tua installazione, fermati e chiedi a chi te l'ha fornita, senza cercare scorciatoie.
:::

Non serve programmare: la prima installazione avviene con una procedura guidata. Servono però preparazione, dati veri e la possibilità di fermarsi se qualcosa non torna. Home Control non è un allarme certificato né un sistema di emergenza: lascia sempre un accesso manuale e misure fisiche indipendenti.

## Scenari possibili

| Scenario | Che cosa significa | Chi fa cosa |
|---|---|---|
| Casa già pronta | Qualcuno ha già preparato l'installazione e ti invita come proprietario, familiare o installatore di una casa | Tu accedi con il tuo account Google e il PIN della casa; non reinstalli nulla |
| Nuova installazione autorizzata | Un operatore fidato prepara uno spazio nuovo e vuoto e ti consegna i dati per la procedura guidata | Tu completi i sette passaggi e diventi amministratore di quella installazione e proprietario della prima casa |
| Installazione esistente da correggere | La casa funziona già, ma qualcosa va sistemato | Non si ripete la prima installazione: si usano amministrazione, diagnostica e backup |
| Distribuzione a terzi | Vorresti installare Home Control per altre persone o offrirlo ad altri | Non è promessa da questa wiki: serve un'autorizzazione esplicita e procedure verificate |

Una stessa persona può avere ruoli diversi in case diverse. Essere amministratore di un'installazione non dà accesso alle case degli altri; essere installatore di una casa non permette di amministrare l'intera installazione.

## Prerequisiti generici

Prima di iniziare, l'operatore che prepara l'installazione deve aver predisposto:

- un indirizzo del sito definitivo, raggiungibile con connessione sicura (HTTPS) valida;
- uno spazio di hosting adatto, con un **database dedicato e vuoto** e un suo utente dedicato: mai il database di un'altra applicazione o di un'altra casa;
- un'area privata, fuori dalle pagine pubbliche, per configurazione, chiavi e copie di sicurezza;
- un pacchetto ufficiale integro e verificato, ottenuto solo tramite la distribuzione autorizzata;
- un **codice monouso** di installazione, consegnato in privato dall'operatore, da usare entro la sua breve validità e mai da condividere o registrare;
- la possibilità di creare, in un proprio progetto Google, l'accesso Google per questa installazione;
- un account Google personale, protetto anche con verifica in due passaggi, che diventerà amministratore;
- i dati reali di chi gestisce l'installazione: gestore, hosting, paese del database e delle copie di sicurezza, tempi di conservazione, contatto per la privacy ed eventuale email di supporto;
- un piano di copie di sicurezza e ripristino già provato su una copia isolata.

Se manca anche uno solo di questi elementi, non iniziare. Una pagina di installazione raggiungibile non significa che chiunque possa rivendicare l'installazione: senza codice monouso valido la procedura non prosegue.

## Preparazione dal browser

Da Web 1.7.50 non servono riga di comando né impostazioni del server.

1. Carica il contenuto della cartella `webroot` del pacchetto nella cartella pubblica del tuo hosting.
2. Apri il sito. La prima pagina controlla PHP, estensioni, HTTPS e cartelle e indica che cosa manca.
3. Premi il pulsante per creare la cartella privata accanto a quella pubblica.
4. Con il gestore file dell’hosting apri `setup-code.php` nella cartella privata, copia il codice e incollalo nella pagina. Il codice dimostra che l’hosting è tuo.

Se l’hosting non permette una cartella accanto a quella pubblica, serve la preparazione da parte di un operatore.

## Procedura guidata in sette passaggi

La procedura mostra sempre a che passaggio sei e segnala gli errori in modo generico, senza esporre dati privati. L'interfaccia è predisposta in italiano, inglese, francese, spagnolo e tedesco.

### Passaggio 1 — Lingua e codice monouso

| Controllo | Effetto |
|---|---|
| Menu **Lingua** | Sceglie la lingua della procedura tra inglese, italiano, tedesco, spagnolo e francese |
| Pulsante **Scegli lingua** | Applica la lingua scelta |
| Campo **Codice di installazione monouso** | Campo mascherato e obbligatorio: accoglie il codice privato consegnato dall'operatore |
| Pulsante **Continua** | Verifica il codice e riserva l'installazione a questa procedura; con codice non valido non si prosegue |

### Passaggio 2 — Verifica dell'account Google

Qui colleghi l'account Google che amministrerà l'installazione. Le istruzioni a schermo guidano nella creazione dell'accesso Google per questa installazione: va copiata esattamente l'origine autorizzata mostrata, e **non va mai inserito il segreto** dell'accesso Google.

| Controllo | Effetto |
|---|---|
| Campo di sola lettura **Origine autorizzata** | Mostra il valore esatto da copiare nella configurazione Google |
| Campo **Identificativo di accesso Google** | Campo obbligatorio in cui incollare l'identificativo creato per questa installazione |
| Pulsante **Continua** | Salva l'identificativo e mostra il pulsante di accesso Google |
| Pulsante di accesso Google | Avvia la verifica dell'identità con l'account scelto |
| Messaggio di attesa | Indica che la procedura sta aspettando l'accesso Google |

Se ripeti la verifica più avanti, deve essere lo stesso account Google già collegato alla procedura: un account diverso viene rifiutato.

### Passaggio 3 — Documenti ufficiali

| Controllo | Effetto |
|---|---|
| Sezione espandibile **Licenza ufficiale** | Mostra il testo completo della licenza, di sola lettura |
| Sezione espandibile **Condizioni d'uso** | Mostra il testo ufficiale mostrato in questa fase, di sola lettura |
| Casella **Accetto la licenza e le condizioni ufficiali** | Obbligatoria: senza spunta non si prosegue |
| Pulsante **Continua** | Registra l'accettazione collegata al tuo account e alla versione dei documenti mostrati |

I documenti ufficiali sono separati dai documenti locali della tua installazione e non si modificano localmente. Se un testo è indicato come bozza o in revisione, non va presentato ad altri come già vigente.

### Passaggio 4 — Database dedicato e vuoto

La procedura verifica solo che il collegamento funzioni, che i permessi bastino e che il database sia vuoto. Un database già usato da altro non è idoneo.

| Controllo | Effetto |
|---|---|
| Campo **Host** | Indirizzo del database fornito dall'operatore; obbligatorio |
| Campo **Porta** | Porta del database; obbligatoria, con valore iniziale già proposto |
| Campo **Nome database** | Nome del database dedicato e vuoto; obbligatorio |
| Campo **Utente** | Utente dedicato a quel database; obbligatorio |
| Campo **Password** | Campo mascherato e obbligatorio; non va comunicata a familiari o installatori della casa |
| Pulsante **Continua** | Esegue le verifiche e avanza solo se il database è idoneo e vuoto |

### Passaggio 5 — Dati dell'installazione e del gestore

Questi dati alimentano i documenti locali di privacy e condizioni: devono descrivere la realtà, non essere inventati o copiati da un'altra installazione.

| Controllo | Effetto |
|---|---|
| Campo di sola lettura **Indirizzo del sito** | Mostra l'indirizzo definitivo fissato dall'operatore; non si cambia qui |
| Menu **Tipo di gestore** | Sceglie tra **Persona fisica** e **Azienda** |
| Campi **Nome**, **Indirizzo**, **Contatto privacy** | Identificano chi gestisce l'installazione; obbligatori |
| Campo **Dati di registrazione** | Dati dell'attività, se applicabili; facoltativo |
| Campo **Email di supporto** | Indirizzo locale per le segnalazioni; facoltativo e non crea alcun accesso alle case |
| Campi **Fornitore di hosting**, **Paese del database**, **Paese dei backup** | Dichiarano dove stanno installazione, dati e copie di sicurezza |
| Campo **Giorni di conservazione dei backup** | Dichiara per quanti giorni le copie vengono conservate |
| Menu **Meccanismo di trasferimento** | Dichiara la base del trasferimento dei dati: spazio economico europeo, decisione di adeguatezza, clausole contrattuali standard, entrambe, altro o da definire |
| Campo **Riferimento del trasferimento** | Dettaglio o riferimento del meccanismo scelto |
| Pulsante **Continua** | Genera l'anteprima dei documenti locali da revisionare |

Dichiarare hosting e copie di sicurezza nei documenti non crea copie né le ripristina: la protezione reale resta responsabilità di chi gestisce l'installazione.

### Passaggio 6 — Revisione dei documenti locali e avvio

Leggi i documenti in tutte le lingue che userai. Se i modelli non descrivono correttamente la tua situazione, interrompi e falli revisionare da un professionista prima di pubblicarli.

| Controllo | Effetto |
|---|---|
| Sezioni espandibili dei documenti locali | Mostrano privacy e condizioni locali in ciascuna lingua |
| Casella **Ho verificato e autorizzo la pubblicazione** | Obbligatoria: conferma revisione e autorizzazione a pubblicare |
| Casella **Ho preso visione dell'informativa privacy locale** | Obbligatoria |
| Casella **Accetto le condizioni d'uso locali** | Obbligatoria |
| Pulsante **Torna alle impostazioni** | Riporta al passaggio 5 senza avviare nulla |
| Pulsante **Inizializza installazione** | Avvia l'inizializzazione del solo database dedicato e vuoto; non sovrascrive né cancella dati esistenti |

### Passaggio 7 — Completamento

| Elemento | Significato |
|---|---|
| Titolo **Installazione completata** | La prima casa è pronta e la registrazione resta chiusa |
| **Identificativo del progetto** | Numero stabile che riconosce la casa; non è una password e non concede accesso |
| Collegamento **Apri Admin** | Porta al pannello di amministrazione dell'installazione |

Al termine, l'account Google verificato è amministratore dell'installazione e proprietario della prima casa. L'area casa resta separata e richiede accesso Google e PIN.

## Riverifica e blocchi

Nei passaggi dal 3 al 6 è presente il pulsante **Verifica nuovamente Google**. Riporta al passaggio 2 e scarta i dati del database e le accettazioni raccolti, per non conservare segreti o consensi oltre una nuova verifica di identità; lingua, codice e account già collegato restano vincolati alla procedura.

| Situazione | Che cosa fare |
|---|---|
| Procedura non disponibile o bloccata | Contatta chi gestisce l'hosting; non forzare nuovi tentativi |
| Installazione già esistente | Non viene reinizializzata: usa amministrazione e diagnostica |
| Interruzione durante l'avvio | Non cancellare dati o configurazioni per riprovare: serve diagnosi e ripristino locale da parte dell'operatore |
| Database non vuoto o non idoneo | Fermati: serve un database dedicato e vuoto, preparato dall'operatore |
| Documenti locali non adatti | Interrompi e falli revisionare prima di pubblicarli |

## Attivare le notifiche

Le notifiche passano da un servizio centrale gestito dall’autore di Home Control. Apri Admin, scheda **Notifiche**, e copia il codice di richiesta. Invialo all’autore: riceverai un codice di attivazione, valido solo per la tua installazione. Incollalo nella stessa pagina. Poi, su ogni telefono, accedi dall’app Android e consenti le notifiche.

## Subito dopo l'installazione

1. Entra nel pannello Admin e verifica progetto, stato e registrazione chiusa.
2. Controlla dati del gestore, supporto, hosting e copie di sicurezza dichiarati.
3. Rileggi i documenti locali pubblicati nelle lingue usate.
4. Entra nell'area casa, proteggi il PIN e completa la guida iniziale della casa vuota.
5. Collega un'integrazione alla volta, verificando account del produttore, permessi e stato prima della prima azione.
6. Non aprire la registrazione finché documenti, copie di sicurezza, supporto e regole di ammissione non sono pronti.
7. Conserva fuori dalle pagine pubbliche configurazione, chiavi e copie di sicurezza; il codice monouso usato non va riutilizzato né condiviso.
