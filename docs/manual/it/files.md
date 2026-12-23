# File, recupero e uso offline

Salva apre una finestra di dialogo dei file o scarica un file di progetto, a seconda del browser. Una notifica di download non garantisce che il file sia arrivato sul disco. Apri accetta i file di progetto salvati. Nuovo e Apri chiedono conferma prima di sostituire un lavoro non salvato.

Il recupero non viene trasferito automaticamente tra browser, dispositivi o indirizzi del sito web. Salva i progetti su file prima di cambiare, poi usa Apri nella nuova posizione.

Il recupero viene conservato separatamente nell'archiviazione del browser e proposto all'avvio. Non sostituisce i file salvati: il browser può impedire l'archiviazione o cancellarla in seguito.

I progetti delle versioni precedenti vengono aggiornati all'apertura. Salva una nuova copia prima di condividere un progetto con chi usa una versione meno recente dell'applicazione: le versioni precedenti potrebbero non aprire i file più recenti.

## Lavora offline

Apri prima l'applicazione online e attendi che l'editor e i suoi file offline finiscano di caricarsi. Prima di farvi affidamento senza connessione a internet, salva il progetto e prova a riaprire l'applicazione con la rete scollegata. Anche il manuale e l'esportazione in PDF, SVG e PNG sono disponibili offline. Se la riapertura non riesce, ricollegati e lascia completare il caricamento online prima di riprovare.

Apri il manuale con **Aiuto (?)** o con la scorciatoia **?** nell'area di disegno. Una volta caricati i file offline, puoi ricaricare la sua scheda e aprire i link agli articoli anche offline.

Usa lo stesso browser e lo stesso indirizzo del sito web. Cancellare i dati del sito può rimuovere i file offline e il recupero. Conserva i file di progetto salvati al di fuori dell'archiviazione del browser.

Quando un aggiornamento dell'applicazione propone **Ricarica**, salva il progetto prima di accettarlo.

## Salva e riapri un progetto

Modifica il nome del file direttamente in alto a sinistra. Il suffisso .leather (e il vecchio suffisso .leather.json) è nascosto nel campo modificabile; i nomi dei file salvati lo mantengono. Invio conferma il nome e salva subito il progetto. Un clic all'esterno conferma il nome senza salvare; Esc annulla. I nomi vuoti vengono ignorati. I nomi senza suffisso .leather o .json ricevono .leather. Rinominare contrassegna il progetto come non salvato e lo scollega dal file precedente sul disco senza modificarlo.

Scegli **Salva** (Ctrl/⌘+S). Quando Salva apre una finestra di dialogo dei file, scegli una destinazione al primo salvataggio o dopo una rinomina; i salvataggi successivi sovrascrivono il file scelto. Gli altri browser scaricano una copia con il nome di file attuale. Il browser decide la destinazione e può rinominare i duplicati. In Firefox, attiva **Chiedi sempre dove salvare i file** nelle impostazioni di download del browser, poi seleziona il file esistente e conferma la sostituzione per non accumulare copie. L'app non può richiedere la sostituzione per i normali download.

«Download avviato» cancella l'indicatore di modifica per la revisione esportata, ma non conferma la scrittura sul disco. Conserva il file e usa **Apri** per modificarlo di nuovo. Il recupero del browser resta separato.

![Modifica del nome del file di progetto](/manual/images/rename.png)

## Importa un'immagine

Scegli **Importa immagine**, poi seleziona un file PNG, JPEG, WebP o SVG. Per un SVG nell'area di lavoro Modello, scegli **Importa come immagine** nella finestra di dialogo e fai clic su **Importa**. L'immagine viene inserita al centro della vista dietro gli oggetti esistenti, mantenendo le proporzioni. Usa Seleziona per spostarla e i comandi di trasformazione per ridimensionarla, ruotarla o specchiarla. L'ispettore offre larghezza, altezza e opacità dell'immagine. L'icona di collegamento tra Larghezza e Altezza in Geometria mantiene per impostazione predefinita le due dimensioni proporzionali. Fai clic su di essa per scollegarle e modificare ciascuna dimensione in modo indipendente; fai di nuovo clic per ripristinare la modifica proporzionale.

Usa il pannello degli oggetti per riordinare, nascondere o bloccare le immagini. Le immagini sono incorporate nei progetti salvati e nel recupero, e restano disponibili offline. Il limite totale di un progetto è di 10 MB; le singole importazioni superiori a 7 MB vengono rifiutate. Usa i [layout di stampa e l'esportazione](#printing) per disporre copie collegate o importare un'immagine indipendente direttamente in una scheda di stampa, ed esportare pagine a grandezza reale.

![Immagine importata selezionata con i comandi di dimensione e opacità](/manual/images/image-import.png)

Un SVG importato come immagine resta nitido quando viene ridimensionato e si seleziona come un unico oggetto. Usa file SVG autonomi: immagini esterne, font e altre risorse collegate non sono supportati per l'uso offline.

![SVG importato come oggetto immagine](/manual/images/svg-import.png)

## Calibra un'immagine importata

Una scansione o una foto importata parte da una dimensione arbitraria. Per ricalcarla in scala reale, seleziona l'immagine e apri **Calibra immagine** con la ricerca degli strumenti **F**. Fai clic su due punti dell'immagine di cui conosci la distanza reale, come le estremità di un righello nella foto. I punti fuori dall'immagine vengono rifiutati, e Maiusc mantiene il secondo punto a un multiplo di 45° rispetto al primo. Esc durante la scelta del secondo punto torna al primo.

Inserisci la distanza reale in **Distanza nota**; il campo riceve il focus appena entrambi i punti sono stati scelti. L'anteprima scala l'immagine in modo uniforme attorno al primo punto, così ciò che vi è allineato resta al suo posto. **Misurata** mostra la distanza sull'immagine prima della scalatura, e **Scala** mostra la variazione risultante. Usa **Scegli il punto 1** o **Scegli il punto 2** per riposizionare un punto; Esc torna al punto precedente. Premi Invio o fai clic destro per applicare in un solo passo di annullamento, oppure scegli **Annulla** (Esc) per lasciare l'immagine invariata.

La calibrazione richiede una sola immagine visibile e sbloccata. Se la posizione o la dimensione dell'immagine sono collegate a una variabile, scollegale prima. Per una scala precisa, ingrandisci prima di scegliere i punti e scegli punti lontani tra loro.

![Calibrazione di un'immagine da due punti e una distanza nota](/manual/images/image-calibration.png)

I layout di stampa e i loro collegamenti sono inclusi nei progetti salvati e nel recupero. La scheda Modello è l'origine della geometria; esportare un layout di stampa non salva il progetto. L'esportazione in PDF, SVG e PNG funziona offline una volta completata l'installazione della cache di produzione.

## Importazione SVG modificabile

Scegli **Importa immagine** nell'area di lavoro Modello e seleziona un SVG. Lascia selezionato **Converti in geometria modificabile** e controlla l'anteprima della geometria, le dimensioni del disegno, le dimensioni della pagina SVG e gli avvisi. Scegli **Importa** per aggiungere al centro della vista, a grandezza reale, un gruppo con il nome del file, oppure **Annulla** (Esc) per lasciare il progetto invariato. Un solo Annulla rimuove l'intera importazione. Gli oggetti esistenti restano nel progetto.

**Rileva linee di cucitura** è inizialmente selezionato per ogni SVG. I segni evidenziati diventano cuciture autonome e modificabili. L'esportazione DXF colloca le cuciture native sul livello Fori di cucitura. Disattiva il rilevamento per mantenere i segni originali come contorni di taglio DXF. Il rilevamento delle cuciture cerca corrispondenze all'interno di ciascun gruppo di origine e lascia disponibili per la modifica i segni incerti.

![Verifica di un'importazione SVG modificabile](/manual/images/editable-svg-import.png)

Tracciati, linee, polilinee, poligoni, rettangoli (anche con angoli arrotondati), cerchi ed ellissi diventano contorni modificabili. Gruppi, nomi, posizionamento relativo e trasformazioni vengono conservati. I tracciati aperti con tratto mantengono la loro linea centrale aperta. Un singolo tracciato aperto senza tratto ma con riempimento diventa un contorno aperto. Per i tracciati con più sottotracciati, l'importatore calcola il limite riempito secondo la regola di riempimento SVG, compresi i sottotracciati che il riempimento chiude implicitamente. I tracciati senza tratto e senza area riempita vengono omessi. I sottotracciati aperti con estremi coincidenti vengono omessi con un avviso, perché il modello di documento di LPS considera chiusi gli estremi coincidenti. Seleziona un contorno nell'elenco degli oggetti per modificarlo, usa Ridimensiona per cambiarne le dimensioni e aggiungi cuciture LPS con i normali strumenti di cucitura. Le curve cubiche e quadratiche conservano la loro geometria; gli archi ellittici vengono convertiti in curve cubiche con un errore geometrico inferiore a 0.01 mm. Le esportazioni SVG non ripristinano le cuciture LPS né i metadati del progetto. Gli SVG di pagine di stampa ritagliate possono omettere il disegno; usa l'SVG del disegno originale, oppure apri il progetto .leather originale per conservare tutte le informazioni di LPS.

Le unità fisiche (mm, cm, pollici, punti e pica), il viewBox e la corrispondenza delle proporzioni determinano la scala. Le dimensioni in pixel e senza unità usano 96 pixel per pollice. Una dimensione della pagina mancante viene dedotta dalle proporzioni del viewBox quando l'altra dimensione è specificata; altrimenti vengono usate le dimensioni del viewBox o la finestra di visualizzazione predefinita. Le lunghezze in percentuale non sono supportate. Verifica una dimensione nota prima di produrre un cartamodello. Le dimensioni del disegno descrivono la geometria importata; la pagina SVG può essere più grande. Gli spessori del tratto seguono le linee centrali dei tracciati e non vengono espansi in contorni di taglio. Sono supportati riempimenti pieni, tratti pieni e opacità; terminazioni delle linee, giunzioni, tratteggi e l'aspetto dei tratti trasformati in modo non uniforme possono differire.

Sono supportati gli attributi di presentazione, gli stili di pittura in linea e le regole incorporate con semplici selettori di classe. Per i valori CSS effettivi che usano escape, variabili o revert-layer, semplifica il foglio di stile o scegli **Importa come immagine**. Scrivi l'opacità come numero o percentuale. Per le espressioni di opacità CSS come `calc()`, usa **Importa come immagine** o sostituisci l'espressione con il suo valore. L'importazione modificabile richiede attributi SVG per geometria, dimensioni e trasformazioni. Se un CSS in linea o incorporato imposta queste proprietà, usa **Importa come immagine** o converti questi stili in attributi SVG prima dell'importazione. Per un'origine di trasformazione personalizzata, applica la trasformazione al disegno o scegli **Importa come immagine**. L'importatore riconosce gli alias degli spazi dei nomi Adobe e può usare il disegno di riserva delle esportazioni di Illustrator. Non sono supportati fogli di stile esterni, testo, immagini, istanze use, marcatori, sfumature, motivi, script e finestre di visualizzazione SVG annidate. Gli avvisi indicano il contenuto omesso. L'importazione modificabile omette gli oggetti interessati da ritagli, maschere o filtri. Se un foglio di stile incorporato imposta questi effetti, la visibilità o la pittura in una regola che l'importatore non riesce a interpretare, scegli **Importa come immagine** o semplifica il foglio di stile. I contorni senza pittura visibile vengono omessi dal progetto modificabile. Il limite della pagina SVG non ritaglia la geometria. I tracciati e i poligoni con solo riempimento vengono normalizzati nei loro limiti riempiti. I contorni senza tratto e senza area riempita vengono omessi. Se la conversione modificabile segnala un bordo di contorno condiviso, combina quei limiti nel disegno di origine o scegli **Importa come immagine**. Vengono normalizzati anche i riempimenti composti visibili con regola nonzero e i riempimenti che si basano su tracciati con tratto chiusi implicitamente. Quando un tracciato ha anche tratti visibili, il suo riempimento e i contorni del tratto originale vengono raggruppati come oggetti modificabili separati. L'esportazione DXF usa i contorni del tratto originale e ignora il riempimento visivo generato. I normali oggetti con solo riempimento vengono comunque esportati come contorni di taglio. Un server di pittura mancante o esterno usa il valore di riserva dichiarato, oppure non contribuisce alcuna pittura se non è indicato alcun valore di riserva. Una pittura non supportata può diventare un contorno senza riempimento quando l'origine ha un'area riempita o un tratto visibile. Importa immagine resta disponibile per i disegni di riferimento.

L'importazione modificabile legge file SVG in UTF-8, UTF-16, ISO-8859-1 e Windows-1252. Codifiche non supportate e sequenze di byte non valide impediscono l'importazione modificabile. I file sono limitati a 10 MiB, 100 livelli di attraversamento SVG, 10 000 oggetti importati e 100 000 segmenti convertiti in totale. Un'importazione modificabile può conservare fino a 61 gruppi annidati, perché il progetto salvato aggiunge un gruppo con il nome del file. Se la conversione supera questa profondità, riduci l'annidamento dei gruppi o scegli **Importa come immagine**. Ogni contorno è limitato a 10 000 punti o segmenti. La normalizzazione dei limiti di riempimento è limitata a 5000 segmenti di ingresso per contorno normalizzato. Una geometria non valida o una modifica del progetto durante l'importazione impediscono l'inserimento. Se non resta alcuna geometria supportata, Importa è disattivato.

I progetti salvati usano il formato 25 per conservare le [variabili del progetto](#measurements/reuse-values-with-variables) e i campi collegati. I progetti nel formato 24 e precedenti si possono ancora aprire. Usa una versione che supporti il formato 25 per riaprire i progetti salvati con questa versione.

## Applicazione desktop

L'editor desktop usa gli stessi comandi del sito web. I nuovi progetti usano `.leather`, che contiene JSON; i progetti `.leather.json` e `.json` esistenti restano leggibili. Apri e Salva usano le finestre di dialogo del sistema operativo. Il primo salvataggio di un nuovo progetto chiede un nome e una destinazione. Rinominare scollega il file precedente senza modificarlo; il Salva successivo chiede di nuovo, partendo dalla cartella di quel file. **Salva in…** (Ctrl/⌘+Maiusc+S) chiede sempre una destinazione, e i salvataggi successivi vanno nel nuovo file. L'esportazione usa una finestra di salvataggio per il PDF, SVG, PNG, DXF o ZIP generato. Parte dal punto in cui il progetto aperto è stato esportato l'ultima volta in questa sessione, altrimenti dalla cartella del file del progetto, altrimenti dalla [cartella dei progetti](#files/use-a-projects-folder-on-the-desktop). Il manuale è incluso e si apre in una finestra separata dell'applicazione senza connessione di rete.

L'applicazione desktop controlla automaticamente GitHub una volta a ogni avvio. Una versione compatibile più recente genera una notifica; i controlli in background offline o non riusciti non interrompono il lavoro. Apri **Impostazioni → Cerca aggiornamenti** per controllare di nuovo manualmente. Quando è disponibile un aggiornamento, **Apri la release su GitHub** apre il browser. Salva il progetto, chiudi l'applicazione e installa il pacchetto per il tuo sistema e la tua CPU. I bundle Flatpak per Linux vanno reinstallati per aggiornarli; non forniscono un repository di aggiornamento automatico. Il recupero del browser e quello desktop sono separati.

Chiudere l'editor desktop o scegliere l'azione Esci del sistema operativo (compreso ⌘+Q su macOS) con modifiche non salvate chiede se scartarle. **OK** scarta le modifiche e chiude l'editor; **Annulla** lascia aperto l'editor. Salva prima per mantenere le modifiche. La chiusura è bloccata mentre è in corso un'operazione sui file.

## Usa una cartella dei progetti sul desktop

Una cartella dei progetti è una cartella che scegli come sede dei tuoi progetti, per esempio una mantenuta sincronizzata tra i tuoi dispositivi da Syncthing, Dropbox, OneDrive, iCloud Drive o Obsidian Sync. L'applicazione si limita a leggere e scrivere normali file al suo interno; il servizio di sincronizzazione li copia tra i dispositivi.

Apri **Impostazioni** e fai clic sul pulsante a forma di matita sotto **Cartella dei progetti** per scegliere una cartella. Le Impostazioni mostrano solo il nome della cartella; passa il puntatore sopra per vedere il percorso completo. Fai di nuovo clic sulla matita per scegliere un'altra cartella, o su **×** per smettere di usarla. Rimuovere la cartella non modifica nessuno dei file al suo interno.

![Comandi della cartella dei progetti e degli aggiornamenti nelle Impostazioni, con il tema Contrasto elevato](/manual/images/desktop-updates.png)

Con una cartella dei progetti impostata:

- **Apri** elenca i progetti della cartella e delle sue sottocartelle fino a quattro livelli, dal più recente. Digita in **Filtra progetti** per restringere l'elenco per nome o sottocartella, poi fai clic su un progetto o premi Invio per aprire la prima corrispondenza. Le cartelle nascoste come `.obsidian` e `.trash` vengono saltate. **Altra posizione…** apre la consueta finestra di dialogo per i file che si trovano altrove.
- Le finestre di dialogo Salva, Salva in… e Apri partono dalla cartella dei progetti, a meno che il progetto non abbia già un file in un'altra cartella.
- L'esportazione parte dalla cartella dei progetti finché il progetto non è stato salvato o esportato.

![Esplora progetti che elenca la cartella dei progetti](/manual/images/project-browser.png)

Le cartelle molto grandi vengono elencate solo in parte. Scegli una cartella più piccola, come una sottocartella del tuo vault, per vedere tutti i progetti. Se la cartella si trova su un'unità scollegata o è stata spostata o eliminata, le Impostazioni segnalano **Cartella non disponibile**; ricollega l'unità o scegli di nuovo la cartella.

## Servizi di sincronizzazione

I servizi di sincronizzazione funzionano separatamente da questa applicazione, quindi una modifica compare su un altro dispositivo solo dopo che il servizio l'ha trasferita. Attendi che abbia finito prima di aprire il progetto sull'altro dispositivo.

Con Obsidian Sync, attiva **Sync all other types** in **Settings → Sync** su ogni dispositivo, perché altrimenti i file `.leather` non vengono sincronizzati. Obsidian Sync trasferisce i file solo mentre Obsidian è in esecuzione. Il piano Standard sincronizza file fino a 5 MB, mentre i progetti con immagini incorporate possono arrivare a 10 MB; i progetti più grandi richiedono il piano Plus o un altro servizio di sincronizzazione.

## File modificati su un altro dispositivo

Prima di salvare sopra un file, l'applicazione desktop controlla se il file è cambiato o è scomparso da quando lo hai aperto o salvato l'ultima volta, per esempio perché un servizio di sincronizzazione ha portato una versione da un altro dispositivo. Questo controllo vale per tutti i file dell'applicazione desktop, non solo per quelli in una cartella dei progetti. Le riscritture con contenuto identico non contano come modifiche.

Se il file è cambiato, Salva chiede quale versione mantenere:

- **Conserva entrambe (salva una copia)** salva la tua versione accanto all'originale come `Nome (conflitto AAAA-MM-GG HH.MM.SS).leather` e prosegue con la copia. Se quel nome è già usato, viene aggiunto un numero.
- **Sovrascrivi con la mia versione** sostituisce il file sul disco.
- **Ricarica dal disco** scarta le modifiche non salvate e apre il file così com'è ora. Nuovo e Apri chiedono prima conferma quando ci sono modifiche non salvate.
- **Annulla** mantiene le modifiche non salvate.

![Richiesta di salvataggio per un file modificato sul disco](/manual/images/save-conflict.png)

Se il file è stato spostato o eliminato, scegli **Salvalo di nuovo qui** per ricrearlo, **Salva in…** per scegliere un'altra destinazione, oppure **Annulla**.

Mentre la finestra ha il focus, l'applicazione controlla anche il file aperto a intervalli di pochi secondi e quando torni alla finestra. Un avviso segnala quando il file è stato aggiornato sul disco, con **Ricarica** per aprire la nuova versione, oppure quando non è più presente sul disco.
