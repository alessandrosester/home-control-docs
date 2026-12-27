---
title: "Panoramica dei plugin"
description: "I cinque plugin attivi di Home Control, come attivarli, compatibilità e comportamento senza connessione."
sidebar_position: 1
---

# Panoramica dei plugin

Home Control riunisce in un'unica dashboard dispositivi di produttori diversi. Ogni produttore si collega tramite un **plugin**: attivi il plugin, colleghi l'account ufficiale del produttore e associ i dispositivi che vuoi vedere e comandare.

Collegare un produttore è un'operazione del **proprietario** o dell'**installatore autorizzato**. L'**utente** quotidiano usa i comandi in dashboard; l'utente invitato vede solo ciò che il proprietario gli ha concesso.

## I cinque plugin attivi

| Plugin | A cosa serve | Pagina |
| --- | --- | --- |
| **Shelly** | Cancelli e basculanti a impulso, luci, sensore di contatto, sensore temperatura e umidità, presa del tablet in sola lettura. | [Shelly](./shelly.md) |
| **Smart Life / Tuya** | Termostati: temperatura, modalità automatica/manuale, accensione dove supportata. | [Smart Life / Tuya](./smart-life-tuya.md) |
| **Dahua** | Telecamere del registratore di casa, eventi di movimento e registrazioni quando disponibili. | [Dahua](./dahua.md) |
| **Simplya / Combivox** | Stato dell'antifurto in sola lettura, dedotto dalle notifiche. Non comanda la centrale. | [Simplya / Combivox](./simplya-combivox.md) |
| **Levoit / VeSync** | Purificatori d'aria: stato, qualità dell'aria, filtro e comandi principali. | [Levoit / VeSync](./levoit-vesync.md) |

Accanto ai plugin ci sono servizi trasversali — meteo, notifiche, mappa, batteria del tablet, accesso con account Google — descritti in [Meteo e servizi](./meteo-e-servizi.md). Per vedere le telecamere dal browser del computer di casa serve l'[estensione browser](./estensione-browser.md).

**Google Home non è disponibile**: non è possibile comandare i dispositivi di Home Control tramite Google Home o l'Assistente Google. L'accesso con account Google è invece attivo e serve solo a entrare in Home Control.

## Come attivare un plugin

1. In **Impostazioni → Plugin**, attiva l'interruttore del produttore.
2. Apri la sezione del produttore in **Impostazioni → Servizi** e leggi la guida di collegamento integrata.
3. Prepara i dispositivi nell'app ufficiale del produttore: devono essere presenti e funzionanti lì prima di collegarli qui.
4. Collega l'account ufficiale del produttore inserendo solo i dati richiesti nella schermata di Home Control.
5. Esegui **Test collegamento**, quando presente: è una verifica in sola lettura.
6. Rileva i dispositivi, scegli quelli da associare, dai loro un nome chiaro e assegnali all'area giusta.
7. Torna in dashboard e verifica stato e comandi.

| Controllo | Effetto |
| --- | --- |
| Interruttore **Attivo/Inattivo** sulla scheda plugin | Attiva o disattiva la preferenza per quel produttore. |
| Collegamento **Sito web** | Apre il sito ufficiale del produttore. |
| **Aggiorna** | Rilegge elenco e stato dei plugin. |
| Menu **Dispositivo** e **Profilo** dell'anteprima | Simulano la dashboard su Desktop, Tablet o Smartphone, con il profilo attuale o come casa nuova. |
| **Test collegamento** nella scheda del servizio | Verifica in sola lettura che il collegamento funzioni; non comanda nulla. |
| **Scollega / Disconnetti** nella scheda del servizio | Toglie davvero il collegamento con il produttore. |
| **Rileva dispositivi** e **Scegli** | Elencano i dispositivi dell'account e precompilano l'associazione di quello scelto. |
| **Associa** | Rende il dispositivo visibile in dashboard, nell'area scelta. |

:::note
L'applicazione completa delle preferenze plugin è in rilascio graduale: in alcune installazioni l'interruttore salva la preferenza e aggiorna l'anteprima, ma le schede già configurate possono restare visibili. Disattivare un plugin non scollega l'account e non cancella i dispositivi; per scollegare usa la disconnessione nella scheda del servizio. Ora e meteo restano disponibili anche senza plugin.
:::

## Compatibilità: cosa è confermato e cosa no

La compatibilità dipende da modello, funzioni esposte dal dispositivo e piano dell'account del produttore. Per questo distinguiamo tre livelli:

- **Confermato**: funzioni descritte nelle pagine dei plugin e verificate nell'uso reale dell'installazione.
- **Supportato in linea di principio**: dispositivi dello stesso produttore già presenti nell'app ufficiale e rilevati da Home Control; le funzioni disponibili dipendono dal modello e possono essere parziali.
- **Non verificato**: modelli, funzioni o vie di accesso mai provati su hardware reale. Non darli per funzionanti finché non sono annunciati o provati sulla tua installazione.

Regole pratiche:

- Se una funzione non è esposta dal dispositivo (per esempio una modalità del termostato), il relativo pulsante resta disattivato o assente, con messaggio esplicito.
- Telecamere generiche di altre marche non sono una compatibilità attiva: le telecamere gestite sono i canali del registratore Dahua configurato.
- Alcuni collegamenti usano servizi del produttore con quote o scadenze: a quota esaurita letture e comandi si fermano finché il piano non viene rinnovato.
- Prima di acquistare un dispositivo per Home Control, verifica che funzioni nell'app ufficiale del produttore e chiedi conferma all'installatore.

## Se qualcosa è offline

Home Control non inventa gli stati: se un servizio è irraggiungibile o un dato è vecchio, lo dichiara e disabilita i comandi finché la lettura non è di nuovo affidabile.

| Situazione | Effetto visibile | Cosa continua a funzionare |
| --- | --- | --- |
| Servizio del produttore irraggiungibile | Stati non aggiornati, comandi disabilitati o errori espliciti. | Dispositivi con comandi locali e app del produttore. |
| Registratore telecamere spento o fuori rete | Canali non disponibili con pulsante **Riprova**; storico precedente consultabile. | Altri plugin; registrazione locale se il registratore è acceso. |
| Tablet di casa spento o scarico | Niente fotogrammi remoti delle telecamere, controlli programmati non verificabili, analisi locale ferma. | Dashboard locale e comandi tramite servizi dei produttori. |
| Telefono che inoltra le notifiche antifurto spento | Stato antifurto fermo all'ultimo evento noto. | Centrale antifurto e sua app, in autonomia. |
| Plugin disattivato dal catalogo | Preferenza salvata; effetto visivo secondo il rilascio graduale. | Collegamento al produttore, finché non usi **Scollega**. |
| Servizio scollegato nella sua scheda | Letture e comandi di quel produttore fermi finché non ricolleghi. | Dispositivi con app e comandi locali del produttore. |

## Sicurezza generale

- Inserisci i dati di accesso ai produttori solo nelle schermate di Home Control o nelle app ufficiali, mai in chat o email.
- Dove possibile usa account dedicati con permessi minimi, per esempio sola visualizzazione per le telecamere.
- I campi riservati non rimostrano il valore salvato: vuoto significa «mantieni quello precedente».
- Se sospetti che un dato di accesso sia stato diffuso, cambialo dal portale ufficiale del produttore e ricollega il servizio.
