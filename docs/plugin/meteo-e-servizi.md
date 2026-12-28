---
title: "Meteo e servizi trasversali"
description: "Orologio e meteo, notifiche push ed email, mappa, batteria del tablet e accesso con account Google."
sidebar_position: 7
---

# Meteo e servizi trasversali

Oltre ai cinque plugin, Home Control include servizi che attraversano tutta la casa: orologio e meteo, notifiche, mappa, controllo della batteria del tablet e accesso con account Google. Alcuni funzionano senza alcun plugin; altri richiedono il tablet di casa o la configurazione del proprietario.

## Orologio e meteo

**Attivo anche senza plugin.** La scheda **Orologio & meteo** mostra ora, data, condizione meteo, temperatura e località. Se è associato un sensore Shelly temperatura e umidità, i valori reali in casa sostituiscono il dato esterno e viene mostrata anche la batteria del sensore; la condizione meteo resta quella della fonte scelta.

Configura il **proprietario** (località e fonte), con l'installatore se presente il sensore locale.

| Controllo | Effetto |
| --- | --- |
| **Fuso orario** | Fuso usato per ora e orari della casa. |
| **Formato ora**: 24 ore / 12 ore | Come viene mostrata l'ora. |
| **Località meteo** | Città o località per il meteo. Senza località, il meteo resta non configurato. |
| **Fonte meteo** | Condizioni attuali oppure previsioni, secondo l'etichetta mostrata. |
| **Salva** | Applica le scelte. |
| **Prova** | Verifica la località e mostra la temperatura rilevata. |
| **↻ Aggiorna meteo** nella scheda | Rilegge subito il meteo. |

Tempi: l'orologio si aggiorna ogni secondo, il meteo circa ogni **30 minuti**, il sensore locale circa ogni **minuto**. Il meteo esterno è una stima per la località, non una misura in casa. Se la fonte è irraggiungibile restano ora e data e la temperatura può risultare assente o precedente.

## Notifiche push ed email

**Attive** per i dispositivi autorizzati. Avvisano su movimenti delle telecamere per categoria, esiti delle automazioni, batteria del tablet, antifurto e aggiornamenti, secondo le preferenze personali. Le email riepilogative riguardano le automazioni programmate e richiedono la posta in uscita configurata dal proprietario.

Ogni utente autorizza il proprio telefono e sceglie le proprie categorie; il proprietario configura categorie generali, posta e dispositivi.

| Controllo | Effetto |
| --- | --- |
| Interruttore **Tutte** con contatore | Attiva o disattiva insieme le categorie disponibili. |
| Interruttori **Persone, Veicoli, Biciclette, Animali, Automazioni, Batteria, Aggiornamenti** | Scelta personale per ciascuna categoria. |
| **Attiva notifiche** | Autorizza le notifiche push su questo dispositivo. |
| **Disattiva** | Smette di inviare push a questo dispositivo; lo storico resta. |
| **Invia prova** e **Prova** per dispositivo | Verificano che la notifica arrivi. |
| **Revoca** per dispositivo | Quel dispositivo non riceve più push. |
| **Intervallo globale notifiche push** 0–120 secondi (predefinito 10) | Dopo la prima notifica di movimento, le successive allo stesso destinatario vengono raggruppate o bloccate per l'intervallo, anche da telecamere diverse. **0** disattiva il raggruppamento. Gli eventi restano nello storico; prove, antifurto e automazioni sono esclusi. |
| Email automazioni: per orario, caselle notifica nell'app ed email, **Solo anomalie / Sempre** | Decidono quando partono riepiloghi e avvisi dei controlli programmati. |

Limiti: la consegna non è garantita in tempo reale; rete, risparmio energetico e permessi del telefono possono ritardarla o bloccarla. Suono e priorità si personalizzano nelle impostazioni del telefono. Non usare le notifiche come unico allarme di sicurezza. Un nuovo canale centrale di invio è in preparazione e non va dato per disponibile.

## Mappa 2D

**Attiva**; la condivisione con gli utenti delegati è in rilascio graduale. La mappa mostra i dispositivi come segnaposto su planimetria o schema neutro; toccando un segnaposto si aprono gli stessi controlli della dashboard. La mappa non aggiunge comandi nuovi.

Configura il **proprietario** o l'**installatore**; l'utente la consulta entro i propri permessi. Dettagli e controlli completi in [Aree e mappa](../impostazioni/aree-e-mappa.md).

| Controllo | Effetto |
| --- | --- |
| Interruttore **Abilita mappa** | Mostra o nasconde mappa e pulsante di apertura. |
| **Carica immagine** / **Ripristina schema/griglia** | Planimetria personale oppure schema neutro. Sostituire lo sfondo azzera i segnaposto, con conferma. |
| Zoom **− / +**, **Centra**, **Legenda**, **✕** | Navigazione della mappa in consultazione. |

Privacy: una planimetria reale rivela la disposizione della casa; caricala solo se serve. Lo sfondo configurato è mostrato agli utenti autorizzati insieme ai segnaposto concessi: per non mostrarlo agli invitati, usa lo schema neutro.

## Batteria del tablet e presa di ricarica

**Attivo** con tablet Android di casa e presa Shelly abbinata. Mostra percentuale e stato di carica del tablet, avvisa per batteria bassa e conserva lo storico di 24 ore di letture e comandi della presa. Alimentazione e sospensione della ricarica secondo soglie sono gestite dall'app sul tablet: dalla dashboard web la presa è in **sola lettura**.

| Controllo | Effetto |
| --- | --- |
| Indicatore batteria in alto | Percentuale del tablet, quando esposta, aggiornata circa ogni **10 secondi**. |
| Scheda presa: stato **In carica / In pausa**, ultima lettura | Alimentazione attiva o sospesa. Alimentazione attiva non significa necessariamente batteria in carica. |
| **Aggiorna** | Rilegge lo stato della presa. |
| **Storico 24 ore** | Apre conteggi di attivazioni, sospensioni ed errori, ultima batteria e ultimo contatto. |
| Casella **Tutte le letture** | Se spuntata mostra tutte le letture; altrimenti solo attivazioni, sospensioni, avvisi ed errori. |
| **Aggiorna storico** e chiusura **✕** | Rilegge lo storico o chiude la finestra. |

Se il tablet si spegne, si interrompono anche ponte telecamere, automazioni programmate e analisi locale: presa e soglie sono una protezione, non una garanzia di continuità. Tieni il tablet alimentato, in un luogo sicuro e con restrizioni batteria adeguate.

## Accesso con account Google

**Attivo** come metodo di accesso a Home Control, insieme al PIN della casa. Il pulsante **Continua con Google** verifica chi sei; poi il PIN sblocca la casa. La registrazione pubblica di nuovi utenti è chiusa e in preparazione: non darla per disponibile.

| Controllo | Effetto |
| --- | --- |
| **Continua con Google** | Accesso con il proprio account Google. |
| PIN di sblocco a 6 cifre | Sblocca la casa dopo la verifica dell'account. |
| Schermata di riconnessione | Se la sessione scade, permette di accedere di nuovo e riprovare. |
| Schermata offline con **Riprova** | Se la rete non è disponibile, riprova la connessione. |

## Google Home: non disponibile

**Google Home non è attivo**: non è possibile collegare Home Control a Google Home o comandare i dispositivi con l'Assistente Google. Non confonderlo con l'accesso tramite account Google, che serve solo a entrare in Home Control. Anche l'uso dall'auto è in preparazione e verifica, e non va dato per disponibile in ogni installazione.

## Problemi comuni

- **Meteo vuoto:** imposta la località, premi **Prova**, poi **Salva**.
- **Notifiche in ritardo o assenti:** controlla categorie, autorizzazione push, permessi del telefono e intervallo globale; prova con **Invia prova**.
- **Batteria tablet non aggiornata:** verifica tablet acceso, app attiva e presa raggiungibile; apri lo storico 24 ore.
- **Un ospite vede lo sfondo della mappa:** è previsto per gli utenti autorizzati, insieme ai segnaposto concessi; per non mostrare la planimetria agli invitati, imposta lo schema neutro come sfondo.
