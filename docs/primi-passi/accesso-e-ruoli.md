---
title: "Accesso e ruoli"
description: "Accesso alla casa con Gmail e PIN"
sidebar_position: 2
---

# Accesso e ruoli

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

Accedi con l’account Google corrispondente al Gmail autorizzato e inserisci il PIN della casa. Chiedi il PIN al proprietario in privato. Se hai accesso a più case, seleziona quella giusta prima di inserire il PIN.

Nell'app Android l'accesso Google avviene nel browser esterno del telefono o tablet, poi si torna nell'app per la verifica. All'avvio l'app copre la schermata finché il PIN non è confermato: nessun contenuto è visibile prima dello sblocco. Se la rete manca, compare una schermata «Rete non disponibile» con pulsante **Riprova** e i comandi restano bloccati, per evitare comandi a vuoto.

## Accesso negato o bloccato

Se l’account non è abilitato, scegli **Riprova** e accedi con il Gmail autorizzato. Chiedi al proprietario di controllare l’indirizzo. Dopo cinque accessi Google negati l’account resta bloccato finché l’amministratore non lo sblocca. Gli errori del PIN sono gestiti separatamente.

In **Admin → Blacklist** l’amministratore vede indirizzo, tentativi, data e origine dell’ultimo tentativo e data dell’eventuale blocco. **Aggiorna** ricarica l’elenco. Seleziona **Sblocca** e conferma per azzerare il contatore. Il proprietario deve comunque autorizzare l’indirizzo.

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

Regole pratiche:

- Non condividere il PIN fuori dalle persone autorizzate: chi conosce account e PIN potrebbe operare come quella persona.
- Proteggi l'account Google con password robusta e verifica in due passaggi.
- Su un dispositivo condiviso, chiudi la sessione a fine uso. Se un telefono viene perso o ceduto, revoca i suoi accessi e le autorizzazioni speciali.
- Se sospetti che il PIN sia stato diffuso, cambialo e ricontrolla membri e installatori.
- Per operazioni sensibili — concedere l'accesso a un installatore, rimuovere membri — possono essere richiesti PIN e una nuova verifica Google recente.

## I ruoli

| Ruolo | Può | Non può |
|---|---|---|
| Proprietario della casa | Configurazione e gestione degli utenti | Vedere altre case; amministrare l'intera installazione se non ne è anche amministratore; leggere PIN o dati di accesso altrui |
| Subutente | Plugin autorizzati e preferenze personali | Configurazione e gestione degli utenti |
| Installatore della casa | Vista tecnica ridotta e mascherata di una sola casa, diagnostica nel perimetro assegnato, pochi parametri tecnici consentiti | Amministrare la piattaforma, gestire utenti, trasferire la proprietà, leggere dati di accesso in chiaro, comandare dispositivi se non concesso |
| Amministratore dell'installazione | Gestire piattaforma, registrazione, documenti locali e aggiornamenti | Entrare nelle case, vedere telecamere o comandare dispositivi senza un ruolo in quella casa |

Non esiste un ruolo di supporto con accesso alle case: per un intervento tecnico serve comunque la concessione installatore del proprietario, limitata a quella casa.

## Accesso alla casa

Il proprietario apre **Impostazioni → Sub-utenti**, inserisce l’indirizzo Gmail personale e preme **Aggiungi**. La riga compare subito. Home Control non invia email né codici.

La dashboard mostra solo i plugin autorizzati con dispositivi o funzioni disponibili. Se è vuota, verifica l’account e chiedi al proprietario di controllare i plugin. Puoi cambiare lingua, tema e notifiche personali. La configurazione della casa resta al proprietario.

## Limiti da sapere

- Il trasferimento di proprietà di una casa è predisposto ma **non ancora disponibile**: identità, PIN e preferenze personali non si trasferiscono comunque con la casa.
- Il collegamento alla casa da solo non dà accesso. Servono account autorizzato e PIN della casa.
