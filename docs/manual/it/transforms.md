# Trasformazioni e strumenti di contorno

1. Seleziona uno o più oggetti idonei nell'area di disegno o in Oggetti del modello. Le operazioni di modifica restano disattivate finché non esiste una selezione iniziale.
2. Scegli Sposta (G), Ruota (E) o Ridimensiona (S).
3. Trascina il manipolatore o premi Tab per inserire valori numerici.
4. Applica con Invio, il clic destro o Applica. Esc annulla l'anteprima.

## Assi e perno
Sposta e Ridimensiona supportano i vincoli sugli assi X/Y. Per un singolo oggetto, scegli gli assi Locale o Globale. La riga di icone **Perno** offre **Riquadro di delimitazione** (il centro dei limiti combinati), **Mediana** (la media dei centri degli oggetti, con lo stesso peso) e **Personalizzato**. I perni automatici seguono la selezione dell'anteprima in corso. Fai clic su Personalizzato o premi V, poi fai clic per posizionare un perno personalizzato; facendo di nuovo clic su Personalizzato o premendo V lo riposizioni. Passa il puntatore sulle icone per vederne i nomi. Esc annulla il posizionamento e ripristina la modalità di perno precedente. I perni personalizzati restano fissi anche se la selezione cambia. Scegli Riquadro di delimitazione o Mediana per tornare al posizionamento automatico. Cambiare il perno conserva la geometria in sospeso. Le nuove sessioni dello strumento iniziano con Riquadro di delimitazione. Alt ignora l'aggancio del perno.

## Rotazione
Il trascinamento ruota a passi di 1°. Ctrl usa 10°, Maiusc 5°, e Alt consente la rotazione libera. Gli angoli numerici permettono un inserimento esatto.

## Ridimensiona
Trascina per un ridimensionamento proporzionale, usa una maniglia d'asse per ridimensionare in una sola direzione oppure inserisci fattori X/Y indipendenti. Un fattore di 1 conserva quella dimensione. Questo allunga anche i disegni SVG importati: usa X con Y impostato a 1 per cambiare solo la larghezza, o Y con X impostato a 1 per cambiare solo l'altezza. La casella delle proporzioni in Proprietà controlla separatamente i campi Larghezza e Altezza.

Le trasformazioni restano anteprime finché non vengono applicate. Gli strumenti si aprono con le destinazioni iniziali confermate. Fai clic sul pulsante **Seleziona oggetti** per scegliere di nuovo le destinazioni, poi su **Conferma selezione**. Durante la scelta, manipolatori, posizionamento del perno e Applica sono disattivati; l'anteprima resta visibile. Nell'area di disegno, un semplice clic seleziona solo quell'oggetto e Maiusc+clic lo aggiunge o lo rimuove. Durante la scelta di più destinazioni compare un promemoria sotto Conferma selezione. I pannelli degli oggetti mantengono gli intervalli con Maiusc+clic e la selezione singola con Ctrl/⌘+clic. Rimuovere una destinazione scarta le sue modifiche non applicate mantenendo quelle in sospeso delle altre destinazioni. Gli oggetti appena selezionati usano le impostazioni di trasformazione correnti; Angoli e Taglia partono senza modifiche sugli oggetti appena selezionati. Annulla ripristina la selezione precedente all'apertura dello strumento. Applica o annulla prima di modificare le Proprietà.

## Offset

Seleziona uno o più contorni e premi **O**, oppure trova **Offset** con Cerca (**F**). Inserisci una distanza con segno o trascina il contorno di anteprima per impostarla. Trascinare un'anteprima aggiorna l'offset di tutti gli oggetti selezionati della stessa distanza; al rilascio l'anteprima resta per la verifica. Scegli angoli **Vivi** o **Arrotondati**; Vivi è il valore predefinito. Applica, Invio o il clic destro crea copie di contorno separate e senza riempimento in un solo passo di annullamento. Esc o Annulla scarta l'anteprima. Gli oggetti originali e le loro cuciture restano invariati; i nuovi offset risultano selezionati dopo l'applicazione.

Le distanze positive allargano i contorni chiusi e quelle negative li restringono. Su una linea o un tracciato aperto, un valore positivo colloca l'offset a sinistra procedendo dall'inizio alla fine; uno negativo lo colloca a destra. Le distanze usano le unità scelte. Sono supportati linee, tracciati, curve, rettangoli, cerchi, ellissi e archi. L'anteprima deve restare un contorno valido. Se la distanza produce un risultato collassato o sovrapposto, riducila o cambia lo stile degli angoli prima di applicare.

Offset non è disponibile quando la selezione contiene testo, immagini, indicatori, oggetti nascosti o bloccati, o guide composte solo da cucitura. Se un offset verso l'interno collassa o un altro contorno selezionato non può essere sfalsato, il pannello indica l'oggetto che non riesce e Applica resta disattivato. Cambia la distanza o lo stile degli angoli per continuare.

Alt+rotellina o i tasti freccia nel campo della distanza saltano lo zero passando tra valori positivi e negativi. Uno zero digitato resta non valido.

Il trascinamento segue Aggancia alla griglia e Aggancia agli oggetti quando sono attivi. Tieni premuto Alt durante il trascinamento per ignorare l'aggancio.

![Anteprima di un offset verso l'interno e impostazioni della distanza](/manual/images/offset.png)

![Anteprima del ridimensionamento con fattori di scala numerici e comandi del perno](/manual/images/transforms.png)

![Disegno SVG ridimensionato in modo indipendente lungo X e Y](/manual/images/svg-resize.png)

## Raggi dei singoli angoli

Seleziona rettangoli o poligoni chiusi a lati rettilinei, poi scegli Angoli (B) accanto a Sposta, Ruota e Ridimensiona. Trascina i punti verso l'interno per arrotondare un angolo. Trascina verso l'esterno per ridurre il raggio a zero, poi continua verso l'esterno per creare uno smusso rettilineo. Trascina verso l'interno per invertire la transizione. Fai clic su un punto per scegliere Raccordo o Smusso e inserire un raggio o una distanza esatti. La distanza dello smusso misura distanze uguali lungo i due bordi adiacenti. Cambiare stile conserva gli estremi del taglio. I comandi Stile di tutti gli angoli e Tutti gli angoli sono disponibili appena si apre Angoli e agiscono su ogni oggetto selezionato. Con stili misti, scegli Raccordo o Smusso prima di inserire una misura. Fare clic su un punto aggiunge i comandi del singolo angolo sotto quelli generali. I raggi degli angoli mostrati seguono le unità scelte; la geometria salvata mantiene la precisione completa. I valori usano lunghezze locali. In modalità millimetri, i passi predefiniti sono 1 mm, 5 mm con Maiusc e 10 mm con Ctrl (Ctrl ha la precedenza).

Alt applica il trattamento e la misura correnti a tutti gli angoli della forma interessata e si combina con Maiusc o Ctrl. Regola più angoli nella stessa anteprima; Invio, il clic destro o Applica conferma tutto in un solo passo di annullamento. Esc o Annulla scarta l'anteprima. Le misure degli angoli si fermano alle lunghezze dei bordi disponibili. Ctrl mostra le quote al di fuori di questo strumento. Tracciati aperti e curve non hanno punti di raggio.

![Distanza dello smusso e comandi degli angoli](/manual/images/corner-chamfer.png)

![Raggio di un singolo angolo, punti degli angoli, quote dei bordi e modifica numerica esatta](/manual/images/corner-radii.png)

Le impostazioni degli strumenti compaiono accanto alla barra laterale. Scorri all'interno dei pannelli lunghi per raggiungere gli altri comandi.

## Taglia

Taglia modifica solo gli oggetti selezionati; i contorni visibili non selezionati forniscono comunque i limiti di intersezione. Scegli l'icona delle forbici per attivare Taglia, oppure premi **K** con il focus sull'area di disegno. Se serve, scegli le destinazioni con Seleziona oggetti. L'icona resta evidenziata finché Taglia è attivo; Esc toglie l'evidenziazione. Passa il puntatore su un contorno per evidenziare la parte da rimuovere con un tratto rosa spesso e un alone a contrasto. Fai clic per vedere l'anteprima della rimozione di quella parte tra angoli o intersezioni. Esegui più tagli, poi usa Applica, Invio o il clic destro per salvarli in un solo passo di annullamento. Annulla o Esc scarta tutti i tagli ed esce da Taglia. Si possono tagliare anche curve, cerchi, ellissi, archi e angoli arrotondati. I tagli si fermano alle intersezioni, alle estremità aperte o agli angoli vivi; anche i punti di ancoraggio delle Curve e delle Curve con punti di controllo fermano i tagli, compresi quelli morbidi. Per gli altri contorni, le giunzioni morbide e le chiusure dei contorni chiusi non fermano un taglio. Facendo clic su un cerchio o un'ellisse isolati li si rimuove interamente. Taglia passa a Seleziona; Applica e Annulla lasciano attivo Seleziona. Le curve mantenute restano modificabili; le curve interpolate diventano curve con punti di controllo dopo il taglio. Per spostare, ruotare, ridimensionare, specchiare, separare o copiare queste parti invece di rimuoverle, usa [Seleziona segmenti](#selection/select-segments).

![Parte curva evidenziata per il taglio tra due intersezioni](/manual/images/trim.png)

## Specchia

Seleziona gli oggetti e scegli Specchia (M), accanto a Ridimensiona. Fai clic su una linea d'asse X, Y, +45° o −45° nell'area di disegno per riflettere la selezione rispetto a essa passando per il perno. Il passaggio del puntatore evidenzia gli assi e i bordi rettilinei selezionabili. L'attivazione non modifica la geometria finché non fai clic su un riferimento. Il riquadro mantiene il menu a discesa degli assi Locale/Globale. X riflette rispetto all'asse X, invertendo Y. Usa gli assi Globale/Locale e il selettore del Perno come nelle altre trasformazioni.

Fai clic su un segmento rettilineo di un contorno per usarne la retta di appoggio infinita. Gli oggetti selezionati possono fornire il bordo di riferimento. Le curve non possono fornire un asse. Applica, Invio o il clic destro sostituisce la selezione in un solo passo di annullamento; Annulla o Esc scarta l'anteprima.

## Allinea e distribuisci

Seleziona due o più oggetti e premi **L**, oppure scegli **Allinea e distribuisci** con Cerca (**F**). Aggiungilo ai preferiti per accedervi con un clic. **Rispetto a** stabilisce a cosa si allineano gli oggetti: i limiti della **Selezione** (il valore predefinito), oppure un oggetto di riferimento che resta fermo: **Primo selezionato**, **Ultimo selezionato**, **Il più grande** o **Il più piccolo**.

Il pannello ha una colonna **Orizzontale** e una **Verticale**. Scegli al massimo un pulsante in ciascuna per combinarle, per esempio centrando orizzontalmente mentre uguagli gli spazi verticali. Un altro pulsante della stessa colonna sostituisce quella scelta; il pulsante selezionato la annulla.

- **Allinea** allinea i bordi sinistri, i centri o i bordi destri, oppure i bordi superiori, i centri o i bordi inferiori.
- **Distribuisci i centri** distanzia uniformemente i centri degli oggetti. **Uguaglia gli spazi** rende uguali gli spazi tra gli oggetti. Entrambi richiedono tre o più oggetti e lasciano al loro posto i due oggetti più esterni. Gli spazi uguali mantengono fissi gli oggetti che arrivano più lontano e non sono disponibili quando gli oggetti sono troppo larghi per stare affiancati tra di essi.
- **Spazi** sceglie come **Uguaglia gli spazi** distanzia gli oggetti. **Uguale** ripartisce lo spazio esistente tra gli oggetti esterni. **Esatto** colloca gli oggetti a uno **Spazio** fisso l'uno dall'altro, nel loro ordine lungo l'asse; zero li mette a contatto. L'oggetto di riferimento resta fermo oppure, rispetto alla selezione, l'oggetto che inizia per primo lungo l'asse. Gli spazi esatti richiedono due o più oggetti e separano anche gli oggetti sovrapposti.

L'anteprima viene sempre calcolata dalle posizioni originali, quindi cambiare una scelta o il riferimento non parte mai da un'anteprima precedente. Le posizioni usano gli assi del mondo e i limiti esterni di ogni oggetto. Applica, Invio nell'area di disegno o il clic destro sposta gli oggetti in un solo passo di annullamento. Annulla o Esc scarta l'anteprima, così come Annulla o Ripeti con il pannello aperto.

Un gruppo selezionato si sposta come un unico oggetto, e le cuciture seguono il loro pezzo. Gli oggetti bloccati o nascosti non possono essere allineati. Usa **Seleziona oggetti** per cambiare le destinazioni; i clic nell'area di disegno non le cambiano mentre il pannello è aperto. Allinea e distribuisci funziona anche nelle schede di stampa; consulta [allineare e distribuire gli oggetti di stampa](#printing/align-and-distribute-print-objects).

![Pannello Allinea e distribuisci con un'anteprima orizzontale e verticale combinata](/manual/images/align-distribute.png)

## Unisci

Unisci è sempre visibile accanto agli altri strumenti di selezione. Seleziona un oggetto compatibile per iniziare, poi scegli altri oggetti nell'area di disegno o in Oggetti del modello. Unisci fonde contorni chiusi, comprese forme arrotondate, cerchi, ellissi e curve chiuse. I risultati possono contenere fori e pezzi separati all'interno di un unico oggetto composto. Un'unione che mescola contorni di taglio DXF e livelli di riempimento SVG solo visivi richiede che il risultato sia un unico pezzo connesso. Per i tracciati rettilinei aperti, l'intera selezione deve formare un unico tracciato senza diramazioni con estremi corrispondenti. Non sono supportati testo, selezioni miste di contorni aperti e chiusi, contorni che si autointersecano, oggetti bloccati o nascosti e oggetti con cuciture o trasferimenti di cucitura attivi.

Scegli Unisci o premi **J** con il focus sull'area di disegno in modalità Seleziona per aprirne i selettori. Scegli altri oggetti per vedere l'anteprima del risultato, poi usa Applica, Invio nell'area di disegno o il clic destro per salvare un solo passo di annullamento. Annulla o Esc ripristina gli oggetti originali. L'oggetto selezionato più in basso è la destinazione iniziale; il risultato mantiene il nome e l'aspetto della destinazione. I risultati dei contorni chiusi sono tracciati composti con punti di ancoraggio e maniglie delle curve modificabili; i tracciati rettilinei aperti restano polilinee.

Unisci può anche collegare due o più oggetti Curva e Curva con punti di controllo agli estremi corrispondenti. Seleziona solo curve che formano un'unica catena aperta senza diramazioni. Il risultato è una Curva con punti di controllo che conserva i segmenti esistenti e gli eventuali angoli nei punti di giunzione; non li ammorbidisce. Le curve possono essere invertite automaticamente. Le intersezioni interne non sono collegamenti. Nell'unione di tracciati aperti non sono supportati anelli chiusi, diramazioni e curve mescolate a oggetti rettilinei. Curve chiuse, cerchi, ellissi e archi a cerchio completo possono invece partecipare alla fusione di contorni chiusi.

![Curve collegate nell'anteprima di Unisci, con solo Unisci evidenziato e i comandi Applica/Annulla](/manual/images/merge.png)

## Sottrai, Interseca ed Escludi

Questi strumenti compaiono accanto a Unisci e agiscono su contorni chiusi. Supportano curve, angoli arrotondati, fori e pezzi non connessi. Tracciati aperti e contorni che si autointersecano non possono partecipare. Rimuovi le cuciture e i trasferimenti di cucitura attivi prima di usare un oggetto di origine.

- **Sottrai** rimuove tutti gli altri oggetti selezionati dall'oggetto selezionato più in basso nell'ordine di disegno.
- **Interseca** mantiene l'area comune a tutti gli operandi.
- **Escludi** mantiene le aree coperte da un numero dispari di operandi (o esclusivo).

Con un solo oggetto selezionato, scegli Sottrai, poi usa **Seleziona gli oggetti da sottrarre** per scegliere gli oggetti di taglio facendo clic sui loro contorni o sul loro interno nell'area di disegno, oppure sui loro nomi nel pannello degli oggetti. Gli oggetti di taglio compaiono in rosso in Oggetti del modello. I pulsanti di selezione mostrano dei conteggi; usa l'area di disegno o il pannello degli oggetti a destra per cambiare gli oggetti selezionati. Fai di nuovo clic su un oggetto di taglio scelto mentre il suo selettore è attivo per escluderlo. **Seleziona destinazione** ti permette di scegliere un'altra base; la base precedente diventa un altro operando. Il selettore attivo usa uno sfondo e un bordo d'accento. Unisci, Sottrai, Interseca ed Escludi mostrano il promemoria Maiusc+clic mentre il loro selettore di più oggetti è attivo; è nascosto durante la scelta della singola Destinazione. Anche i clic normali alternano gli operandi booleani. Fai di nuovo clic sul pulsante per smettere di scegliere. L'anteprima resta visibile e Applica resta disponibile finché gli operandi correnti sono validi. Scegliere una destinazione attiva il selettore degli altri oggetti. Scegliere altri oggetti mantiene visibile l'anteprima in tempo reale. Gli stessi selettori sono disponibili per Unisci (compresi i tracciati aperti), Interseca ed Escludi.

Controlla l'anteprima prima di usare Applica, Invio o il clic destro. Un risultato vuoto valido viene indicato esplicitamente: applicarlo rimuove tutti gli oggetti di partenza. Gli errori disattivano Applica. Annulla o Esc ripristina gli oggetti originali e la selezione. L'applicazione consuma gli operandi e crea un solo passo di annullamento; Annulla e Ripeti ripristinano l'operazione completa.

Tab e Maiusc+Tab passano da un comando all'altro. Invio o Spazio attiva il pulsante con il focus, compresi i pulsanti di selezione; Invio nell'area di disegno o il clic destro applica un'anteprima valida. Esc annulla dall'area di disegno, dalle opzioni o dal pannello degli oggetti. Applica e Annulla riportano il focus all'area di disegno. Non vengono aggiunte nuove scorciatoie globali; Unisci mantiene J.

I risultati restano modificabili: trascina i punti di ancoraggio e le maniglie dei loro contorni, usa le trasformazioni, Taglia, Offset, oppure collega una cucitura a un singolo contorno. Contorni separati non formano mai un tratto di cucitura continuo. I progetti salvati e le esportazioni di stampa conservano i fori.

![Anteprima di Sottrai con un oggetto di taglio rosso e i comandi degli operandi](/manual/images/boolean-subtract.png)

Taglia richiede che ogni destinazione sia un contorno compatibile; testo, indicatori e quote non possono essere destinazioni. Linea di cucitura è disattivata quando è selezionato solo testo e resta disponibile per i contorni compatibili in una selezione mista. Le selezioni bloccate mantengono disattivati questi strumenti.

In modalità pollici, i passi di distanza di guide e angoli sono di 1/16 di pollice normalmente, 1/4 di pollice con Maiusc e 1 pollice con Ctrl. Consulta [Quote e aggancio](#measurements) per l'inserimento delle frazioni. I passi di rotazione restano in gradi.


## Copia lungo un tracciato

Seleziona un oggetto e scegli **Copia lungo un tracciato**. Usa **Seleziona origine** e **Seleziona tracciato** per scegliere gli oggetti nell'area di disegno o in Oggetti del modello. Il tracciato può essere un tracciato aperto o un singolo contorno chiuso. Il suo inizio e la sua direzione memorizzati determinano il posizionamento; posiziona l'origine rispetto a quell'inizio prima di usare lo strumento.

Scegli **Spaziatura** per distanze fisse o **Numero** per una quantità di nuove copie. Il numero esclude l'originale e accetta interi da 1 a 1000; la spaziatura deve essere di almeno 0.01 mm. I tasti freccia e Alt+rotellina rispettano questi limiti. I tracciati aperti includono l'estremo finale in modalità Numero; i contorni chiusi distribuiscono le copie lungo l'anello senza duplicare il punto di chiusura. **Ruota con il tracciato** ruota ogni copia attorno al proprio centro man mano che il tracciato curva. I centri delle copie restano nelle stesse posizioni con l'opzione attiva o disattiva; lo scostamento dell'origine dall'inizio del tracciato viene mantenuto. Disattivala per mantenere l'orientamento originale.

Controlla l'anteprima e scegli **Applica**, premi Invio nell'area di disegno o fai clic destro. Esc o **Annulla** scarta l'anteprima. Applica crea un solo passo di annullamento e conserva l'origine e il tracciato. Sono supportate fino a 1000 copie. Le copie mantengono lo stile dell'origine e le cuciture associate.

![Anteprima e impostazioni di Copia lungo un tracciato](/manual/images/copy-along-path.png)

## Serie rettangolare

Scegli **Serie rettangolare** nella ricerca degli strumenti (**F**). Sposta il puntatore per vedere l'anteprima della prima direzione,
poi fai clic per confermare l'**estremo 1**. X/Y vincolano quella direzione. La serie inizia con otto elementi
e una riga. I conteggi includono l'originale.

**Estensione** misura dall'originale all'ultimo elemento; **Spaziatura** misura tra punti corrispondenti
di elementi adiacenti. Cambiare Numero conserva l'estensione o la spaziatura scelta; cambiare modalità
conserva la disposizione. Usa **Seleziona l'estremo 1** per riposizionarlo.

Per una seconda direzione, scegli **Seleziona l'estremo 2**, sposta il puntatore e fai clic. Questo attiva una
seconda ripetizione. La direzione predefinita è perpendicolare; scegliere un altro estremo consente griglie inclinate.
Modifica **Distanza 2** e **Righe** per valori esatti. Esc durante il riposizionamento ripristina la serie confermata.

![Comandi e anteprima della serie rettangolare](/manual/images/rectangular-array.png)

## Serie polare

Scegli **Serie polare**, poi passa il puntatore per vedere l'anteprima delle copie attorno a un **punto centrale** candidato agganciato.
Fai clic per confermare il centro. Lo schema iniziale contiene otto elementi su 360°. Spostare il puntatore
in seguito lascia stabile la serie. **Seleziona il punto centrale** o **V** riapre il posizionamento; Esc ripristina
il centro precedente.

**Totale** divide Gradi per Numero, anche per ampiezze parziali. Per esempio, 180° con quattro elementi li colloca
a 0°, 45°, 90° e 135°. **Spaziatura** imposta l'angolo tra gli elementi. Cambiare modalità conserva la
disposizione. Gli angoli positivi procedono in senso orario nell'area di disegno; quelli negativi invertono il senso.
**Ruota le copie** stabilisce se il loro orientamento ruota con la loro posizione. Viene creato un solo anello.

![Comandi e anteprima della serie polare](/manual/images/radial-array.png)

In entrambi gli strumenti, **Maiusc+rotellina sull'area di disegno** cambia Numero, oppure Righe mentre scegli l'estremo 2.
Alt+rotellina sui campi numerici mantiene la consueta regolazione numerica. Spazio o il trascinamento con il pulsante centrale sposta la vista e
Ctrl/⌘+rotellina ingrandisce. Invio o il clic destro conferma un selettore di punto attivo; un altro Invio o clic destro
durante la verifica, oppure **Applica**, crea copie indipendenti in un solo passo di annullamento. **Annulla** scarta la sessione.
Il selettore degli oggetti cambia le origini. Sono consentiti al massimo 1000 nuovi posizionamenti.

Durante il posizionamento dei punti di entrambe le serie, **Maiusc** aggancia la direzione dal centro della selezione a passi di 45°.
**X/Y** vincola un asse (premi di nuovo lo stesso tasto per liberarlo); **Alt** ignora l'aggancio agli oggetti e alla griglia
mantenendo quei vincoli di direzione. I cambi dei modificatori aggiornano l'anteprima senza muovere il mouse.
L'Aiuto dello strumento elenca le scorciatoie della fase in corso.

Invio su un pulsante con il focus attiva quel pulsante, compresi **Annulla** e i comandi di selezione del punto.
Invio in un campo numerico conferma un punto in sospeso o applica la serie verificata.
