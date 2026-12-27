---
title: "Simplya / Combivox"
description: "Stato dell'antifurto Simplya / Combivox in sola lettura, dedotto dalle notifiche."
sidebar_position: 5
---

# Simplya / Combivox

## A cosa serve

Il plugin Simplya / Combivox mostra in dashboard lo stato dedotto dell'impianto antifurto — **Inserito**, **Disinserito**, **Allarme** o **Non noto** — con data e ora dell'ultimo evento e storico. Lo stato è dedotto dai testi delle notifiche dell'app del produttore ricevute su un telefono o tablet Android di casa.

:::danger
Home Control **non comanda l'antifurto** e non ne verifica lo stato direttamente dalla centrale. Per inserire e disinserire si usano l'app e i dispositivi dell'impianto. Questo plugin non è un allarme certificato né un servizio di emergenza.
:::

## Chi lo configura

Il **proprietario**, con l'installatore dell'impianto per la parte antifurto. L'utente consulta stato e storico; nessun ruolo può comandare la centrale da Home Control.

## Cosa serve prima

- Impianto Simplya / Combivox funzionante, con app ufficiale del produttore che riceve notifiche di stato e allarme su un telefono o tablet Android.
- Quel dispositivo Android sempre acceso, con rete, esecuzione in background consentita e senza restrizioni batteria che blocchino l'inoltro.
- Guida integrata nella scheda del servizio, con i passi numerati per la configurazione sul dispositivo Android.

## Collegamento passo passo

1. Verifica che l'app ufficiale del produttore riceva davvero le notifiche di inserimento, disinserimento e allarme.
2. Attiva il plugin in **Impostazioni → Plugin** e apri **Impostazioni → Simplya / Combivox**.
3. Spunta **Mostra scheda antifurto in dashboard**.
4. Dai un nome al dispositivo che inoltrerà le notifiche e premi **Genera codice**.
5. Copia subito il codice con **Copia**: viene mostrato una sola volta. Non condividerlo.
6. Sul dispositivo Android segui la guida integrata: installa l'app di automazione indicata, concedile l'accesso alle notifiche limitato alla sola app antifurto, consenti l'esecuzione in background senza restrizioni batteria e crea la regola che inoltra titolo e testo di quelle notifiche a Home Control usando il codice generato.
7. Inserisci o disinserisci l'impianto con i suoi dispositivi e verifica che l'evento compaia in dashboard.

Serve un codice per ciascun telefono o tablet che inoltra. Se un codice si perde, revocalo e creane un altro.

## Controlli

### Configurazione

| Controllo | Effetto |
| --- | --- |
| Casella **Mostra scheda antifurto in dashboard** | Se non spuntata, la scheda resta nascosta anche se arrivano eventi. |
| Campo nome nuovo dispositivo (massimo 80 caratteri) | Nome riconoscibile del telefono o tablet che inoltrerà le notifiche. |
| **Genera codice** | Crea il codice di collegamento personale per quel dispositivo, mostrato una sola volta. |
| Campo codice in sola lettura e **Copia** | Mostra e copia il codice appena generato, da inserire nella regola sul dispositivo Android. |
| Elenco dispositivi autorizzati con data di attivazione | Dispositivi che possono inoltrare notifiche. |
| **Revoca** | Blocca subito gli inoltri da quel dispositivo. |
| **Aggiorna storico** | Rilegge lo storico degli eventi. |
| **Cancella** storico | Elimina lo storico antifurto mostrato. |
| **Prova interpretazione**: campo testo (massimo 240 caratteri), esempi **Inserito / Disinserito / Allarme**, **Registra evento** | Prova come verrebbe interpretato un testo di notifica e registra un evento di prova. Non modifica l'antifurto reale. |

### Dashboard e storico

| Controllo | Effetto |
| --- | --- |
| Scheda **Antifurto** | Stato dedotto e data-ora dell'ultimo evento, in sola lettura. |
| **Storico** | Apre lo storico antifurto. |
| **Aggiorna** e **Chiudi** nello storico | Rilegge gli eventi o chiude la finestra. |

Lo storico conserva eventi fino a **6 mesi**; le 3 notifiche più recenti e l'ultimo inserimento o disinserimento restano sempre protetti.

## Verifica di funzionamento

1. L'app ufficiale riceve la notifica di un inserimento o disinserimento reale.
2. Entro poco, la scheda Antifurto mostra il nuovo stato con data e ora aggiornate.
3. Lo storico elenca l'evento interpretato correttamente.
4. Ripeti con il disinserimento. Non simulare stati per prova: usa eventi reali o la **Prova interpretazione**, che non tocca l'impianto.

## Limiti e offline

- Se il telefono è spento, senza rete, con batteria ottimizzata o con accesso alle notifiche revocato, gli eventi non arrivano e lo stato resta quello dell'ultimo evento noto.
- Testi di notifica insoliti possono essere classificati come semplice informazione, con stato **Non noto** o invariato.
- Lo stato mostrato non è una garanzia di sicurezza e non sostituisce centrale, combinatore o vigilanza.
- Revocando il codice o spegnendo il telefono, storico e ultimo stato restano consultabili ma non si aggiornano; l'impianto continua a funzionare autonomamente.

## Sicurezza e privacy

Il codice di collegamento autorizza l'inoltro delle notifiche: trattalo come una chiave, non condividerlo e revocalo se il dispositivo viene sostituito o ceduto. Concedi l'accesso alle notifiche solo per l'app antifurto, non per tutte le app. Gli eventi antifurto rivelano abitudini di casa: limita chi può vederli con i permessi utente.

## Problemi comuni

- **Stato fermo a un vecchio evento:** telefono spento, senza rete, batteria ottimizzata o accesso alle notifiche revocato. Controlla il dispositivo che inoltra.
- **Eventi classificati come informazione:** il testo della notifica è insolito; prova il testo con **Prova interpretazione** e segnala il caso all'assistenza senza dati riservati.
- **Scheda assente in dashboard:** spunta **Mostra scheda antifurto in dashboard** e verifica che il plugin sia attivo.
- **Codice perso:** revoca il dispositivo e genera un nuovo codice, poi aggiorna la regola sul telefono.
