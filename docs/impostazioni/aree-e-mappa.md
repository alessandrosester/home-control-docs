---
title: "Aree della dashboard e mappa 2D"
description: "Personalizzare nomi, icone e colori delle aree e configurare la mappa della casa con i segnaposto dei dispositivi."
sidebar_position: 3
---

# Aree della dashboard e mappa 2D

Home Control organizza la casa per **aree**, non per stanze: Cancelli, Basculanti, Termostato, Telecamere, Antifurto, Luci, Altri dispositivi e Orologio & meteo. Ogni area è una scheda della dashboard; una scheda compare solo se contiene dispositivi. La **mappa 2D** mostra gli stessi dispositivi come segnaposto su una planimetria o su uno schema neutro.

Configurano aree e mappa il **proprietario** o l'**installatore autorizzato**. L'utente invitato vede la mappa solo se condivisa e solo con i dispositivi a lui concessi; dalla mappa non ottiene comandi nuovi.

## Aree della dashboard

In **Impostazioni → Aree della dashboard** personalizzi ciascuna area, compresa Orologio & meteo.

| Controllo | Effetto |
| --- | --- |
| **Nome area** (massimo 40 caratteri) | Nome della scheda in dashboard e nella legenda della mappa. |
| Menu **Icona** | Icona dell'area. Opzioni: Cancello, Garage, Scudo, Termometro, Telecamera, Lampadina, Casa, Presa, Orologio, Wi-Fi, Ingranaggio, Regolazioni, Elenco, Telefono, Altro. |
| **Colore sulla mappa** | Colore delle icone dei dispositivi di quell'area sulla mappa. |
| **Automatico** | Torna al colore automatico per quell'area. |
| **Salva aree** | Applica nomi, icone e colori di tutte le aree. |
| **Ripristina nomi, icone e colori** | Riporta le aree ai valori predefiniti, con conferma. Non tocca dispositivi né associazioni. |

L'ordine delle schede in dashboard si cambia con **Riordina** nella schermata principale: maniglia di trascinamento o frecce ‹ › per spostare una scheda anche fra pagine; le modifiche si salvano automaticamente e **Fine** chiude la modalità. L'ordine dei dispositivi dentro un'area si cambia invece in [Associazioni dispositivi](./plugin-e-associazioni.md).

## Configurazione della mappa 2D

In **Impostazioni → Mappa 2D** decidi se la mappa è attiva, quale sfondo usare e dove stanno i segnaposto.

| Controllo | Effetto |
| --- | --- |
| Interruttore **Abilita mappa** | Mostra o nasconde la mappa e il suo pulsante di apertura. |
| Interruttore **Condividi sfondo con gli ospiti** | Se attivo, gli ospiti vedono anche l'immagine di sfondo. Se spento, vedono solo i segnaposto. La condivisione con gli utenti delegati è in rilascio graduale. |
| **Carica immagine** | Carica la planimetria come sfondo (immagine, massimo 8 MB). Sostituire l'immagine azzera le posizioni dei segnaposto, con conferma. |
| **Ripristina schema/griglia** | Torna allo schema neutro predefinito, senza planimetria reale. |
| **Posiziona cancelli suggeriti** | Propone posizioni iniziali per i cancelli, da correggere poi a mano. |
| **Anteprima** | Mostra come apparirà la mappa, prima di salvare. |
| Menu **Dispositivo da posizionare** | Elenca i dispositivi con la loro area e indica quali sono già posizionati. |
| Pulsante lucchetto | L'editor parte **bloccato** per evitare spostamenti accidentali: il lucchetto sblocca o riblocca le modifiche. |
| Tocco sulla mappa (editor sbloccato) | Posiziona o sposta il segnaposto del dispositivo selezionato nel punto toccato. |
| **+ Zoom / − Zoom / Centra** | Ingrandiscono, riducono o ripristinano l'inquadratura durante la modifica. |
| **Rimuovi** | Toglie la posizione del dispositivo selezionato. Il dispositivo resta in dashboard. |
| Elenco dispositivi con **Elimina** | Mostra chi è posizionato e chi no; **Elimina** rimuove la singola posizione. |
| Contatore dispositivi posizionati | Dice quanti dispositivi hanno un segnaposto sul totale. |
| **Salva mappa** | Salva sfondo, interruttori e posizioni. |

### Percorso consigliato

1. Attiva **Abilita mappa**.
2. Scegli lo sfondo: planimetria caricata oppure schema neutro.
3. Se hai cancelli, prova **Posiziona cancelli suggeriti** come punto di partenza.
4. Sblocca l'editor con il lucchetto.
5. Per ogni dispositivo: selezionalo dal menu e tocca il punto giusto sulla mappa.
6. Controlla il contatore e usa **Anteprima**.
7. Premi **Salva mappa** e riblocca l'editor.

## Usare la mappa

La mappa si apre dal pulsante mappa in alto o in basso, o toccando il nome della casa su desktop.

| Controllo | Effetto |
| --- | --- |
| **+** e **−** | Zoom avanti e indietro. Funziona anche il gesto a due dita. |
| **Centra** | Ripristina l'inquadratura iniziale. |
| Trascinamento | Sposta la vista sulla mappa. |
| **Legenda** | Apre l'elenco delle aree presenti con icona e colore; **✕** la chiude. |
| Tocco su un segnaposto | Apre il pannello del dispositivo con gli stessi controlli della dashboard: impulso cancello o basculante, luci, termostato, purificatore, presa tablet, sensore clima in sola lettura, scheda antifurto con **Storico**, telecamera singola. |
| **✕** del pannello | Chiude il pannello del dispositivo e torna alla mappa. |
| **✕** della mappa | Chiude la mappa e torna alla dashboard. |

Dopo un impulso dato dalla mappa, se al dispositivo è associata una telecamera, questa viene mostrata in anteprima temporizzata con conto alla rovescia e pulsante **✕ Chiudi**, come in dashboard.

## Privacy e consigli

- Una planimetria reale rivela la disposizione della casa: caricala solo se serve e valuta lo schema neutro, soprattutto per installazioni dimostrative.
- Non condividere lo sfondo con gli ospiti senza un motivo: i segnaposto bastano per usare i comandi concessi.
- Dispositivi di plugin disattivati o non concessi a un utente non compaiono sulla sua mappa o non sono comandabili da lì.
- Se sostituisci lo sfondo, preparati a riposizionare tutti i segnaposto: le vecchie posizioni vengono azzerate.

## Problemi comuni

- **Non riesco a spostare un segnaposto:** l'editor è bloccato; sbloccalo con il lucchetto.
- **Un dispositivo non è nel menu:** deve prima essere associato in dashboard; controlla [Plugin e associazioni](./plugin-e-associazioni.md).
- **La mappa non si apre:** verifica che **Abilita mappa** sia attivo e di aver salvato.
- **Un ospite vede i segnaposto ma non lo sfondo:** è l'effetto voluto dell'interruttore **Condividi sfondo con gli ospiti** spento.
