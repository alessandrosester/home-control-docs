---
title: "Plugin e associazioni dispositivi"
description: "Attivare i plugin dal catalogo e organizzare i dispositivi associati nelle aree della dashboard."
sidebar_position: 2
---

# Plugin e associazioni dispositivi

Un **plugin** collega Home Control a un produttore o a un servizio, per esempio Shelly o Dahua. L'**associazione** decide quali dispositivi già collegati compaiono in dashboard, con quale nome e in quale area.

Sono due cose diverse:

- attivare un plugin non collega ancora nessun dispositivo;
- collegare l'account del produttore non mostra automaticamente tutto in dashboard;
- associare un dispositivo lo rende visibile e, dove previsto, comandabile;
- rimuovere un'associazione toglie il dispositivo da Home Control, ma non lo cancella dall'app del produttore.

La configurazione spetta al **proprietario** o all'**installatore autorizzato**. L'utente invitato usa solo i dispositivi che il proprietario gli ha concesso.

## Catalogo Plugin

In **Impostazioni → Plugin** trovi le schede dei cinque servizi collegabili: Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox e Levoit / VeSync. Ogni scheda mostra nome, descrizione e collegamento al sito ufficiale del produttore.

| Controllo | Effetto |
| --- | --- |
| Interruttore **Attivo/Inattivo** su una scheda | Attiva o disattiva la preferenza per quel produttore in dashboard e impostazioni. |
| Collegamento **Sito web** | Apre il sito ufficiale del produttore in una nuova scheda. |
| **Aggiorna** | Rilegge l'elenco e lo stato dei plugin. |
| Menu **Dispositivo** dell'anteprima: Desktop / Tablet / Smartphone | Cambia la disposizione simulata dell'anteprima della dashboard. |
| Menu **Profilo** dell'anteprima: Attuale / Nuovo utente | Mostra l'anteprima con la casa attuale oppure come la vedrebbe una casa nuova e vuota. |

:::note
L'applicazione completa delle preferenze plugin è in rilascio graduale. In alcune installazioni l'interruttore salva la preferenza e aggiorna l'anteprima, ma le schede già configurate possono restare visibili finché il rilascio non è completato: l'avviso in alto nella pagina indica la situazione. Ora e meteo restano disponibili anche senza plugin attivi.
:::

Disattivare un plugin **non** scollega l'account del produttore e **non** cancella i dispositivi. Per scollegare davvero un produttore si usa il pulsante di disconnessione nella scheda del singolo servizio, in **Impostazioni → Servizi**.

## Dove si aggiungono i dispositivi

I nuovi dispositivi si aggiungono dalle sezioni dei singoli servizi, non dalla pagina delle associazioni. In generale il percorso è sempre lo stesso:

1. Attiva il plugin dal catalogo, se non è già attivo.
2. Apri la sezione del produttore e segui la sua guida di collegamento integrata.
3. Collega l'account ufficiale del produttore usando solo i dati richiesti in quella schermata.
4. Usa **Test collegamento**, quando presente: è una verifica in sola lettura e non comanda nulla.
5. Rileva i dispositivi e scegli quelli da associare.
6. Dai a ciascuno un nome riconoscibile e assegnalo all'area giusta della dashboard.
7. Torna in dashboard e verifica che stato e comandi rispondano.

I campi riservati non mostrano mai il valore già salvato: lasciarli vuoti mantiene il valore precedente. Il pulsante per mostrare ciò che stai digitando rivela solo il testo inserito in quel momento.

## Associazioni dispositivi

In **Impostazioni → Associazioni dispositivi** i dispositivi sono raggruppati per area, con il conteggio di ciascun gruppo. Da qui si riordina, si rinomina, si sposta di area o si rimuove un'associazione.

| Controllo | Effetto |
| --- | --- |
| Frecce **↑ ↓** del gruppo | Spostano l'intero blocco di quell'area. Cambia anche l'ordine in dashboard. |
| Frecce **↑ ↓** del dispositivo | Spostano il dispositivo dentro la sua area. È possibile anche trascinarlo. |
| **Modifica** | Apre la finestra di modifica del dispositivo. |
| **Elimina** | Rimuove l'associazione da Home Control, con conferma. Il dispositivo resta sul servizio originale del produttore. |
| **Salva ordinamento** | Salva l'ordine scelto per gruppi e dispositivi. |
| Riga sensore clima: **Modifica** | Modifica il sensore associato alla scheda Orologio & meteo. |
| Riga sensore clima: **Elimina** | Disassocia il sensore da Orologio & meteo; la scheda tornerà a usare il dato meteo esterno. |

### Finestra Modifica dispositivo

| Controllo | Effetto |
| --- | --- |
| **Nome visibile** (massimo 70 caratteri) | Nome mostrato in dashboard e sulla mappa. Scegli un nome chiaro, per esempio «Cancello ingresso». |
| Menu **Area della dashboard** | Decide in quale scheda compare il dispositivo. Per i sensori sono previste anche le destinazioni speciali «Cancelli → Box piccolo» e «Orologio & meteo → Temperatura e umidità». Luci e presa del tablet hanno area fissa. |
| Servizio e identificativo mostrati | Informazioni in sola lettura: dicono da quale produttore proviene il dispositivo. Non sono modificabili qui. |
| Menu **Telecamera associata all'impulso** | Per cancelli e basculanti: **Nessuna telecamera**, oppure una delle telecamere disponibili da ingrandire dopo un impulso confermato. |
| **Annulla** | Chiude senza salvare. |
| **Salva modifiche** | Applica nome, area e telecamera associata. |

## Consigli pratici

- Dai nomi brevi e inequivocabili: in dashboard e sulla mappa devono capirsi al volo, anche per un familiare.
- Associa solo i dispositivi che servono davvero in Home Control: meno schede, meno confusione e meno permessi da gestire.
- Dopo aver spostato un dispositivo di area, controlla anche i permessi degli utenti invitati: un dispositivo concesso resta concesso anche se cambia scheda.
- Se un dispositivo non compare tra quelli rilevati, verificalo prima nell'app ufficiale del produttore: deve essere presente e raggiungibile lì.
- Se un comando non parte, non ripetere test e impulsi in continuazione: controlla stato, connessione e messaggi mostrati.

## Problemi comuni

- **Ho attivato il plugin ma non vedo dispositivi:** manca il collegamento dell'account o l'associazione dei singoli dispositivi.
- **Ho disattivato il plugin ma le schede restano:** è l'effetto del rilascio graduale descritto nell'avviso in pagina; per scollegare il produttore usa la disconnessione nella sua scheda.
- **Un dispositivo è nell'area sbagliata:** usa **Modifica** e cambia l'area, poi salva.
- **Ho eliminato un'associazione per errore:** il dispositivo esiste ancora nell'app del produttore; riassocialo dalla sezione del servizio.
