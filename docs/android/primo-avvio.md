---
title: "Primo avvio e collegamento alla casa"
description: "Collegare l'app Android alla propria casa come proprietario o invitato, accesso Google, PIN, biometria e cosa succede senza rete."
sidebar_position: 2
---

# Primo avvio e collegamento alla casa

Al primo avvio l'app non sa ancora a quale casa collegarsi. Nelle versioni di prova interne la schermata iniziale distingue due azioni separate: quella del **proprietario**, che collega la propria casa, e quella dell'**invitato**, che entra con un codice di invito. Il percorso classico/esistente descritto sotto resta valido per i collegamenti già in uso.

- **Proprietario (versioni di prova interne):** incolla l'unico **ID di installazione portatile** fornito dall'amministratore, poi accede con Google. In questo percorso non c'è un campo URL separato da compilare.
- **Invitato (versioni di prova interne):** incolla il **codice invito** ricevuto, poi conferma con il proprio account Google: entra solo nell'ambito concesso, senza il PIN del proprietario, dove attivo.

## 1. Collega con ID

La schermata iniziale mostra il titolo "Home Control" e il pulsante **«Collega con ID»**, che apre la finestra di collegamento. Se la annulli, la schermata resta disponibile per riprovare. Le istruzioni seguenti descrivono il percorso classico/esistente con ID e indirizzo sicuro forniti dall'installatore o dall'amministratore.

| Controllo | Effetto |
|---|---|
| Campo **ID installazione** | Identifica la casa da collegare; le lettere diventano maiuscole automaticamente. Copialo esattamente come te lo ha fornito l'amministratore. |
| Campo **URL HTTPS (obbligatorio)** | Indirizzo sicuro della casa. Senza questo dato non si può procedere. |
| Pulsante **«Verifica collegamento»** | Controlla che la casa risponda e che la sua identità corrisponda all'ID inserito. Durante la verifica i campi si bloccano. |
| Pulsante **«Annulla»** | Chiude la finestra senza salvare nulla. |

Se qualcosa non va, l'app lo dice in chiaro: casa non raggiungibile (controlla la rete), verifica dell'identità non riuscita (controlla codice e indirizzo), servizio di collegamento non disponibile (contatta l'amministratore) oppure salvataggio non riuscito.

## 2. Conferma l'impronta

Se la verifica riesce, compare la finestra **«Conferma collegamento»** con la casa verificata e l'**impronta della chiave**: una sequenza di caratteri che identifica in modo univoco la tua casa.

:::warning
Confronta sempre l'impronta con quella fornita dall'amministratore prima di confermare. È la protezione contro collegamenti a case sbagliate o contraffatte. Non collegare mai il dispositivo a indirizzi ricevuti da sconosciuti.
:::

| Pulsante | Effetto |
|---|---|
| **«Collega con ID»** | Conferma e salva il collegamento. |
| **«Annulla»** | Torna indietro senza salvare. |

Se stai **cambiando casa/server** su un dispositivo già collegato, un avviso spiega che serviranno un nuovo accesso Google e il PIN, e che le autorizzazioni hardware e Android Auto (se attivo) andranno confermate di nuovo. Le configurazioni locali non si trasferiscono automaticamente a una casa diversa.

## 3. Accesso Google

Dopo il collegamento, una schermata a tutto schermo guida l'accesso con l'account Google autorizzato per la casa.

| Pulsante | Effetto |
|---|---|
| **«Apri Google nel browser»** | Apre il browser esterno del dispositivo per accedere con l'account Google autorizzato e premere «Autorizza Home Control Android». La richiesta scade dopo **5 minuti**: se scade, ripeti la procedura. |
| **«Ho autorizzato · Verifica accesso»** | Compare solo con una richiesta in corso: controlla se l'autorizzazione è stata data e attiva la sessione nella dashboard. |
| **«Impostazioni»** | Apre le impostazioni tecniche dell'app; compare solo se consentito dal tuo ruolo/dispositivo. |

I messaggi a schermo guidano ogni fase: preparazione, attesa dell'autorizzazione, verifica in corso, sessione in attivazione, richiesta scaduta, rete assente, casa che non risponde. Se sul dispositivo manca un browser, l'app lo segnala. In caso di errore di accesso negato, verifica di usare l'account Google giusto e che l'indirizzo della casa sia quello sicuro fornito dall'amministratore.

## 4. PIN della casa e biometria

Dopo l'accesso Google, la dashboard chiede il **PIN a 6 cifre** configurato per la casa. All'avvio l'app copre la dashboard finché la schermata PIN non è confermata: nessun contenuto è visibile prima dello sblocco. Fa eccezione, dove attivo nelle versioni di prova interne, l'invitato con codice: dopo la conferma Google accede solo all'ambito concesso senza il PIN del proprietario. Per proprietario e percorso classico il PIN resta richiesto.

Se hai attivato lo **sblocco biometrico** (vedi [Impostazioni](./impostazioni.md)), compare la richiesta Android di impronta o altra biometria forte con titolo «Sblocca Home Control» e pulsante **«Usa PIN»** come alternativa. Il PIN resta comunque verificato dalla casa; se il PIN della casa cambia, la biometria si disattiva e va riattivata dalle impostazioni.

Consigli pratici:

- Scegli un PIN a 6 cifre non banale (evita date di nascita e sequenze ovvie).
- Proteggi l'account Google con la verifica in due passaggi: account Google e PIN sono le chiavi di casa.
- Se cedi o perdi il dispositivo, fai revocare l'accesso e le autorizzazioni dal lato Web.

## 5. Se la rete non è disponibile

Senza rete compare una schermata bloccante **"Rete non disponibile"** che spiega il problema (controlla Wi-Fi o dati mobili; la riconnessione è automatica).

| Pulsante | Effetto |
|---|---|
| **«Riprova»** | Ritenta subito il collegamento. |
| **«Impostazioni»** | Apre le impostazioni tecniche, se consentito dal ruolo/dispositivo. |

I controlli della dashboard restano bloccati finché la rete non torna, per evitare comandi "a vuoto". Varianti di messaggio segnalano connessione in corso o casa lenta, con riprova automatica.
