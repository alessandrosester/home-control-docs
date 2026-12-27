---
title: "Android Auto"
description: "Autorizzare cancelli e basculanti in auto se la funzione è attiva, durate, PIN, revoca e uso sicuro alla guida."
sidebar_position: 8
---

# Android Auto

:::info
Android Auto è disponibile solo **se attivo per la tua casa/dispositivo** e per i dispositivi che hai autorizzato. Se non vedi la sezione in app o in auto, la funzione non è attiva per te: chiedi all'amministratore della casa.
:::

Con Android Auto puoi dare un impulso a cancelli e basculanti autorizzati dallo schermo dell'auto, senza prendere in mano il telefono. L'autorizzazione si concede dal telefono, è limitata ai dispositivi scelti, ha una scadenza e si può revocare in qualsiasi momento.

## Autorizzare dal telefono

La sezione **Android Auto · IoT** si trova in [Impostazioni](./impostazioni.md) › Generali (compare con il plugin prese attivo per la casa). Lo stato è scritto in chiaro: autorizzazione salvata con la durata concessa, non autorizzato, oppure autorizzazione precedente in attesa di verifica con l'account corrente.

| Controllo | Valori / effetto |
|---|---|
| Menu **Scadenza nuova autorizzazione** | **90 giorni · 180 giorni · 365 giorni (1 anno) · 730 giorni (2 anni) · Mai (senza scadenza)**. «Salva» memorizza solo la scelta: per cambiare la scadenza già attiva bisogna riautorizzare con il PIN. Preferisci una durata limitata a «Mai». |
| Pulsante **«Autorizza / rinnova Android Auto»** | Apre la finestra **«Dispositivi Android Auto»**: caselle di scelta multipla con nome e gruppo (Cancelli/Basculanti); **Annulla**/**Continua** (serve almeno un dispositivo). |
| Finestra **«Autorizza Android Auto»** | Riepilogo della durata e campo **PIN della casa** a 6 cifre, mascherato e **non salvato**: viene verificato una volta sul telefono. **Annulla**/**Autorizza**. |
| Pulsante **«Revoca Android Auto»** | Revoca immediata dell'autorizzazione. Se la revoca non viene confermata, riprova oppure usa il lato Web. |

Regole importanti:

- Una **nuova autorizzazione sostituisce la precedente**: ricontrolla sempre l'elenco dei dispositivi.
- La revoca è possibile anche dalle impostazioni Generali del lato Web.
- Il **logout Google revoca** l'autorizzazione.
- Fai autorizzazione e revoca **a veicolo fermo**, mai in marcia.
- Autorizza solo i dispositivi necessari.

Se la tua casa è **condivisa/delegata** e la funzione è attiva per te, l'autorizzazione aperta dal lato Web funziona in modo simile ma con durata fissa di **90 giorni** e PIN di 4 o 6 cifre, con conferma esplicita.

## In auto

La schermata in auto mostra una griglia semplice:

| Elemento | Effetto |
|---|---|
| Titolo **Home Control** e pulsante **aggiorna** | Ricarica l'elenco e gli stati. |
| Etichette **Cancelli** / **Basculanti** | Raggruppano i dispositivi autorizzati. |
| Riquadro di un dispositivo | Tocco = impulso di comando, con riscontro visivo di accettazione. Un secondo impulso non viene accodato: aspetta l'esito prima di toccare di nuovo. |
| Riquadro **Antifurto** | Mostra lo stato: Inserito, Disinserito, Allarme rilevato, Stato non aggiornato, Stato sconosciuto. Non compare per gli accessi delegati. È una lettura di stato, non un comando di inserimento. |
| Pulsante **«Altri»** con indicatore di pagina | Passa alla schermata successiva quando i dispositivi non stanno in una sola. |
| Pulsante **«Riprova»** | Compare in caso di errore di connessione. |

Messaggi possibili: «Nessun cancello o basculante autorizzato. Rinnova l'autorizzazione dal telefono.», «Autorizza Android Auto sul telefono…», «Connessione non disponibile. Controlla la rete e la WEB.».

## Sicurezza alla guida

- In marcia usa solo i riquadri essenziali, con tocchi brevi; per tutto il resto fermati.
- «Comando accettato» significa che l'impulso è partito, non che il cancello sia chiuso: senza un sensore fisico non c'è conferma di posizione. Verifica sempre visivamente.
- Se cambi telefono o lo cedi, revoca subito l'autorizzazione dal telefono o dal Web.
