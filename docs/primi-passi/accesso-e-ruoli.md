---
title: "Accesso e ruoli"
description: "Accesso con account Google e PIN della casa, ruoli, inviti e limiti pratici."
sidebar_position: 2
---

# Accesso e ruoli

Entrare in una casa richiede due elementi distinti: **chi sei** e **la chiave della casa**.

1. **Account Google.** Stabilisce l'identità della persona. Un invito inoltrato o un indirizzo dichiarato non bastano.
2. **PIN della casa.** Dopo l'accesso Google, prima di vedere i dati della casa viene richiesto il PIN. Familiari e installatori usano il PIN della casa del proprietario, non un PIN inventato da loro. Eccezione dove attiva: chi accetta un invito con codice monouso conferma con il proprio account Google ed entra solo nell'ambito concesso, senza il PIN del proprietario (Web e Android, dove attivi); il percorso famiglia/legacy con PIN resta per gli accessi esistenti.

Nell'app Android l'accesso Google avviene nel browser esterno del telefono o tablet, poi si torna nell'app per la verifica. All'avvio l'app copre la schermata finché il PIN non è confermato: nessun contenuto è visibile prima dello sblocco. Se la rete manca, compare una schermata «Rete non disponibile» con pulsante **Riprova** e i comandi restano bloccati, per evitare comandi a vuoto. Nelle versioni di prova interne, l'invitato con codice conferma con Google senza PIN del proprietario per l'ambito concesso; il percorso classico resta con PIN.

## Controlli di accesso

| Controllo | A cosa serve | Note |
|---|---|---|
| Continua con Google | Avvia la verifica dell'identità | Usare l'account Google personale autorizzato |
| Apri Google nel browser | Nell'app Android apre il browser esterno per autorizzare l'accesso | La richiesta scade dopo pochi minuti: se scade, riprovare |
| Ho autorizzato · Verifica accesso | Controlla l'autorizzazione e attiva la sessione | Compare solo con una richiesta in corso |
| Campo PIN e tastierino numerico | Sblocca la casa dopo l'accesso Google | Alla prima volta il PIN si crea con campo di conferma; pulsante per mostrare o nascondere le cifre digitate |
| Usa PIN | Alternativa allo sblocco biometrico nell'app | La biometria è opzionale e solo sul dispositivo; il PIN resta sempre disponibile e viene verificato |
| Riprova | Nuovo tentativo quando rete o sessione non rispondono | Se la sessione Google è scaduta, prima si accede di nuovo |
| Caselle privacy e condizioni | Presa visione e accettazione, quando richieste | Obbligatorie per proseguire; il consenso marketing è separato, facoltativo e revocabile |
| Apri case condivise | Sceglie una casa in cui si è invitati | Cambiare casa richiede il PIN della nuova casa, salvo l'ambito concesso da un invito con codice attivo |

Regole pratiche:

- Non condividere il PIN fuori dalle persone autorizzate: chi conosce account e PIN potrebbe operare come quella persona. Tratta l'invito come una chiave di casa limitata.
- Proteggi l'account Google con password robusta e verifica in due passaggi.
- Su un dispositivo condiviso, chiudi la sessione a fine uso. Se un telefono viene perso o ceduto, revoca i suoi accessi e le autorizzazioni speciali.
- Se sospetti che il PIN sia stato diffuso, cambialo e ricontrolla membri e installatori.
- Per operazioni sensibili — concedere l'accesso a un installatore, rimuovere membri — possono essere richiesti PIN e una nuova verifica Google recente.

## I ruoli

| Ruolo | Può | Non può |
|---|---|---|
| Proprietario della casa | Comandare e configurare la propria casa, invitare familiari e installatori con permessi precisi, disattivare o rimuovere accessi | Vedere altre case; amministrare l'intera installazione se non ne è anche amministratore; leggere PIN o dati di accesso altrui |
| Familiare / invitato | Vedere la mappa e i dispositivi concessi, eseguire solo i comandi concessi, gestire le proprie preferenze e notifiche | Modificare impostazioni tecniche, invitare altri, vedere dispositivi o immagini non assegnati, restare dopo scadenza o rimozione |
| Installatore della casa | Vista tecnica ridotta e mascherata di una sola casa, diagnostica nel perimetro assegnato, pochi parametri tecnici consentiti | Amministrare la piattaforma, gestire utenti, trasferire la proprietà, leggere dati di accesso in chiaro, comandare dispositivi se non concesso |
| Amministratore dell'installazione | Gestire piattaforma, registrazione, documenti locali e aggiornamenti | Entrare nelle case, vedere telecamere o comandare dispositivi senza un ruolo in quella casa |

Non esiste un ruolo di supporto con accesso alle case: per un intervento tecnico serve comunque la concessione installatore del proprietario, limitata a quella casa.

I permessi di un invitato sono **per dispositivo e per azione**: nega (dispositivo nascosto), sola lettura, oppure impulso dove applicabile. In caso di dubbio — ruolo, scadenza o autorizzazione non certi — l'operazione viene rifiutata.

## Inviti

L'invito è personale e limitato:

- è rivolto all'account Google reale della persona;
- contiene un piano preciso di dispositivi e permessi;
- dove attivo, l'invito con codice monouso è valido 7 giorni: l'invitato inserisce prima il codice, poi conferma con il proprio account Google ed entra solo nell'ambito concesso, senza il PIN del proprietario; il percorso famiglia/legacy con PIN resta per gli accessi esistenti;
- il proprietario può reinviare l'email con un codice sostitutivo (sempre 7 giorni di validità), distinguere gli stati accettato e scaduto, e revocare un invito eliminandolo con le sue concessioni: la stessa email può poi essere invitata di nuovo. Le funzioni multiutente e di delega restano in verifica graduale e non sono disponibili ovunque;
- modificare i permessi crea una nuova revisione: le vecchie concessioni, in particolare quelle da installatore, non si riattivano da sole;
- disattivazione, rimozione o scadenza chiudono gli accessi successivi. Un comando già accettato dal dispositivo prima della revoca potrebbe però completarsi.

Buone pratiche per il proprietario: concedi il minimo necessario, prima la lettura e poi eventuali comandi; per cancelli e accessi sensibili concedi il comando solo a chi ne ha davvero bisogno; ricontrolla periodicamente membri e installatori; a intervento finito, disattiva l'accesso dell'installatore e verifica che non restino concessioni operative.

## Limiti da sapere

- La registrazione pubblica di nuove case è chiusa: si entra in una casa esistente per invito o configurazione del proprietario. La registrazione aperta è **non ancora disponibile** come funzione generale.
- Il trasferimento di proprietà di una casa è predisposto ma **non ancora disponibile**: identità, PIN e preferenze personali non si trasferiscono comunque con la casa.
- Conoscere il collegamento o l'identificativo di una casa non concede accesso: servono account Google autorizzato e appartenenza alla casa, con PIN oppure, dove attivo, con l'ambito concesso da un invito con codice confermato via Google.
