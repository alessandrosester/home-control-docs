---
title: "Impostazioni dell'app"
description: "Struttura a tre schede delle impostazioni Android e scheda Generali completa — ID progetto, AI locale, biometria, schermo, archiviazione e diagnostica."
sidebar_position: 4
---

# Impostazioni dell'app

Si aprono con la **pressione prolungata del tasto Volume +** dalla dashboard (con eventuale sblocco prima, se il salvaschermo protetto è attivo).

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

La dashboard mostra solo i plugin autorizzati con dispositivi o funzioni disponibili. Se è vuota, verifica l’account e chiedi al proprietario di controllare i plugin. Puoi cambiare lingua, tema e notifiche personali. La configurazione della casa resta al proprietario.

Nelle impostazioni dell’app puoi attivare lo sblocco biometrico per questo account, questa casa e questo dispositivo. Android accetta le biometrie registrate sul dispositivo. Su un telefono condiviso usa il PIN se altre persone hanno registrato un’impronta. Dopo una modifica del PIN o delle impronte può servire una nuova attivazione.

## Proprietario

La barra superiore è fissa: mostra il nome dell'app con la versione installata e due pulsanti.

| Pulsante | Effetto |
|---|---|
| **«Chiudi»** | Esce **senza salvare** le modifiche in sospeso. |
| **«Salva»** | Valida e applica tutto; in alto compare l'esito (✓ tutto bene, ⚠ qualcosa da correggere). |

Ogni sezione ha un'**icona informativa** che apre la spiegazione in linguaggio semplice. L'accesso alle impostazioni tecniche può essere limitato dal ruolo del tuo account: per modificare hardware già associato servono accesso Google attivo e PIN sbloccato.

## Le tre schede

| Scheda | Quando compare | Contenuto |
|---|---|---|
| **Generali** | Sempre | ID progetto, AI locale, archiviazione, diagnostica, sicurezza/biometria, schermo, Android Auto (se attivo). |
| **Shelly** | Solo su tablet (non telefono) e con plugin prese attivo | Ottimizzazione ricarica batteria, avviso batteria bassa, storico. Vedi [Tablet e batteria](./tablet-e-batteria.md). |
| **Dahua** (oppure **Bridge AI** se il plugin telecamere non è attivo) | Solo se il dispositivo è abilitato per l'AI locale | Telecamere, notifiche di movimento, ponte telecamere. Vedi [Telecamere e movimento](./telecamere-e-movimento.md). |

Se una scheda manca, la funzione corrispondente non è attiva per la tua casa/dispositivo.

## Scheda Generali

### ID progetto

| Controllo | Effetto |
|---|---|
| **ID progetto** | Numero identificativo della casa, selezionabile e copiabile. Visibile solo dopo accesso Google e sblocco PIN (altrimenti compare «Accedi e sblocca la dashboard per visualizzare l'ID»). Utile da comunicare al supporto. |
| Pulsante **«Collega con ID»** | Compare solo su installazioni esistenti non ancora verificate: verifica l'identità della casa attuale con confronto dell'impronta (vedi [Primo avvio](./primo-avvio.md)), senza azzerare hardware o dati locali. |

### AI locale (ingresso)

Visibile solo sui dispositivi idonei.

| Controllo | Effetto |
|---|---|
| Pulsante **«Dispositivo abilitato per AI locale»** (con nome del dispositivo) | Apre la scelta a opzione singola: **«Nessun dispositivo»** oppure **questo dispositivo**. Abilitare questo dispositivo lo rende il tablet AI della casa e fa comparire la scheda telecamere/ponte e il pulsante dei modelli; disabilitarlo li nasconde. |
| Pulsante **«Modelli compatibili e Automazioni»** | Apre la gestione dei modelli AI locali (vedi [Assistente locale](./assistente-locale.md)). |

### Sicurezza — sblocco biometrico

Lo stato è scritto in chiaro: attiva, disattivata, oppure biometria forte non disponibile su questo dispositivo (in tal caso si usa il PIN).

| Pulsante | Effetto |
|---|---|
| **«Attiva sblocco biometrico»** | Chiede il PIN a 6 cifre («Conferma PIN Home Control», campo mascherato, pulsanti **Annulla**/**Continua**), poi la verifica biometrica Android. L'attivazione è immediata, indipendente da «Salva». |
| **«Disattiva sblocco biometrico»** | Chiede conferma, ricordando che il PIN tradizionale resta disponibile. |

La biometria è facoltativa, vale solo su questo dispositivo (impronta o altra biometria forte) e non sostituisce il PIN: il PIN resta verificato dalla casa e sempre disponibile come alternativa con «Usa PIN». Se il PIN della casa cambia, la biometria si disattiva e va riattivata qui.

### Schermo e luminosità

| Controllo | Valori (default) | Effetto |
|---|---|---|
| **Normale (%)** | 1–100 (80) | Luminosità durante l'uso. |
| **Riposo (%)** | 0–100 (20) | Luminosità in riposo, uguale giorno e notte. |
| **Opacità diurna (%)** | 0–100 (100) | Intensità di testi, icone, meteo e batteria del salvaschermo di giorno, senza cambiare la luminosità del display. |
| **Opacità notturna (%)** | 0–100 (70) | Come sopra, di notte. |
| **Inattività prima del riposo (secondi)** | 5–3600 (60) | Dopo quanti secondi senza tocchi parte riposo o salvaschermo. |
| ☑ **Spegni lo schermo con Android anziché oscurarlo** | Spento di default | Delega lo spegnimento ad Android. Esclude il salvaschermo con orologio. |
| ☑ **Salvaschermo con orologio e meteo (tocco per sbloccare)** | Spento di default | Attiva il salvaschermo descritto in [Uso quotidiano](./uso-quotidiano.md). Esclude lo spegnimento nativo: attivarne uno disattiva l'altro. |
| ☑ **Richiedi autenticazione per uscire dal salvaschermo (PIN o biometria)** | Acceso di default | Il tocco blocca la sessione e richiede lo sblocco. Se la biometria non è disponibile, la dicitura indica «sempre PIN». |

Il salvaschermo funziona con l'app aperta; Android può comunque sospenderla.

### Gestione archiviazione

Mostra quanto spazio occupa l'app e permette una pulizia prudente dei soli file temporanei vecchi.

| Elemento | Significato / effetto |
|---|---|
| Tabella **Spazio dispositivo** | Spazio totale Android, dimensioni dell'app, dati utente, cache e spazio libero. |
| **Dettaglio file rilevati** | Stima per categoria: modelli AI scaricati, cache protetta dei motori AI, feedback e riferimenti AI protetti, dashboard, file di sessione telecamere remote, configurazioni, altra cache/altri dati. I download salvati fuori dall'app non sono inclusi. |
| Stato pulizia automatica | Indica la pulizia giornaliera e l'ultima esecuzione, con file rimossi e spazio liberato. Android può rinviare la pulizia automatica. |
| Pulsante **«Aggiorna spazio»** | Rilegge i valori mostrati. |
| Pulsante **«Pulisci temporanei oltre 7 giorni»** | Rimozione immediata dei soli temporanei inutilizzati da oltre 7 giorni. Modelli, cache AI, feedback, riferimenti, configurazioni, cronologie e file sconosciuti sono **protetti** e non vengono toccati. |

### Diagnostica app (accenno)

La sezione diagnostica è pensata per il supporto: registro dell'app, conservazione limitata nel tempo, invio del registro via email al destinatario configurato sul Web ed eliminazione dello storico. I controlli dettagliati compaiono in modalità sviluppatore; il pulsante **«Centro sviluppatore»** resta raggiungibile anche a modalità spenta, se il tuo ruolo lo supporta. Attiva queste funzioni solo su richiesta del supporto: vedi [Permessi e diagnostica](./permessi-e-diagnostica.md).

### Android Auto

Se attivo per la tua casa/dispositivo, in fondo alla scheda Generali trovi la sezione di autorizzazione per l'auto: scelta dei cancelli/basculanti, durata e revoca. È descritta in [Android Auto](./android-auto.md).
