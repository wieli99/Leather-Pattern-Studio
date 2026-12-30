# Plugin

I plugin aggiungono all'editor strumenti personali, pannelli laterali e formati di file, o ne modificano l'interfaccia. Un plugin è un singolo file JavaScript che scrivi tu o che ricevi da qualcuno di cui ti fidi. Senza plugin, l'editor funziona come descritto nel resto di questo manuale.

## Installa un plugin

1. Apri **Impostazioni** e fai clic su **Gestisci…** sotto **Plugin**.
2. Fai clic su **Installa plugin…** e scegli il file `.js` del plugin.
3. Controlla nome, versione e autore, poi fai clic su **Installa**. Prima di allora non viene eseguito nulla del file.

I plugin hanno accesso completo all'editor e ai tuoi progetti e possono inviare dati su internet. Installa solo plugin che hai scritto tu o di cui ti fidi.

![Gestione dei plugin con tre plugin installati](/manual/images/plugin-manager.png)

I plugin funzionano sul sito web, offline e nell'applicazione desktop. Restano sul dispositivo e nel browser in cui li hai installati e non fanno mai parte di un file di progetto. Anche la cancellazione dei dati del sito nel browser li rimuove. L'installazione di un file con lo stesso identificativo del plugin sostituisce la versione installata.

## Usa strumenti, pannelli e formati dei plugin

Trova gli strumenti dei plugin con la [ricerca degli strumenti](#workspace/search-and-favorites) (**F**), dove puoi anche aggiungerli ai preferiti. Un plugin può inoltre collocare il suo strumento nella barra degli strumenti a sinistra o assegnargli una scorciatoia.

Uno strumento con impostazioni apre un pannello e mostra un'anteprima del risultato nell'area di disegno. Cambia le impostazioni, poi scegli **Applica**, premi Invio o fai clic destro per aggiungere il risultato come un unico passaggio di annullamento. **Annulla** o Esc scarta l'anteprima.

![Strumento plugin Card slots con le sue impostazioni e l'anteprima](/manual/images/plugin-tool.png)

I pannelli dei plugin compaiono nella barra laterale destra. I pannelli e gli strumenti con anteprima sono disponibili in Modello, non nelle schede di stampa. I formati di file dei plugin si trovano nel menu **Plugin** dell'intestazione, che esiste solo finché un plugin aggiunge un formato. Su telefoni e finestre strette si trovano nel menu **Altre azioni**.

## Disattiva, aggiorna o rimuovi un plugin

Apri **Impostazioni → Plugin → Gestisci…**:

- Deseleziona la casella accanto a un plugin per disattivarlo. I suoi strumenti, i pannelli e le modifiche all'interfaccia scompaiono subito, e i suoi valori salvati vengono conservati.
- Fai clic su **Ricarica file** dopo aver modificato il file del plugin. Alcuni browser chiedono di scegliere di nuovo il file.
- Fai clic su **Rimuovi** e conferma per eliminare il plugin insieme ai suoi valori salvati.

I progetti conservano gli oggetti creati da un plugin.

## Se un plugin causa problemi

Un errore compare nella barra di stato e sotto il plugin nella gestione dei plugin. Se l'editor diventa inutilizzabile, premi **Ctrl/⌘+Alt+Maiusc+P** per ricaricarlo senza plugin. Se puoi ancora farlo, salva prima il progetto.

Se i plugin hanno impedito all'editor di avviarsi del tutto, la volta successiva sono in pausa. Disattiva o rimuovi il plugin che causa il problema, poi fai clic su **Avvia plugin**. Anche un aggiornamento dell'applicazione può rendere inutilizzabile un plugin; chiedi una nuova versione al suo autore.

## Scrivi il tuo plugin

Fai clic su **Come scrivere plugin** nella gestione dei plugin per aprire la guida per sviluppatori, in inglese, con plugin di esempio. Richiede una connessione a internet.
