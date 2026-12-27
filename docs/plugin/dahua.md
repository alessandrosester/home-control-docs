---
title: "Dahua"
description: "Telecamere Dahua in rete locale, canali, eventi di movimento e registrazioni."
sidebar_position: 4
---

# Dahua

## A cosa serve

Il plugin Dahua mostra in dashboard le telecamere collegate al registratore Dahua della rete domestica, permette di ingrandire un canale, raccoglie gli eventi di movimento con foto e classificazione (persona, veicolo, bicicletta, animale) e, quando la via di accesso lo supporta, fa rivedere le registrazioni collegate agli eventi.

## Chi lo configura

Il **proprietario** o l'**installatore autorizzato**. L'utente guarda le telecamere concesse; l'utente invitato solo i canali a lui assegnati.

## Cosa serve prima

- Registratore Dahua acceso e raggiungibile nella rete di casa, con telecamere già configurate e visibili nella sua interfaccia.
- Sul registratore: indirizzo locale stabile e un **utente dedicato con soli permessi di visualizzazione** sui canali necessari.
- Dati di accesso del registratore, non quelli dell'app mobile del produttore.
- Per il browser desktop: l'[estensione browser](./estensione-browser.md) sul computer di casa.
- Per guardare da fuori casa: il tablet di casa come ponte, oppure una rete privata virtuale domestica.

:::danger
Non aprire verso Internet le porte del registratore. Da fuori casa si passa dal tablet di casa o da una rete privata virtuale domestica, mai esponendo il registratore.
:::

## Collegamento passo passo

Le vie di visione sono complementari:

1. **Browser desktop in rete locale** con l'estensione browser: video in diretta nella dashboard.
2. **Tablet di casa come ponte**: fornisce fotogrammi su richiesta anche da fuori casa; non è un flusso continuo.
3. **App Android**: visione locale e, se il registratore lo supporta, accesso remoto tramite il servizio del produttore; la compatibilità dipende da modello e aggiornamenti del registratore e non è garantita.

In Home Control:

1. Attiva il plugin Dahua in **Impostazioni → Plugin**.
2. In **Impostazioni → Dahua**, scheda **Connessione**, inserisci i dati richiesti per raggiungere il registratore in rete locale e salva.
3. Nella scheda **Telecamere**, dai un nome a ciascun canale, spunta **Associa** e **Mostra** per quelli da vedere in dashboard.
4. Premi **Salva telecamere visibili**.
5. Torna in dashboard e verifica la griglia video; se serve, usa **Riprova video**.

## Controlli

### Configurazione

| Controllo | Effetto |
| --- | --- |
| Modalità collegamento: **Solo rete locale** | Fissa: il registratore si raggiunge solo dalla rete di casa. |
| Campi dati di collegamento locale e utente dedicato | Indicano a Home Control dove si trova il registratore e con quale utente di sola visualizzazione entrare. Il campo riservato lasciato vuoto mantiene il valore salvato. |
| Menu **Protocollo** | Collegamento locale oppure sicuro con certificato valido, secondo la configurazione del registratore. |
| **Salva connessione** | Applica i dati di collegamento. |
| **Scollega** | Toglie il collegamento in Home Control; non cancella registrazioni sul registratore. |
| **Apri interfaccia registratore** | Apre l'interfaccia locale del registratore per verifiche e configurazioni del produttore. |
| **Scarica componente per browser desktop** | Scarica l'estensione browser per il video locale sul computer di casa. |
| Ponte tablet: **Aggiorna stato** | Verifica se il tablet ponte risulta online. |
| Ponte tablet: **Revoca ponte** | Interrompe l'accesso remoto tramite quel tablet. Una nuova associazione sostituisce la precedente. |
| Per canale: **Nome** (massimo 70 caratteri) | Nome della telecamera in dashboard. |
| Per canale: **Canale** 1–32 | Numero del canale sul registratore. |
| Casella **Associa** | Collega quel canale a Home Control. |
| Casella **Mostra** | Rende il canale visibile in dashboard. Solo i canali associati e mostrati compaiono. |
| **Salva telecamere visibili** | Applica nomi, associazioni e visibilità. Le righe editabili sono 8; altri canali già associati restano invariati. |
| **Riprova video** | Torna alla dashboard e riavvia la visione. |
| **Registrazioni**: secondi **prima** 0–30 (predefinito 5) e **dopo** 5–30 (predefinito 15), con **Salva** | Quanto video includere prima e dopo l'evento nelle registrazioni collegate. |

### Dashboard e storico movimenti

| Controllo | Effetto |
| --- | --- |
| Pulsanti **1**, **4**, **6** | Quante telecamere mostrare insieme nella griglia. |
| Tocco su una telecamera o icona di ingrandimento | Porta quel canale a tutto riquadro; tocco di nuovo o **✕** torna alla griglia, senza aprire flussi aggiuntivi. |
| **Espandi** | Schermo intero. |
| Cambio sorgente video | Quando disponibili entrambe, sceglie tra rete locale e tramite tablet. |
| **Riprova video** | Riprova a caricare il video dopo un errore. |
| Frecce **Precedente / Successiva** e «Gruppo X di Y» | Scorrono i canali oltre quelli visibili. |
| Filtri movimenti: **Tutto / Persone / Veicoli / Biciclette / Animali** | Mostrano solo gli eventi di quella categoria; i filtri compaiono solo per le categorie attive. |
| Casella **Solo notificati** | Solo eventi che hanno generato una notifica. |
| **Conservazione storico**: modalità (solo categorie abilitate / tutti gli eventi), giorni 1–30, **Salva** | Per quanto tempo restano gli eventi. Ridurre i giorni chiede conferma perché elimina gli eventi più vecchi. |
| **Dettaglio** evento | Foto, telecamera, orario, soggetto rilevato, esito notifica e registrazione collegata. |
| **Riproduci**, **Scarica**, **Condividi** registrazione | Rivedi, salva o condividi il video dell'evento, quando disponibile. I formati originali possono richiedere il lettore del produttore. |
| **Includi / Escludi** con menu **Motivo**, nota e **Salva correzione** | Insegna a Home Control quali eventi segnalare o ignorare in futuro; non cambia l'esito originale né invia notifiche retroattive. |
| **Elimina evento** con conferma, **Chiudi** | Cancella la singola segnalazione dallo storico o chiude il dettaglio. |
| **Chiedi in chat AI** | Fa una domanda all'assistente sulla foto o sull'evento. |

## Tempi e soglie

- Con l'estensione browser, se il flusso continuo non è possibile si passa a fotogrammi singoli circa ogni **3 secondi**, segnalati come tali.
- Flussi bloccati vengono interrotti dopo circa **12 secondi**.
- Fuori dalla rete locale, senza tablet ponte o rete privata, le richieste si fermano e la scheda indica «non disponibile fuori rete locale» con pulsante **Riprova**.
- Eventi conservati **1–30 giorni** secondo la scelta; registrazioni con **0–30 secondi prima** e **5–30 secondi dopo** l'evento.

## Verifica di funzionamento

1. In rete locale, la griglia mostra i canali associati e mostrati, con nomi corretti.
2. Ingrandisci un canale e torna alla griglia senza errori.
3. Genera un movimento davanti a una telecamera e verifica che l'evento compaia nello storico con foto e categoria.
4. Se usi il tablet ponte, **Aggiorna stato** lo mostra online e da fuori casa arrivano i fotogrammi su richiesta.

## Limiti e offline

- Il numero di flussi contemporanei è limitato dal registratore: troppi canali aperti possono saturarlo.
- La classificazione degli eventi può sbagliare: verifica foto ed esito prima di agire.
- Registrazioni tramite ponte e accesso remoto del produttore per case delegate o trasferite sono in verifica e **non vanno dati per disponibili**.
- Telecamere generiche di altre marche non sono una compatibilità attiva.
- Se il registratore è spento o fuori rete, i riquadri mostrano attesa, errore o non disponibile; lo storico precedente resta consultabile e il registratore continua a registrare secondo le sue impostazioni quando è acceso.

## Sicurezza e privacy

Le immagini di casa sono dati sensibili: usa un utente di sola visualizzazione, limita utenti e permessi, non condividere l'accesso al registratore e valuta gli obblighi di informativa verso familiari, ospiti e vicini ripresi. Non esporre il registratore a Internet.

## Problemi comuni

- **Canale assente in dashboard:** controlla caselle **Associa** e **Mostra** e di aver salvato.
- **Video fermo o a fotogrammi:** rete locale lenta o flusso rifiutato; usa **Riprova video** e riduci i canali mostrati insieme.
- **Da fuori casa non si vede nulla:** serve il tablet ponte online o una rete privata domestica; verifica lo stato del ponte.
- **Eventi senza categoria o con categoria sbagliata:** correggi con **Includi/Escludi** e verifica inquadratura e illuminazione della telecamera.
