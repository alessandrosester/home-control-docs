---
title: "Prima configurazione"
description: "Dal primo accesso a una casa vuota fino alle prime verifiche, senza installazione del server."
sidebar_position: 3
---

# Prima configurazione

Questa pagina guida il proprietario dal primo accesso a una casa ancora vuota fino alle prime verifiche. Riguarda la configurazione della casa, non l'installazione tecnica della piattaforma: quella è lavoro dell'operatore o dell'installatore, con prerequisiti e procedure dedicate che qui non vengono descritti. Se la casa non esiste ancora o l'accesso non è attivo, rivolgiti a chi gestisce l'installazione.

## 1. Primo accesso

1. Accedi con l'account Google del proprietario: vedi [Accesso e ruoli](accesso-e-ruoli.md).
2. Alla prima volta crea il PIN della casa e confermalo. Scegli un PIN non banale: è la chiave quotidiana della casa.
3. Se compaiono informativa privacy e condizioni, leggile e seleziona le caselle obbligatorie. Il consenso marketing è facoltativo e si può cambiare in seguito.
4. Una casa vuota mostra un riquadro di benvenuto con tre punti di partenza: **Generali**, **Plugin** e **Documentazione**.

| Controllo | A cosa serve | Note |
|---|---|---|
| Generali | Nome casa, lingua, tema, ora e meteo, notifiche | Primo passaggio consigliato |
| Plugin | Elenco dei collegamenti ai produttori, con interruttore di attivazione | Attivare solo ciò che si possiede davvero |
| Documentazione | Guida integrata e ricerca | Utile durante i collegamenti |
| Impostazioni (ingranaggio) | Apre tutte le sezioni di configurazione | Dentro le impostazioni diventa **Indietro** |

## 2. Nome, lingua e tema

In **Generali** imposta nome della casa e nome della schermata principale, lingua dell'interfaccia e tema (scuro, chiaro, automatico secondo il sistema, oppure giorno-notte secondo alba e tramonto della località meteo). Salva e verifica che la schermata principale mostri il nome scelto.

## 3. Ora, località e meteo

Sempre in **Generali**, scheda ora e meteo:

| Controllo | A cosa serve | Note |
|---|---|---|
| Fuso orario | Allinea orologio, orari delle automazioni e storico | Scegli quello della casa |
| Formato ora | 24 ore oppure 12 ore | Preferenza personale |
| Località meteo | Città per condizioni e temperatura esterne | Senza località il meteo resta non configurato |
| Fonte meteo | Condizioni attuali oppure previsioni | Secondo le opzioni mostrate |
| Prova | Verifica la località e mostra la temperatura rilevata | Fallo prima di salvare |
| Salva | Applica le scelte | La scheda Orologio e meteo si aggiorna da sola |

Se in casa c'è un sensore di temperatura e umidità collegato, potrà essere associato in seguito: i suoi valori sostituiranno il dato esterno nella scheda, restando la condizione meteo del fornitore scelto.

## 4. Attiva i collegamenti, uno alla volta

In **Plugin** trovi i collegamenti ai produttori supportati, ciascuno con descrizione, collegamento al sito ufficiale e interruttore **Attivo/Inattivo**. Ora e meteo restano disponibili anche senza alcun collegamento attivo. Disattivare un collegamento non scollega l'account del produttore e non cancella i dispositivi.

Regola d'oro: **un collegamento alla volta**, in quest'ordine:

1. Verifica che i dispositivi funzionino già nell'app del produttore e risultino raggiungibili.
2. Attiva il collegamento e segui la guida integrata nella sua sezione, con l'icona informativa accanto al titolo.
3. Esegui il test di collegamento, che è in sola lettura.
4. Rileva i dispositivi e associa ciascuno a un'area, con un nome visibile chiaro.
5. Torna alla schermata principale e verifica stato e comandi prima di passare al collegamento successivo.

I dati di accesso ai servizi dei produttori vanno inseriti solo nelle schermate di configurazione di Home Control o nelle app ufficiali, mai condivisi in chat o segnalazioni. Dove possibile usa account dedicati con permessi minimi: per le telecamere, un utente di sola visualizzazione.

:::caution Sicurezza fisica
Per cancelli e basculanti, prima del primo comando l'installatore deve verificare sul dispositivo lo spegnimento automatico dell'impulso e la sua durata sicura. Non associare un comando a impulso a un dispositivo non adatto, e fai la prima prova con l'accesso libero e sorvegliato. Vedi [Cancelli e accessi](../guida-utente/cancelli-e-accessi.md).
:::

## 5. Aree e ordine delle schede

Le aree predefinite sono Cancelli, Basculanti, Termostato, Telecamere, Antifurto, Luci, Altri dispositivi e Orologio e meteo. Una scheda compare solo se contiene dispositivi. Nomi, icone e colore sulla mappa sono personalizzabili in **Aree della dashboard**; l'ordine delle schede si cambia con **Riordina** nella schermata principale e si salva automaticamente. Vedi [Schermata principale](../guida-utente/dashboard.md).

Se vuoi la mappa, caricala in seguito: una planimetria reale rivela la disposizione della casa, quindi valuta se condividerla e con chi. Vedi [Mappa](../guida-utente/mappa.md).

## 6. Persone e avvisi

- Invita familiari e installatore solo quando la casa funziona, con i permessi minimi: vedi [Accesso e ruoli](accesso-e-ruoli.md).
- Sul telefono di ciascuna persona, attiva le notifiche e fai una prova: vedi [Notifiche](../guida-utente/notifiche.md).
- Se c'è un tablet a parete, configuralo dopo la casa: salvaschermo, ricarica controllata e ponte telecamere sono funzioni del tablet.

## 7. Verifiche finali

Prima di considerare la casa pronta, controlla:

- [ ] Accesso Google e PIN funzionano; uscito e rientrato, la casa si sblocca correttamente.
- [ ] Ogni dispositivo compare nell'area giusta, con nome chiaro e stato aggiornato.
- [ ] Un dispositivo scollegato di proposito risulta «non disponibile», senza stati inventati.
- [ ] Telecamere visibili in casa e, se previsto, da fuori casa tramite tablet.
- [ ] Notifica di prova ricevuta sul telefono.
- [ ] Inviti e permessi ricontrollati; nessun accesso tecnico rimasto attivo senza motivo.
- [ ] Accesso manuale a cancelli e porte sempre possibile, indipendentemente da Home Control.
