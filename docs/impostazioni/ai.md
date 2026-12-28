---
title: "Assistente AI e impostazioni AI"
description: "Configurare chat, fornitori AI, strategia, modelli, storico Includi/Escludi, costi e privacy."
sidebar_position: 5
---

# Assistente AI e impostazioni AI

L'assistente AI aiuta a capire cosa sta succedendo in casa: risponde a domande sullo stato dei dispositivi, riassume movimenti e controlli, analizza foto degli eventi e, solo se abilitato, propone comandi da confermare. L'AI può anche valutare le foto dei movimenti delle telecamere e dei controlli programmati su cancelli e basculanti.

L'AI **può sbagliare** o non avere dati freschi. Per comandi importanti verifica sempre in dashboard. La configurazione spetta al **proprietario** o all'**installatore autorizzato**; l'utente usa la chat entro i permessi ricevuti.

## La chat

La chat si apre dal pulsante galleggiante **Assistente AI**, se abilitato.

| Controllo | Effetto |
| --- | --- |
| **Scrivi un messaggio** (massimo 1200 caratteri; 600 con foto allegata) | Campo per la domanda. Su desktop si invia anche con Invio da tastiera. |
| **Invia** | Invia la domanda all'assistente. |
| **Interrompi elaborazione** | Ferma la risposta in corso. |
| Suggerimenti rapidi | Domande già pronte a chat vuota, per esempio controllo generale, stato dispositivi, batterie, movimenti di oggi, stato termostato o antifurto. |
| Comandi rapidi, se abilitati | Azioni proposte in chat, per esempio alzare la temperatura di un grado o inviare un comando a un cancello. Richiedono comunque conferma. |
| Foto allegata con **Rimuovi foto** | Allega la foto di un evento o di un controllo per farci una domanda; **Rimuovi foto** la toglie prima dell'invio. |
| Microfono | Dettatura vocale, se abilitata; durante la dettatura diventa il pulsante per fermarla. |
| Menu **Lingua della voce** | Italiano, English, Deutsch, Français, Español per dettatura e lettura. |
| **Ferma lettura** | Interrompe la lettura ad alta voce della risposta. |
| Menu **Storico conversazioni** | Riapre una conversazione precedente. |
| **Nuova conversazione** | Inizia una conversazione vuota. |
| **Esporta conversazione** | Scarica il testo della conversazione. |
| **Elimina questa conversazione** | Cancella la conversazione aperta. |
| **Elimina tutte le conversazioni** | Cancella tutto lo storico chat. |
| **Riduci chat** / **Chiudi chat** | Riduce o chiude la finestra senza cancellare le conversazioni. |
| **Copia** su una risposta | Copia il testo della risposta. |
| **Leggi / Ferma lettura** su una risposta | Legge la risposta ad alta voce o ferma la lettura, se la sintesi vocale è attiva. |
| Voto **Corretto / Non corretto** | Segnala se la risposta era giusta; aiuta a migliorare le valutazioni. |
| **Aggiungi/Modifica correzione** con campo testo (massimo 1200 caratteri), **Salva**, **Annulla** | Dopo un voto negativo, spiega cosa era sbagliato. |
| **Conferma azione / Annulla** | Se l'assistente propone un'azione sulla casa, nulla accade finché non confermi. **Annulla** scarta la proposta. |
| Dettagli espandibili con **Dettagli foto / Apri video / Dettagli evento / Mostra foto** | Mostrano eventi, foto e controlli collegati alla risposta. |

## Schede delle impostazioni AI

In **Impostazioni → AI** trovi le schede **Chat AI**, **OpenAI**, **OpenRouter**, **Strategia AI**, **Agg. modelli** (solo proprietario) e **Storico Includi/Escludi**. Alcune voci tecniche compaiono solo in modalità sviluppatore: sono per il supporto e non servono nell'uso normale.

### Chat AI

| Controllo | Effetto |
| --- | --- |
| Interruttore **Abilita assistente** | Mostra o nasconde la chat. Se spento, l'assistente non è utilizzabile. |
| Interruttore **Comandi sulla casa** | Se attivo, l'assistente può proporre comandi, sempre con conferma. Se spento, risponde solo a domande. |
| Interruttori voce: ingresso vocale, lettura risposte, lettura automatica, voce cloud | Attivano dettatura, lettura ad alta voce, lettura automatica delle risposte e voce tramite servizio esterno. Ogni interruttore ha un pulsante ⓘ di spiegazione. |
| **Conservazione conversazioni (giorni)** (1–180) | Per quanti giorni restano le conversazioni prima di essere eliminate. |
| **Salva** | Applica interruttori e conservazione. |
| Menu modello predefinito per testo e per foto | Sceglie quale modello risponde alle domande di testo e quale analizza le foto, tra quelli disponibili per il tuo account. |
| Interruttore riserva automatica gratuita | Se attivo, in caso di limite del modello scelto si ripiega su un modello gratuito disponibile. |
| **Salva impostazioni chat** | Applica modelli e riserva. |
| Interruttore **Abilita agente**, menu modello, **Tempo massimo** (5–60 secondi), **Limite letture** (1–6) | Configurano l'agente che raccoglie informazioni prima di rispondere. Tempi e limiti più alti danno risposte più complete ma più lente. |
| **Salva**, **Test completo**, **Scarica report**, **Invia report** (agente) | Salva la configurazione, esegue una prova completa e permette di scaricare o inviare il rapporto di prova al supporto. |

### OpenAI e OpenRouter: i fornitori AI

OpenAI e OpenRouter sono servizi AI esterni. Si usano con un **account personale del proprietario**, creato sul portale ufficiale del fornitore: da lì si ottengono i dati di accesso da inserire nelle apposite schermate di Home Control. Home Control non fornisce l'account e non paga i consumi al posto tuo.

| Controllo | Effetto |
| --- | --- |
| Campo riservato dati di accesso (OpenAI) | Collega il tuo account OpenAI. Lasciato vuoto, mantiene il valore già salvato, che non viene mai rimostrato. |
| Menu **Modello base** e **Modello avanzato** (OpenAI) | Scelta dei modelli tra quelli letti dal tuo account. L'elenco non garantisce che ogni modello analizzi le foto: lo verifica il controllo reale. |
| Menu **Modello preferito: Base/Avanzato** (OpenAI, predefinito **Base**) | Decide quale dei due modelli OpenAI qui sopra usano Automazioni e telecamere Dahua quando in **Strategia AI** il motore scelto è OpenAI. La chat usa modelli propri e non segue questa scelta. |
| **Salva** (OpenAI) | Salva dati di accesso e modelli. |
| **Verifica chiave** (OpenAI) | Controlla che i dati inseriti funzionino. |
| **Aggiorna modelli** | Rilegge l'elenco dei modelli disponibili per il tuo account. |
| Campi riservati principale e secondario (OpenRouter) | Collegano l'account OpenRouter; il secondo è facoltativo e serve come riserva. |
| Casella **Rimuovi chiave secondaria** | Se presente e spuntata al salvataggio, elimina il dato secondario salvato. |
| Menu **Modello automazioni**, **Modello movimenti**, **Modello di riserva** (OpenRouter) | Modelli usati per controlli programmati, analisi movimenti e riserva in caso di limite. La riserva può essere un modello gratuito o la scelta automatica. |
| **Salva**, **Test**, **Aggiorna modelli** (OpenRouter) | Salva, esegue una prova e aggiorna l'elenco modelli. |
| Modello per la chat con **Salva modello** | Sceglie il modello OpenRouter usato in chat. |
| **Chiamate a funzioni** (solo proprietario): menu modello gratuito, **Salva modello**, **Aggiorna candidati**, **Test** | Configura il modello che prepara le azioni proposte in chat. Il **Test** è dimostrativo e non esegue azioni reali. |

Statistiche e soglie di decisione, dove visibili, sono strumenti per proprietario e supporto: non modificarle senza motivo.

Lo stato dei modelli gratuiti distingue gli esiti reali recenti dalle prove giornaliere o manuali: Home Control non sospende più localmente un modello a tempo. Restano validi limiti e quote del fornitore e l'eventuale riserva configurata.

### Strategia AI

La strategia decide **quale motore** analizza automazioni e movimenti: modello locale sul tablet di casa, OpenRouter oppure OpenAI, con un eventuale motore di riserva.

| Controllo | Effetto |
| --- | --- |
| Menu **Motore principale** per **Automazioni** | Motore che valuta le foto dei controlli programmati su cancelli e basculanti. |
| Menu **Motore principale** per **Movimenti telecamere** | Motore che classifica le foto degli eventi di movimento. |
| Menu **Motore di riserva** | Motore usato se il principale non è disponibile; può essere **Nessun fallback**, cioè nessuna riserva. |
| **Salva strategia** | Applica le scelte. |
| Interruttore ignora foto di riferimento (automazioni) | Se attivo, la valutazione non confronta con le foto di riferimento caricate. |
| Interruttore **Miglioramento automatico foto persone** | Se attivo, migliora automaticamente le foto con persone prima dell'analisi. |
| Interruttore **Usa foto migliorata nella notifica** | Se attivo, la notifica mostra la foto migliorata invece dell'originale. |
| **Intervallo globale notifiche push** (0–120 secondi, predefinito 10) | Dopo la prima notifica di movimento, le successive allo stesso destinatario vengono raggruppate o bloccate per questo intervallo, anche da telecamere diverse. **0** disattiva il raggruppamento. Gli eventi restano comunque nello storico; prove, antifurto e automazioni sono esclusi. |

### Aggiornamento modelli (solo proprietario)

| Controllo | Effetto |
| --- | --- |
| Interruttore **Controllo settimanale** | Ogni 7 giorni controlla i modelli e invia un rapporto via email. Non sostituisce mai i modelli in automatico. |
| **Salva** | Applica la scelta sul controllo settimanale. |
| **Controlla ora** | Avvia subito un controllo. |
| **Aggiorna stato** | Rilegge lo stato dell'ultimo controllo. |
| Sezioni **Ultimo report** e **Storico controlli** | Mostrano l'esito più recente e i controlli precedenti. |

I modelli locali sul tablet e le qualifiche dei modelli gratuiti sono in evoluzione e dipendono da prove sul dispositivo specifico: non dare per scontata la disponibilità o la prestazione di un modello preciso.

### Storico Includi / Escludi

Quando correggi un evento di movimento con **Includi** o **Escludi** (per esempio «persona di casa» da non segnalare, o «veicolo personale»), Home Control ricorda la regola per le valutazioni successive. La correzione non cambia l'esito originale e non invia notifiche retroattive.

| Controllo | Effetto |
| --- | --- |
| Schede **Eventi corretti** / **Regole** | Separano gli eventi corretti dalle regole create. |
| Filtro **Tutti / Includi / Escludi** | Mostra tutte le voci, solo quelle da includere o solo quelle da escludere. |
| Azioni di modifica sulle voci | Correggono una regola esistente. |
| Casella **Attiva/Disattivata** per regola | Una regola disattivata non viene applicata ma non cancella nulla. |
| Eliminazione di una regola | Elimina definitivamente anche gli eventi associati a quella regola. Usala solo se sei sicuro. |

## Costi e privacy

- **Costi:** domande, analisi foto e voce tramite fornitori esterni consumano il piano del tuo account presso quel fornitore, secondo le sue tariffe e quote. A quota esaurita, risposte e analisi si fermano o ripiegano sul motore di riserva secondo la strategia; i comandi manuali in dashboard restano disponibili.
- **Privacy:** domande, foto di eventi e fotogrammi inviati a un motore esterno lasciano la casa verso il fornitore scelto. Le verifiche locali sul tablet restano in casa quando la regola lo consente. Il riconoscimento delle persone di casa avviene solo in locale e solo dopo consenso; per il veicolo personale alcune foto di riferimento possono essere usate dai motori esterni autorizzati.
- **Dati di accesso:** inseriscili solo nelle schermate AI di Home Control e nel portale ufficiale del fornitore. Non condividerli con familiari o installatori: chi li possiede può consumare il tuo piano.
- Senza account AI collegato o senza rete, la chat e le analisi esterne non funzionano; dashboard e comandi manuali restano utilizzabili.
