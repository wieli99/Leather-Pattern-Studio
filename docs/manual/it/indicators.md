# Indicatori

Scegli **Quote (D)** per Quota, Quadrato di riferimento e Righello di riferimento, oppure **Indicatori (A)** per Freccia, Punta di freccia e Mirino. Entrambi i pulsanti compaiono sotto Testo in Modello e nei layout di stampa. Fai clic destro, tieni premuto oppure dai il focus a un pulsante e premi Freccia giù per aprirne il menu. Ogni gruppo ricorda la sua ultima variante. D / Maiusc+D e A / Maiusc+A scorrono i rispettivi gruppi in avanti / all'indietro.

![Esempi di indicatori e menu delle varianti](/manual/images/indicators.png)

## Posiziona un indicatore

Tutte le varianti supportano due clic o il clic e trascinamento. L'aggancio funziona come per gli altri strumenti di disegno; tieni premuto Alt per ignorarlo. Esc o la scelta di un'altra modalità annulla un posizionamento non terminato. Ogni indicatore completato è un passo di annullamento, e lo strumento resta attivo per un altro posizionamento.

- **Freccia:** fai clic sulla punta, poi sulla coda. La punta aperta è lunga 3 mm per impostazione predefinita. Proprietà modifica Lunghezza e Dimensione della punta (mm locali).
- **Punta di freccia:** fai clic sulla punta, poi imposta la direzione. La distanza del puntatore non ridimensiona la punta; le nuove punte misurano 3 mm. Cambia poi la Dimensione della punta (mm) in Proprietà.
- **Mirino:** fai clic sul centro, poi su un punto la cui distanza dal centro imposta il raggio dei bracci. Un trascinamento parte dal centro. Il secondo punto imposta anche l'orientamento. Proprietà modifica la dimensione totale da un'estremità all'altra e la rotazione.
- **Quadrato di riferimento:** fai clic su un angolo, poi sull'angolo opposto. L'aggancio alla griglia e agli oggetti usa le stesse coordinate cartesiane dei rettangoli. La maggiore tra la distanza orizzontale e quella verticale del puntatore imposta entrambi i lati. Proprietà modifica la Lunghezza del lato nelle unità scelte. Ridimensionare una selezione che contiene un quadrato di riferimento scala sempre in modo uniforme.
- **Righello di riferimento:** fai clic sullo zero, poi sull'estremità. Segue quella direzione, con tacche in millimetri (più lunghe ogni 5 mm e numerate ogni 10 mm) o in 1/16 di pollice (più lunghe ogni mezzo pollice e numerate a ogni pollice), e un'etichetta con la lunghezza totale. Proprietà modifica la Lunghezza nelle unità scelte.

## Verifica la scala fisica

I quadrati di riferimento mostrano le dimensioni all'esterno di due bordi adiacenti. I riferimenti di misura mostrano sempre dimensioni calcolate dalla loro geometria attuale nelle unità scelte. Spostare, ruotare, specchiare e ridimensionare aggiornano la visualizzazione. Le tacche e le scritte del righello mantengono la loro dimensione fisica quando il riferimento viene ridimensionato. Le etichette in millimetri mostrano fino a due decimali; ≈ indica che il valore mostrato è stato arrotondato. Per righelli eccezionalmente lunghi, oltre 10 000 mm, la spaziatura delle tacche aumenta per mantenere reattivo l'editor.

Gli indicatori supportano le normali operazioni di selezione, raggruppamento, duplicazione, visibilità, blocco e stile del contorno. Non supportano cuciture, taglio, raggi degli angoli né misura dell'area. I progetti salvati conservano i tipi di indicatore modificabili e le loro dimensioni.

Disegna gli indicatori direttamente su un [layout di stampa](#printing), o importa i riferimenti di misura da Modello, per verificare la scala fisica. Gli indicatori disegnati in una scheda di stampa sono indipendenti da tutte le altre schede. Le loro etichette generate usano le unità del layout. Esporta il PDF e stampalo a Dimensioni effettive / 100%, poi misura un riferimento con un righello prima di tagliare.

## Cambia l'aspetto

Spessore del contorno (mm), in Aspetto, si applica a tutte le forme con contorno. Il valore predefinito è 0.35 mm; il ridimensionamento conserva lo spessore fisico.

Tieni premuto Maiusc mentre posizioni frecce, punte di freccia, righelli di riferimento o estremi di quota per vincolare la direzione a passi di 45°. Alt ignora l'aggancio alla griglia e agli oggetti mantenendo questo vincolo di angolo. Il terzo clic di una quota imposta comunque l'offset della linea di quota.

Per i mirini, fai clic sul centro, poi sull'estremità di un braccio: la distanza imposta il raggio e la direzione la rotazione. Tieni premuto Maiusc per passi di 45°. Sia il posizionamento con due clic sia il trascinamento supportano questo comportamento. Il posizionamento del quadrato di riferimento mantiene il comportamento di Maiusc tipico dei rettangoli.

Le etichette delle quote e le suddivisioni del righello seguono Impostazioni → Unità. I pollici in frazioni usano tacche da 1/16 di pollice ed etichette arrotondate a 1/64 di pollice, con ≈ per i valori approssimati. Cambiare unità conserva le dimensioni fisiche dei riferimenti.
