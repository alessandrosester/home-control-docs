---
title: "Aggiornamenti e migrazione"
description: "Aggiornamenti verificati, copie di sicurezza, migrazione, trasferimento e chiusura, con le cautele necessarie."
sidebar_position: 3
---

# Aggiornamenti e migrazione

Aggiornare, spostare o chiudere un'installazione sono operazioni dell'amministratore locale e dell'operatore di hosting, non dei familiari o dell'installatore di una casa. Alcune di queste procedure sono ancora in verifica per la distribuzione a terzi: se la tua installazione non le mostra o chi te l'ha fornita non le ha autorizzate, non improvvisare.

## Aggiornamenti

La scheda **Aggiornamenti** del pannello Admin distingue quattro momenti: verifica, scaricamento o caricamento con preparazione, messa in coda e installazione effettiva da parte del processo locale qualificato dell'hosting. Un pacchetto preparato non è ancora installato, e l'aggiornamento automatico senza intervento non va promesso.

| Controllo | Effetto |
|---|---|
| Pulsante **Controlla** | Forza una nuova verifica di disponibilità |
| Pulsante **Scarica** | Scarica e prepara il pacchetto ufficiale disponibile, senza installarlo |
| Campo **File pacchetto** e pulsante **Carica** | Inviano un pacchetto scelto manualmente per verifica e preparazione |
| Pulsante **Installa aggiornamento verificato** | Dopo conferma, mette in coda il pacchetto verificato; il sito potrebbe entrare in manutenzione |
| Stato del processo | Mostra installazione in attesa o in coda, installata dal processo locale, oppure annullata con ripristino della versione precedente |

Regole pratiche:

- usa solo pacchetti ufficiali verificati: integrità, compatibilità e provenienza contano più del tipo di archivio; diffida di pacchetti ricevuti da terzi o modificati;
- prima di aggiornare, prepara una copia di sicurezza ripristinabile e avvisa gli utenti della possibile manutenzione;
- configurazione privata, dati, chiavi e contenuti dell'installazione devono essere preservati;
- se l'aggiornamento fallisce, deve intervenire il ripristino alla versione precedente verificata: controlla lo stato prima di riaprire l'uso normale e non forzare installazioni ripetute su un sistema incerto;
- l'app Android segue il suo canale separato: aggiornare il sito non aggiorna telefoni e tablet.

## Copie di sicurezza: responsabilità dell'operatore

Nel pannello Admin **non c'è un pulsante di copia o ripristino**: i campi su paese e giorni di conservazione servono solo a dichiarare la politica nei documenti legali. La copia di sicurezza è responsabilità di chi gestisce l'installazione, insieme all'operatore di hosting.

Una copia utile deve includere, in forma protetta e coerente:

- i dati dell'installazione;
- la configurazione privata e la chiave di protezione originale: senza di essa, profili, credenziali e riferimenti protetti possono diventare illeggibili anche con i dati intatti;
- i contenuti persistenti da conservare, come immagini di riferimento e mappa privata se presente;
- le regole del server e le attività pianificate;
- le configurazioni di notifica e integrazione necessarie al ripristino.

Conserva le copie cifrate, con accesso limitato e fuori dalle pagine pubbliche. Prova il ripristino su una copia isolata prima di averne bisogno: una copia mai provata non è una garanzia. Mai includere copie, chiavi o credenziali in segnalazioni o archivi pubblici.

## Migrazione su altro indirizzo o hosting

La migrazione è un'operazione da operatore, non un pulsante per l'utente finale. In sintesi sicura:

1. Prepara una copia verificata e una copia isolata di prova, con indirizzo e database separati.
2. Nella nuova sede usa solo il pacchetto verificato ottenuto tramite distribuzione autorizzata, mantenendo configurazione e dati fuori dalle pagine pubbliche.
3. Ripristina dati e contenuti con la stessa chiave di protezione originale; non rigenerarla.
4. Aggiorna indirizzo definitivo, autorizzazioni di accesso Google, connessione sicura, attività pianificate e configurazioni di notifica.
5. Verifica accesso Google, PIN, progetto, dispositivi, notifiche, telecamere e revoche, senza inviare comandi reali non pianificati.
6. Sull'app Android, conferma esplicitamente che la nuova sede è la stessa installazione prima di salvare il nuovo indirizzo: sessioni e autorizzazioni non si trasferiscono senza nuova verifica, e l'hardware può richiedere una riassociazione esplicita.
7. Concorda finestra di fermo, passaggio finale e piano di ritorno; mantieni la vecchia sede finché la nuova non è stabile, evitando automazioni duplicate.

Gli identificativi dell'installazione e del progetto aiutano a riconoscere la continuità, ma da soli non concedono accesso e non provano che una nuova sede sia fidata. Se la verifica di continuità fallisce, resta sulla vecchia configurazione e non inviare credenziali alla nuova sede.

## Trasferimento di una casa: con cautela

Il trasferimento di proprietà di una casa e quello dell'amministrazione generale sono due operazioni separate. Sono predisposti ma **non ancora disponibili in modo generale**: questa wiki non li promette e non indica date. Finché non vengono abilitati e annunciati, non esiste una procedura da seguire in autonomia.

Il comportamento previsto, quando sarà abilitato, protegge entrambe le parti: invito monouso con scadenza breve a un destinatario verificato, doppia conferma con verifica Google e PIN mostrando identità e casa, possibilità di revocare prima dell'accettazione, identificativo e dati della casa preservati, identità, PIN, sessioni e preferenze personali del vecchio proprietario non trasferiti, inviti e autorizzazioni precedenti revocati, collegamenti hardware da riassociare con le credenziali del nuovo proprietario e credenziali storiche mai consegnate in chiaro.

## Rimozioni e chiusura

| Azione | Effetto | Che cosa non fa |
|---|---|---|
| Disabilitare una persona | Blocca il suo accesso mantenendo la registrazione per un'eventuale riattivazione controllata | Non cancella le prove storiche |
| Riattivare una persona | Ripristina solo l'accesso corrente previsto | Non fa rivivere concessioni revocate o scadute |
| Rimuovere una persona | Chiude l'appartenenza e deve revocare sessioni, dispositivi e autorizzazioni collegate | Un comando già accettato dal dispositivo prima della revoca potrebbe comunque completarsi |
| Spegnere la registrazione | Impedisce nuovi progetti | Non cancella quelli esistenti |
| Revocare un indirizzo o impostare una scadenza | Blocca gli accessi collegati | Non cancella automaticamente progetto e prove |
| Disattivare un progetto | Lo rende inattivo dopo conferma | Non è una cancellazione definitiva |

Ogni operazione su una persona richiede conferma con PIN. Dopo la rimozione, verifica che la persona non veda più la casa e che dispositivi di notifica e accessi speciali siano stati revocati.

:::caution Nessuna cancellazione definitiva dall'interfaccia
Non è documentata una funzione di disinstallazione, cancellazione account o cancellazione definitiva di una casa dal pannello Admin, e non vanno promessi tempi di cancellazione. Rimuovere l'app da telefono o tablet non cancella la casa e non revoca da sola gli inviti.
:::

Prima di dismettere un'installazione, l'operatore deve almeno: avvisare proprietari e membri e revocare inviti, installatori e autorizzazioni; esportare solo ciò che serve per obblighi legali o contabili, proteggendo le prove di accettazione; decidere con i proprietari la sorte di dati, immagini, registrazioni, copie e credenziali dei produttori; scollegare o revocare presso i produttori le autorizzazioni non più necessarie; rimuovere in modo sicuro configurazione privata, chiavi, dati, contenuti e copie secondo la politica dichiarata e le regole applicabili; verificare che indirizzo, app e dispositivi non puntino più a un'installazione rimossa o sostituita.
