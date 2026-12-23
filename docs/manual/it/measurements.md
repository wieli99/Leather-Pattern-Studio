# Quote e aggancio

Lo zoom e la scelta delle unità non cambiano mai la dimensione fisica del cartamodello. Usa l'inserimento numerico per dimensioni esatte e l'aggancio per allinearti a elementi esistenti.

## Inserisci dimensioni esatte

Durante la costruzione di una forma, Tab entra nei campi di dimensione disponibili e seleziona il valore attuale, così digitando lo sostituisci. Digita un valore e premi Invio per confermare; Esc torna all'area di disegno. Tab e Maiusc+Tab scorrono i campi di costruzione in avanti e all'indietro, ricominciando dall'inizio o dalla fine senza passare ad altri comandi della pagina. Ogni campo che riceve il focus seleziona il suo valore attuale. Un campo singolo mantiene il focus e seleziona di nuovo il suo valore. I campi di costruzione vuoti tolgono il loro blocco. I valori non validi non vengono confermati. L'altezza dei rettangoli per tre punti e delle ellissi dal centro accetta valori positivi o negativi diversi da zero: il segno sceglie il lato rispetto ai primi due punti. Premi Invio per confermare una delle due direzioni.

![Inserimento di larghezza e altezza esatte durante la costruzione di un rettangolo](/manual/images/construction-dimensions.png)

Tieni premuto Ctrl per mostrare la lunghezza dei bordi selezionati. Fai clic su una quota per modificarla, oppure usa Tab quando i campi sono visibili. I lati di un rettangolo semplice rappresentano la sua larghezza e la sua altezza: se quel valore è [collegato a una variabile](#measurements/reuse-values-with-variables), la sua etichetta mostra la formula con il risultato sotto, e inserire lì `{name}` lo collega. Tab e Maiusc+Tab scorrono le quote. Se un campo è fuori dalla vista, l'area di disegno scorre per mostrarlo mentre i comandi restano al loro posto. Invio applica la modifica; Esc esce dal campo.

![Area di disegno spostata per mostrare un campo di quota fuori schermo](/manual/images/offscreen-measurement-focus.png)

Scegli le unità nelle Impostazioni. I campi in pollici accettano valori decimali (`1.375`), frazioni (`3/8`) e frazioni miste (`1 3/8`), comprese le coordinate negative (`-1 3/8`). Le etichette in frazioni sono arrotondate al 1/64 di pollice più vicino e mostrano ≈ quando sono approssimate. Dai il focus a un campo di dimensione per vederne il valore decimale esatto; uscirne senza modificarlo conserva la quota memorizzata. Le aree usano pollici quadrati decimali. Gli angoli e i fattori di ridimensionamento mantengono le loro unità. L'impostazione si applica a proprietà, dimensioni di costruzione, trasformazioni, cuciture, guide, righelli, coordinate e oggetti quota. Il testo libero non cambia.

In modalità pollici, le regolazioni di guide e angoli usano passi di 1/16 di pollice normalmente, 1/4 di pollice con Maiusc e 1 pollice con Ctrl. Alt mantiene il suo comportamento consueto di posizionamento libero o di tutti gli angoli. I passi di rotazione restano in gradi.

## Calcola valori nei campi numerici

Ogni campo numerico accetta `+`, `-`, `*`, `/`, parentesi, numeri negativi e notazione scientifica, come `(10+5)*2` o `1e-3`. Moltiplicazione e divisione hanno la precedenza su addizione e sottrazione. I valori si aggiornano in tempo reale appena l'espressione diventa valida; l'espressione resta visibile mentre digiti. Invio o l'uscita dal campo usa il risultato, secondo il normale comportamento di conferma del campo. Tab continua a scorrere i campi di costruzione; Invio conferma una quota di costruzione o la modifica di un bordo selezionato.

Le formule di lunghezza usano l'unità attuale del campo: `(2+1)/2` significa 1.5 mm in modalità millimetri e 1.5 pollici in modalità pollici. Le frazioni miste di pollice restano supportate: `(1 1/2)*2` dà 3 pollici. Le formule possono usare anche le [variabili del progetto](#measurements/reuse-values-with-variables) scritte come `{name}`. Suffissi di unità e funzioni non sono supportati. I conteggi richiedono comunque numeri interi, e ogni campo mantiene i suoi limiti.

Formule incomplete, divisioni per zero e risultati fuori intervallo non cambiano l'ultima geometria valida. Gli input non validi di uno strumento bloccano la conferma finché non vengono corretti o scartati. Uscire da un campo di proprietà o di impostazione scarta una bozza non valida. Esc mantiene il normale comportamento di annullamento del campo. Alt+rotellina regola il risultato calcolato e sostituisce la formula con un numero; ignora le bozze non valide.

I valori mostrati e modificabili nascondono le imprecisioni dei calcoli in virgola mobile. L'arrotondamento di visualizzazione non cambia mai la geometria salvata, e dare il focus a un campo senza modificarlo conserva la sua precisione memorizzata. Le formule composte solo da numeri sono un input temporaneo: viene salvato il numero calcolato.

![Una formula inserita nel passo griglia](/manual/images/numeric-formula.png)

## Riutilizza valori con le variabili

Le variabili sono valori con nome salvati con il progetto, come la larghezza di una carta o lo spessore della pelle. Fai clic su **Variabili** nel piè di pagina per crearle e modificarle. Digita un nome e un valore nella riga vuota in fondo: appena entrambi sono validi, la riga diventa una variabile e sotto compare una nuova riga vuota. Invio passa dal nome al suo valore e dal valore alla riga successiva. I nomi usano lettere, cifre e trattini bassi, iniziano con una lettera o un trattino basso e distinguono tra maiuscole e minuscole. Una rinomina si applica quando premi Invio o lasci la riga, e aggiorna tutto ciò che usa la variabile. Il piè di pagina indica quante variabili ha il progetto.

Puoi fare riferimento a una variabile in due modi:

- `{name}` **collega** il valore: segue le modifiche successive della variabile, per esempio `{card_w} + 2*{t}` in Larghezza o `portacarte {marca}` come nome di un oggetto.
- `{=name}` **copia il valore attuale una sola volta**: `{=card_w}` viene scritto come numero, e nei nomi e nelle etichette come testo, così le modifiche successive della variabile non lo influenzano.

Puoi combinare i due modi, come in `{card_w} + {=t}`: la larghezza segue allora `card_w`, mentre `t` viene scritto come il suo numero attuale. Digitare `{` o `{=` elenca sotto il campo le variabili corrispondenti: i campi numerici elencano le variabili numeriche, mentre nomi, etichette e valori delle variabili le elencano tutte. Nei campi che non possono restare collegati, l'elenco inserisce `{=name}`. Continua a digitare per restringere l'elenco, premi Freccia giù o Freccia su per evidenziare una variabile e premi Invio o Tab per inserirla, oppure fai clic su di essa. Tab inserisce anche l'unica corrispondenza rimasta. Esc chiude l'elenco. Invio senza alcuna variabile evidenziata conferma il campo come di consueto.

Il valore determina il tipo di variabile:

- Un numero o una formula, come `86`, `3 1/2` o `{card_w} - 2*{t}`, è un **numero**. Una formula mostra il suo risultato sotto. Non può fare riferimento a sé stessa, né direttamente né tramite altre variabili. Una formula con un nome sconosciuto, come `{card_ww} + 2`, viene segnalata come errore.
- Tutto il resto, come `Acme` o `Carta 2`, è **testo** ed è contrassegnato come *testo*. Le variabili di testo riempiono `{name}` nei nomi degli oggetti, nei nomi dei gruppi e nelle etichette di testo. Un valore di testo può combinare altre variabili, come `{marca} {modello}` o `Pannello {n}`; scrivi `{{` e `}}` per le parentesi graffe letterali. Le variabili non possono fare riferimento l'una all'altra in un ciclo.

Le variabili numeriche sono semplici numeri senza unità. Ogni campo le legge nella propria unità: `{card_w}` con il valore `86` significa 86 mm in modalità millimetri e 86 pollici in modalità pollici. Cambiare unità non converte le variabili; la barra di stato avvisa quando il progetto contiene variabili numeriche. I campi già collegati a una variabile mantengono la loro dimensione, perché ogni collegamento ricorda l'unità in cui è stato digitato. Dando il focus a un campo di questo tipo, la formula viene mostrata con quell'unità accanto, come `in`.

Le modifiche si applicano mentre digiti. Un valore non valido viene segnalato e non cambia il progetto; uscire dalla riga mantiene l'ultimo valore valido. Le modifiche all'interno di una riga formano un solo passo di annullamento, ed Esc ripristina la riga com'era prima di iniziare a modificarla. I tasti freccia e Alt+rotellina fanno variare i valori numerici; i valori di testo no.

### Valori collegati

Inserire una variabile **collega** il valore, e una modifica successiva della variabile lo aggiorna:

- **Proprietà:** accanto all'etichetta del campo compare un'icona di collegamento; passando il puntatore sul campo viene mostrata la formula, e dandogli il focus puoi modificarla. Si possono collegare posizione, dimensione, raggio, ampiezza, rotazione, spessore del contorno, dimensioni di frecce e indicatori, dimensione del font, interlinea, e sezioni e offset delle quote.
- **Campi di costruzione:** Larghezza, Altezza, Raggio, Diametro, Ampiezza e Offset si collegano alla proprietà corrispondente del nuovo oggetto, come la larghezza di un rettangolo o di un'ellisse o l'ampiezza di un arco. Se l'oggetto finito non ha quella proprietà, la barra di stato indica che il valore è stato usato una sola volta.
- **Lunghezze dei bordi (Ctrl):** i lati di un rettangolo semplice collegano la sua larghezza o la sua altezza e mostrano la formula quando li modifichi.
- **Nomi ed etichette:** `{name}` mostra sempre il valore attuale. Elenchi, area di disegno, anteprime e stampa mostrano il valore; in modifica ricompare `{name}`. Scrivi `{{` e `}}` per le parentesi graffe letterali. Un `{name}` sconosciuto resta come è stato digitato, e il campo del nome lo segnala. I riquadri delle etichette si adattano al testo mostrato.

Quando cambi una variabile, tutti i valori collegati si aggiornano; la modifica e tutti gli oggetti aggiornati formano un solo passo di annullamento. Una dimensione d'immagine collegata mantiene le proporzioni solo se il blocco delle proporzioni era attivo quando l'hai collegata. Una curva può collegare la sua larghezza o altezza, oppure la sua rotazione, ma non entrambe. Le etichette mantengono una posizione collegata quando cambiano il loro testo o la loro dimensione. Se un nuovo valore non va bene per un campo collegato, per esempio una larghezza inferiore a 0.001 mm, la modifica viene rifiutata e il messaggio indica l'oggetto e il campo. Gli oggetti collegati devono essere sbloccati perché una modifica della variabile possa aggiornarli.

Un collegamento termina quando digiti un numero semplice, usi Alt+rotellina o i tasti freccia sul campo, oppure cambi direttamente quella proprietà, per esempio trascinando, scalando o spostando l'oggetto. La barra di stato indica quale campo è stato scollegato. Annulla ripristina il collegamento.

Alcuni campi non possono restare collegati: Lunghezza e Direzione dei segmenti di tracciato durante il disegno, le lunghezze dei bordi diverse dai lati di un rettangolo semplice, le coordinate dei vertici, l'opacità, i valori degli strumenti come spostamento, rotazione, scala, offset e serie, i campi delle cuciture, il passo griglia, e lo spostamento e la rotazione nella stampa. Lì usa `{=name}`; un `{name}` collegato viene rifiutato con un messaggio che suggerisce `{=name}`. I campi dei layout di stampa funzionano allo stesso modo. I campi del formato pagina e del margine di stampa non accettano variabili.

Elimina una variabile con la × alla fine della sua riga. Eliminare una variabile in uso chiede conferma: **Elimina e mantieni i valori** lascia ogni campo collegato al suo valore attuale, sostituisce le formule delle altre variabili con i loro risultati e scrive il testo attuale nei nomi e nelle etichette.

Usa il pulsante della puntina per tenere aperto Variabili mentre lavori in Proprietà o nell'area di disegno; le scorciatoie da tastiera e Tab verso i campi di costruzione continuano a funzionare. Fai di nuovo clic su **Variabili** per chiuderlo. Mentre uno strumento come Sposta, la cucitura o una serie è attivo, Variabili è in pausa: applica o annulla prima lo strumento. La modifica di una variabile viene salvata appena lasci la sua riga, quindi uno strumento scelto subito dopo parte dai nuovi valori.

Le copie nei layout di stampa sono posizionamenti: le loro etichette mostrano i valori attuali delle variabili, ma la loro geometria non segue le variabili. Nei campi dei layout di stampa usa `{=name}`.

![Variabili aperto accanto a un campo Larghezza collegato](/manual/images/variables.png)

## Allinea gli oggetti con l'aggancio

Aggancia alla griglia e Aggancia agli oggetti sono comandi indipendenti nel piè di pagina. Aggancia agli oggetti è attivo per impostazione predefinita e ricorda la tua preferenza. Si aggancia a elementi esatti degli oggetti come angoli, estremi, punti medi e centri, e allinea anche i punti ai bordi di delimitazione secondo gli assi del mondo e ai centri orizzontali e verticali degli altri oggetti. L'oggetto di riferimento viene evidenziato con un contorno a contrasto. Le guide tratteggiate si fermano ai limiti dell'oggetto di riferimento allineati agli assi del mondo; l'allineamento al centro mostra l'asse orizzontale o verticale corrispondente. L'aggancio al punto centrale dell'oggetto evidenzia entrambi gli assi. Le etichette indicano l'allineamento e l'oggetto di riferimento. Gli elementi esatti degli oggetti hanno la precedenza sull'allineamento, seguiti da Aggancia alla griglia. Il passo griglia si trova nelle Impostazioni. Tieni premuto Alt per ignorare l'aggancio di posizione durante il disegno, lo spostamento o il posizionamento di un perno.

Proprietà mostra posizioni, dimensioni, raggi di cerchi e archi, rotazione e vertici dei tracciati. I raggi delle forme con trasformazione affine, contrassegnati come locali, si riferiscono alle dimensioni locali della forma. Modifica i raggi degli angoli con lo [strumento Angoli](#transforms), usando i suoi campi del raggio dell'angolo e di tutti gli angoli. I campi del raggio degli angoli non sono mostrati in Proprietà.

Aggancia agli oggetti offre anche la posizione media di tutti gli angoli di un poligono come punto centrale. I poligoni arrotondati usano i loro angoli originali. L'aggancio al punto centrale mostra entrambi gli assi quando Aggancia agli oggetti è attivo.

![Entrambi gli assi centrali evidenziati sul rettangolo di riferimento](/manual/images/smart-snapping.png)

Maiusc vincola i rettangoli da angoli o dal centro e le ellissi e i poligoni da riquadro a larghezza e altezza uguali. Aggancia a passi di 45° la direzione dei cerchi dal centro o per diametro, dei poligoni dal centro, del primo raggio delle ellissi dal centro e dell'estremo degli archi per tre punti. Le curve agganciano a 45° la direzione dei punti di ancoraggio e delle maniglie di controllo. Gli archi dal centro agganciano a 45° la direzione iniziale e l'ampiezza. Le misure inserite hanno la precedenza. Maiusc+rotellina continua a cambiare il numero di lati dei poligoni.

Per i rettangoli da angoli e dal centro, tenere premuto Maiusc con un lato inserito imposta entrambi i lati a quel valore. Due lati inseriti mantengono i loro valori, anche se diversi. Premere o rilasciare Maiusc aggiorna subito l'anteprima. Le dimensioni di un rettangolo dal centro sono la larghezza e l'altezza complessive.

Le quote dei bordi seguono l'angolo del bordo con uno spazio visibile. Larghezza e altezza di un rettangolo dal centro restano separate, anche subito dopo aver posizionato il centro.

![Quote separate di un rettangolo dal centro](/manual/images/center-rectangle-measurements.png)

## Crea e sposta le guide

Attiva i Righelli degli assi nelle Impostazioni. Trascina dal righello superiore per una guida orizzontale o dal righello sinistro per una guida verticale. Con Seleziona, trascina una guida per spostarla; rilasciala su un righello per rimuoverla. Le guide vengono salvate con il progetto e supportano annulla e ripeti. In modalità millimetri, il posizionamento usa passi di 1 mm, 10 mm con Ctrl e 5 mm con Maiusc (Ctrl ha la precedenza). Con Aggancia agli oggetti attivo, gli elementi esatti degli oggetti hanno la precedenza sull'allineamento, seguiti da questi passi. Alt ignora sia l'aggancio sia i passi. Aggancia agli oggetti rende le guide disponibili come riferimenti di allineamento. Esc annulla il trascinamento di una guida.

La coordinata della guida compare accanto al puntatore durante il trascinamento e resta all'interno dell'area di disegno.

Durante il trascinamento di una guida, l'aggancio agli oggetti evidenzia la forma di riferimento e mostra l'allineamento e il nome dell'oggetto accanto alla coordinata, per esempio «Centro orizzontale · Rettangolo 1». Alt nasconde queste indicazioni e ignora l'aggancio.

![Indicazioni di allineamento di una guida](/manual/images/guideline-snapping.png)

I passi delle guide si aggiornano quando cambiano i modificatori senza muovere il puntatore, anche con uno strumento di disegno selezionato.

## Quote persistenti

Scegli **Quota** (l'icona del righello) sotto Testo nella barra degli strumenti, oppure premi **D** con il focus sull'area di disegno. Fai clic sul punto A e sul punto B, oppure trascina da A a B e rilascia. Poi sposta il puntatore perpendicolarmente ad A–B e fai un terzo clic per posizionare la linea di quota. L'anteprima mostra la distanza diretta A–B nelle unità scelte, con punte di freccia piene e linee di richiamo che raggiungono i punti misurati. La linea di quota può stare da entrambi i lati degli estremi. Nelle quote corte le punte di freccia si spostano all'esterno degli estremi e l'etichetta sopra la linea, così restano leggibili.

Dopo aver scelto B, premi Tab per inserire un **Offset** con segno nelle unità scelte. Un valore positivo colloca la linea di quota a sinistra della direzione da A a B; un valore negativo la colloca dall'altra parte. Invio conferma il posizionamento, oppure fai clic nell'area di disegno per posizionarla con l'offset inserito. Svuotare il campo restituisce il controllo al puntatore. Esc o il cambio di strumento annulla una quota non terminata. Dopo il posizionamento lo strumento resta attivo per un'altra quota.

Con Seleziona, seleziona l'annotazione dalla sua etichetta o dai suoi tratti. Proprietà offre **Offset**, la **Distanza** di sola lettura (entrambi nelle unità scelte) e la posizione degli estremi in **Coordinate dei vertici**. Spostala, ruotala, specchiala, ridimensionala, duplicala, nascondila, bloccala o eliminala come gli altri oggetti. Annulla rimuove una quota completata in un solo passo. Le quote vengono salvate con il progetto e recuperate dopo il ricaricamento. I loro estremi restano dove sono stati posizionati anche se cambiano gli oggetti usati per l'aggancio. Le quote non supportano cuciture né modifica del tracciato.

Per togliere temporaneamente di mezzo le quote, premi **Maiusc+M** con il focus sull'area di disegno. Tutte le quote scompaiono dall'area di disegno di Modello e lì non si possono selezionare né usare per l'aggancio finché non premi di nuovo Maiusc+M o fai clic su **Mostra** accanto all'avviso **Quote nascoste** nel piè di pagina. Questo cambia solo la vista: l'icona dell'occhio di ogni quota resta invariata, nulla viene aggiunto alla cronologia di annullamento, il progetto non cambia e le quote ricompaiono dopo il ricaricamento.

![Quota persistente con punte di freccia e proprietà dell'offset](/manual/images/persistent-measurement.png)

## Area e aspetto

Seleziona una forma chiusa per vederne l'**Area (mm² o in²)** di sola lettura in Proprietà, con due decimali. La misura segue angoli arrotondati, curve e trasformazioni e si aggiorna dopo le modifiche e dopo annulla o ripeti. Lo zoom non influisce sull'area. Tracciati aperti, testo e selezioni multiple non mostrano un'area.

Le forme chiuse offrono anche **Colore di riempimento** e **Opacità del riempimento (%)** affiancati in Proprietà. L'opacità va dallo 0% (trasparente) al 100%. Queste impostazioni riguardano solo l'interno.

Le forme chiuse offrono un elenco **Tipo di riempimento**: **Pieno**, **Scarnitura** (linee oblique da parte a parte), **Incollaggio** (onde) e **Traforo** (linee diagonali incrociate da parte a parte). I segni si sovrappongono al riempimento e ignorano la sua opacità. **Colore del contorno** e **Opacità del contorno (%)** controllano sia i contorni sia i segni. La spaziatura dei motivi è fissa in millimetri. I comandi del contorno si applicano anche a tracciati aperti, testo e quote.

Tracciati e forme offrono anche un elenco **Stile del contorno** sotto **Spessore del contorno (mm)**: **Continuo** (predefinito), **Tratteggiato** o **Punteggiato**. I trattini misurano 3 mm con spazi di 1.5 mm e i punti sono distanziati di 1 mm; entrambi aumentano in proporzione per contorni più spessi di 0.35 mm, e lo zoom non li modifica. Lo stile si applica al contorno nell'area di disegno e nell'esportazione di stampa; i segni del riempimento, i punti di cucitura e le linee di taglio DXF restano continui. Testo, immagini, quote e indicatori non offrono questo elenco.

### Sezioni di quota uguali

Una quota inizia con una sola sezione. Maiusc+rotellina o Freccia su/giù cambia il numero da 1 a 100 durante il posizionamento, anche mentre scegli l'offset del terzo clic. Ogni tratto uguale mostra la propria distanza e le proprie frecce. Il numero viene mantenuto per i posizionamenti successivi; Proprietà offre Sezioni e Offset. Tutti i tratti condividono l'offset e formano un'unica annotazione per annullamento, salvataggio e stampa. Ruotare o trasformare una quota mantiene le sue sezioni uguali allineate sulla stessa linea di quota. L'Aiuto dello strumento indica Freccia su/giù e Maiusc+rotellina come «Aggiungi / rimuovi sezioni uguali» per tutto il posizionamento.
