---
title: "Sicurezza e privacy"
description: "Strati di accesso, PIN, permessi revocabili, telecamere, intelligenza artificiale e buone pratiche in Home Control."
sidebar_position: 1
---

# Sicurezza e privacy

Home Control è una casa digitale privata, non un pannello centralizzato in cui l'autore vede le abitazioni degli altri. Ogni casa è separata: dispositivi, mappa, integrazioni, immagini e notifiche appartengono a una singola casa, e l'accesso a una casa non dà accesso ad altre.

Non è un allarme certificato, un servizio di emergenza, un sistema antincendio o un controllo critico per la sicurezza. L'antifurto, dove presente, è in sola lettura dedotta dalle notifiche; le automazioni visive controllano ma non azionano; le notifiche non sono garantite in tempo reale. Servono sempre accesso manuale, misure fisiche indipendenti e copie di sicurezza.

## Strati di accesso

| Strato | A che cosa serve |
|---|---|
| Account Google verificato | Stabilisce chi è la persona; un invito inoltrato o un indirizzo dichiarato non bastano |
| PIN della casa | Dopo l'accesso Google, prima di vedere i dati della casa; per familiari e installatori vale il PIN della casa del proprietario |
| Appartenenza e permessi | Inviti personali, per dispositivi e azioni precisi: negato, sola lettura o impulso |
| Conferme per azioni sensibili | Concessioni, rimozioni e operazioni delicate possono richiedere PIN e una nuova verifica Google recente |
| Sessione Admin separata | L'amministrazione dell'installazione è distinta dall'area casa e non concede accesso alle case |
| Collegamento app verificato | L'app Android confronta l'impronta di collegamento fornita dall'amministratore prima di fidarsi di una sede |
| Biometria sul dispositivo | Sblocco facoltativo con impronta o biometria forte, solo su quel dispositivo; il PIN resta verificato e sempre disponibile |

Cambiare casa invalida la prova PIN precedente. Se una casa viene revocata, si torna alla scelta delle case ancora autorizzate. Identità personale, PIN, sessioni e preferenze non si trasferiscono con la casa e non vengono ereditati da un nuovo proprietario.

## PIN e account: le chiavi di casa

- Usa un PIN non banale e non condividerlo fuori dalle persone autorizzate, mai in messaggi pubblici.
- Proteggi l'account Google con password robusta e verifica in due passaggi.
- Se sospetti che il PIN sia stato diffuso, cambialo secondo la procedura della casa e ricontrolla membri e installatori.
- Se cambi il PIN, lo sblocco biometrico sul dispositivo si disattiva e va riattivato dalle impostazioni.
- Su dispositivi condivisi chiudi area casa e pannello Admin; se un telefono viene ceduto o perso, revoca le sue autorizzazioni.

## Permessi minimi e revocabili

Ogni accesso aggiuntivo nasce da un invito o da una concessione precisa e può essere disattivato o rimosso. In caso di dubbio su appartenenza, ruolo, scadenza o autorizzazione, l'operazione viene rifiutata.

| Ruolo | Può | Non può |
|---|---|---|
| Proprietario della casa | Comandare e configurare la propria casa, invitare e rimuovere persone | Vedere altre case o amministrare l'intera installazione, se non è anche amministratore |
| Familiare invitato | Usare solo dispositivi e azioni concessi | Modificare impostazioni tecniche, invitare altri, vedere ciò che non gli è assegnato |
| Installatore della casa | Vista tecnica ridotta e mascherata di una sola casa, pochi parametri consentiti, diagnostica nel perimetro | Amministrare la piattaforma, gestire utenti, leggere credenziali in chiaro, vedere altre case |
| Amministratore dell'installazione | Progetti, registrazione, documenti locali, aggiornamenti, utenti in forma amministrativa | Entrare nelle case, guardare telecamere o comandare dispositivi senza un ruolo in quella casa |

Buone pratiche per il proprietario: invita solo l'indirizzo Google reale della persona; concedi prima la lettura e poi eventuali comandi; per cancelli e attuatori sensibili concedi il comando solo a chi ne ha davvero bisogno; autorizza l'installatore per il tempo e la casa necessari e rimuovi l'accesso a lavoro finito; ricontrolla periodicamente membri e installatori. La revoca impedisce gli accessi successivi, ma un comando già accettato dal dispositivo prima della revoca potrebbe non essere ritirabile.

Non esiste un ruolo di supporto con accesso alle case: esiste un'email di supporto locale configurabile e, se serve, un installatore autorizzato dal proprietario per una specifica casa.

## Telecamere e immagini

Le telecamere lavorano in rete locale: dal computer con l'estensione dedicata o tramite il tablet di casa come ponte, senza esporre il registratore a Internet e senza aprire porte sul router. Fuori casa le immagini partono solo mentre un browser autorizzato con account Google e PIN le richiede, come fotogrammi aggiornati e non come video continuo. Le credenziali delle telecamere restano protette sul dispositivo o nella casa e non vanno comunicate a chi può lavorare con la vista mascherata.

- Inquadra solo la tua proprietà e informa familiari e ospiti secondo le regole applicabili.
- Concedi solo i canali necessari e usa le zone di esclusione per aree pubbliche o dei vicini.
- Valuta tempi di conservazione di storico, foto e registrazioni; correggi gli eventi invece di accumularli.
- Le foto dei residenti sul tablet, dove usate, richiedono il consenso degli interessati: un'esportazione contiene nomi e foto e va custodita come un documento d'identità.
- Non pubblicare immagini o registrazioni di casa.

## Intelligenza artificiale: locale o cloud, dichiarato

L'analisi locale sul tablet resta in casa quando la regola lo consente: il tablet abilitato analizza i fotogrammi per decidere gli avvisi e il riconoscimento vocale può avvenire sul dispositivo. I servizi cloud dei produttori e i motori di intelligenza artificiale cloud sono usati solo se collegati dal proprietario, con le sue chiavi personali: in quel caso i dati necessari alla funzione escono di casa verso quel fornitore, secondo le sue condizioni.

- Scegli consapevolmente tra motore locale e cloud per automazioni e movimenti, e controlla l'eventuale motore di riserva.
- Scarica modelli solo dal catalogo o da fonti ufficiali accettandone la licenza; le esportazioni di feedback con foto vanno fatte solo sapendo che cosa contengono.
- Le correzioni Includi/Escludi insegnano al sistema senza inviare notifiche retroattive.

## Notifiche con foto

Le notifiche di movimento possono includere un'anteprima fotografica, visibile anche a schermo bloccato secondo le impostazioni del telefono. Valuta anteprime e suoni canale per canale — automazioni, movimento, batteria tablet — e concedi il permesso notifiche solo ai dispositivi che devono ricevere avvisi. Nello storico puoi verificare perché una notifica è partita o non è partita.

## Consensi e documenti

Presa visione della privacy e accettazione delle condizioni sono separate dal consenso marketing, che è facoltativo, non preselezionato e revocabile e non deve condizionare l'uso essenziale. Chi gestisce un'installazione è responsabile di identità, hosting, copie di sicurezza e informative reali; i modelli non sostituiscono una revisione professionale e testi in bozza non vanno presentati come vigenti.

## Che cosa non condividere mai

- PIN, password, codici monouso e credenziali dei produttori o del registratore;
- chiavi di protezione, copie di sicurezza ed esportazioni complete di utenti o prove di accettazione;
- immagini, registrazioni e rapporti diagnostici in luoghi pubblici: anche ripuliti dai segreti, possono contenere orari, nomi e cronologie;
- l'accesso alla casa con persone non autorizzate, anche «solo per un momento»: crea un invito limitato e revocabile.
