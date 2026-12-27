---
title: "Levoit / VeSync"
description: "Collegare purificatori Levoit tramite account VeSync e comandarli da Home Control."
sidebar_position: 6
---

# Levoit / VeSync

## A cosa serve

Il plugin Levoit / VeSync mostra e comanda i purificatori d'aria Levoit collegati al tuo account VeSync, nella scheda **Altri dispositivi**: stato, qualità dell'aria quando esposta, vita del filtro e comandi principali.

## Chi lo configura

Il **proprietario**. L'utente usa i comandi in dashboard; l'utente invitato solo quelli concessi.

## Cosa serve prima

- Purificatori abbinati e verificati nell'app ufficiale VeSync, con il tuo account ufficiale del produttore.
- Accesso all'account con email e password utilizzabili direttamente: se entri nell'app solo tramite un fornitore esterno, verifica prima di poter accedere con le credenziali dell'account VeSync.
- Regione corretta dell'account: Europa per gli account europei, resto del mondo altrimenti.

Non servono progetti sul portale del produttore né chiavi aggiuntive.

## Collegamento passo passo

1. Attiva il plugin in **Impostazioni → Plugin**.
2. In **Impostazioni → Levoit / VeSync**, inserisci email e password del tuo account ufficiale.
3. Scegli **Regione** e **Codice paese** coerenti con la registrazione dell'account.
4. Lascia l'**Intervallo di lettura** predefinito, salvo esigenze particolari.
5. Premi **Salva**, poi **Test collegamento**.
6. Premi **Importa / Aggiorna dispositivi** e usa **Associa** per ciascun purificatore da mostrare.
7. Verifica in dashboard, in Altri dispositivi. I purificatori possono essere rinominati e riordinati tra le associazioni.

## Controlli

### Configurazione

| Controllo | Effetto |
| --- | --- |
| Campo email account | Account ufficiale VeSync a cui sono abbinati i purificatori. |
| Campo password | Lasciato vuoto mantiene quella salvata, che non viene rimostrata. |
| Menu **Regione**: Europa / Resto del mondo | Deve corrispondere alla registrazione dell'account. |
| Campo **Codice paese** (2 lettere) | Paese dell'account, coerente con la registrazione. |
| **Intervallo di lettura** 60–3600 secondi, a passi di 30 (predefinito 300) | Ogni quanto Home Control rilegge lo stato mentre guardi la scheda. Più breve significa stato più fresco ma più traffico verso il servizio del produttore. |
| **Salva** | Applica account, regione e intervallo. |
| **Test collegamento** | Verifica che l'accesso all'account funzioni. |
| **Importa / Aggiorna dispositivi** | Elenca i purificatori dell'account con modello e prontezza dei comandi. |
| **Associa** su un purificatore | Lo rende visibile in Altri dispositivi. Se già collegato, è indicato come tale. |
| **Scollega** | Toglie il collegamento; i purificatori continuano con impostazioni locali e app ufficiale. |

### Dashboard

| Controllo | Effetto |
| --- | --- |
| **Accendi/Spegni** | Attivo solo con stato fresco e dispositivo online. |
| Modalità **Automatico / Notte / Manuale** | Solo se il modello le espone; richiede purificatore acceso. |
| Velocità ventola **1 / 2 / 3** | In modalità manuale, se supportata. |
| Interruttore **Display** | Accende o spegne il display del purificatore, se supportato. |
| Qualità dell'aria | Fascia mostrata: Ottima, Buona, Media, Scarsa o Non disponibile. A controlli disattivi è l'ultima nota. |
| Barra **Vita del filtro** in % | Quanto resta prima della sostituzione del filtro. |
| Tempo dall'ultima lettura e **Aggiorna** | Dice quanto è fresca la lettura e la rilegge subito. |

## Tempi e soglie

- Nessuna interrogazione continua in sottofondo: la lettura si aggiorna mentre guardi la scheda, rispettando l'intervallo configurato (**60–3600 secondi**, predefinito 300).
- Dopo un comando, lo stato viene riletto dopo circa **2 secondi**.

## Verifica di funzionamento

1. **Test collegamento** riuscito.
2. **Importa / Aggiorna dispositivi** elenca i purificatori attesi.
3. Dopo **Associa**, la scheda mostra stato, qualità dell'aria e filtro coerenti con l'app ufficiale.
4. Accensione, modalità e velocità rispondono e si riflettono nell'app ufficiale.

## Limiti e offline

- Le funzioni dipendono dal modello: modalità, velocità, display e qualità dell'aria compaiono solo se esposte.
- Il collegamento usa interfacce del servizio del produttore **non ufficiali**, che il produttore può cambiare interrompendo la compatibilità senza preavviso.
- In caso di errori ripetuti non insistere con accessi continui: verifica prima nell'app ufficiale.
- Se il servizio è irraggiungibile o il purificatore è offline, la scheda mostra stato non aggiornato o non disponibile e disabilita i comandi; il purificatore continua in locale e dall'app ufficiale.

## Sicurezza e privacy

Le credenziali inserite sono quelle complete del tuo account: usa una password dedicata, inseriscila solo in Home Control e nell'app ufficiale, e non condividerla con familiari o installatori. Se sospetti una fuga, cambia la password dall'app ufficiale e aggiorna il collegamento.

## Problemi comuni

- **Test collegamento fallito:** controlla email, password, regione e codice paese; prova l'accesso nell'app ufficiale.
- **Purificatore non importato:** verificalo abbinato e online nell'app ufficiale, poi premi **Importa / Aggiorna dispositivi**.
- **Comandi disabilitati:** stato non fresco o dispositivo offline; premi **Aggiorna** e attendi la lettura.
- **Funzioni mancanti:** il modello potrebbe non esporle; confronta con ciò che mostra l'app ufficiale.
