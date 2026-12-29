---
title: "Cancelli e accessi"
description: "Pulsanti a impulso per cancelli e basculanti, tempi, anteprima telecamera e sicurezza fisica."
sidebar_position: 2
---

# Cancelli e accessi

Le aree **Cancelli** e **Basculanti** contengono un pulsante per ogni accesso comandato a impulso. Premere il pulsante equivale a premere il telecomando o il pulsante a muro: parte **un singolo impulso**, e il dispositivo si spegne da solo grazie al suo spegnimento automatico, verificato prima dell'invio.

:::danger Sicurezza fisica prima di tutto
Un impulso muove un accesso reale. Prima di comandare da lontano, assicurati che nessuno — persone, animali, veicoli — sia nel raggio di movimento e che l'accesso sia libero. Mantieni sempre un modo manuale per entrare e uscire, indipendente da Home Control, da Internet e dai servizi dei produttori. Home Control non è un sistema di sicurezza certificato e non sostituisce fotocellule, bordi sensibili, serrature e le protezioni dell'impianto.
:::

## Controlli

| Controllo | A cosa serve | Note |
|---|---|---|
| Pulsante rotondo con nome e icona | Invia un impulso a quel cancello o basculante | Si disabilita durante l'invio e se lo stato non è affidabile; un secondo impulso non viene accodato |
| ✕ Chiudi sull'anteprima | Chiude la telecamera ingrandita dopo l'impulso | L'anteprima ha un conto alla rovescia e si chiude da sola |
| Box piccolo (sensore, se presente) | Mostra contatto Aperto/Chiuso/Non noto, luminosità, batteria e inclinazione | Sola lettura, massimo un sensore nell'area Cancelli; segnala se la lettura è vecchia |

Se al dispositivo è associata una telecamera, dopo un impulso confermato quella telecamera viene ingrandita nel riquadro Telecamere per il tempo scelto dal proprietario — da 5 a 60 secondi — così puoi vedere l'accesso muoversi. È un aiuto visivo, non una prova di chiusura.

## Tempi dell'impulso

- La durata dell'impulso è quella dello spegnimento automatico impostato sul dispositivo stesso: la guida per l'installatore indica una durata sicura **tra 1,40 e 1,70 secondi**, da verificare direttamente sul dispositivo prima dell'uso. Home Control legge quella durata e non la duplica.
- Se lo spegnimento automatico non risulta attivo e sicuro, il comando viene bloccato: è una protezione, non un guasto. Chiama l'installatore.
- Dopo l'impulso, attendi il movimento completo prima di valutare: cancelli e basculanti impiegano il loro tempo, e premere di nuovo può invertire o fermare la corsa secondo la logica dell'automazione esistente.

## Che cosa significa «comando accettato»

Il riscontro conferma che il comando è stato accettato dal dispositivo, **non la posizione** del cancello o della basculante. Senza un sensore fisico di contatto, Home Control non può sapere se l'accesso è aperto, chiuso o fermo a metà. Il sensore «box piccolo», quando presente e aggiornato, aggiunge un'indicazione di contatto, ma resta una lettura da interpretare: se è vecchia, la scheda lo dichiara.

Per un controllo programmato a orari prestabiliti esiste la verifica visiva tramite telecamere, descritta in [Automazioni](automazioni.md): fotografa e valuta, ma **non invia comandi** e non equivale a un sensore.

## Permessi e uso da parte di altri

- Abilita solo i plugin necessari. Per esempio, con Cancelli attivo e Basculanti spento, la persona può usare i cancelli ma non aprire il garage. Un plugin disattivato nella casa resta indisponibile. Controlla i permessi dopo la migrazione e quando aggiungi dispositivi a un plugin.
- L'installatore comanda gli accessi solo se gli è stato espressamente concesso.
- Per un subutente Android Auto segue automaticamente i plugin autorizzati. Non serve un secondo interruttore. Se il proprietario revoca un plugin, i relativi comandi non sono più disponibili.

## Se il comando non parte

- **Pulsante disabilitato o stato non disponibile:** il servizio del produttore o il dispositivo non rispondono, oppure manca Internet. Il cancello continua a funzionare con telecomando e comandi locali; riprova più tardi senza premere ripetutamente.
- **Impulso accettato ma nessun movimento:** verifica visivamente o con la telecamera associata, controlla alimentazione e protezioni dell'automazione, poi coinvolgi l'installatore. Non inviare impulsi a raffica.
- **Sensore «Non noto» o lettura vecchia:** il sensore non comunica da un po': la posizione va verificata di persona o in telecamera.
