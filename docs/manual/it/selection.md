# Selezione e modifica delle curve

Fai clic su un bordo per selezionare solo quell'oggetto, anche se fa già parte di una selezione multipla, oppure trascina su un'area vuota per selezionare i contorni completamente racchiusi. Maiusc+clic alterna la selezione; Maiusc+trascinamento aggiunge. Ctrl+clic considera anche l'interno delle forme; Ctrl+trascinamento include i contorni attraversati. Ctrl/⌘+A seleziona tutto.

## Seleziona segmenti

Seleziona segmenti sceglie parti di contorni invece di oggetti interi. Premi **2**, premi **V** o **Maiusc+V** con Seleziona attivo, oppure tieni premuto il pulsante Seleziona e scegli **Seleziona segmenti**; premi **1** per tornare a Seleziona oggetti. Un segmento è la parte di un contorno compresa tra incroci con altri contorni visibili, angoli vivi, estremità aperte e punti di ancoraggio delle curve, cioè le stesse parti che [Taglia](#transforms/trim) rimuove. Passando il puntatore si evidenzia il segmento sottostante.

Fai clic su un segmento per selezionarlo; Maiusc+clic aggiunge o rimuove segmenti. Trascina su un'area vuota per selezionare i segmenti completamente racchiusi; Ctrl+trascinamento seleziona anche i segmenti che attraversano il riquadro, e Maiusc+trascinamento aggiunge alla selezione. Ctrl/⌘+A seleziona tutti i segmenti degli oggetti visibili e sbloccati. Gli oggetti nascosti e bloccati vengono ignorati. Esc svuota la selezione; premilo di nuovo per tornare a Seleziona oggetti.

Come per gli oggetti, il trascinamento non sposta i segmenti. Premi **G** per spostare, **E** per ruotare, **S** per ridimensionare o **M** per specchiare i segmenti selezionati con il consueto pannello di trasformazione, manipolatore e perno. La trasformazione stacca i segmenti dalle loro forme: ogni forma viene divisa alle estremità dei segmenti, e i segmenti diventano oggetti separati nello stesso gruppo. Angoli non è disponibile per i segmenti. Alt+clic su un contorno inserisce un punto di ancoraggio, che divide il segmento in quel punto. Canc o Backspace rimuove i segmenti selezionati dalle loro forme. **Separa** (Ctrl/⌘+Maiusc+D) li trasforma in oggetti separati senza spostarli. **Duplica** (Ctrl/⌘+D) aggiunge copie sfalsate e Ctrl/⌘+C li copia per incollarli; le forme originali restano intere. Ogni operazione è un passo di annullamento e lascia attivo Seleziona segmenti con i segmenti risultanti selezionati. Durante la trasformazione dei segmenti, gli altri strumenti restano non disponibili finché non applichi o annulli; passare tra Sposta, Ruota, Ridimensiona e Specchia riparte dai segmenti originali, ed Esc torna a essi.

Tieni premuto Ctrl per mostrare la lunghezza dei segmenti. Quando un segmento copre un intero bordo rettilineo, fai clic sulla sua lunghezza per modificare quel bordo come nella selezione degli oggetti.

![Segmenti selezionati con le loro lunghezze e le azioni sui segmenti](/manual/images/segment-selection.png)

## Modifica punti di ancoraggio e curve

Alt+clic su un bordo che non sia testo inserisce un punto di ancoraggio dove possibile. Seleziona un solo tracciato per trascinarne i punti di ancoraggio. Puoi tenere premuto Alt mentre fai clic o trascini i punti di ancoraggio e le maniglie delle curve visibili. Sulle curve con punti di controllo, trascina le maniglie per modellare la curva; il doppio clic su un punto di ancoraggio lo alterna tra vivo e morbido. I pulsanti Vivo e Morbido sono disponibili anche in Coordinate dei vertici.

Tieni premuto Maiusc mentre trascini un punto di ancoraggio per vincolarne lo spostamento a passi di 45° dalla posizione originale, lungo gli assi dell'area di disegno, anche per gli oggetti ruotati. Premi o rilascia Maiusc durante il trascinamento per cambiare subito il vincolo. L'aggancio alla griglia o agli oggetti si applica solo se mantiene quella direzione; Alt lo ignora mantenendo il vincolo di angolo. Le maniglie di controllo delle curve mantengono il loro comportamento consueto. La barra di stato in basso a sinistra mostra lo spostamento X/Y con segno rispetto alla posizione originale del punto di ancoraggio nelle unità scelte, aggancio e vincoli compresi. Esc annulla la modifica.

![Spostamento di un punto di ancoraggio vincolato con Maiusc](/manual/images/vertex-snap.png)

Canc o Backspace elimina la selezione quando l'area di disegno o una riga di oggetto ha il focus. Maiusc+clic sulle righe degli oggetti seleziona un intervallo continuo, oppure Ctrl/⌘+clic seleziona o deseleziona singole righe da eliminare. Durante la rinomina di un oggetto, questi tasti modificano il suo nome. Ctrl/⌘+D duplica la selezione. Consulta [trasformazioni](#transforms) per spostare, ruotare o ridimensionare.

I tracciati di cucitura convertiti si possono selezionare in modalità Seleziona per modificarne la geometria. Alt+clic inserisce un punto di ancoraggio; trascina i punti di ancoraggio o le maniglie delle curve per rimodellare la linea. La cucitura segue queste modifiche e resta continua sui punti di ancoraggio inseriti. Apri **Linea di cucitura** per cambiare le impostazioni della cucitura.

Fai doppio clic su un punto di ancoraggio di una polilinea per renderlo morbido con maniglie; fai di nuovo doppio clic per renderlo vivo. Tieni premuto Alt mentre trascini una maniglia di curva per spostarla in modo indipendente. Trascinando senza Alt le due maniglie tornano simmetriche.

I rettangoli selezionati mostrano quattro punti di ancoraggio agli angoli. Trascinarne uno liberamente converte il rettangolo in un poligono chiuso; il doppio clic rende morbido quell'angolo. Gli altri angoli arrotondati mantengono il loro arrotondamento. Un semplice clic lascia il rettangolo invariato.

## Duplica, copia e incolla

Ctrl/⌘+D duplica la selezione. Ctrl/⌘+C copia gli oggetti selezionati negli appunti di sistema; Ctrl/⌘+V li incolla, cuciture comprese. In Modello, entrambi i comandi funzionano anche dopo che il puntatore ha lasciato l'area di disegno, usando la sua ultima posizione nell'area di disegno. Porta il puntatore nella posizione desiderata dell'area di disegno prima di incollare per collocarvi le copie. Nelle schede di stampa, tieni il puntatore all'interno dell'area di disegno per entrambi i comandi. Ogni oggetto mantiene lo scostamento che aveva dal cursore al momento della copia. L'incolla funziona tra schede e sessioni e crea un solo passo di annullamento. Completa le modifiche in corso prima di copiare o incollare. Durante la digitazione in un campo, copia e incolla agiscono sul suo testo.

## Copia l'aspetto

Fai clic destro su un oggetto nel pannello Oggetti del modello per **Duplica**, **Copia stile**, **Incolla stile** e **Rinomina**. Il clic destro su una riga selezionata mantiene la selezione multipla; altrimenti seleziona quella riga. Duplica e Incolla stile agiscono sulla selezione, mentre Copia stile e Rinomina usano l'oggetto cliccato.

Copia stile copia negli appunti di sistema il colore di riempimento, la sua opacità e il tipo di riempimento, oltre a colore, opacità e stile del contorno. Ctrl/⌘+V sull'area di disegno o su una riga di oggetto, oppure Incolla stile nel menu, lo applica in un solo passo di annullamento agli oggetti selezionati che hanno un'area riempibile. I tracciati aperti e il testo vengono ignorati. Lo stile predefinito copia il colore del tema attuale e un'opacità del 5%, senza l'evidenziazione della selezione. Incolla stile compare solo dopo che Copia stile ha memorizzato uno stile in questo editor. L'incolla dal menu usa quella copia memorizzata senza permesso di lettura degli appunti. Se la scrittura negli appunti di sistema è bloccata, la copia e Ctrl/⌘+V funzionano comunque all'interno di questo editor. Copiare di nuovo degli oggetti ripristina il normale incolla degli oggetti.

![Menu contestuale di un oggetto](/manual/images/object-context-menu.png)

## Nascondi e blocca gli oggetti

Usa i pulsanti a forma di occhio e di lucchetto a destra di ogni riga di oggetto per nasconderlo o mostrarlo, bloccarlo o sbloccarlo senza selezionarlo prima. Un lucchetto grigio pieno indica un oggetto o un gruppo bloccato localmente; un lucchetto aperto è disegnato solo come contorno. Agire su un altro oggetto conserva la selezione. Questi pulsanti sono disattivati durante i disegni non terminati, le modifiche delle proprietà e le anteprime degli strumenti di modifica; applica o annulla la modifica per riattivarli. Gli oggetti nascosti restano nel pannello ma scompaiono dall'area di disegno, dall'aggancio e dall'adattamento della vista. Per trovarne uno, passa il puntatore sulla sua riga o su quella di un gruppo che lo contiene; un contorno tratteggiato mostra dove si trova nell'area di disegno. Nascondere mantiene la selezione. Quando la riga cliccata fa parte di una selezione di più oggetti o gruppi, il suo nuovo stato si applica a tutti gli elementi selezionati, così un solo clic li nasconde, li mostra, li blocca o li sblocca tutti. Alt+clic su un occhio mostra solo la selezione (o solo la riga cliccata se non è selezionata) e nasconde tutto il resto, mostrando se serve i gruppi padre nascosti. Un nuovo Alt+clic su quell'occhio, mentre tutto il resto è ancora nascosto, mostra di nuovo tutti gli oggetti. Quando un oggetto selezionato è bloccato, tutti gli strumenti di modifica (Sposta, Ruota, Ridimensiona, Specchia, Angoli, Unisci, Taglia e Linea di cucitura) sono disattivati. Gli oggetti bloccati si possono selezionare, copiare e duplicare, ma non modificare né eliminare finché non vengono sbloccati. I duplicati nascono sbloccati. La visibilità si può cambiare anche da bloccati. Entrambi gli stati vengono salvati con il progetto e i loro cambiamenti si possono annullare e ripetere.

![Comandi di visibilità e blocco degli oggetti](/manual/images/object-states.png)

## Gruppi di oggetti

Il pannello Oggetti del modello elenca per primo l'oggetto più in primo piano. Il pulsante cartella con il più (**Nuovo gruppo**) crea un gruppo che contiene tutti gli oggetti e i gruppi selezionati. Se non è selezionato nulla, crea un gruppo vuoto. Anche **Raggruppa selezione** nel menu contestuale o Ctrl/⌘+G raggruppa la selezione. I gruppi possono contenere oggetti e altri gruppi. Fai clic sul nome di un gruppo per selezionarne il contenuto; Ctrl/⌘+clic seleziona o deseleziona il gruppo; Maiusc+clic seleziona un intervallo di righe visibili. I clic nell'area di disegno selezionano comunque singoli oggetti.

I nuovi gruppi si aprono con il nome predefinito selezionato, così digitando lo sostituisci subito. Premi Invio per confermare. Usa la freccia per comprimere o espandere un gruppo. Comprimere un gruppo nasconde solo le sue righe nel pannello. Il doppio clic o F2 rinomina un gruppo, con il nome attuale selezionato per sostituirlo. **Separa gruppo** lascia il contenuto al suo posto. Canc su un gruppo selezionato elimina anche il suo contenuto; un contenuto bloccato impedisce l'eliminazione.

L'occhio e il lucchetto di un gruppo si applicano a tutti i discendenti. Mostrare o sbloccare un gruppo conserva lo stato proprio di ciascun figlio. Le icone dell'occhio e del lucchetto dei figli mostrano sempre il loro stato locale. I comandi dei figli cambiano il loro stato locale anche mentre un antenato li nasconde o li blocca. Uno stato ereditato resta in vigore finché l'antenato non viene mostrato o sbloccato. Gli elementi bloccati si possono comunque riorganizzare nel pannello.

## Riordina e annida gli oggetti

Trascina una riga di oggetto o di gruppo per riordinarla. Un contorno tratteggiato vuoto riserva lo spazio di destinazione mentre le altre righe si spostano. Un'anteprima mobile segue il puntatore e mostra un numero quando sposti più elementi. Per le cartelle, il centro della riga indica l'inserimento al suo interno, anche se è compressa; il contorno è rientrato per mostrare il livello di destinazione. I gruppi espansi mostrano le righe figlie per l'inserimento; i gruppi vuoti offrono un'area di rilascio senza etichetta. Durante il trascinamento compare un'area di rilascio senza etichetta sotto l'elenco scorrevole degli oggetti; rilascia lì per spostare elementi al livello superiore, anche se tutti gli oggetti sono raggruppati. Puoi anche trascinare una riga annidata nel suo margine di rientro sinistro per spostarla al livello superiore. Trascinare una riga selezionata sposta insieme gli elementi selezionati. Esc annulla un trascinamento. Ogni spostamento completato è un passo di annullamento. Spostare un gruppo sposta tutto il suo contenuto; un gruppo non può contenere sé stesso.

![Contorno di destinazione durante il riordino degli oggetti](/manual/images/reorder-objects.png)

Per organizzare da tastiera, dai il focus a una riga e usa Alt+Maiusc+Freccia su/giù per riordinarla, Alt+Maiusc+Freccia destra per spostarla nel gruppo precedente o Alt+Maiusc+Freccia sinistra per portarla fuori, al livello del padre.

![Gruppi di oggetti annidati](/manual/images/object-groups.png)

Passa il puntatore su una riga di oggetto o di cartella per vedere un'anteprima di media grandezza del disegno di origine attuale. L'anteprima è di sola lettura e si chiude quando lasci la riga o inizi a trascinare.

## Modifica i risultati composti

Unisci e gli strumenti booleani possono produrre un unico oggetto composto che contiene un contorno esterno, fori o contorni separati. Trascina i suoi punti di ancoraggio e le maniglie come di consueto; il doppio clic su un punto di ancoraggio lo alterna tra vivo e morbido. I campi numerici dei vertici nell'ispettore restano disponibili per i tipi di tracciato originali.

Alt+clic su un contorno inserisce un punto di ancoraggio. Le cuciture esistenti restano collegate al bordo diviso e ai contorni non modificati, preservando la cucitura di ogni contorno chiuso. Annulla ripristina insieme geometria e cuciture.

Tieni premuto Ctrl per mostrare una quota per ogni bordo cubico; i bordi curvi mostrano la lunghezza del loro arco. Anche Offset (O) accetta oggetti composti. Annulla scarta l'anteprima dell'offset senza modificare l'origine.

![Contorno composto con un bordo curvo, un foro e le quote dei bordi logici](/manual/images/compound-editing.png)
