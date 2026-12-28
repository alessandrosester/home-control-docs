---
title: "Telecamere ed eventi"
description: "Visione in diretta a 1, 4 o 6 telecamere, storico movimenti, correzioni Includi/Escludi e registrazioni."
sidebar_position: 3
---

# Telecamere ed eventi

La scheda **Telecamere** mostra le immagini del registratore di casa. Le telecamere restano sulla rete domestica: dal computer di casa si vedono in diretta con il componente aggiuntivo per browser; da fuori casa arrivano tramite il tablet di casa come ponte, in fotogrammi aggiornati su richiesta e solo mentre un utente autorizzato le sta guardando. Non si aprono porte del registratore verso Internet.

## Visione in diretta

| Controllo | A cosa serve | Note |
|---|---|---|
| Pulsanti 1 / 4 / 6 | Sceglie quante telecamere mostrare insieme | Ogni riquadro mostra nome e numero di canale |
| Tocco su una telecamera | La porta a tutto riquadro; tocco di nuovo o ✕ per tornare alla griglia | Ingrandire non apre flussi aggiuntivi sul registratore |
| Espandi | Schermo intero del riquadro telecamere | Utile sul tablet a parete |
| Precedente / Successiva | Scorre i gruppi di telecamere oltre quelle visibili | Indicatore «Gruppo X di Y» |
| Cambia sorgente | Passa tra rete locale e tablet ponte | Solo quando entrambe le vie sono disponibili |
| Riprova video | Riavvia la visione dopo un errore | Nell'app Android e quando la scheda lo propone |

Stati possibili: «slot libero» e «nessuna telecamera visibile» indicano canali non configurati o non concessi al tuo ruolo; «non disponibile fuori rete locale» significa che sei fuori casa e il tablet ponte non è attivo o raggiungibile. Se il flusso continuo non è possibile, la visione passa a fotogrammi singoli circa ogni 3 secondi, segnalati come tali. Troppi canali aperti insieme possono saturare il registratore: la vista a 1 è la più leggera.

Nell'app Android, in casa si usa subito la rete locale; fuori casa può subentrare il collegamento remoto del registratore, se attivo e supportato dal modello, altrimenti servono rete di casa o rete privata domestica. La compatibilità dipende dal registratore e non è garantita.

## Storico movimenti

Ogni movimento rilevato diventa un evento con anteprima, telecamera, orario, soggetto riconosciuto — persona, veicolo, bicicletta, animale — ed esito della notifica. Toccare la notifica sul telefono apre il dettaglio dell'evento, dopo lo sblocco.

I filtri dello storico sono compatti, per lasciare più spazio agli eventi. Su telefono e tablet, le finestre di riconoscimento e filtro e quella di classificazione con i modelli gratuiti mantengono visibili la **✕** di chiusura e l'azione principale (per esempio **«Analizza ora»**), mentre il contenuto centrale scorre.

| Controllo | A cosa serve | Note |
|---|---|---|
| Filtri Tutto / Persone / Veicoli / Biciclette / Animali | Mostra solo una categoria | Compaiono solo le categorie attive per la casa |
| Casella Solo notificati | Solo eventi che hanno generato una notifica | Utile per capire perché un avviso non è partito |
| Precedenti / Successivi | Sfoglia le pagine di eventi | Venti eventi per pagina |
| Dettaglio | Apre foto, esito e azioni sul singolo evento | Include stato notifica: pubblicata, fuori fascia, intervallo attivo, categoria disattivata, nessun destinatario, foto allegata o mancante |
| Chiedi in chat AI | Domanda all'assistente sulla foto dell'evento | Vedi [Assistente AI](assistente-ai.md) |
| Elimina evento | Cancella l'evento dallo storico | Chiede conferma |
| Conservazione storico | Modalità e giorni di conservazione, da 1 a 30 | Ridurre i giorni elimina gli eventi più vecchi e chiede conferma |

La classificazione automatica può sbagliare: verifica foto ed esito prima di agire, e non usare gli eventi come unico allarme di sicurezza.

Dove mostrati, il proprietario può regolare le soglie del rilevatore locale separatamente per **giorno** e **notte** (predefinite **70%** ciascuna): sono indipendenti dalle soglie dei motori cloud. Alzare una soglia riduce i rilevamenti incerti ma può perdere soggetti reali; abbassarla fa il contrario. Nessuna soglia garantisce una precisione determinata.

## Insegnare al sistema: Includi ed Escludi

Nel dettaglio evento, **Includi** ed **Escludi** registrano la tua correzione e migliorano gli avvisi futuri. La correzione non cambia l'esito originale e non invia notifiche retroattive.

| Controllo | A cosa serve | Note |
|---|---|---|
| Includi | «Questo avviso era giusto / da segnalare» | Motivi tipici: avviso corretto, persona o veicolo da segnalare, corriere, postino, tecnico, ospiti |
| Escludi | «Questo avviso non serviva» | Motivi tipici: nessuna persona o veicolo, foto troppo buia o incerta, movimento del cancello, veicolo parcheggiato, persona di casa |
| Menu Motivo | Classifica la correzione | Obbligatorio; le voci possono variare tra schermata Web e app |
| Nota / etichetta privata | Dettaglio libero sulla correzione | Per le persone di casa può servire un'etichetta e il consenso: il confronto avviene solo in locale sul tablet |
| Salva correzione | Registra la correzione | Compare la conferma «Correzione salvata» |
| Casella Attiva/Disattivata sulle regole | Accende o spegne una regola appresa per quella telecamera | Disattivare non cancella nulla |

Per ridurre gli avvisi inutili esistono anche le **aree di esclusione**: zone dell'inquadratura — strada, cancello che si muove, veicolo parcheggiato — i cui soggetti non generano avvisi. Le disegna il proprietario o l'installatore toccando quattro vertici sul contorno da escludere, quando l'analisi locale sul tablet è attiva.

## Registrazioni

Quando la via di accesso lo supporta, dal dettaglio evento si può rivedere la registrazione del registratore intorno al movimento.

| Controllo | A cosa serve | Note |
|---|---|---|
| Riproduci | Avvia il video dell'evento | Intervallo configurabile: secondi prima e dopo l'evento |
| Scarica video | Salva la registrazione sul dispositivo | Se il formato originale non è convertibile, si scarica l'originale, che può richiedere il lettore del produttore |
| Condividi | Prepara il video e apre la condivisione | Condividi solo con chi deve vederlo: sono immagini di casa |
| Chiudi | Torna allo storico | Stati «non supportata / non disponibile» indicano connessione, orario o sovrascrittura da verificare |

Le registrazioni tramite tablet ponte e alcune vie di riproduzione per case condivise sono in verifica e **non ancora disponibili** in generale: se il pulsante non compare o la riproduzione non è supportata, il registratore continua comunque a registrare secondo le sue impostazioni.

## Privacy e buon uso

Inquadra solo la tua proprietà, informa familiari e ospiti, usa le aree di esclusione per aree pubbliche e vicini e concedi a invitati e installatore solo i canali necessari. Le anteprime nelle notifiche possono essere visibili a schermo bloccato secondo le impostazioni del telefono: valutale canale per canale. Vedi [Notifiche](notifiche.md).
