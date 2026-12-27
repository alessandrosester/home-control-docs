---
title: "Home Control"
description: "Che cos'è Home Control, la sua filosofia e come leggere questa guida."
sidebar_position: 1
---

# Home Control

Home Control riunisce in un'unica schermata i dispositivi collegati di una casa: cancelli e basculanti, telecamere, termostato, luci, purificatori d'aria e altri apparecchi compatibili. Si usa dal browser su computer e smartphone, oppure dall'app Android su telefono e tablet. Un tablet lasciato in casa può diventare il pannello a parete, con orologio e meteo quando è a riposo.

Questa guida è scritta per chi usa la casa ogni giorno e per l'installatore che la configura. Spiega che cosa si vede, che cosa fa ogni pulsante e che cosa aspettarsi quando qualcosa non è raggiungibile. Non serve conoscere il funzionamento interno del programma.

## Filosofia HMS e integrazioni {#hms-philosophy}

HMS significa **Home Management System**: un sistema modulare per la gestione intelligente e centralizzata della propria abitazione, progettato per integrare dispositivi, impianti, servizi e automazioni di produttori differenti in un unico ambiente. L'obiettivo di Home Control è offrire un'alternativa più accessibile e immediata alle piattaforme domotiche tradizionali, mantenendo flessibilità, autonomia e possibilità di espansione.

La filosofia si basa su sei principi fondamentali:

1. **Local First** — privilegiare l'elaborazione e la gestione locale, mantenendo il controllo dei dati e dell'impianto nelle mani del proprietario.
2. **Cloud Connected** — utilizzare servizi cloud esterni quando necessari, per esempio per notifiche push, autenticazione o integrazioni che richiedono le infrastrutture dei produttori.
3. **Privacy by Design** — limitare la condivisione dei dati, proteggere le credenziali e separare le informazioni personali dai servizi esterni.
4. **Plugin Based** — utilizzare integrazioni modulari per collegare dispositivi e servizi di aziende differenti, senza vincolare l'intero sistema a un unico produttore.
5. **AI Local First** — privilegiare l'intelligenza artificiale eseguita localmente, ricorrendo eventualmente a modelli cloud come supporto o alternativa.
6. **User Ownership** — lasciare al proprietario il controllo della propria installazione, degli utenti, delle autorizzazioni e dei dispositivi collegati.

### Architettura in breve

Home Control è composto da due applicazioni complementari:

- **Home Control Web** è il centro di gestione dell'impianto, delle integrazioni, delle automazioni, degli utenti e delle configurazioni.
- **Home Control Android** permette di utilizzare le funzionalità del sistema da smartphone e tablet, ricevere notifiche e interagire con la propria abitazione.

Il tablet Android può inoltre assumere il ruolo di **hub locale**, quando supportato dalla configurazione installata, ospitando servizi di collegamento, elaborazione AI e funzionalità di supporto.

## La filosofia: la casa come perimetro

L'idea di fondo, riassunta nella sigla HMS, è semplice: **una casa, un perimetro**. Dispositivi, mappa, immagini, automazioni e notifiche appartengono a quella singola casa. Essere autorizzati in una casa non dà accesso a un'altra, e ogni accesso aggiuntivo nasce da una concessione precisa, limitata e revocabile.

Da questa idea discendono alcune scelte che ritroverai in tutta la guida:

- **Accesso minimo.** A un familiare o a un installatore si concede solo ciò che gli serve: alcuni dispositivi, in sola lettura oppure con comando, per il tempo necessario.
- **Stato onesto, mai inventato.** Se un dispositivo non risponde o un dato è vecchio, l'interfaccia lo dichiara — «non disponibile», «non aggiornato», «non verificabile» — e disabilita i comandi invece di mostrare uno stato presunto. «Comando accettato» non significa «cancello chiuso»: senza un sensore fisico non c'è conferma della posizione.
- **Locale prima, cloud dichiarato.** Le telecamere restano sulla rete di casa e non vengono esposte a Internet. I servizi dei produttori dei dispositivi e gli eventuali motori di intelligenza artificiale esterni sono usati solo se il proprietario li collega, e la guida lo dice chiaramente dove accade.
- **Sicurezza fisica prima dell'automazione.** Home Control non è un allarme certificato né un sistema di emergenza. Servono sempre un accesso manuale, misure fisiche indipendenti e copie di sicurezza. Le notifiche aiutano, ma non sono garantite in tempo reale.

## Tre piani da non confondere

Home Control distingue tre piani separati. Nessun ruolo implica gli altri.

| Piano | Che cosa riguarda | Esempio |
|---|---|---|
| Installazione | La piattaforma nel suo insieme: registrazione, progetti presenti, documenti, aggiornamenti | Chi gestisce l'installazione decide se aprire la registrazione |
| Casa | Dispositivi, mappa, membri e installatore di quella singola casa | Il proprietario invita un familiare a vedere solo alcuni dispositivi |
| Account personale | Identità Google, lingua, tema, preferenze e PIN | Cambiare lingua non concede nuovi permessi |

Chi amministra l'installazione non vede per questo le case, le telecamere o i comandi. L'installatore di una casa non amministra la piattaforma. Un invitato non diventa proprietario. Una stessa persona può avere ruoli diversi in case diverse: ogni volta sceglie esplicitamente su quale casa operare. I dettagli sono in [Accesso e ruoli](primi-passi/accesso-e-ruoli.md).

## Aree, non stanze

La schermata principale è organizzata per **aree** personalizzabili — Cancelli, Basculanti, Termostato, Telecamere, Antifurto, Luci, Altri dispositivi, Orologio e meteo — e non per stanze. Non ci sono scene o macro generali: le automazioni previste sono i controlli visivi programmati di cancelli e basculanti, descritti in [Automazioni](guida-utente/automazioni.md). Ogni area compare solo se contiene dispositivi collegati e attivi per quella casa.

## Chi fa che cosa

- **Proprietario della casa:** comanda i dispositivi, configura collegamenti e aree, decide inviti e permessi.
- **Familiare o invitato:** usa solo i dispositivi e le azioni concessi, con le proprie preferenze personali.
- **Installatore:** accede a una vista tecnica ridotta di una sola casa, per il tempo dell'intervento.
- **Amministratore dell'installazione:** gestisce la piattaforma, senza accesso implicito alle case.

## Stato del progetto, detto con chiarezza

Home Control è un progetto personale e dimostrativo, in evoluzione. Alcune funzioni descritte in questa guida dipendono dai dispositivi collegati, dal ruolo dell'account e da ciò che è attivo per la singola casa: se una sezione non compare, di solito significa che il relativo collegamento non è attivo o che il tuo ruolo non la prevede.

Altre funzioni sono predisposte ma **non ancora disponibili** per tutti — per esempio la registrazione pubblica di nuove case, il trasferimento di proprietà di una casa, l'uso dall'auto e il collegamento con assistenti domestici esterni. Dove serve, la guida le indica come non ancora disponibili invece di prometterle.

## Lingue e dispositivi

L'interfaccia è predisposta in italiano, inglese, francese, spagnolo e tedesco; la lingua personale segue l'account. La stessa casa si può seguire da browser desktop, smartphone, tablet e app Android, con le differenze pratiche spiegate in [Panoramica](primi-passi/panoramica.md).

## Come leggere questa guida

- **Primi passi** spiega ecosistema, accesso e prima configurazione di una casa vuota.
- **Guida utente** descrive l'uso quotidiano: schermata principale, cancelli, telecamere, clima e luci, mappa, notifiche, assistente e automazioni.
- Le tabelle «Controllo | A cosa serve | Note» elencano pulsanti, caselle, menu e campi così come compaiono a schermo. Le etichette possono variare leggermente secondo lingua e configurazione.
- Gli avvisi di sicurezza fisica vanno letti prima di comandare cancelli e basculanti: un impulso muove un accesso reale, con persone e veicoli intorno.

Per iniziare: [Panoramica](primi-passi/panoramica.md), poi [Accesso e ruoli](primi-passi/accesso-e-ruoli.md) e [Prima configurazione](primi-passi/prima-configurazione.md).
