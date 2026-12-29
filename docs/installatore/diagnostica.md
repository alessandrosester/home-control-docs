---
title: "Diagnostica"
description: "Controlli pratici per installatore e amministratore quando qualcosa è offline o non risponde, senza esporre segreti."
sidebar_position: 4
---

# Diagnostica

Home Control dichiara onestamente il proprio stato: se un servizio è irraggiungibile o un dato è vecchio, l'interfaccia lo segnala come non disponibile, non aggiornato o non verificabile e disabilita i comandi, invece di mostrare uno stato presunto. «Comando accettato» non significa «cancello chiuso»: senza un sensore fisico non c'è conferma di posizione.

Lavora per esclusione, dal più semplice al più specifico, e annota ora e sintomo prima di cambiare impostazioni. Non è un sistema di emergenza: se c'è un rischio fisico, usa accesso manuale e misure indipendenti.

## Controlli pratici

### Accesso e rete

| Sintomo | Controlli |
|---|---|
| Schermata di rete non disponibile | Verifica Wi-Fi o dati mobili del dispositivo; attendi la riconnessione automatica e usa **Riprova**. I comandi restano bloccati finché la rete non torna, per evitare comandi a vuoto |
| Accesso Google non completa | Usa lo stesso account autorizzato; nell'app Android la richiesta di autorizzazione scade dopo pochi minuti, quindi ripeti dal pulsante di accesso nel browser esterno |
| PIN rifiutato | Accedi con l’account Google corrispondente al Gmail autorizzato e inserisci il PIN della casa. Chiedi il PIN al proprietario in privato. Se hai accesso a più case, seleziona quella giusta prima di inserire il PIN. |
| Casa non più visibile | La dashboard mostra solo i plugin autorizzati con dispositivi o funzioni disponibili. Se è vuota, verifica l’account e chiedi al proprietario di controllare i plugin. Puoi cambiare lingua, tema e notifiche personali. La configurazione della casa resta al proprietario. |
| Collegamento app da confermare | Confronta l'impronta di collegamento mostrata dall'app con quella fornita dall'amministratore prima di confermare; mai collegarsi a indirizzi ricevuti da sconosciuti |

### Plugin e dispositivi offline

| Sintomo | Controlli |
|---|---|
| Un'intera integrazione è offline | Verifica che il servizio del produttore sia attivo per la casa, che l'account del produttore sia quello giusto e che le sue autorizzazioni non siano scadute o revocate |
| Un solo dispositivo non risponde | Controlla alimentazione e rete del dispositivo, poi aggiorna lo stato: se il dato è vecchio, l'interfaccia deve dichiararlo |
| Comando accettato ma nessun movimento | Il riscontro conferma l'accettazione, non la posizione fisica: verifica sul posto, alimentazione e meccanica, senza ripetere impulsi alla cieca |
| Sezione assente nell'app Android | Le sezioni seguono plugin attivi, ruolo e tipo di dispositivo: una scheda batteria, per esempio, ha senso sul tablet e non sul telefono |

### Notifiche

| Sintomo | Controlli |
|---|---|
| Nessuna notifica sul telefono | Verifica il permesso notifiche Android, le categorie attive per la casa e che il dispositivo sia tra i destinatari autorizzati |
| Notifica con foto mancante | Nello storico dell'evento è indicato se la foto era allegata, mancante o non confermata, e perché una notifica non è partita: fuori fascia oraria, intervallo attivo, categoria disattivata o nessun destinatario |
| Avvisi batteria tablet assenti | Controlla soglia impostata, permesso notifiche e che il servizio in background del tablet sia consentito da Android |

Le notifiche non sono garantite in tempo reale: non basare su di esse la sicurezza fisica.

### Telecamere

| Sintomo | Controlli |
|---|---|
| Telecamere visibili a casa ma non fuori | In casa si usa la rete locale; fuori casa serve il tablet ponte attivo sul Wi-Fi di casa oppure il collegamento remoto del registratore, se configurato. Nessuna porta va esposta a Internet |
| Immagini ferme o in ritardo | Fuori casa arrivano fotogrammi aggiornati mentre un browser autorizzato li richiede, non un video continuo: un ritardo è normale, un blocco prolungato va segnalato |
| Accesso telecamere rifiutato | Le credenziali del registratore restano protette sul dispositivo o nella casa: se la password del registratore cambia, va aggiornata anche dove è configurata, dal proprietario o da chi è autorizzato |
| Eventi di movimento strani | Controlla categorie attive per canale, fascia oraria, intervallo tra avvisi e zone di esclusione; correggi gli eventi con Includi/Escludi invece di disattivare tutto |

### Tablet, batteria e intelligenza artificiale locale

| Sintomo | Controlli |
|---|---|
| Presa di ricarica non segue le soglie | Verifica presa associata, soglie di riaccensione e spegnimento, intervallo di controllo e timer di sicurezza; se disattivi la funzione con la presa spenta e il ripristino non è confermato, riaccendila manualmente |
| Analisi locale non parte | Controlla che il tablet sia il dispositivo abilitato per l'analisi locale, che un modello sia attivo e che ci sia spazio libero; senza modello attivo alcune funzioni mostrano un avviso esplicativo |
| App lenta o spazio pieno | Controlla lo spazio del dispositivo e la pulizia dei temporanei vecchi: modelli, configurazioni e cronologie sono protetti e non vanno cancellati a mano |

## Modalità sviluppatore: solo su richiesta del supporto

La modalità sviluppatore sblocca registri dettagliati, prove e rapporti tecnici. Attivala **solo su richiesta del supporto fidato** e disattivala dopo l'intervento. I rapporti esportati sono ripuliti dai segreti, ma possono contenere orari, nomi dei dispositivi e cronologia eventi: inviali solo al supporto ufficiale o all'installatore autorizzato, mai in luoghi pubblici.

## Che cosa raccogliere per il supporto, senza segreti

Una buona segnalazione contiene:

- che cosa ti aspettavi e che cosa è successo, con data e ora;
- casa e ruolo con cui eri entrato (proprietario, familiare, installatore, amministratore), senza dati di accesso;
- dispositivo usato (telefono, tablet, computer) e se eri in casa o fuori;
- sintomo preciso: messaggio mostrato, stato dichiarato, dispositivo o canale coinvolto;
- che cosa hai già provato e con quale esito;
- foto o brevi video solo se scelti volontariamente e senza persone o dettagli privati non necessari.

Non inviare mai: PIN, password, codici monouso, credenziali dei produttori o del registratore, chiavi, copie di sicurezza, esportazioni complete di utenti o prove di accettazione, immagini private non necessarie. Se il supporto ti chiede un segreto, fermati e verifica chi te lo sta chiedendo.
