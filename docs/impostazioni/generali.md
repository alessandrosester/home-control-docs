---
title: "Impostazioni generali"
description: "Navigazione delle impostazioni, tema, lingua, autorizzazioni, notifiche, ora e meteo, PIN e blocco per inattività."
sidebar_position: 1
---

# Impostazioni generali

Le impostazioni servono a personalizzare la casa e il proprio accesso. Il **proprietario** vede la configurazione completa della casa. L'**installatore autorizzato** vede solo la parte tecnica concessa. L'**utente invitato** non entra nelle impostazioni complete: può modificare solo le proprie preferenze personali, come tema, lingua e notifiche.

:::caution
Cambiare un'impostazione della casa può riguardare tutti gli utenti di quella casa. Le preferenze personali, invece, riguardano solo il proprio account o dispositivo.
:::

## Come muoversi nelle impostazioni

Tocca l'icona a ingranaggio per aprire le impostazioni. Dentro le impostazioni trovi **← Torna alla dashboard** per tornare alla schermata principale. Il menu può essere compresso con il pulsante apposito; su smartphone scorre in orizzontale.

| Gruppo | Voci | A cosa serve |
| --- | --- | --- |
| Generali | Generali, Plugin, Associazioni dispositivi, Aree della dashboard, Sub-utenti, Mappa 2D | Organizzare casa, dispositivi, persone e mappa. Sub-utenti è riservata al proprietario. |
| Avanzate | Avanzate, AI, Movimenti, Automazioni | Sicurezza dell'accesso, assistente AI, storico movimenti e controlli programmati. |
| Servizi | Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox, Levoit / VeSync | Configurare i produttori collegati. Compaiono solo i servizi abilitati. |
| Account | Assistenza, Documentazione, Logout / Esci | Chiedere aiuto, leggere le guide e uscire. |

Ogni sezione ha titolo e descrizione. Dove presente, il pulsante **ⓘ** apre una spiegazione; **Chiudi** la richiude senza modificare nulla.

## Scheda Generali

La sezione Generali è divisa in quattro schede interne: **Impostazioni di base**, **Autorizzazioni**, **Notifiche**, **Ora e Meteo**.

### Impostazioni di base

| Controllo | Effetto |
| --- | --- |
| Account | Mostra l'indirizzo email verificato con cui sei entrato. Serve per controllare di usare l'account giusto. |
| **Esci** | Chiude l'accesso su questo dispositivo. |
| **Nome casa** (massimo 50 caratteri) | Nome con cui riconosci la casa. Non cambia dispositivi né permessi. |
| **Nome dashboard** (massimo 50 caratteri) | Nome mostrato nella schermata principale. |
| **Ricarica automatica** (0–1440 minuti, predefinito 60) | Ogni quanti minuti la pagina si ricarica da sola. **0** disattiva la ricarica automatica. Un valore basso aggiorna più spesso ma può interrompere ciò che stai guardando. |
| **Salva** | Applica nome casa, nome dashboard e ricarica automatica. |
| Tema: **Scuro** | Aspetto scuro sempre attivo. |
| Tema: **Chiaro** | Aspetto chiaro sempre attivo. |
| Tema: **Automatico** | Segue l'aspetto scelto sul dispositivo. |
| Tema: **Giorno-Notte** | Segue alba e tramonto della località meteo impostata. |
| **Lingua** | Scegli tra Italiano, English, Français, Español e Deutsch. |
| **Salva lingua** | Applica la lingua scelta alla tua interfaccia. |
| Interruttore comunicazioni marketing, se presente | Attiva o disattiva le comunicazioni facoltative. Non riguarda le notifiche di sicurezza della casa. |
| **Applica** (informativa) | Salva la scelta sulle comunicazioni facoltative. |

Se sono attive più case o case condivise, in questa scheda può comparire l'elenco delle case con il tuo ruolo e i pulsanti per configurazione, membri e condivisione. Vedi [Utenti e condivisioni](./utenti-e-condivisioni.md).

### Autorizzazioni

Qui controlli quali dispositivi possono restare autorizzati per il tuo account. È una scheda importante se hai cambiato telefono o hai usato un computer non tuo.

| Controllo | Effetto |
| --- | --- |
| Elenco dispositivi autorizzati | Mostra nome e ultimo accesso di ciascun dispositivo riconosciuto. |
| **Revoca** su un dispositivo | Toglie l'autorizzazione a quel dispositivo: dovrà essere autorizzato di nuovo. |
| **Nome dispositivo** (massimo 80 caratteri) | Nome riconoscibile per il dispositivo che stai usando, per esempio «Telefono personale». |
| **Rinomina** | Salva il nuovo nome del dispositivo corrente. |
| **Revoca tutti** (accessi precedenti) | Chiude gli accessi più vecchi elencati nella sezione dedicata. |
| Campo PIN di conferma | Richiesto per le azioni sensibili: conferma che sei tu a chiedere la modifica. |
| **Aggiorna** | Rilegge l'elenco delle autorizzazioni. |
| **Revoca tutti gli accessi** | Toglie l'autorizzazione a tutti i dispositivi. Usalo se sospetti un accesso non tuo; poi rientra solo dai dispositivi fidati. |
| Stato autorizzazione auto e **Revoca**, se presenti | Mostra se l'accesso dall'auto è attivo o scaduto e permette di revocarlo con conferma. L'accesso dall'auto è in preparazione e non va dato per disponibile in ogni installazione. |

### Notifiche

Le notifiche sono personali: ogni utente sceglie le proprie categorie e autorizza il proprio telefono.

| Controllo | Effetto |
| --- | --- |
| Interruttore **Tutte** | Attiva o disattiva insieme le categorie disponibili. Il contatore mostra quante sono attive sul totale. |
| **Persone** | Avvisi per movimenti classificati come persona. |
| **Veicoli** | Avvisi per veicoli. |
| **Biciclette** | Avvisi per biciclette. |
| **Animali** | Avvisi per animali. |
| **Automazioni** | Esiti dei controlli programmati su cancelli e basculanti. |
| **Batteria** | Avvisi sulla batteria del tablet di casa. |
| **Aggiornamenti** | Avvisi relativi agli aggiornamenti, quando disponibili. |
| **Riprova** | Ricarica le preferenze se il caricamento è fallito. |
| **Attiva notifiche** | Autorizza le notifiche push su questo dispositivo. Il telefono può chiedere un'ulteriore conferma. |
| **Disattiva** | Smette di inviare notifiche push a questo dispositivo. Lo storico resta consultabile. |
| **Invia prova** | Invia una notifica di prova per verificare che arrivi. |
| **Prova** su un dispositivo registrato | Invia la prova solo a quel dispositivo. |
| **Revoca** su un dispositivo registrato | Quel dispositivo non riceverà più notifiche push. |

La consegna non è garantita in tempo reale: rete, risparmio energetico e permessi del telefono possono ritardarla. Le notifiche non sostituiscono un allarme.

### Ora e Meteo

| Controllo | Effetto |
| --- | --- |
| **Fuso orario** | Fuso usato per ora e orari della casa. Lascia quello proposto se la casa è in Italia. |
| **Formato ora: 24 ore / 12 ore** | Sceglie come viene mostrata l'ora nella scheda Orologio & meteo. |
| **Località meteo** (massimo 75 caratteri) | Città o località per cui mostrare il meteo. Senza località, il meteo resta non configurato. |
| **Fonte meteo** | Sceglie tra le due fonti proposte: condizioni attuali oppure previsioni, secondo l'etichetta mostrata. |
| Riquadro **Sensore clima** | Mostra il sensore temperatura e umidità associato, oppure indica che non ce n'è uno. Il sensore si associa dalla sezione Shelly. |
| **Salva** | Applica fuso orario, formato ora, località e fonte meteo. |
| **Prova** | Verifica la località e mostra la temperatura rilevata, così controlli di aver scritto la località giusta. |

Se è associato un sensore clima in casa, temperatura e umidità reali del sensore sostituiscono il dato esterno; la condizione meteo resta quella della fonte scelta. Il meteo esterno è una stima per la località, non una misura in casa.

## PIN e blocco per inattività {#pin-lock}

Dopo l'accesso con l'account Google, la casa è protetta da un **PIN di 6 cifre**. Alla prima volta lo crei e lo confermi; poi lo inserisci per sbloccare. Chi aveva un PIN più corto viene guidato a sostituirlo con uno a 6 cifre.

| Controllo | Effetto |
| --- | --- |
| Tastierino numerico 0–9 | Inserisce le cifre del PIN a schermo. |
| Cancella / backspace | Corregge l'ultima cifra inserita. |
| Mostra/nascondi PIN | Mostra o nasconde le cifre mentre le digiti. Usalo solo se nessuno sta guardando lo schermo. |
| Interruttore **Blocco automatico per inattività** | Se attivo, dopo il tempo scelto la dashboard si blocca e richiede di nuovo il PIN. |
| **Secondi di inattività** (15–86400) | Tempo senza attività prima del blocco. Valori bassi proteggono di più ma chiedono il PIN più spesso. |
| Interruttore **Sblocco alla riapertura** | Ricorda il dispositivo alla riapertura. Richiede conferma con PIN per attivarlo e non è compatibile con il blocco per inattività. Attivalo solo su dispositivi personali. |
| **Salva** | Applica le scelte sul blocco. |
| **Cambio PIN**: PIN attuale, nuovo PIN, conferma | Sostituisce il PIN. Tutti i campi sono a 6 cifre. |
| **Cambia PIN** | Conferma il cambio. Da quel momento vale solo il nuovo PIN. |

Non condividere il PIN fuori dalle persone autorizzate: è una chiave della casa. Se pensi che sia stato diffuso, cambialo e ricontrolla dispositivi autorizzati e utenti invitati.

## Problemi comuni

- **Non vedo una voce di menu:** può dipendere dal ruolo, da un plugin non attivo o da una funzione non abilitata in questa installazione.
- **Le notifiche non arrivano:** controlla interruttori di categoria, autorizzazione push su questo dispositivo, permessi di notifica del telefono e prova con **Invia prova**.
- **Il meteo è vuoto:** imposta la località, premi **Prova**, poi **Salva**.
- **La dashboard si blocca troppo spesso:** aumenta i secondi di inattività, senza disattivare la protezione su dispositivi condivisi.
