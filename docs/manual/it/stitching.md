# Linee di cucitura

## Barra degli strumenti e opzioni

Scegli **Linea di cucitura** (il bordo arrotondato con segni di punto rientrati che ruotano con la cucitura) sopra Testo nella barra degli strumenti principale, oppure premi **I** con il focus sull'area di disegno. La riga centrale in basso contiene allora gli strumenti di cucitura al posto di Sposta, Ruota e degli altri strumenti di trasformazione. Passa il puntatore su uno strumento per vederne il nome e le istruzioni. Gli strumenti non disponibili restano al loro posto e spiegano quale selezione richiedono.

Seleziona uno strumento per mostrarne le impostazioni nel piccolo riquadro delle opzioni accanto alla barra laterale. **Applica** e **Annulla** restano in quel riquadro. Applica, Invio o il clic destro conferma l'operazione attiva in un solo passo di annullamento. Annulla scarta la sua anteprima. Entrambi tornano alla selezione all'interno della modalità di cucitura; fai clic su una linea o scegli **Posiziona o modifica cucitura** per riaprire le impostazioni della linea.

**Cambiare strumento scarta le modifiche non applicate**, come con Sposta e Ruota. Applica prima di cambiare se vuoi mantenere l'anteprima. Fare clic sullo strumento già attivo lo mantiene. Esc esce prima dalla modifica dei singoli fori, poi annulla l'operazione e, quando non c'è nulla in corso, torna a Seleziona. Le impostazioni non valide mantengono l'anteprima disponibile per la correzione.

![Barra degli strumenti di cucitura con le opzioni contestuali di Collega e Applica/Annulla](/manual/images/stitch-toolbar.png)

| Strumento | Funzione e opzioni |
| --- | --- |
| Posiziona o modifica cucitura | Posizionare le linee e modificare tipo, dimensione, spaziatura, rientro, allineamento, margini e numero |
| Continua tratto | Proseguire la sezione selezionata; regolare spazio, numero, spaziatura e margine finale |
| Trasferisci cucitura | Posizionare la cucitura selezionata sui pezzi riceventi con un originale mobile |
| Collega / Scollega | Vedere in anteprima l'aggiunta o la rimozione delle relazioni di controllo del numero di fori |
| Fondi | Vedere in anteprima l'unione di linee collegate nell'ordine di selezione con le impostazioni della prima linea |
| Dividi | Vedere in anteprima la separazione di tutti i bordi o la divisione in una giunzione scelta |
| Converti in linea di cucitura | Vedere in anteprima la conversione del tracciato selezionato senza cucitura |

La gestione delle preimpostazioni resta accanto ad esse. Stacca e Rimuovi trasferimento restano accanto ai rispettivi record di trasferimento.

## Posiziona e seleziona le cuciture

1. Attiva Linea di cucitura e scegli le impostazioni della linea che desideri.
2. Passa il puntatore su un bordo per vedere l'anteprima della cucitura. Sui tracciati aperti, punta sul lato desiderato. I pezzi chiusi vengono cuciti all'interno. Ogni bordo, segmento di curva e angolo arrotondato è una destinazione separata; cerchi ed ellissi usano tutto il loro perimetro.
3. Fai clic per posizionare un'anteprima. Aggiungi con Maiusc un lato adiacente di un rettangolo arrotondato per includere l'angolo intermedio non cucito. Maiusc durante il posizionamento fonde le cuciture vicine compatibili; impostazioni vicine diverse vengono rifiutate.
4. Applica per mantenere il risultato, oppure Annulla per scartarlo.

Fai clic sul tracciato di cucitura visibile per selezionarlo; non è necessario fare clic sul bordo di origine. In modalità Seleziona, fare clic su una normale cucitura collegata apre le impostazioni della cucitura. Maiusc+clic aggiunge o rimuove linee. Alt+clic seleziona tutte le cuciture visibili e sbloccate di un pezzo; Alt+Maiusc+clic le aggiunge.

![Impostazioni della linea di cucitura e un rettangolo arrotondato cucito](/manual/images/stitch-lines.png)

## Impostazioni e allineamento

La spaziatura predefinita è di **3.85 mm**, con i suggerimenti **3.00, 3.38, 3.85, 4.00, 5.00**. Il rientro predefinito è di **3.00 mm**, con i suggerimenti **2.50, 2.00, 3.00, 4.00, 5.00**. Digita valori personalizzati o usa i suggerimenti del menu a discesa. La spaziatura deve essere di almeno 0.01 mm; rientro e margini possono essere zero.

Francese è una fessura stretta e inclinata; Giapponese è un rombo inclinato; Tondo è circolare; Piatto è una fessura allineata al tracciato. Il diametro di Tondo è di 0.8 mm per impostazione predefinita e la lunghezza di Piatto di 1.4 mm. I loro campi di dimensione accettano 0.1–5 mm. Lo spessore di Piatto scala in proporzione. Le dimensioni non cambiano la posizione dei fori; fori grandi possono sovrapporsi. **Pricolo invertito** specchia l'inclinazione senza spostare i fori né invertirne la numerazione; i fori tondi non cambiano aspetto.

Centro ripartisce la lunghezza residua tra le due estremità; Inizio la lascia alla fine; Fine la lascia all'inizio. La freccia mostra il verso del tracciato. La spaziatura segue il tracciato rientrato in millimetri fisici. I margini iniziale e finale accorciano l'intervallo utilizzabile prima dell'applicazione dell'allineamento.

Gli anelli chiusi mantengono la spaziatura e lasciano uno spazio residuo. Il loro indicatore circolare individua il punto di chiusura di riferimento: Inizio colloca lo spazio prima di esso, Fine dopo e Centro a cavallo. Il foro del punto di chiusura non viene duplicato.

Le impostazioni e le etichette delle preimpostazioni seguono Impostazioni → Unità. La modalità pollici accetta frazioni e decimali conservando le dimensioni fisiche. Consulta [Quote e aggancio](#measurements).

## Singoli fori e preimpostazioni

Ctrl+clic su un foro mostra solo il suo tipo, il diametro o la lunghezza pertinente e **Ripristina le impostazioni della linea**. Ctrl+Maiusc+clic aggiunge o rimuove fori, anche su linee modificabili diverse. Le selezioni miste mostrano valori misti. Le modifiche vengono mostrate subito in anteprima; Applica le conferma. Scegli **Impostazioni della linea** o fai normalmente clic su una linea per tornare ai comandi del tratto.

Spaziatura, rientro, allineamento, numero e pricolo invertito appartengono alla linea. Le personalizzazioni dell'aspetto seguono i numeri dei fori quando la spaziatura cambia; quelle temporaneamente fuori intervallo restano memorizzate. Fondi e Dividi conservano le personalizzazioni compatibili e spiegano i conflitti. I fori trasferiti attivi seguono la loro origine; staccali prima di modificarli in modo indipendente.

Il selettore **Carica preimpostazione** in **Preimpostazioni** applica all'anteprima una preimpostazione del browser. Applica conferma le impostazioni della linea. La sezione **Preimpostazioni** offre anche Salva come, Aggiorna, Rinomina ed Elimina. Le preimpostazioni vengono salvate subito in questo browser, indipendentemente dalla cronologia di annullamento del documento. Esporta preimpostazioni scarica una copia di sicurezza; Importa preimpostazioni la verifica e offre Unisci o Sostituisci. Le preimpostazioni dei progetti precedenti restano leggibili e si possono importare esplicitamente.

## Tratti contati e spazi intenzionali

Scegli **Numero di fori → Numero fisso** e inserisci il numero di fori. Due fori a 3.38 mm coprono esattamente 3.38 mm invece di allungarsi per riempire il bordo. L'allineamento colloca il tratto nella lunghezza disponibile. I numeri che non ci stanno vengono rifiutati.

Continua tratto richiede una sezione precedente a numero fisso; la continuazione può usare il numero Automatico. Applica il primo tratto, poi selezionalo e fai Maiusc+clic su una posizione libera più avanti sullo stesso bordo. Inserisci un numero e lo **Spazio fino al foro successivo**, misurato dall'ultimo foro del tratto precedente. Per esempio, posiziona due fori a 3.38 mm e prosegui con uno spazio più grande per evitare il bordo di una tasca. Le modifiche a monte di numero o spaziatura spostano la continuazione; eliminare il tratto precedente conserva la posizione del tratto successivo come tratto indipendente.

Fare clic su una posizione libera di un bordo cucito in parte avvia una sezione indipendente. Il suo tratto iniziale di un foro può essere esteso inserendo un numero. Le sezioni possono usare il numero Automatico o fisso; estensioni sovrapposte e posizioni duplicate vengono rifiutate. Fondi e Dividi agiscono su linee a lunghezza piena, non su tratti contati.

## Fondi, dividi e collega

Seleziona due o più linee collegate sullo stesso pezzo, poi scegli **Fondi**. Ogni linea selezionata successivamente deve prolungare la catena collegata; un passaggio intermedio non collegato viene rifiutato. Controlla l'anteprima della spaziatura continua e applica. La prima linea selezionata fornisce le impostazioni. I tracciati aperti richiedono lati corrispondenti. Gli angoli vivi usano giunzioni a quartabuono; le giunzioni non valide vengono rifiutate.

Seleziona una linea che copre più bordi e scegli **Dividi**. Scegli **Tutti i bordi** o **In una giunzione** e seleziona un punto di divisione. Una giunzione apre un anello chiuso in quel punto o divide una catena aperta. Cambiare metodo ricostruisce l'anteprima dalla linea originale. I risultati conservano le impostazioni e si allineano in modo indipendente.

Scegli **Collega** (l'icona della catena unita) per linee indipendenti con lo stesso numero di fori. L'anteprima non sposta i fori né regola la spaziatura. I collegamenti selezionati esistenti si combinano. **Scollega** usa l'icona della catena corrispondente con l'anello centrale spezzato e mostra in anteprima la rimozione dei membri selezionati; le relazioni con meno di due membri scompaiono.

![Linee di cucitura collegate con indicatori a catena numerati](/manual/images/stitch-links.png)

I collegamenti corretti mostrano una catena e un numero mentre Linea di cucitura è attiva o Ctrl è premuto. I numeri non corrispondenti mostrano indicatori rossi a catena spezzata finché non vengono corretti. Con due membri selezionati, le informazioni indicano la differenza di numero. Dividere ed eliminare rimuovono l'appartenenza ai collegamenti interessati.

## Geometria e avvisi

La cucitura segue spostamenti, rotazioni, ridimensionamenti e modifiche dei bordi, mentre rientro, spaziatura e dimensioni restano fisici. Rimuovere un bordo rimuove la sua cucitura; i tratti rimanenti conservano le impostazioni. Una geometria di rientro non valida mostra un avviso. Sui contorni composti, la cucitura deve restare all'interno del materiale senza attraversare un foro o il limite esterno; riduci il rientro se un altro contorno la ostacola.

Arrotondare un angolo coperto da un gruppo fuso aggiunge il nuovo arco a quel gruppo e ricalcola la spaziatura continua. Se è cucito solo uno dei bordi adiacenti, o se i bordi appartengono a gruppi separati, l'arco resta senza cucitura.

![Cucitura fusa che si adatta agli angoli arrotondati](/manual/images/rounded-stitching.png)

Sui poligoni con angoli vivi, la cucitura termina alle intersezioni dei bordi rientrati vicini, mantenendo i fori rientrati rispetto ai lati adiacenti anche quando questi non sono cuciti. I margini vengono misurati da queste intersezioni.

![Linee di cucitura rientrate rispetto a tutti e tre i lati di un triangolo](/manual/images/triangle-stitching.png)

## Converti e modifica un tracciato

Seleziona un tracciato senza cucitura e attiva Linea di cucitura. Scegli **Converti in linea di cucitura** (la curva a S fatta di piccoli segni di punto) nella barra inferiore. L'anteprima mostra una cucitura continua su tutto il tracciato con rientro zero; Applica la mantiene e Annulla ripristina il contorno. Eliminare il suo ultimo gruppo di cucitura rimuove il tracciato convertito.

Passa a **Seleziona (V)** per modificare la geometria del tracciato di cucitura. Alt+clic inserisce punti di ancoraggio; trascina i punti di ancoraggio o le maniglie delle curve per rimodellarlo. La cucitura resta continua sui punti di ancoraggio inseriti. Questo cambio di strumento non applica un'anteprima di cucitura non confermata.

![Un tracciato convertito nello strumento Linea di cucitura](/manual/images/converted-stitching.png)

## Trasferisci cucitura

A differenza dei normali collegamenti di controllo del numero di fori, Trasferisci cucitura conserva le posizioni reali dei fori dell'origine invece di centrare ogni linea ricevente in modo indipendente.

1. Seleziona le linee da trasferire da uno o più pezzi di origine. Le loro posizioni e angoli relativi attuali vengono conservati durante il posizionamento.
2. Scegli **Trasferisci cucitura** (due angoli cuciti uniti da una freccia) nella barra inferiore. L'anteprima mobile mostra il contorno dell'originale e solo le linee selezionate.
3. Spostala sui pezzi riceventi con il normale aggancio alla griglia e agli oggetti. La rotellina ruota di 1°, Ctrl/⌘+rotellina ingrandisce, Maiusc dà 5° e Alt consente la rotazione libera e ignora l'aggancio del posizionamento. Tieni premuto Spazio per navigare nella vista; Spazio+Ctrl+rotellina ingrandisce.
4. Controlla i risultati sui pezzi riceventi. Il clic sinistro posiziona e blocca l'anteprima. I clic sinistri successivi la riposizionano. Applica, il clic destro o Invio conferma poi insieme tutti i pezzi riceventi idonei. Se non c'è alcun pezzo ricevente idoneo, l'anteprima resta attiva con una spiegazione. Annulla la scarta.

![Anteprima mobile dell'originale per trasferire la cucitura selezionata](/manual/images/stitch-transfer.png)

![Trasferimento contemporaneo di cuciture da più pezzi di origine](/manual/images/stitch-transfer-multiple.png)

I pezzi chiusi visibili e sbloccati che contengono i centri dei fori selezionati possono ricevere la cucitura. I centri esterni vengono esclusi; anelli rossi segnalano le impronte dei fori che toccano o attraversano un bordo. Il messaggio di stato indica i successi e i pezzi saltati. Ripetere lo strumento aggiunge posizionamenti indipendenti, anche sullo stesso pezzo ricevente.

Le modifiche all'originale aggiornano i trasferimenti attivi; spostamenti e rotazioni nel layout conservano l'allineamento di montaggio. Distintivi numerati con catena e segno uguale distinguono i trasferimenti dai collegamenti di controllo del numero. Un posizionamento usa lo stesso numero sull'origine e su tutte le linee riceventi; più posizionamenti su una stessa origine ne elencano i numeri. I numeri si mantengono al salvataggio e all'eliminazione di altri posizionamenti. Passa il puntatore su un distintivo o dai il focus ai comandi di trasferimento per evidenziare le cuciture correlate. Seleziona una linea trasferita per modificarne l'origine o gestire i suoi singoli record di trasferimento. I trasferimenti precedenti non più validi conservano i loro dati e mostrano avvisi.

**Stacca** conserva i fori attualmente inclusi e crea tracciati guida nativi indipendenti e modificabili; i tratti ritagliati separati mantengono i loro spazi. Spaziatura, rientro, allineamento, numero e aspetto diventano modificabili. Modificare il tracciato cambia la guida senza cambiare il contorno del materiale. Gli oggetti guida seguono gli spostamenti e le rotazioni del loro pezzo ricevente nel layout.

Copiare un pezzo ricevente nella sessione corrente dell'editor ne mantiene il collegamento attivo con l'origine. Incollarlo in un altro progetto o in un altro editor crea una cucitura indipendente e modificabile. Copiare insieme origine e pezzo ricevente mantiene i collegamenti tra le loro copie. Rimuovere un originale rimuove i suoi trasferimenti attivi.


## Elimina le cuciture

Con il focus sull'area di disegno, premi Canc per eliminare subito le linee selezionate in un solo passo di annullamento. Annulla le ripristina. Usa Seleziona (V) per modificare i tracciati di cucitura convertiti; eliminare il loro ultimo gruppo di cucitura rimuove anche il tracciato convertito.

## Copie di sicurezza delle preimpostazioni

Apri **Preimpostazioni** accanto alle impostazioni della linea per caricare o gestire la tua libreria. Chiudilo con lo stesso pulsante o con Esc. Le preimpostazioni appartengono a questo browser, quindi esporta una copia di sicurezza prima di passare a un altro browser o dispositivo. L'importazione mostra un'anteprima della libreria in arrivo: scegli **Unisci** per combinarla con le preimpostazioni esistenti o **Sostituisci tutte le preimpostazioni** per sostituire la libreria. Le preimpostazioni dei progetti precedenti si possono importare con la stessa verifica.

![Pannello delle preimpostazioni accanto alle impostazioni di cucitura](/manual/images/stitch-presets.png)
