# Drucklayouts und Export

Druck-Tabs ordnen verknüpfte Kopien von Modellobjekten sowie unabhängigen Text, Bemaßungen, Kontrollmarken und Bilder auf echten Papierbögen an. Sie beginnen leer. Ein Projekt ohne Drucklayouts zeigt neben **Modell** einen Tab **A4**; wählen Sie ihn, um ein A4-Layout mit 10 mm Rand in den Projekteinheiten anzulegen. Das Projekt bleibt unverändert, bis Sie ihn wählen, und der Tab erscheint wieder, wenn Sie alle Layouts gelöscht haben. Wird eine Quelle im Modell bearbeitet, aktualisieren sich ihre verknüpften Druckkopien, ohne dass sich ihre Position oder Drehung im Druck ändert.

## Ein Layout anlegen und einrichten

Für ein anderes Papierformat oder mehrere Layouts:

1. Drücken Sie **+** neben den Arbeitsbereich-Tabs.
2. Wählen Sie A5–A0, Letter, Legal, Tabloid oder **Benutzerdefiniert**. Eigene Angaben für Breite, Höhe und Rand verwenden die gewählten Einheiten.
3. Wählen Sie Millimeter, Zoll dezimal oder Zoll in Brüchen. Wählen Sie eines der rechtsbündigen Papiersymbole für Hoch- oder Querformat; beim Darüberfahren erscheinen die Bezeichnungen.
4. Drücken Sie **Erstellen**. Doppelte Papierformate sind erlaubt; automatische Namen erhalten eine fortlaufende Nummer. Der Name folgt Formatänderungen, bis Sie ihn bearbeiten; ein bearbeiteter Name bleibt erhalten.

Klicken Sie mit der rechten Maustaste auf einen Druck-Tab und wählen Sie **Layouteinstellungen**, um einen Tab umzubenennen oder Papier, Rand und Einheiten zu ändern. Ein Wechsel der Einheiten rechnet die vorhandenen Maße um; er skaliert nie die Grafik. Der anfängliche Rand beträgt 10 mm. Die Maße müssen eine positive bedruckbare Fläche lassen und dürfen 5000 mm nicht überschreiten. Jedes Layout unterstützt bis zu 500 Seiten. **Layout löschen** im selben Tab-Menü entfernt dieses Layout nach einer Bestätigung; Rückgängig stellt es wieder her.

![Reine Symbolauswahl für Hoch- und Querformat](/manual/images/print-orientation.png)

Ziehen Sie Druck-Tabs nach links oder rechts, um sie neu anzuordnen. Eine leere gestrichelte Kontur reserviert den Zielplatz, während die benachbarten Tabs zur Seite rücken. Ein schwebender Tab folgt dem Zeiger. Esc bricht ab; Ablegen außerhalb der Tab-Leiste lässt die Reihenfolge unverändert. Modell bleibt an erster Stelle. Die Reihenfolge wird mit dem Projekt gespeichert und unterstützt Rückgängig/Wiederholen.

![Zielkontur eines Druck-Tabs](/manual/images/reorder-tabs.png)

## Direkt auf einem Druck-Tab zeichnen

Die linke Werkzeugleiste verwendet dieselbe Anordnung der Schaltflächen, dieselbe Auswahlhervorhebung und dieselben Kürzelbeschriftungen wie im Modell. Der Druck behält seinen eigenen Werkzeugsatz: Auswählen, Verschieben, Drehen, Spiegeln, Ausrichten und verteilen, Text, Bemaßungen, Zeichenwerkzeuge, Bild importieren, Rückgängig, Wiederholen und Einpassen.

Wählen Sie **Text (T)**, **Bemaßungen (D)**, **Zeichenwerkzeuge (A)** oder **Bild importieren** unter Ausrichten und verteilen in der Druckwerkzeugleiste. Bemaßungen enthält Bemaßung, Maßquadrat und Maßlineal; D und Umschalt+D schalten durch diese Varianten. Zeichenwerkzeuge enthält Pfeil, Pfeil ohne Schaft und Fadenkreuz; A und Umschalt+A schalten durch diese Varianten. Platzieren, Zahlenfelder beim Konstruieren (Tab wechselt hinein, Eingabe bestätigt und kehrt zur Zeichenfläche zurück), Umschalt-Beschränkungen, das Umgehen des Fangens mit Alt und das Abbrechen funktionieren wie im Modell. Bemaßungen verwenden die Einheiten dieses Layouts.

Neue Objekte gehören nur zum aktiven Druck-Tab. Sie werden nie mit dem Modell oder einem anderen Druck-Tab verknüpft oder abgeglichen. Wählen Sie ein unabhängiges Objekt aus, um seine Eigenschaften unter Seiten in der rechten Seitenleiste zu bearbeiten. Doppelklicken Sie auf Text auf dem Papier, um ihn zu bearbeiten; Strg/⌘+Eingabe übernimmt und Esc bricht ab. Der Bildimport verwendet dieselben Formate und dieselbe anfängliche, an die Ansicht angepasste Größe wie im Modell. Jedes fertige Erstellen oder Bearbeiten ist ein Rückgängig-Schritt; ein Tab-Wechsel bricht unfertiges Platzieren ab.

![Text- und Bemaßungswerkzeuge auf einem Druck-Tab](/manual/images/print-drawing-tools.png)

## Objekte importieren und anordnen

Beide Objektlisten scrollen unabhängig, wenn sie viele Zeilen enthalten, wie die Objektliste im Modell. Ihre Überschriften bleiben über den scrollenden Zeilen.

Der Bereich **Modellobjekte** zeigt die Hierarchie der Quellobjekte und Ordner. Ein Klick außerhalb der Liste Modellobjekte oder ein Tab-Wechsel hebt die Quellauswahl auf. Drücken Sie **Importieren** neben einem Objekt oder Ordner. Wiederholte Importe erzeugen unabhängige verknüpfte Platzierungen. Importierte Ordner behalten ihre Verschachtelung und die Zugehörigkeit ihrer Quellen: Künftige Ergänzungen erscheinen, und entfernte Quellmitglieder verschwinden.

Fahren Sie in einem der beiden Bereiche Modellobjekte über ein Objekt oder einen Ordner, um eine Vorschau der Quellgrafik zu sehen. Ziehen Sie ausgewählte Quellzeilen auf das Papier, um verknüpfte Kopien gemeinsam zu platzieren; ihre Anordnung zueinander bleibt erhalten. Über einem Bogen folgt eine Platzierungsvorschau dem Zeiger; lassen Sie los, um zu importieren. Die Ränder des Bogens setzen die Grafik an die nächste bedruckbare Position. Ablegen außerhalb des Papiers bewirkt nichts; Esc oder Rechtsklick bricht ab.

![Ziehen einer Quellgrafik auf einen Bogen vor dem Loslassen](/manual/images/print-drag-preview.png)

![Vorschau eines Quellordners beim Darüberfahren](/manual/images/object-hover-preview.png)

![Ausgewählte Druckobjekte an das Ende der Liste verschieben](/manual/images/reorder-print-objects.png)

## Druckobjekte verschieben und drehen

Wählen Sie eine Zeile unter **Druckobjekte** aus oder klicken Sie auf eine Grafik auf dem Papier. Umschalt+Klick auf Zeilen wählt einen Bereich; Strg/⌘+Klick schaltet einzelne Zeilen um. Ziehen Sie auf leerem Papier einen Auswahlrahmen, um mehrere Platzierungen auszuwählen; Umschalt erweitert die Auswahl.

- Ziehen Sie ausgewählte Grafik, um sie zu verschieben; ziehen Sie ihren Drehring, um sie zu drehen. Loslassen wendet an.
- Wählen Sie Objekte aus, bevor Sie **Verschieben (G)** oder **Drehen (E)** wählen, um Zahlenwerte, Achsgriffe und Bezugspunkt-Einstellungen zu nutzen. Die Ziele sind beim Öffnen des Werkzeugs bestätigt. Klicken Sie auf **Objekte wählen**, um neu zu wählen, und auf **Auswahl bestätigen**. Während der Wahl ersetzen Klicks auf der Zeichenfläche die Auswahl, und Umschalt+Klick schaltet um; Umschalt+Klick im Bereich wählt weiterhin einen Bereich. Gizmos und Anwenden warten auf die Bestätigung. Ausstehende Änderungen an beibehaltenen Zielen bleiben erhalten. Drücken Sie Tab, um in die Felder zu wechseln. Verschiebewerte sind relative Abstände in den Einheiten des Layouts; die Drehung ist in Grad.
- Verwenden Sie die gemeinsame Symbolzeile **Bezugspunkt** (fahren Sie über ein Symbol, um seinen Namen zu sehen): **Begrenzungsrahmen** verwendet die Mitte der gemeinsamen Begrenzung, **Median** den gleich gewichteten Mittelwert der Objektmitten, und **Benutzerdefiniert** beginnt das Setzen. Klicken Sie erneut auf Benutzerdefiniert oder drücken Sie **V**, um erneut zu setzen; klicken Sie, um den Punkt zu platzieren. Esc stellt den vorherigen Bezugspunktmodus wieder her, ohne die Vorschau zu verwerfen. Alt umgeht das Fangen an Positionen. Neue Werkzeugsitzungen beginnen mit Begrenzungsrahmen. Wählen Sie einen Ordner aus, um seinen Inhalt gemeinsam zu transformieren.
- Bei Vorschauen eigener Werkzeuge übernehmen Anwenden, Eingabe oder Rechtsklick; Esc oder Abbrechen verwirft. Schließen Sie die Vorschau ab, bevor Sie etwas anderes bearbeiten.
- Drehschritte betragen normalerweise 1°, mit Umschalt 5°, mit Strg 10°, oder mit Alt dreht sich das Objekt frei.

## Verknüpfte und unabhängige Kopien verwalten

- **Ausblenden** und **Sperren** betreffen nur Druckinstanzen. Sichtbarkeit und Sperre im Modell sind davon unabhängig.
- Die **Ketten**-Schaltfläche nach Ausblenden und Sperren löst ein importiertes Objekt sofort vom Modell und behält dabei seine aktuelle Geometrie, Maße, Texte, Bilder, Stile und Nähte. Wird ein importierter Ordner gelöst, wird sein gesamter aktueller Teilbaum eingefroren, und die Mitgliedschaft wird nicht mehr aktualisiert. Auch einzelne untergeordnete Elemente lassen sich lösen; ihr Ordner folgt dann nicht mehr der Mitgliedschaft im Modell (siehe unten). Gelöste Grafik übersteht Änderungen oder das Löschen ihrer Quelle im Modell.
- Ein gelöster Eintrag zeigt eine deaktivierte Schaltfläche mit **unterbrochener Kette**. Ihr Hinweis lautet „Nicht verknüpft. Kann nicht erneut verknüpft werden; mit Rückgängig die Verknüpfung wiederherstellen.“ Es gibt keine Aktion zum erneuten Verknüpfen; das normale Rückgängig stellt die Verknüpfung wieder her, und Wiederholen löst sie erneut. Das Lösen ist ein Rückgängig-Schritt. Lokal angelegte Ordner haben keine Ketten-Schaltfläche.
- Strg/⌘+C kopiert ausgewählte Druckplatzierungen; Strg/⌘+V fügt Kopien am Zeiger ein und behält dabei ihren Abstand zum Zeiger beim Kopieren bei, genau wie im Modell. Halten Sie den Zeiger über der Druck-Zeichenfläche und schließen Sie laufende Bearbeitungen zuerst ab. Alle auswählbaren Objekte und Gruppen lassen sich zwischen Modell und Druck-Tabs sowie zwischen Druck-Tabs kopieren. Eingefügte Druckobjekte sind unabhängige Momentaufnahmen; eingefügte Modellobjekte sind gewöhnliche unabhängige Objekte. Physische Maße und Darstellung bleiben auch bei unterschiedlichen Einheiten der Tabs erhalten.
- Ein Rechtsklick auf einen Eintrag unter Druckobjekte bietet **Duplizieren**, **Gruppieren** und **Löschen**. Ein Rechtsklick auf einen ausgewählten Eintrag behält die Auswahl bei; ein Rechtsklick auf einen anderen Eintrag wählt diesen aus. **Duplizieren** übernimmt den Verknüpfungsstatus des Originals, während Kopieren und Einfügen immer unabhängige Objekte erzeugt. **Gruppieren** gruppiert ausgewählte Elemente derselben Ebene.
- Doppelklicken Sie auf den Namen einer Zeile, um sie lokal umzubenennen.
- Ziehen Sie Zeilen, um sie neu anzuordnen. Eine leere gestrichelte Kontur zeigt das Ziel, und benachbarte Zeilen rücken zur Seite. Verwenden Sie die obere oder untere Hälfte einer Objektzeile, um Elemente davor oder dahinter einzufügen; die Mitte einer Ordnerzeile fügt sie am Ende des Ordners ein. Wird eine ausgewählte Zeile gezogen, bewegen sich die ausgewählten verschiebbaren Elemente gemeinsam in Baumreihenfolge. Eine schwebende Vorschau zeigt die Anzahl der verschobenen Elemente. Legen Sie auf der umrandeten Fläche unter der letzten Zeile ab, um ein freies Element auf der obersten Ebene anzuhängen. Neu anordnen innerhalb eines importierten Ordners lässt ihn verknüpft. Werden Zeilen in einen importierten Ordner hinein- oder aus ihm herausverschoben, folgt dieser Ordner nicht mehr der Mitgliedschaft im Modell (siehe unten). Esc bricht ab. Jede abgeschlossene Verschiebung ist ein Rückgängig-Schritt.
- **Löschen** entfernt Druckplatzierungen. Wird ein ganzer importierter Ordner gelöscht, wird er entfernt; andere Importe sind nicht betroffen.

Ein importierter Ordner ist entweder als Ganzes oder Mitglied für Mitglied verknüpft, nie teilweise:

- Solange ein importierter Ordner intakt ist, werden Objekte und Unterordner, die im Modellordner hinzugefügt, geändert oder gelöscht werden, auch in diesem Import hinzugefügt, geändert oder gelöscht.
- Wird ein einzelnes Mitglied gelöscht, gelöst oder aus dem Ordner verschoben, oder eine andere Zeile hineinverschoben, wird er zu einem gewöhnlichen Druckordner. Seine übrigen Objekte bleiben einzeln verknüpft und folgen weiterhin Änderungen an Geometrie, Stil und Löschen, aber Objekte, die dem Modellordner hinzugefügt werden, werden nicht mehr importiert. Intakte Unterordner bleiben als ganze Ordner verknüpft. Der Ordner verliert seine Ketten-Schaltfläche. Mit Rückgängig stellen Sie die Verknüpfung des ganzen Ordners wieder her.
- Sie können einen Ordner und jedes seiner Mitglieder beliebig oft importieren, auch ein Mitglied, das bereits Teil eines importierten Ordners ist. Jeder Import ist eine eigene Verknüpfung; Löschen oder Lösen eines Imports betrifft die anderen nicht.

![Bedienelemente für verknüpfte und gelöste Druckobjekte](/manual/images/print-unlink.png)

Wählen Sie **Spiegeln (M)**, um ausgewählte Platzierungen zu spiegeln. Wählen Sie im Werkzeugbereich X, Y oder eine diagonale Achse, oder klicken Sie auf eine gerade Kante der Grafik. Lokale/globale Achsen und Bezugspunkt-Einstellungen funktionieren wie im Modell. Anwenden, Eingabe oder Rechtsklick übernimmt; Esc oder Abbrechen verwirft die Vorschau. Spiegeln wirkt auf verknüpfte Druckplatzierungen, auch auf Text und Bilder, und bleibt beim Speichern und Exportieren erhalten.

![Werkzeug Spiegeln mit Achsenauswahl und Vorschau verknüpfter Grafik](/manual/images/print-mirror.png)

![Kontextmenü eines Druckobjekts](/manual/images/print-object-menu.png)

Geometrie, Maße, Texte, Bilder, Stile und Nähte der Quelle bleiben verknüpft, bis Sie eine Druckkopie lösen. Verschieben oder Drehen einer Quelle im Modell verschiebt oder dreht vorhandene Druckplatzierungen nicht. Wird eine Quelle gelöscht, werden ihre verknüpften Druckkopien im selben Rückgängig-Schritt entfernt. Rückgängig/Wiederholen gilt gemeinsam für Modell und alle Druck-Tabs.

Kehren Sie zum Modell zurück, um Quellgeometrie zu bearbeiten, Schnittteile zu skalieren oder Stile einzufügen. Druck-Tabs bieten Text, Bemaßungen, Kontrollmarken und Bildimport für seitenbezogene Anmerkungen.

![Drucklayout mit Bereichen für verknüpfte Quellen und Druckobjekte, Zoll-Linealen, Maßen, Nähten und Bildern](/manual/images/print-layout.png)

![Drehring im Auswahlmodus](/manual/images/print-gizmo.png)

![Drehvorschau mit Gradanzeige](/manual/images/print-rotation-readout.png)

## Druckobjekte ausrichten und verteilen

Wählen Sie Platzierungen oder Gruppen aus und wählen Sie **Ausrichten und verteilen (L)** in der Druckwerkzeugleiste. Der Bereich entspricht [Ausrichten und verteilen](#transforms/align-and-distribute) im Modell: Wählen Sie höchstens eine horizontale und eine vertikale Anordnung, einen Bezug unter **Relativ zu** und gleiche oder exakte **Abstände**. Eine ausgewählte Gruppe bewegt sich wie ein Objekt. Positionen verwenden die Einheiten des Layouts und die äußere Begrenzung jeder Platzierung; angehängte Nähte verbreitern ihr Schnittteil nicht.

Solange der Bereich geöffnet ist, verschiebt Ziehen auf der Zeichenfläche keine Grafik, und es gibt keinen Bezugspunkt. Anwenden, Eingabe oder Rechtsklick verschiebt die Platzierungen in einem Rückgängig-Schritt; Esc oder Abbrechen verwirft die Vorschau, und V kehrt zu Auswählen zurück. Relativ zu und Abstände gelten gemeinsam mit dem Modell.

## Seiten und Zusammensetzen

Weiße Bögen zeigen das echte Papier; gestrichelte eingerückte Linien zeigen die bedruckbaren Flächen. Graue Zwischenräume trennen die Bögen auf dem Bildschirm und fügen der Grafik keinen Abstand hinzu. Halten Sie **Strg**, um an freien Kanten **+**-Schaltflächen einzublenden, und klicken Sie dann auf eine, um einen leeren Nachbarbogen hinzuzufügen.

Grafik, die eine bedruckbare Grenze überschreitet, wird auf benachbarte Bögen verteilt, die nach dem Platzieren oder nach Änderungen an der Quelle automatisch hinzugefügt werden. Passende Halbrauten liegen innerhalb jedes geschlossenen Schnittteils an der Seitengrenze. Schneiden Sie die angrenzenden Ränder entlang der gestrichelten Linien ab, setzen Sie die Hälften zu vollständigen Rauten zusammen und kleben Sie die Kanten zusammen. Die Marken bleiben auf dem Schnittteil, nachdem das überschüssige Papier abgeschnitten ist. Passende Kennungen der Seitenpaare liegen abseits der Rautenspitzen und unterscheiden die Verbindungen; wo der Platz knapp ist oder eine konkave Kontur in ihren Bereich schneidet, entfallen die Beschriftungen. Schnittteile, die eine Seitengrenze nur berühren, erhalten keine Verbindungsmarke. Schmale Bereiche erhalten kleinere Rauten; sehr kleine Bereiche und offene Pfade erhalten keine automatische Verbindungsmarke. Der Abschnitt Seiten ist eine schreibgeschützte Liste der Bögen und der Objekte darauf. Ein Objekt, das über mehrere Bögen reicht, erscheint unter jedem davon.

![Montagerauten innerhalb eines Schnittteils über vier Bögen](/manual/images/print-assembly.png)

Halten Sie **Strg**, um +-Symbole zum Hinzufügen von Seiten, Schaltflächen zum Löschen von Seiten und Seitennummern anzuzeigen (von oben links nach unten rechts, leere Felder werden übersprungen). Strg+Klick auf freies Papier schaltet die Seitenauswahl um; davorliegende Objekte haben Vorrang. Entf/Rücktaste löscht ausgewählte Seiten und ihre Objekte, verweigert dies aber, wenn ein betroffenes Objekt auch auf einer nicht ausgewählten Seite liegt. Wählen Sie jede Seite aus, die dieses Objekt enthält, um es zu löschen. Werden alle Bögen gelöscht, bleibt ein leerer Bogen übrig.

Die Löschen-Schaltfläche entfernt ihre Seite samt Grafik mit denselben Einschränkungen für seitenübergreifende Grafik wie Entf/Rücktaste.

Ziehen Sie freies Papier mit gedrückter Strg-Taste, um eine Seite samt Inhalt zu verschieben. Eine Seite mit seitenübergreifendem Objekt lässt sich nicht verschieben. Legen Sie sie an einer Einfügekante ab: Waagrechtes Einfügen schiebt die zusammenhängende Zeile nach rechts, senkrechtes Einfügen schiebt die zusammenhängende Spalte nach unten. Kurzes Ziehen behält den ursprünglichen Platz. Die Lücke an der Quelle schließt sich innerhalb ihrer zusammenhängenden Zeile oder Spalte; vorhandene Lücken und nicht betroffene Bögen bleiben, wo sie sind. Das Einfügen wird auch verweigert, wenn es gemeinsame Grafik teilen würde. Der Zielbogen erscheint als leere gestrichelte Kontur, verdrängte Bögen zeigen ihre neuen Positionen in der Vorschau, und eine schwebende Seitenminiatur folgt dem Zeiger. Halten Sie Strg und beginnen Sie auf leerem Papier auf der Zeichenfläche, nicht in der schreibgeschützten Liste Seiten. Die vorgeschlagene Anordnung erscheint vor dem Loslassen in der Vorschau; Esc oder Rechtsklick bricht ab.

![Zielkontur einer Seite beim Ziehen mit Strg](/manual/images/reorder-pages.png)

![Seitenauswahl mit Strg und vorübergehende Nummerierung](/manual/images/print-page-selection.png)

Neue Druck-Tabs passen alle Bögen ein und zentrieren sie. Bei der Rückkehr zu einem Tab wird seine Ansicht wiederhergestellt. Werkzeugeinstellungen öffnen sich oben links neben den Werkzeugen. Der Rasterfang richtet außerdem Grafikmitten an Seitenmitten aus und zeigt Ausrichtungslinien; Alt umgeht das Fangen. Alt+Rechtsklick spiegelt die angeklickte Platzierung entlang ihrer lokalen Achsen von links nach rechts; mit zusätzlich Strg von oben nach unten.

Das Mausrad verschiebt die Ansicht senkrecht; waagrechtes Scrollen auf dem Trackpad verschiebt sie waagrecht. Strg/⌘+Mausrad zoomt um den Zeiger, und Leertaste+Ziehen verschiebt die Ansicht. Das Symbol **Einpassen** (ein Rechteck in vier Rahmenecken) unter Wiederholen zeigt alle Bögen. Ohne Grafik stellt Einpassen oder Strg/⌘+Umschalt+F die standardmäßige, auf die Seiten zentrierte Ansicht wieder her. Rückgängig und Wiederholen verwenden dieselben Pfeilschaltflächen wie im Modell, unter einer Trennlinie. Das Fangen beim Verschieben lässt sich unter der Zeichenfläche abschalten; Alt umgeht das Fangen vorübergehend. Maße, Bemaßungen und Beschriftungen von Maßhilfen im Druck verwenden die Einheiten des Layouts, auch wenn das Modell andere Einheiten verwendet. Beliebiger Text bleibt unverändert.

## Vorschau und Export

1. Aktivieren Sie den Druck-Tab und drücken Sie in der Kopfzeile auf **Exportieren**.
2. Wählen Sie **PDF**, **SVG**, **PNG (300 DPI)** oder **DXF (Schneidebenen)**.
3. Prüfen Sie die erzeugte, nicht bearbeitbare Vorschau. Verwenden Sie Vorherige/Nächste Seite und Vorschauzoom.
4. Drücken Sie **Exportieren**, um die erzeugte Datei herunterzuladen. Die Desktop-Anwendung fragt stattdessen, wo sie gespeichert werden soll, und beginnt dort, wohin das Projekt zuletzt exportiert wurde; siehe [Desktop-Anwendung](#files/desktop-application).

Ein PDF enthält alle Bögen als Vektorseiten mit eingebetteten Bildern. SVG und PNG erzeugen eine Datei pro Bogen; mehrere Bögen werden als nummerierte Dateien in einem ZIP gepackt. Die Seiten laufen von links nach rechts, dann von oben nach unten, einschließlich absichtlich hinzugefügter leerer Seiten. SVG enthält physische Maße in Millimetern und eine eingebettete Druckschrift; PNG enthält Metadaten zur Auflösung von 300 DPI.

![Erzeugte PDF-Vorschau mit Formatauswahl und Seitennavigation](/manual/images/print-preview.png)

Drucken Sie das PDF in **Tatsächlicher Größe / 100 %** und deaktivieren Sie „An Seite anpassen“. Prüfen Sie eine gedruckte Maßhilfe mit einem Lineal, bevor Sie Material zuschneiden. Der Zoom der Browservorschau ändert die exportierten Maße nicht. Sehr großes Papier kann die Speichergrenzen für Rastergrafik überschreiten; wählen Sie PDF oder SVG, wenn die PNG-Erzeugung dies meldet.

Export und PDF-Vorschau funktionieren offline, sobald das Zwischenspeichern abgeschlossen ist. Siehe [Dateien, Wiederherstellung und Offline-Nutzung](#files).

### DXF für Schneidesoftware

DXF lädt eine zusammenhängende Zeichnung in Originalgröße in Millimetern herunter, aufgeteilt in farbcodierte Ebenen, die Schneidesoftware getrennten Arbeitsgängen zuordnen kann. Wählen Sie neben dem Format die gewünschten Ebenen aus:

- **Schnittkonturen** (Ebene `CUT`, rot): Konturen der Schnittteile und Ausschnittflächen.
- **Stichlöcher** (Ebene `STITCH_HOLES`, blau): jedes Stichloch in seiner gedruckten Größe und seinem Winkel. Runde Löcher sind Kreise; französische, japanische und flache Löcher sind geschlossene Konturen.
- **Markierungen** (Ebene `MARKINGS`, grün): Konturen von Schärf- und Klebeflächen sowie gestrichelte oder gepunktete Konturen wie Faltlinien, zum Ritzen oder Gravieren.

![DXF-Export mit Ebenen für Schnitt, Stichlöcher und Markierungen](/manual/images/print-dxf-layers.png)

Die Datei führt zuerst die Markierungen auf, dann die Stichlöcher, dann die Schnittkonturen; innerhalb jeder Ebene stehen umschlossene Konturen wie Ausschnitte vor der Kontur, die sie umgibt. Software, die der Dateireihenfolge folgt, erledigt daher innere Arbeiten, bevor sie ein Schnittteil freischneidet. Alle Dateien eines Layouts teilen denselben Ursprung, egal welche Ebenen Sie wählen, sodass getrennte Loch- und Schnittdateien deckungsgleich bleiben. Elemente übernehmen ihre Farbe von ihrer Ebene, sodass das Umfärben einer Ebene in Ihrer Schneidesoftware auch ihren Inhalt umfärbt. Lässt sich eine Stichreihe nicht berechnen, nennt der Dialog das Schnittteil, und der Export wird ohne diese Stichreihe fortgesetzt. Vollständige Konturen überschreiten Papiergrenzen ohne Beschneidung; Papierränder, Bildschirmzwischenräume und Montagemarken entfallen. Platzierung, Drehung, Spiegelung und wiederholte Kopien bleiben erhalten. Text, Bilder, Bemaßungen, Kontrollmarken und Füllmuster entfallen. Die Vorschau zeigt jede Ebene in ihrer Farbe auf weißem Hintergrund. Enthalten die gewählten Ebenen nichts, sagt der Dialog dies, und Exportieren bleibt deaktiviert.

Kurven werden als dicht aufeinanderfolgende gerade Segmente exportiert. Geschlossene Konturen, auch geschlossene Kurven und Vollkreisbögen, bleiben geschlossen; offene Pfade bleiben offen. Übermäßig komplexe Konturen oder Layouts melden einen Exportfehler, statt die Genauigkeit zu verringern. Importieren Sie in Millimetern, wenn Ihre Schneidesoftware die Einheiten nicht erkennt. Prüfen Sie nach dem Import ein bekanntes Maß. Ordnen Sie Schnittteile an und stellen Sie Schnittbreite, Schneidreihenfolge und Maschineneinstellungen in Ihrer Schneidesoftware ein. Der DXF-Export verschachtelt keine Schnittteile und entfernt keine überlappenden Kopien.
