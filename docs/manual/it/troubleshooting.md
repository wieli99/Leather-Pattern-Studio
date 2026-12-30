# Risoluzione dei problemi e limitazioni

## Una scorciatoia non fa nulla
Fai clic sull'area di disegno. I comandi di una sola lettera sono disattivati nei campi e nei menu. Le trasformazioni richiedono una selezione.

## Non si riesce a creare una forma
Controlla che non ci siano dimensioni nulle, punti del cerchio allineati o campi numerici non validi. Esc annulla la costruzione senza aggiungerla alla cronologia.

## Si apre la variante sbagliata
Gli strumenti raggruppati ricordano la loro ultima variante. Apri il menu per scegliere esplicitamente, oppure scorri le varianti con il tasto del gruppo.

## L'applicazione non si avvia
Salva tutto il lavoro accessibile prima di ricaricare. Se l'avvio segnala un errore o va in timeout, ricarica e riprova online. Se continua a non funzionare, segnala l'errore e la versione dell'applicazione. Ricaricare non cancella intenzionalmente il recupero, ma mantieni file di progetto salvati indipendenti dall'archiviazione del browser.

## Uno strumento o una proprietà è disattivato
Controlla se la selezione è bloccata o non compatibile con lo strumento. Completa o annulla i disegni, le trasformazioni o le sessioni di cucitura in corso prima di cambiare le proprietà. Usa Modello per modificare la geometria di origine.

## Un plugin non funziona o blocca l'editor
Premi Ctrl/⌘+Alt+Maiusc+P per ricaricare senza plugin, poi disattiva o rimuovi il plugin in **Impostazioni → Plugin → Gestisci…**. Consulta [Se un plugin causa problemi](#plugins/if-a-plugin-causes-problems).

## Il recupero non è disponibile
Salva regolarmente i file di progetto. L'accesso all'archiviazione del browser e la sua persistenza dipendono dalle impostazioni del browser.

## Il caricamento offline non riesce
Carica prima una versione di produzione online e lascia completare la memorizzazione nella cache. Mantieni i file salvati indipendenti dalla cache del browser.

## La cartella dei progetti non è disponibile
L'applicazione desktop non riesce a raggiungere la cartella scelta in **Impostazioni → Cartella dei progetti**, per esempio perché la sua unità è scollegata o la cartella è stata spostata, rinominata o eliminata. Ricollega l'unità, oppure fai clic sul pulsante a forma di matita e scegli di nuovo la cartella. Nel frattempo Apri e Salva continuano a funzionare con le finestre di dialogo dei file. Consulta [Usa una cartella dei progetti sul desktop](#files/use-a-projects-folder-on-the-desktop).

## Un progetto manca su un altro dispositivo
I servizi di sincronizzazione copiano i file solo mentre sono in esecuzione, e alcuni saltano i tipi di file sconosciuti o i file di grandi dimensioni. Controlla che il servizio abbia finito su entrambi i dispositivi. Per Obsidian Sync, attiva **Sync all other types** su ogni dispositivo e controlla il limite di dimensione dei file del tuo piano. Consulta [Servizi di sincronizzazione](#files/sync-services).

## Compaiono copie di conflitto accanto a un progetto
I file con nome `Nome (conflitto …).leather` vengono salvati da **Conserva entrambe (salva una copia)** quando un file è cambiato sul disco prima del salvataggio. Apri entrambe le versioni, conserva quella che vuoi ed elimina o rinomina l'altra. Attendere che il servizio di sincronizzazione abbia finito prima di modificare su un altro dispositivo evita i conflitti. Consulta [File modificati su un altro dispositivo](#files/files-changed-on-another-device).

## La stampa ha la dimensione sbagliata
Esporta un PDF da un layout di stampa, stampalo a Dimensioni effettive / 100% e disattiva Adatta alla pagina. Misura un riferimento di misura stampato prima di tagliare. Lo zoom dell'anteprima non cambia le dimensioni esportate.

## Limitazioni attuali
L'editor è un'area di lavoro per cartamodelli in 2D. In Modello, scegli **Importa immagine**, seleziona un SVG, poi scegli **Converti in geometria modificabile** o **Importa come immagine**. La conversione modificabile parte con **Rileva linee di cucitura** selezionato. Consulta il sottoinsieme supportato e le omissioni in [File](#files/editable-svg-import). Unisci, Sottrai, Interseca ed Escludi supportano operazioni booleane su contorni chiusi, comprese curve e fori. L'unione di tracciati aperti ha requisiti propri sugli estremi. Consulta [Unisci](#transforms/join) e [strumenti booleani](#transforms/subtract-intersect-and-exclude) per le selezioni supportate.

## Segnala un bug
Fai clic sull'icona del bug a destra del numero di versione nella barra di stato di una delle due aree di lavoro. Su telefoni e finestre strette, scegli **Segnala un bug** nel menu **Altre azioni** dell'intestazione. Il JSON del progetto e le informazioni di sistema sono inclusi per impostazione predefinita; disattiva l'uno o l'altro per escluderlo. L'istantanea del progetto include le modifiche confermate non salvate, ma non i gesti non terminati. La segnalazione non salva né modifica il progetto.

Fai clic su **Apri segnalazione su GitHub**, compila i passaggi per riprodurre il problema, il comportamento atteso e quello effettivo, la frequenza ed eventuali screenshot, poi inviala su GitHub. Servono un account GitHub e una connessione a internet. Le segnalazioni inviate sono pubbliche, compresi eventuali testi del progetto o immagini incorporate che includi.

I progetti grandi non entrano nel link della segnalazione. Usa **Scarica JSON del progetto**, poi allega manualmente il file scaricato alla segnalazione. Aprire GitHub richiede una connessione a internet. Le informazioni di sistema comprendono browser e piattaforma, lingua, area di visualizzazione, rapporto dei pixel e stato della connessione; versione dell'app, area di lavoro e strumento attivo sono sempre inclusi.

![Finestra di segnalazione di un bug con le informazioni facoltative su progetto e sistema](/manual/images/bug-report.png)
