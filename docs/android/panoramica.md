---
title: "App Android — panoramica"
description: "A cosa serve l'app Android di Home Control, differenza tra telefono e tablet, filosofia del prodotto, requisiti e lingue."
sidebar_position: 1
---

# App Android — panoramica

L'app Android è la **porta d'ingresso mobile e da parete** della tua casa Home Control. Mostra la dashboard della tua installazione, la protegge con accesso Google e PIN della casa, e aggiunge le funzioni che solo un dispositivo Android in casa può offrire: notifiche con foto, telecamere locali, controllo della ricarica del tablet, assistente vocale e intelligenza artificiale locale sul tablet, e — se attivo per la tua casa/dispositivo — Android Auto.

:::info
Alcune funzioni descritte in questa sezione compaiono solo se attive per la tua casa/dispositivo: dipendono dai plugin abilitati nella parte Web, dal ruolo del tuo account e dal tipo di dispositivo (telefono o tablet). Se una voce non è presente, di solito significa che quella funzione non è attiva per te.
:::

## Un dispositivo, un ruolo

| Dispositivo | Ruolo tipico | Cosa fa in più |
|---|---|---|
| **Telefono** | Comandare da lontano e ricevere avvisi | Notifiche di movimento con foto, avvisi automazioni e batteria, autorizzazione Android Auto se attiva |
| **Tablet in casa** | Pannello a parete e "cervello" locale | Salvaschermo con orologio e meteo, ponte per le telecamere verso il Web, analisi locale delle immagini, controllo ricarica batteria tramite presa intelligente |

Le impostazioni tecniche compaiono solo dove hanno senso: per esempio la scheda per la batteria del tablet non c'è sul telefono, e le sezioni telecamere compaiono solo sul dispositivo abilitato all'AI locale.

## La filosofia del prodotto

- **Sicurezza a strati.** Il collegamento alla casa viene verificato con un'impronta da confrontare con quella fornita dall'amministratore; l'accesso Google avviene nel browser esterno; il PIN della casa viene verificato dalla casa stessa; la biometria è facoltativa e vale solo su quel dispositivo. Le autorizzazioni speciali (Android Auto, ponte telecamere, presa per la batteria) sono limitate e revocabili.
- **Privacy in casa.** Le credenziali delle telecamere restano protette sul dispositivo; le immagini escono da casa solo quando un browser autorizzato le richiede oppure come anteprima di una notifica. L'AI locale elabora le immagini sul tablet. Il backup automatico Android dei dati dell'app è disattivato.
- **Niente sorprese.** Ogni sezione delle impostazioni ha un'icona informativa che spiega in linguaggio semplice cosa fa. Le operazioni delicate chiedono conferma e spiegano le conseguenze prima di eseguirle.
- **Stato onesto.** Se la rete manca o la casa non risponde, l'app lo dice chiaramente e blocca i comandi, invece di far finta che tutto funzioni.
- **Hardware sotto controllo.** Se cambi casa/server, le autorizzazioni hardware non si trasferiscono in silenzio: vanno confermate di nuovo esplicitamente.

Home Control non è un allarme certificato né un sistema di emergenza: è un aiuto per vedere e comandare la casa, da affiancare sempre ad accesso manuale e misure fisiche indipendenti.

## Cosa serve

| Requisito | Perché |
|---|---|
| ID di installazione e indirizzo sicuro (HTTPS) della casa | Forniti dall'amministratore/installatore, servono al primo collegamento |
| Account Google autorizzato per quella casa | È l'identità con cui entri nella dashboard |
| PIN della casa a 6 cifre | Secondo livello di protezione, configurato sul lato Web |
| Connessione di rete (Wi-Fi di casa o dati mobili) | Per raggiungere la dashboard e ricevere notifiche |
| Tablet in casa (facoltativo) | Per pannello a parete, ponte telecamere, AI locale e ricarica controllata |

## Lingue

L'interfaccia è disponibile in **italiano, inglese, francese, spagnolo e tedesco**. La lingua segue la preferenza del tuo account/dashboard quando disponibile, altrimenti quella del sistema; se la lingua del sistema non è tra quelle supportate, l'app usa l'italiano. Anche le notifiche e — se attivo — Android Auto seguono la lingua scelta. Alcune finestre minori potrebbero non essere ancora tradotte in tutte le lingue.

## Da dove iniziare

1. [Primo avvio e collegamento alla casa](./primo-avvio.md)
2. [Uso quotidiano](./uso-quotidiano.md)
3. [Impostazioni](./impostazioni.md)
