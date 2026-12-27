---
title: "Automazioni"
description: "Controlli visivi programmati di cancelli e basculanti: orari, esiti, notifiche e limiti di sicurezza."
sidebar_position: 8
---

# Automazioni

In Home Control «automazioni» significa una cosa precisa: **controlli visivi programmati di cancelli e basculanti**. A orari prestabiliti, le telecamere fotografano gli accessi scelti e un'analisi valuta se sono chiusi, aperti o non verificabili, registrando lo storico e inviando avvisi secondo le scelte.

Non sono scene generali e **non inviano comandi**: nessun cancello viene aperto o chiuso da un controllo programmato. È una verifica, non un azionamento, e non equivale a un sensore fisico.

:::caution Sicurezza fisica
Un esito «CHIUSO» è una valutazione visiva su un fotogramma, non una garanzia. Se l'esito è «APERTO» o «NON VERIFICABILE», verifica di persona o in telecamera prima di agire, e non comandare l'accesso da lontano senza essere certo che sia libero. Mantieni sempre accesso manuale e protezioni fisiche indipendenti.
:::

## Come funziona

Servono il tablet di casa attivo come ponte telecamere e un motore di analisi scelto dal proprietario, locale sul tablet o esterno: vedi [Assistente AI](assistente-ai.md). Senza tablet o motore, i controlli risultano non verificabili o non eseguiti e lo storico lo registra; cancelli e basculanti non vengono mossi.

Gli esiti possibili sono tre:

| Esito | Significato |
|---|---|
| CHIUSO | Nel fotogramma l'accesso risulta chiuso |
| APERTO | Nel fotogramma l'accesso risulta aperto: anomalia da verificare |
| NON VERIFICABILE | Immagine assente, buia, coperta o valutazione incerta: nessuna conclusione inventata |

## Configurazione: orari e avvisi

La sezione **Automazioni** ha tre schede: **Storico**, **Dispositivi**, **Configurazione**.

| Controllo | A cosa serve | Note |
|---|---|---|
| Interruttore Abilita controlli programmati | Accende o spegne i controlli a orario | Richiede almeno un orario e un dispositivo con telecamera |
| + Aggiungi orario | Aggiunge un orario giornaliero | Fino a 12 orari al giorno, nel fuso della casa |
| Campo orario | Ora del controllo | L'esecuzione può ritardare di poco: non è garantita al secondo |
| Casella Notifica nell'app | Avviso sul telefono per quell'orario | Indipendente dall'email |
| Casella Notifica email | Riepilogo email per quell'orario, con fotogrammi | Richiede posta in uscita configurata e verificata |
| Pulsante Rimuovi | Elimina quell'orario | |
| Menu Quando inviare le notifiche | **Solo anomalie** oppure **Sempre, anche quando tutto è chiuso** | Vale per avvisi sul telefono ed email selezionati |
| Salva configurazione | Applica orari e scelte | |

## Dispositivi da verificare

| Controllo | A cosa serve | Note |
|---|---|---|
| + Aggiungi dispositivo | Aggiunge un accesso da controllare | Fino a 16 accessi |
| Casella Controllo programmato | Include l'accesso nei controlli a orario | La chat può usare la telecamera anche a casella spenta |
| Campo Nome | Nome dell'accesso, per esempio «Cancello strada» | Obbligatorio |
| Menu Tipo | Cancello oppure Basculante | Aiuta l'analisi a interpretare l'immagine |
| Menu Telecamera | Canale che inquadra l'accesso | Da scegliere tra le telecamere configurate |
| Campo Istruzioni per l'analisi visiva | Descrive posizione e criteri aperto/chiuso | Più è preciso, migliore è la valutazione |
| Foto di riferimento: tipo Chiuso/Aperto, luce Giorno/Notte, Carica immagine, Elimina | Esempi visivi per confrontare i fotogrammi | Massimo 5 per dispositivo, nessuna obbligatoria; si caricano dopo il primo salvataggio |
| Salva automazioni | Applica l'elenco accessi | |
| Controlla ora | Esegue subito un controllo fuori orario | Può inviare avviso sul telefono se abilitato; email solo negli orari selezionati |

## Storico

| Controllo | A cosa serve | Note |
|---|---|---|
| Controlla ora | Controllo immediato anche dalla scheda storico | |
| Campo Conservazione storico (giorni) e Salva | Quanto tenere i controlli passati, da 1 a 30 giorni | Ridurre chiede conferma perché elimina i più vecchi |
| Precedenti / Successivi | Sfoglia i controlli | Ogni controllo mostra esiti per dispositivo ed esito di invio avvisi |
| Aggiorna storico | Rilegge l'elenco | |
| Confronta | Confronto tra fotogramma attuale e originale, con esito atteso | Aiuta a capire una valutazione sbagliata |
| Prova la foto in chat AI | Chiede all'assistente di valutare quel fotogramma | Vedi [Assistente AI](assistente-ai.md) |

## Limiti e manutenzione

- Inquadratura, luce e ostacoli decidono la qualità: telecamera spostata, obiettivo sporco o buio totale producono «NON VERIFICABILE», correttamente.
- Aggiorna foto di riferimento e istruzioni quando cambia la scena: veicolo abituale, vegetazione, lavori.
- Gli avvisi seguono le preferenze personali di categoria **Automazioni**: vedi [Notifiche](notifiche.md). La consegna non è garantita in tempo reale.
- Per comandare davvero un accesso si usa il pulsante a impulso, con le sue avvertenze: vedi [Cancelli e accessi](cancelli-e-accessi.md).
