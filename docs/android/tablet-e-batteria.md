---
title: "Tablet a parete e batteria"
description: "Ricarica controllata del tablet tramite presa intelligente, soglie, timer di sicurezza, avviso batteria bassa, storico e uso come pannello a parete."
sidebar_position: 6
---

# Tablet a parete e batteria

Un tablet sempre collegato al caricatore resta al 100% per mesi, e la batteria ne risente. Se il plugin prese è attivo per la tua casa, la scheda **Shelly** delle impostazioni (solo su tablet, non su telefono) fa accendere e spegnere il caricatore tramite una **presa intelligente**, in base alla percentuale di batteria.

La funzione lavora anche a schermo spento, finché Android consente il servizio in background (vedrai una notifica permanente discreta che la dichiara). La chiave del servizio prese resta sul lato Web della casa, non sul tablet.

## Ottimizzazione ricarica

| Controllo | Valori (default) | Effetto |
|---|---|---|
| ☑ **Ottimizza ricarica batteria su questo tablet** | Spento di default | Attiva il controllo periodico e la presa. All'attivazione può chiedere il permesso notifiche. |
| Pulsante **«Apri gestione batteria Android»** | — | Apre le impostazioni Android dell'app per consentire l'attività in background. In alternativa: Impostazioni Android › App › Home Control › Batteria. |
| Menu **Presa associata (una sola)** | Elenco delle prese | La presa che alimenta il caricatore del tablet. |
| Pulsante **«Cerca dispositivi dall'account Shelly Web»** | — | Elenca le prese disponibili con nome e modello. Se qualcosa manca, l'errore indica i rimedi (accesso Google, PIN sbloccato, chiave configurata sul Web). |
| Pulsante **«Riassocia presa»** | — | Prepara una nuova autorizzazione limitata alla presa scelta, applicata alla pressione di «Salva» (serve accesso Google attivo nella dashboard). Da usare se la sessione della presa è scaduta. |
| **Riaccendi al (%)** | 20–70 (40) | Sotto questa soglia la presa torna accesa e il tablet si ricarica. |
| **Spegni al (%)** | 50–95 (80) | Sopra questa soglia la presa si spegne. Le due soglie devono distare almeno **15 punti**. |
| **Controlla ogni (min)** | 5–30 (10) | Ogni quanti minuti l'app controlla la batteria. |
| **Timer di sicurezza Plug (min)** | 30–180 (120) | Se tablet o rete non rispondono, la presa torna accesa entro questo tempo, così il tablet non resta scarico. Il timer si rinnova a ogni controllo sopra la soglia minima. |

Il riquadro di stato mostra la batteria attuale, l'ultimo controllo (o «Nessun controllo eseguito»), l'esito (alimentazione attivata o sospesa, timer rinnovato, plugin sospeso con alimentazione accesa, avvisi di ripristino) e un promemoria di sicurezza.

Al salvataggio con la funzione attiva, l'app verifica modello della presa e stato del servizio: gli errori sono guidati (accesso Google, PIN, connessione, modello non idoneo, plugin da riattivare sul Web, presa da selezionare). Se disattivi la funzione mentre la presa è spenta, l'app la riaccende; se il ripristino non viene confermato, ti avvisa di riaccenderla manualmente.

:::warning
Usa solo la presa e il caricatore previsti per il tablet, verifica che il timer di sicurezza sia impostato e non affidare a questa funzione carichi critici diversi dal tablet.
:::

## Avviso batteria bassa

| Controllo | Valori | Effetto |
|---|---|---|
| Campo **Invia push sotto (%)** | 1–100 | Sotto questa percentuale parte un avviso ai dispositivi autorizzati per le automazioni. |
| Pulsante **«Test invio push batteria»** | — | Invia una notifica di prova sul canale **Home Control · Avvisi batteria tablet** e mostra l'esito. |

## Storico batteria e prese

Sezione di supporto: registro delle letture e dei comandi alla presa.

| Controllo | Valori (default) | Effetto |
|---|---|---|
| ☑ **Abilita log completo (letture, comandi Shelly, errori)** | — | Registra l'attività nel dettaglio (a tempo limitato quando è attivo il centro sviluppatore). |
| **Conserva log per (giorni)** | 1–365 (30) | Per quanto tempo lo storico resta sul tablet. |
| Pulsante **«Visualizza log batteria / Shelly»** | — | Apre la finestra «Storico ricarica» con i giorni conservati. |
| Pulsante **«Invia log via email»** | — | Dopo conferma, invia le ultime 500 righe al destinatario configurato sul Web; servono posta verificata e PIN sbloccato. |

## Il tablet come pannello a parete

Per l'uso a parete combina queste impostazioni (dettagli in [Impostazioni](./impostazioni.md) e [Uso quotidiano](./uso-quotidiano.md)):

- **Salvaschermo con orologio e meteo** attivo, con autenticazione richiesta per uscire: chi passa vede ora e meteo, non la casa.
- **Luminosità di riposo** bassa e opacità notturna ridotta, per non illuminare la stanza di notte.
- **Inattività prima del riposo** breve, così il pannello torna presto in riposo.
- **Ricarica ottimizzata** attiva, con soglie ad esempio 40%–80%, per preservare la batteria nel tempo.
- Permesso di **attività in background** concesso ad Android, altrimenti controllo batteria e ponte telecamere possono essere sospesi dal sistema.
