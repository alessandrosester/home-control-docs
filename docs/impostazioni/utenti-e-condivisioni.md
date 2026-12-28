---
title: "Utenti e condivisioni"
description: "Invitare familiari e installatori con permessi per dispositivo, gestire le case e capire i limiti delle funzioni in preparazione."
sidebar_position: 4
---

# Utenti e condivisioni

Home Control distingue tre ruoli nella casa:

- **Proprietario**: configura la casa, collega i produttori, invita altre persone e decide i permessi.
- **Installatore autorizzato**: accede alla configurazione tecnica concessa per quella casa, senza diventare proprietario.
- **Utente invitato (sub-utente)**: vede e usa solo i dispositivi e le azioni concessi, più le proprie impostazioni personali.

Un invito è come una chiave limitata: concedi solo il necessario e revocala quando non serve più. L'accesso a una casa non dà accesso ad altre case.

:::note
Le funzioni multiutente e di delega sono in preparazione e verifica e possono non essere disponibili in ogni installazione. Questa pagina descrive il comportamento previsto dove la funzione è attiva; non darla per disponibile finché non viene annunciata.
:::

## Sub-utenti (solo proprietario)

In **Impostazioni → Sub-utenti** il proprietario gestisce inviti e permessi.

| Controllo | Effetto |
| --- | --- |
| **Nuovo sub-utente** | Apre la creazione di un nuovo invito. |
| **Aggiorna** | Rilegge elenco inviti e stati. |
| Elenco inviti/accessi | Mostra chi è stato invitato e lo stato di ciascun accesso; gli stati accettato e scaduto si distinguono a colpo d'occhio. L'elenco non mostra contatori di plugin o dispositivi. |
| **Modifica / Modifica permessi** | Riapre l'editor dei permessi di quella persona. |
| **Invia invito** | Dove attivo, invia un invito con codice monouso valido **7 giorni**. Il percorso famiglia esistente, con PIN famiglia a 6 cifre, resta per gli accessi già in uso. |
| **Re-invia mail** (inviti in attesa, dove attivo) | Reinvia l'email con un codice sostitutivo, sempre valido 7 giorni; il codice precedente non va più usato. |
| **Anteprima dashboard** | Mostra la dashboard come la vedrebbe quel sub-utente: utile per verificare i permessi prima di inviare. |
| **Revoca / Revoca accesso** | Elimina l'invito e le concessioni collegate: la stessa email può poi essere invitata di nuovo. I comandi già accettati da un dispositivo prima della revoca potrebbero non essere più ritirabili. |
| Campo codice/invito in sola lettura | Codice o collegamento da copiare e consegnare alla persona se l'email di invito non parte. |
| Sezione istruzioni app Android | Istruzioni espandibili per aiutare il sub-utente a installare e usare l'app. |

### Editor dei permessi

| Controllo | Effetto |
| --- | --- |
| Campo **Email** (massimo 254 caratteri) | Indirizzo Google della persona invitata. Dopo la creazione resta bloccato: per cambiare persona serve un nuovo invito. |
| Interruttori per servizio (Shelly, Tuya, Dahua, Combivox, VeSync) | Mostrano o nascondono i dispositivi di quel servizio nell'editor, per impostarne i permessi. |
| Menu permesso per dispositivo: **Nega** | Il dispositivo è nascosto a quella persona. È la scelta predefinita prudente. |
| Menu permesso: **Sola lettura** | La persona vede lo stato ma non può comandare. |
| Menu permesso: **Impulso** | La persona può inviare l'impulso, solo dove applicabile, per esempio su un cancello. Concedilo solo a chi ne ha davvero bisogno. |
| **Salva** (editor dei permessi) | Applica i permessi scelti nell'editor. |

Consigli: parti da **Nega** per tutto, aggiungi **Sola lettura** dove serve informazione e **Impulso** solo per i dispositivi indispensabili. Controlla il risultato con **Anteprima dashboard** e ricontrolla periodicamente chi ha ancora accesso.

## Cosa vede l'utente invitato

| Controllo | Effetto |
| --- | --- |
| Campo **Codice invito** (massimo 64 caratteri) e **Accetta** | Dove attivo, l'invitato inserisce prima il codice monouso ricevuto, poi conferma con il proprio account Google: entra solo nell'ambito concesso, senza il PIN del proprietario (Web e Android, dove attivi). |
| Scelta della casa condivisa | Seleziona a quale casa invitata entrare. Per gli accessi esistenti del percorso famiglia/legacy serve il PIN di quella casa; per gli inviti con codice attivi vale la conferma Google descritta sopra. |
| Dispositivi assegnati | Solo quelli concessi, in sola lettura o con comando a impulso secondo i permessi. |
| **Leggi stato** | Per i dispositivi in sola lettura, rilegge lo stato aggiornato. |
| Impostazioni personali: tema | Scuro, Chiaro o Automatico, solo per sé. |
| Impostazioni personali: lingua e **Salva** | Lingua dell'interfaccia, solo per sé. |
| Notifiche per categoria (Persone, Veicoli, Biciclette, Animali) con interruttore **Tutte** | Avvisi personali per quella casa. |
| Pulsante autorizzazione notifiche push | Autorizza le notifiche sul proprio telefono. |
| **Assistenza** | Apre l'assistenza. |
| **Esci** | Chiude l'accesso su quel dispositivo. |

L'utente invitato non modifica impostazioni tecniche, non invita altre persone, non cambia permessi e non vede dispositivi, immagini o registri non assegnati. Dopo scadenza, disattivazione o rimozione non può più entrare.

## Condivisione della casa e ruolo installatore

Dove la gestione case è attiva, il proprietario trova per ogni casa il proprio ruolo (Proprietario, Installatore o Ospite) e i pulsanti di gestione. Le voci visibili dipendono dal ruolo e dallo stato di rilascio della funzione.

| Controllo | Effetto |
| --- | --- |
| **Configurazione casa** | Nome casa, nome dashboard, fuso orario, etichette dispositivi ed editor mappa. Per i ruoli tecnici anche: secondi di inattività (15–86400, predefinito 60), luminosità a riposo (0–100%, predefinito 20), luminosità attiva (0–100%, predefinito 70), interruttore **Vibrazione** e pulsante **Applica**. |
| **Membri** | Elenco dei membri della casa. Con campo PIN di conferma, **Concedi ruolo installatore** e **Revoca ruolo installatore** per ciascun membro. |
| **Nuovo invito** (condivisione) | Apre il modulo di invito alla casa. |
| **Modifica permessi / Reinvita** | Cambia i permessi di un invito o lo invia di nuovo. |
| **Revoca accesso** | Toglie l'accesso collegato a quell'invito. |
| Campo email del modulo invito (massimo 254 caratteri) | Persona da invitare. |
| Menu **Ruolo**: Ospite / Installatore | Decide se la persona entra come ospite o come installatore della casa. |
| Menu permesso per dispositivo: Nessuno / Sola lettura / Impulso | Permesso per ciascun dispositivo incluso nell'invito. |
| Casella **Invia email** | Se spuntata, l'invito viene inviato anche via email. |
| Campo PIN e pulsanti **Applica / Annulla** | Conferma con PIN e salva, oppure annulla senza modifiche. |
| Codice o collegamento di invito, quando generato | Da consegnare alla persona invitata; trattalo come una chiave. |
| **Tecnico** e **Modalità sviluppatore** | Viste tecniche riservate ai ruoli autorizzati; vedi [Avanzate e assistenza](./avanzate-e-assistenza.md). |

L'installatore va autorizzato solo per la casa e il tempo dell'intervento. A lavoro finito, il proprietario disattiva o rimuove l'accesso e verifica che non restino concessioni operative. L'installatore non amministra la piattaforma, non invita altri utenti e non legge dati riservati in chiaro.

## Trasferimento della casa: non ancora disponibile

Il trasferimento di proprietà della casa a un'altra persona è **in preparazione e non va dato per disponibile**. Dove compaiono voci di trasferimento, vanno usate solo se la funzione è stata annunciata come attiva per la tua installazione.

A titolo di orientamento, il percorso previsto distingue chi invia e chi riceve, richiede conferma con PIN, usa un codice con scadenza e permette di revocare le offerte in attesa. Identità personale, PIN e preferenze non si trasferiscono con la casa: il nuovo proprietario usa il proprio account e le proprie impostazioni.

Finché la funzione non è attiva, per cambiare chi gestisce una casa rivolgiti all'assistenza o all'installatore di fiducia invece di condividere account e PIN.

## Sicurezza degli inviti

- Invita solo l'indirizzo reale della persona e verifica che sia lei ad accettare.
- Non condividere PIN e codici di invito in chat di gruppo o con persone non autorizzate.
- Per cancelli, basculanti e telecamere, pensa due volte prima di concedere comando o visione.
- Se una collaborazione finisce, revoca subito l'accesso; se sospetti che il PIN sia stato diffuso, cambialo.
