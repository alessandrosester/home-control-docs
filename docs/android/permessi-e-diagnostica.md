---
title: "Permessi e diagnostica"
description: "Permessi Android richiesti e perché, conseguenze se negati, centro sviluppatore, stato tecnico della casa e allegati per il supporto."
sidebar_position: 9
---

# Permessi e diagnostica

## Permessi Android: perché servono

L'app chiede pochi permessi, solo quando una funzione li richiede. Nessun permesso di posizione, contatti, SMS o galleria permanente risulta richiesto: foto, video, modelli e rapporti passano dai selettori file Android, uno alla volta, scelti da te.


:::important All'installazione
Per ricevere le notifiche in modo affidabile, appena installi l'app attiva il **permesso notifiche**, imposta la batteria su **Senza restrizioni** (togli ottimizzazione/limitazione batteria per Home Control) e consenti l'**uso in background**: Impostazioni Android › App › Home Control › Notifiche / Batteria. Senza queste autorizzazioni Android può ritardare o sospendere gli avvisi.
:::

| Permesso | Quando viene chiesto | Perché serve / se lo neghi |
|---|---|---|
| **Internet** | Sempre (di sistema) | Dashboard, notifiche, telecamere da remoto, download modelli. Senza rete l'app mostra la schermata "Rete non disponibile". |
| **Stato rete** | Sempre (di sistema) | Rilevare la rete assente e riconnettersi automaticamente. |
| **Notifiche** | Alla prima funzione che le usa (es. ottimizzazione batteria) | Avvisi di movimento, automazioni e batteria. Senza permesso, nessun avviso visibile. Puoi regolare suono e importanza per canale nelle impostazioni Android. |
| **Microfono** | Al primo uso dell'assistente vocale | Riconoscimento vocale sul dispositivo. Senza, niente comandi vocali. |
| **Biometria** | Attivando lo sblocco biometrico | Sblocco con impronta o biometria forte. L'alternativa PIN resta sempre presente. |
| **Servizio in primo piano** (uso speciale dichiarato) | Con controllo batteria tablet o ponte telecamere attivi | Controllo ricarica e invio dei fotogrammi richiesti dai browser autorizzati, con notifica permanente che dichiara la funzione. |
| **Avvio automatico all'accensione** | Di sistema | Ripristinare controllo batteria e ponte dopo il riavvio del tablet. |
| **Mantenimento attivo breve** (wake lock) | Di sistema | Completare operazioni brevi (avvisi e servizi) senza interruzioni. |

Il collegamento alla casa richiede sempre la connessione sicura (HTTPS); il traffico non cifrato è consentito solo verso le telecamere di vecchia generazione sulla rete locale di casa. Il backup automatico Android dei dati dell'app è disattivato.

## Ruoli e visibilità

Cosa vedi dipende dal tuo ruolo e dai plugin attivi sul lato Web:

| Ruolo | Cosa può fare nell'app |
|---|---|
| **Utente ordinario / delegato** | Dashboard, notifiche, Android Auto se autorizzato e attivo. Impostazioni tecniche limitate o nascoste. |
| **Installatore / amministratore casa** | Collegamento casa, hardware, telecamere, batteria tablet, ponte, modelli AI, stato tecnico. |
| **Modalità sviluppatore** | Diagnostica avanzata, registri e prove. Da attivare solo su richiesta del supporto e disattivare dopo. |

Plugin spenti sul Web ⇒ sezioni corrispondenti assenti nell'app. Telefono e tablet mostrano schede diverse. Al cambio di account o casa, autorizzazioni e hardware non si trasferiscono in silenzio: serve una riassociazione esplicita, a protezione della casa precedente.

## Centro sviluppatore (solo su richiesta del supporto)

La finestra **«Centro sviluppatore»** si raggiunge da [Impostazioni](./impostazioni.md) › Generali anche a modalità spenta, se il tuo ruolo lo supporta. Serve a raccogliere un rapporto tecnico quando il supporto lo chiede.

| Controllo | Effetto |
|---|---|
| ☑ **Modalità sviluppatore** | Sblocca i controlli diagnostici nelle impostazioni. |
| ☑ **Log dettagliato (60 minuti)** | Registro dettagliato a tempo; attivo solo con modalità sviluppatore accesa. |
| Pulsante **«Applica»** | Applica le due scelte qui sopra. |
| Campo **Ricerca** | Cerca un testo dentro il rapporto. |
| Rapporto (diagnostica Web + diagnostica locale) | Testo selezionabile con registri dell'app e della batteria. |
| **«Riprova»** | Rigenera il rapporto. |
| **«Copia»** | Copia il rapporto per incollarlo dove chiede il supporto. |
| **«Scarica»** | Salva il rapporto in un file scelto da te («Rapporto salvato»). |
| **«Condividi»** | Apre la condivisione Android. |
| **«Chiudi»** | Chiude la finestra. |

Nella scheda Generali, in modalità sviluppatore, trovi anche: casella ☑ **Abilita log completo App (avvio, dashboard, errori di rete)** (accesa di default), campo **Conserva diagnostica per (giorni, 1–90)** (default 14), **«Visualizza log completo App»**, **«Invia log completo via email»** (con conferma che spiega destinatario configurato sul Web e requisiti: accesso Google, PIN sbloccato, posta verificata; con protezione contro invii ripetuti ravvicinati) e **«Elimina log diagnostico»** (con conferma, cancella lo storico sul dispositivo).

I rapporti esportati sono ripuliti dai segreti, ma possono contenere orari, nomi dei dispositivi e cronologia eventi: inviali **solo al supporto ufficiale/fidato**.

## Stato tecnico della casa

Se il tuo ruolo lo consente, dal lato Web si apre la finestra **«Stato tecnico della casa»**: integrazioni configurate, stato tecnico, dispositivi associati (nome, servizio, gruppo), registro delle operazioni (data, servizio, operazione, esito) ed eventuale avviso di **hardware in quarantena**, che richiede una riassociazione esplicita (succede per esempio dopo un cambio di casa/server). Pulsante **«Chiudi»** per uscire; se la finestra non è disponibile per il tuo ruolo, compare un messaggio dedicato.

## Aiutare il supporto (senza rischi)

| Cosa comunicare | Dove lo trovi |
|---|---|
| **ID progetto** della casa | Impostazioni › Generali, dopo accesso e sblocco PIN. |
| **Versione dell'app** installata | Barra superiore delle Impostazioni. |
| **Foto o video del problema** | Dalla dashboard, allegati volontari (massimo 3 file) tramite selettore Android. |
| **Registro o rapporto tecnico** | Solo se il supporto lo chiede: invio via email al destinatario configurato sul Web, oppure copia/scarica/condividi dal centro sviluppatore. |

Non inviare mai a nessuno PIN, password delle telecamere o credenziali: il supporto ufficiale non te li chiederà.
