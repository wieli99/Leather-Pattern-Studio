# Layout di stampa ed esportazione

Le schede di stampa dispongono su fogli reali copie collegate degli oggetti di Modello, oltre a testo, quote, indicatori e immagini indipendenti. Inizialmente sono vuote. Un progetto senza layout di stampa mostra una scheda **A4** accanto a **Modello**; selezionala per creare un layout A4 con un margine di 10 mm nelle unità del progetto. Il progetto non cambia finché non la selezioni, e la scheda ricompare dopo aver eliminato tutti i layout. Modificare un'origine in Modello aggiorna le sue copie di stampa collegate senza cambiarne la posizione o la rotazione nella stampa.

## Crea e configura un layout

Per usare un altro formato di carta o più layout:

1. Premi **+** accanto alle schede dell'area di lavoro.
2. Scegli A5–A0, Letter, Legal, Tabloid o **Personalizzato**. Larghezza, altezza e margine personalizzati usano le unità scelte.
3. Scegli millimetri, pollici decimali o pollici frazionari. Scegli una delle icone di carta verticale od orizzontale allineate a destra; passa il puntatore sopra per vederne le etichette.
4. Premi **Crea**. Sono consentiti formati di carta duplicati; i nomi automatici ricevono un suffisso numerico. Il nome segue i cambi di formato finché non lo modifichi; un nome modificato viene mantenuto.

Fai clic destro su una scheda di stampa e scegli **Impostazioni del layout** per rinominare la scheda o cambiarne carta, margine e unità. Cambiare unità converte le dimensioni esistenti; non scala mai il disegno. Il margine iniziale è di 10 mm. Le dimensioni devono lasciare un'area stampabile positiva e non possono superare i 5000 mm. Ogni layout supporta fino a 500 pagine. **Elimina layout** nello stesso menu della scheda rimuove quel layout dopo la conferma; annulla lo ripristina.

![Scelta dell'orientamento verticale e orizzontale solo con icone](/manual/images/print-orientation.png)

Trascina le schede di stampa a sinistra o a destra per riordinarle. Un contorno tratteggiato vuoto riserva la destinazione mentre le schede vicine si spostano. Una scheda mobile segue il puntatore. Esc annulla; rilasciare fuori dalla barra delle schede lascia l'ordine invariato. Modello resta per primo. L'ordine viene salvato con il progetto e supporta annulla e ripeti.

![Contorno di destinazione di una scheda di stampa](/manual/images/reorder-tabs.png)

## Disegna direttamente in una scheda di stampa

La barra laterale degli strumenti a sinistra usa la stessa disposizione dei pulsanti, lo stesso stile di selezione e le stesse didascalie delle scorciatoie di Modello. La stampa mantiene il proprio insieme di strumenti: Seleziona, Sposta, Ruota, Specchia, Allinea e distribuisci, Testo, Quote, Indicatori, Importa immagine, Annulla, Ripeti e Adatta.

Scegli **Testo (T)**, **Quote (D)**, **Indicatori (A)** o **Importa immagine** sotto Allinea e distribuisci nella barra degli strumenti di stampa. Quote contiene Quota, Quadrato di riferimento e Righello di riferimento; D e Maiusc+D scorrono queste varianti. Indicatori contiene Freccia, Punta di freccia e Mirino; A e Maiusc+A scorrono queste varianti. Posizionamento, campi numerici di costruzione (Tab vi entra, Invio conferma e torna all'area di disegno), vincoli con Maiusc, aggancio ignorato con Alt e annullamento funzionano come in Modello. Le quote usano le unità di questo layout.

I nuovi oggetti appartengono solo alla scheda di stampa attiva. Non vengono mai collegati né sincronizzati con Modello o con un'altra scheda di stampa. Seleziona un oggetto indipendente per modificarne le Proprietà sotto Pagine nella barra laterale destra. Fai doppio clic su un testo sulla carta per modificarlo; Ctrl/⌘+Invio applica ed Esc annulla. L'importazione di immagini usa gli stessi formati e la stessa dimensione iniziale relativa alla vista di Modello. Ogni creazione o modifica completata è un passo di annullamento; cambiare scheda annulla un posizionamento non terminato.

![Strumenti di testo e di quota in una scheda di stampa](/manual/images/print-drawing-tools.png)

## Importa e disponi gli oggetti

Entrambi gli elenchi di oggetti scorrono in modo indipendente quando contengono molte righe, come l'elenco degli oggetti di Modello. Le loro intestazioni restano sopra le righe che scorrono.

Il pannello **Oggetti del modello** mostra la gerarchia degli oggetti e delle cartelle di origine. Fare clic fuori dall'elenco Oggetti del modello o cambiare scheda annulla la sua selezione di origine. Premi **Importa** accanto a un oggetto o a una cartella. Importazioni ripetute creano posizionamenti collegati indipendenti. Le cartelle importate conservano il loro annidamento e l'appartenenza delle origini: le aggiunte future compaiono, e i membri di origine rimossi scompaiono.

Passa il puntatore su un oggetto o una cartella in uno dei due pannelli Oggetti del modello per vedere l'anteprima del disegno di origine. Trascina le righe di origine selezionate sulla carta per posizionare insieme copie collegate, conservandone la disposizione relativa. Un'anteprima di posizionamento segue il puntatore sopra un foglio; rilascia per importarla. I margini del foglio collocano il disegno nella posizione stampabile più vicina. Rilasciare fuori dalla carta non fa nulla; Esc o il clic destro annulla.

![Trascinamento di un disegno di origine su un foglio prima del rilascio](/manual/images/print-drag-preview.png)

![Anteprima di una cartella di origine al passaggio del puntatore](/manual/images/object-hover-preview.png)

![Spostamento degli oggetti di stampa selezionati in fondo all'elenco](/manual/images/reorder-print-objects.png)

## Sposta e ruota gli oggetti di stampa

Seleziona una riga in **Oggetti di stampa**, oppure fai clic su un disegno sulla carta. Maiusc+clic sulle righe seleziona un intervallo; Ctrl/⌘+clic seleziona o deseleziona singole righe. Trascina un riquadro di selezione sulla carta vuota per selezionare più posizionamenti; Maiusc aggiunge alla selezione.

- Trascina il disegno selezionato per spostarlo; trascina il suo anello di rotazione per ruotarlo. Rilascia per applicare.
- Seleziona gli oggetti prima di scegliere **Sposta (G)** o **Ruota (E)** per valori numerici, maniglie d'asse e comandi del perno. Le destinazioni vengono confermate all'apertura dello strumento. Fai clic su **Seleziona oggetti** per selezionare di nuovo e su **Conferma selezione**. Durante la scelta, i clic nell'area di disegno sostituiscono la selezione e Maiusc+clic alterna; Maiusc+clic nel pannello seleziona comunque un intervallo. Manipolatori e Applica attendono la conferma. Le modifiche in sospeso sulle destinazioni mantenute vengono conservate. Premi Tab per entrare nei campi. I valori di spostamento sono distanze relative nelle unità del layout; la rotazione è in gradi.
- Usa la riga di icone **Perno** comune (passa il puntatore su un'icona per vederne il nome): **Riquadro di delimitazione** centra sui limiti combinati, **Mediana** fa la media dei centri degli oggetti con lo stesso peso e **Personalizzato** avvia il posizionamento. Fai di nuovo clic su Personalizzato o premi **V** per ripetere il posizionamento personalizzato; fai clic per collocarlo. Esc ripristina la modalità di perno precedente senza scartare l'anteprima. Alt ignora l'aggancio di posizione. Le nuove sessioni dello strumento iniziano con Riquadro di delimitazione. Seleziona una cartella per trasformarne insieme il contenuto.
- Per le anteprime degli strumenti dedicati, Applica, Invio o il clic destro conferma; Esc o Annulla scarta. Completa l'anteprima prima di modificare altro.
- I passi di rotazione sono di 1° normalmente, 5° con Maiusc, 10° con Ctrl, oppure liberi con Alt.

## Gestisci copie collegate e indipendenti

- **Nascondi** e **Blocca** riguardano solo le istanze di stampa. Visibilità e blocco in Modello sono indipendenti.
- Il pulsante **catena** dopo Nascondi e Blocca scollega subito un oggetto importato da Modello, conservandone geometria, dimensioni, testi, immagini, stili e cuciture attuali. Scollegare una cartella importata congela l'intero sottoalbero attuale e interrompe gli aggiornamenti di appartenenza. Si possono scollegare anche singoli figli; la loro cartella smette allora di seguire l'appartenenza di Modello (vedi sotto). Il disegno staccato sopravvive alle modifiche o all'eliminazione della sua origine in Modello.
- Una voce scollegata mostra un pulsante a **catena spezzata** disattivato. Il suo suggerimento dice «Scollegato. Non può essere ricollegato; usa Annulla per ripristinare il collegamento.». Non esiste un'azione per ricollegare; il normale Annulla ripristina il collegamento e Ripeti lo stacca di nuovo. Scollegare è un passo di annullamento. Le cartelle create localmente non hanno il pulsante a catena.
- Ctrl/⌘+C copia i posizionamenti di stampa selezionati; Ctrl/⌘+V incolla le copie sul puntatore, mantenendo il loro scostamento dal puntatore al momento della copia, esattamente come in Modello. Tieni il puntatore sopra l'area di stampa e completa prima le modifiche in corso. Tutti gli oggetti e i gruppi selezionabili si possono copiare tra Modello e schede di stampa, e tra schede di stampa. Gli oggetti di stampa incollati sono istantanee indipendenti; gli oggetti di Modello incollati sono normali oggetti indipendenti. Dimensioni fisiche e aspetto si conservano anche tra schede con unità diverse.
- Fai clic destro su una voce di Oggetti di stampa per **Duplica**, **Raggruppa** ed **Elimina**. Il clic destro su una voce selezionata mantiene la selezione; su un'altra voce la seleziona. **Duplica** mantiene lo stato collegato o scollegato dell'originale, mentre copia e incolla crea sempre oggetti indipendenti. **Raggruppa** raggruppa gli elementi fratelli selezionati.
- Fai doppio clic sul nome di una riga per rinominarla localmente.
- Trascina le righe per riordinarle. Un contorno tratteggiato vuoto mostra la destinazione, e le righe vicine si spostano. Usa la metà superiore o inferiore di una riga di oggetto per collocare gli elementi prima o dopo di essa; usa il centro di una riga di cartella per aggiungerli al suo interno. Trascinare una riga selezionata sposta insieme gli elementi spostabili selezionati nell'ordine dell'albero. Un'anteprima mobile mostra il numero di elementi spostati. Rilascia sull'area delimitata sotto l'ultima riga per aggiungere un elemento libero al livello superiore. Riordinare all'interno di una cartella importata la mantiene collegata. Spostare righe dentro o fuori da una cartella importata fa sì che quella cartella smetta di seguire l'appartenenza di Modello (vedi sotto). Esc annulla. Ogni spostamento completato è un passo di annullamento.
- **Elimina** rimuove posizionamenti di stampa. Eliminare un'intera cartella importata la rimuove; le altre importazioni non sono interessate.

Una cartella importata è collegata per intero o membro per membro, mai in parte:

- Finché una cartella importata è intatta, gli oggetti e le sottocartelle aggiunti, modificati o eliminati nella sua cartella di Modello vengono aggiunti, modificati o eliminati anche in quell'importazione.
- Eliminare, scollegare o spostare fuori dalla cartella un singolo membro, oppure spostarvi dentro un'altra riga, la trasforma in una normale cartella di stampa. I suoi oggetti rimanenti restano collegati singolarmente e seguono ancora le modifiche di geometria, stile ed eliminazione, ma gli oggetti aggiunti alla cartella di Modello non vengono più importati. Le sottocartelle intatte restano collegate come cartelle intere. La cartella perde il pulsante a catena. Usa Annulla per ripristinare il collegamento dell'intera cartella.
- Puoi importare una cartella e uno qualsiasi dei suoi membri tutte le volte che vuoi, anche un membro che fa già parte di una cartella importata. Ogni importazione è un collegamento separato; eliminare o scollegare un'importazione non influisce sulle altre.

![Comandi degli oggetti di stampa collegati e scollegati](/manual/images/print-unlink.png)

Scegli **Specchia (M)** per riflettere i posizionamenti selezionati. Scegli X, Y o un asse diagonale nel pannello dello strumento, oppure fai clic su un bordo rettilineo del disegno. Gli assi locale/globale e i comandi del perno funzionano come in Modello. Applica, Invio o il clic destro conferma; Esc o Annulla scarta l'anteprima. La specchiatura riguarda i posizionamenti di stampa collegati, compresi testo e immagini, e si conserva al salvataggio e all'esportazione.

![Strumento Specchia con la scelta dell'asse e l'anteprima del disegno collegato](/manual/images/print-mirror.png)

![Menu contestuale di un oggetto di stampa](/manual/images/print-object-menu.png)

Geometria, dimensioni, testi, immagini, stili e cuciture dell'origine restano collegati finché non scolleghi una copia di stampa. Spostare o ruotare un'origine in Modello non sposta né ruota i posizionamenti di stampa esistenti. Eliminare un'origine rimuove le sue copie di stampa collegate nello stesso passo di annullamento. Annulla e ripeti sono condivisi tra Modello e tutte le schede di stampa.

Torna a Modello per modificare la geometria di origine, ridimensionare i pezzi del cartamodello o incollare uno stile. Le schede di stampa offrono testo, quote, indicatori e importazione di immagini per le annotazioni specifiche della pagina.

![Layout di stampa con i pannelli delle origini collegate e degli oggetti di stampa, righelli in pollici, dimensioni, cuciture e immagini](/manual/images/print-layout.png)

![Anello di rotazione in modalità Seleziona](/manual/images/print-gizmo.png)

![Anteprima della rotazione con indicazione dei gradi](/manual/images/print-rotation-readout.png)

## Allinea e distribuisci gli oggetti di stampa

Seleziona posizionamenti o gruppi e scegli **Allinea e distribuisci (L)** nella barra degli strumenti di stampa. Il pannello corrisponde ad [Allinea e distribuisci](#transforms/align-and-distribute) in Modello: scegli al massimo una disposizione orizzontale e una verticale, un riferimento **Rispetto a** e **Spazi** Uguale o Esatto. Un gruppo selezionato si sposta come un unico oggetto. Le posizioni usano le unità del layout e i limiti esterni di ogni posizionamento; le cuciture collegate non allargano il loro pezzo.

Mentre il pannello è aperto, i trascinamenti nell'area di disegno non spostano il disegno e non c'è alcun perno. Applica, Invio o il clic destro sposta i posizionamenti in un solo passo di annullamento; Esc o Annulla scarta l'anteprima, e V torna a Seleziona. Rispetto a e Spazi sono condivisi con Modello.

## Pagine e montaggio

I fogli bianchi rappresentano la carta reale; linee tratteggiate interne indicano le aree stampabili. Spaziature grigie separano i fogli sullo schermo e non aggiungono distanza al disegno. Tieni premuto **Ctrl** per mostrare i comandi **+** sui bordi liberi, poi fai clic su uno di essi per aggiungere un foglio vuoto adiacente.

Il disegno che attraversa un limite stampabile viene ritagliato sui fogli adiacenti, aggiunti automaticamente dopo un posizionamento o una modifica dell'origine. Mezzi rombi corrispondenti si trovano all'interno di ogni pezzo chiuso del cartamodello, in corrispondenza della giunzione delle pagine. Rifila i margini adiacenti lungo le guide tratteggiate, poi fai combaciare le metà in rombi completi e unisci i bordi con nastro adesivo. I segni restano sul pezzo dopo aver tagliato via la carta in eccesso. Identificativi corrispondenti delle coppie di pagine si trovano lontano dalle punte dei rombi e distinguono le giunzioni; le etichette vengono omesse dove lo spazio è limitato o un contorno concavo invade la loro area. I pezzi che toccano soltanto una giunzione di pagina non ricevono alcun connettore. I tratti stretti ricevono rombi più piccoli; i tratti molto piccoli e i tracciati aperti non ricevono alcun connettore automatico. La sezione Pagine è un elenco di sola lettura dei fogli e degli oggetti che contengono. Un oggetto che occupa più fogli compare sotto ciascuno di essi.

![Rombi di montaggio all'interno di un pezzo del cartamodello su quattro fogli](/manual/images/print-assembly.png)

Tieni premuto **Ctrl** per mostrare le icone + per aggiungere pagine, i pulsanti per eliminarle e i numeri di pagina (da in alto a sinistra a in basso a destra, saltando le celle vuote). Ctrl+clic sulla carta libera seleziona o deseleziona la pagina; gli oggetti in primo piano hanno la precedenza. Canc/Backspace elimina le pagine selezionate e i loro oggetti, ma si rifiuta se un oggetto interessato compare anche su una pagina non selezionata. Seleziona tutte le pagine che contengono quell'oggetto per eliminarlo. Eliminare tutti i fogli lascia un foglio vuoto.

Il pulsante di eliminazione rimuove la sua pagina e il disegno con le stesse restrizioni sui disegni che occupano più pagine di Canc/Backspace.

Trascina con Ctrl la carta libera per spostare una pagina e il suo contenuto. Una pagina che contiene un oggetto esteso su più pagine non può essere spostata. Rilascia su un bordo di inserimento: l'inserimento orizzontale spinge a destra quella riga contigua, quello verticale spinge in basso quella colonna contigua. I trascinamenti brevi mantengono la posizione originale. Lo spazio lasciato all'origine si chiude all'interno della sua riga o colonna contigua; gli spazi esistenti e i fogli non coinvolti restano al loro posto. L'inserimento viene rifiutato anche se dividerebbe un disegno condiviso. Il foglio di destinazione compare come un contorno tratteggiato vuoto, i fogli spostati mostrano in anteprima la loro nuova posizione e una miniatura mobile della pagina segue il puntatore. Tieni premuto Ctrl e inizia su carta vuota nell'area di disegno, non nell'elenco di sola lettura Pagine. La disposizione proposta viene mostrata in anteprima prima del rilascio; Esc o il clic destro annulla.

![Contorno di destinazione di una pagina durante un trascinamento con Ctrl](/manual/images/reorder-pages.png)

![Selezione delle pagine con Ctrl e numerazione temporanea](/manual/images/print-page-selection.png)

Le nuove schede di stampa adattano e centrano la vista su tutti i fogli. Tornare a una scheda ne ripristina la vista. Le impostazioni degli strumenti si aprono in alto a sinistra accanto agli strumenti. Aggancia alla griglia allinea anche i centri dei disegni ai centri delle pagine e mostra le guide di allineamento; Alt ignora l'aggancio. Alt+clic destro capovolge da sinistra a destra il posizionamento cliccato lungo i suoi assi locali; aggiungi Ctrl per capovolgerlo dall'alto in basso.

La rotellina sposta la vista in verticale; lo scorrimento orizzontale del trackpad la sposta in orizzontale. Ctrl/⌘+rotellina ingrandisce attorno al puntatore, e Spazio+trascinamento sposta la vista. L'icona **Adatta** (un rettangolo dentro quattro angoli di inquadratura) sotto Ripeti mostra tutti i fogli. Senza disegno, Adatta o Ctrl/⌘+Maiusc+F ripristina la vista predefinita centrata sulla pagina. Annulla e Ripeti usano gli stessi pulsanti a freccia di Modello, sotto un separatore. L'aggancio degli spostamenti si può disattivare sotto l'area di disegno; Alt lo ignora temporaneamente. Dimensioni di stampa, quote ed etichette dei riferimenti di misura usano le unità del layout, anche quando Modello usa unità diverse. Il testo libero non cambia.

## Anteprima ed esportazione

1. Attiva la scheda di stampa e premi **Esporta** nell'intestazione.
2. Scegli **PDF**, **SVG**, **PNG (300 DPI)** o **DXF (livelli di taglio)**.
3. Controlla l'anteprima generata, non modificabile. Usa Pagina precedente/successiva e Zoom dell'anteprima.
4. Premi **Esporta** per scaricare il file generato. L'applicazione desktop chiede invece dove salvarlo, partendo dal punto in cui il progetto è stato esportato l'ultima volta; consulta [Applicazione desktop](#files/desktop-application).

Il PDF contiene tutti i fogli come pagine vettoriali, con le immagini incorporate. SVG e PNG producono un file per un foglio; più fogli vengono raccolti come file numerati in uno ZIP. Le pagine procedono da sinistra a destra, poi dall'alto in basso, comprese le pagine vuote aggiunte di proposito. L'SVG include le dimensioni fisiche in millimetri e un font di stampa incorporato; il PNG include i metadati di risoluzione a 300 DPI.

![Anteprima del PDF generato con scelta del formato e navigazione tra le pagine](/manual/images/print-preview.png)

Stampa il PDF a **Dimensioni effettive / 100%** e disattiva «Adatta alla pagina». Verifica con un righello un riferimento di misura stampato prima di tagliare il materiale. Lo zoom dell'anteprima del browser non cambia le dimensioni esportate. Una carta molto grande può superare i limiti di memoria per l'immagine raster; scegli PDF o SVG se la generazione del PNG lo segnala.

L'esportazione e l'anteprima del PDF funzionano offline una volta completata la memorizzazione nella cache. Consulta [File, recupero e uso offline](#files).

### DXF per i software di taglio

DXF scarica un unico disegno continuo a grandezza reale in millimetri, suddiviso in livelli colorati che i software di taglio possono assegnare a operazioni diverse. Spunta accanto al formato i livelli da includere:

- **Contorni di taglio** (livello `CUT`, rosso): contorni dei pezzi e aree di traforo.
- **Fori di cucitura** (livello `STITCH_HOLES`, blu): ogni foro di cucitura con la dimensione e l'angolo stampati. I fori tondi sono cerchi; i fori francesi, giapponesi e piatti sono contorni chiusi.
- **Segni** (livello `MARKINGS`, verde): contorni delle aree di scarnitura e incollaggio, e contorni tratteggiati o punteggiati come le linee di piega, per la cordonatura o l'incisione.

![Esportazione DXF con i livelli di taglio, dei fori di cucitura e dei segni](/manual/images/print-dxf-layers.png)

Il file elenca prima i segni, poi i fori di cucitura, poi i contorni di taglio; all'interno di ogni livello, i contorni racchiusi come i trafori vengono prima del contorno che li circonda. Un software che segue l'ordine del file completa quindi le lavorazioni interne prima di liberare un pezzo. Tutti i file di un layout condividono la stessa origine qualunque livello spunti, così i file separati di fori e di taglio restano allineati. Le entità prendono il colore del loro livello, quindi ricolorare un livello nel software di taglio ne ricolora il contenuto. Se un tratto di cucitura non può essere calcolato, la finestra di dialogo indica il pezzo e l'esportazione prosegue senza quel tratto. I contorni completi attraversano i limiti della carta senza essere ritagliati; margini della carta, spaziature sullo schermo e segni di montaggio vengono omessi. Posizionamento, rotazione, specchiatura e copie ripetute vengono conservati. Testo, immagini, quote, indicatori e motivi di riempimento vengono omessi. L'anteprima mostra ogni livello nel suo colore su sfondo bianco. Se i livelli scelti non contengono nulla, la finestra di dialogo lo indica ed Esporta resta disattivato.

Le curve vengono esportate come segmenti rettilinei molto ravvicinati. I contorni chiusi, comprese le curve chiuse e gli archi a cerchio completo, restano chiusi; i tracciati aperti restano aperti. Contorni o layout eccessivamente complessi segnalano un errore di esportazione invece di ridurre la precisione. Importa in millimetri se il tuo software di taglio non rileva le unità. Verifica una dimensione nota dopo l'importazione. Disponi i pezzi e configura compensazione del taglio, ordine di taglio e impostazioni della macchina nel tuo software di taglio. L'esportazione DXF non annida i pezzi né rimuove le copie sovrapposte.
