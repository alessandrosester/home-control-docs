---
title: "Avanzate e assistenza"
description: "Backup della configurazione, posta in uscita, modalità sviluppatore per il supporto, assistenza e documentazione."
sidebar_position: 6
---

# Avanzate e assistenza

La sezione **Avanzate** raccoglie strumenti delicati: PIN e blocco, backup della configurazione, posta in uscita per rapporti e notifiche, e la modalità sviluppatore per la diagnostica. Sono strumenti del **proprietario** e, per la diagnostica, dell'**installatore autorizzato**. L'utente invitato non li usa.

Il PIN e il blocco per inattività sono spiegati in [Impostazioni generali](./generali.md#pin-lock).

## Backup della configurazione

Il backup conserva la configurazione della casa per poterla ripristinare. È protetto da PIN e da una frase di protezione scelta da te: senza quella frase il backup non si riapre.

| Controllo | Effetto |
| --- | --- |
| **Esporta backup** | Apre la finestra di esportazione. |
| Campo PIN (6 cifre) | Conferma che sei tu a esportare o ripristinare. |
| Campo frase di protezione (minimo 12 caratteri) | Frase che protegge il backup. Conservala in un luogo sicuro, separato dal backup stesso. |
| **Esporta** | Crea il backup protetto da conservare. |
| **Importa backup** | Apre la finestra di ripristino. |
| Scelta del file di backup | Seleziona il backup da ripristinare. |
| **Ripristina** | Sostituisce la configurazione attuale con quella del backup, con conferma. Le modifiche fatte dopo il backup vanno perse. |
| **Annulla** | Chiude senza esportare né ripristinare. |

Consigli: esporta un backup dopo ogni configurazione importante e prima di modifiche rilevanti; conservalo fuori dal dispositivo di casa; verifica di ricordare la frase di protezione. Un backup mai provato è una speranza, non una garanzia: se possibile, prova il ripristino con l'installatore.

## Posta in uscita per notifiche e rapporti

Home Control può inviare email per gli esiti delle automazioni programmate e per alcuni rapporti. La configurazione richiede i dati del servizio di posta scelto dal proprietario; è un'operazione da proprietario o installatore, da fare una volta e poi lasciare stare.

| Controllo | Effetto |
| --- | --- |
| Interruttore **Abilita** | Attiva o disattiva l'invio email. Se spento, nessuna email parte; le notifiche push continuano a funzionare. |
| Campi del servizio di posta (server, porta, utente, dato riservato, mittente, destinatario) | Dati forniti dal tuo servizio di posta. Il campo riservato non mostra il valore già salvato: vuoto significa «mantieni quello precedente». |
| Menu **Sicurezza** | Sceglie il tipo di protezione della connessione tra le opzioni proposte; deve corrispondere a quanto indicato dal servizio di posta. |
| **Salva** | Applica la configurazione. |
| **Invia prova** | Invia un'email di prova al destinatario per verificare che tutto funzioni. |

Se la prova non arriva, controlla dati inseriti, cartella spam e limiti del servizio di posta prima di riprovare molte volte. Senza posta configurata, il pulsante di invio delle segnalazioni di assistenza può restare disattivato.

## Manutenzione e archivio dati

In alcune installazioni compaiono schede di **Manutenzione** e **Archivio dati**, riservate al proprietario. Riguardano controlli periodici di aggiornamento e collegamenti di servizio: sono strumenti di gestione dell'installazione, non servono nell'uso quotidiano e vanno modificati solo su indicazione del supporto o dell'installatore. Gli interruttori e i menu presenti decidono se e con quale frequenza eseguire i controlli; i pulsanti di prova eseguono una verifica immediata senza cambiare la configurazione salvata.

## Modalità sviluppatore: solo per supporto e diagnostica

La modalità sviluppatore sblocca sezioni tecniche aggiuntive: registri dettagliati, diagnostica per servizio, contatori e soglie avanzate. Serve all'installatore o al supporto per capire un problema; **non** serve per usare la casa e non va lasciata attiva senza motivo.

| Controllo | Effetto |
| --- | --- |
| Interruttore **Modalità sviluppatore** | Mostra o nasconde le sezioni tecniche aggiuntive. |
| Interruttore **Registro dettagliato** | Registra informazioni più dettagliate per la diagnostica. |
| **Applica** | Applica le due scelte. |
| Menu **Periodo**: 1 / 7 / 30 giorni | Intervallo di tempo dei registri mostrati. |
| Menu **Filtro servizio** | Mostra solo i registri di un servizio (per esempio Shelly, Dahua, meteo) o tutti. |
| Campo **Cerca** (massimo 100 caratteri) | Cerca una parola nei registri. |
| **Aggiorna** | Rilegge i registri. |
| **Copia**, **Scarica**, **Condividi** | Copiano, scaricano o condividono i registri per inviarli al supporto. |
| **Carica altri** | Mostra registri più vecchi. |
| Pulsanti diagnostica per servizio | Verifiche in sola lettura per ciascun produttore collegato. |

Prima di inviare registri al supporto, ricorda che possono contenere orari e abitudini di casa: inviali solo a chi ti sta assistendo e solo se richiesti. Non includere mai PIN o dati di accesso nelle segnalazioni.

## Assistenza

In **Impostazioni → Assistenza** trovi due strade:

| Controllo | Effetto |
| --- | --- |
| **Chat di assistenza** | Apre l'assistente AI per le domande più comuni. Nel pannello condiviso può comparire un modulo domanda (massimo 500 caratteri) con pulsante **Invia** e risposte con fonti. |
| **Oggetto** (massimo 120 caratteri, obbligatorio) | Titolo breve del problema segnalato. |
| **Messaggio** (massimo 6000 caratteri, obbligatorio) | Descrizione del problema: cosa hai fatto, cosa ti aspettavi, cosa è successo, da quando. |
| **Allegati** | Immagini o video a supporto della segnalazione; limiti di numero e dimensione sono mostrati a schermo. |
| **Invia** | Invia la segnalazione. È attivo solo se il servizio email è configurato. |

Una buona segnalazione dice: dispositivo o scheda coinvolta, orario del problema, messaggio di errore esatto e se il problema si ripete. Non scrivere PIN, dati di accesso ai produttori o altri segreti: l'assistenza non te li chiederà mai.

Non esiste un supporto che possa entrare nella tua casa, vedere le telecamere o leggere i tuoi dati senza una tua concessione esplicita: se serve un intervento tecnico, autorizza un installatore per quella casa e revoca l'accesso a lavoro finito.

## Documentazione

| Controllo | Effetto |
| --- | --- |
| **Cerca nella documentazione** | Cerca una parola o un argomento nelle guide. |
| Sezioni espandibili | Aprono gli argomenti con i collegamenti alle pagine di aiuto. |
| **Chiedi all'assistente** | Passa la domanda all'assistente AI. |

Le guide di collegamento dei singoli produttori si trovano anche dentro le loro sezioni in **Impostazioni → Servizi**, con passi numerati.
