# Auswahl und Kurvenbearbeitung

Klicken Sie auf eine Kante, um nur dieses Objekt auszuwählen, auch wenn es bereits Teil einer Mehrfachauswahl ist, oder ziehen Sie über einen leeren Bereich, um vollständig umschlossene Konturen auszuwählen. Umschalt+Klick schaltet die Auswahl um; Umschalt+Ziehen fügt hinzu. Strg+Klick bezieht Innenflächen ein; Strg+Ziehen bezieht geschnittene Konturen ein. Strg/⌘+A wählt alles aus.

## Segmente auswählen

Segmente auswählen erfasst Teile von Konturen statt ganzer Objekte. Drücken Sie **2**, drücken Sie bei aktivem Auswählen **V** oder **Umschalt+V**, oder halten Sie die Schaltfläche Auswählen gedrückt und wählen Sie **Segmente auswählen**; mit **1** kehren Sie zur Objektauswahl zurück. Ein Segment ist der Teil einer Kontur zwischen Schnittpunkten mit anderen sichtbaren Konturen, spitzen Ecken, offenen Enden und Kurvenankern, also dieselben Abschnitte, die [Stutzen](#transforms/trim) entfernt. Das Segment unter dem Zeiger wird beim Darüberfahren hervorgehoben.

Klicken Sie auf ein Segment, um es auszuwählen; Umschalt+Klick fügt Segmente hinzu oder entfernt sie. Ziehen Sie über einen leeren Bereich, um vollständig umschlossene Segmente auszuwählen; Strg+Ziehen wählt auch Segmente aus, die den Rahmen schneiden, und Umschalt+Ziehen erweitert die Auswahl. Strg/⌘+A wählt alle Segmente sichtbarer, entsperrter Objekte aus. Ausgeblendete und gesperrte Objekte werden übersprungen. Esc hebt die Auswahl auf; ein weiteres Esc kehrt zur Objektauswahl zurück.

Wie bei Objekten verschiebt Ziehen keine Segmente. Drücken Sie **G** zum Verschieben, **E** zum Drehen, **S** zum Skalieren oder **M** zum Spiegeln der ausgewählten Segmente, mit dem gewohnten Transformationsbereich, Gizmo und Bezugspunkt. Beim Transformieren lösen sich die Segmente von ihren Formen: Jede Form wird an den Segmentenden geteilt, und die Segmente werden eigene Objekte in derselben Gruppe. Ecken ist für Segmente nicht verfügbar. Alt+Klick auf eine Kontur fügt einen Ankerpunkt ein, der das Segment dort teilt. Entf oder Rücktaste entfernt die ausgewählten Segmente aus ihren Formen. **Trennen** (Strg/⌘+Umschalt+D) macht sie zu eigenen Objekten, ohne sie zu verschieben. **Duplizieren** (Strg/⌘+D) fügt versetzte Kopien hinzu, und Strg/⌘+C kopiert sie zum Einfügen; die ursprünglichen Formen bleiben ganz. Jeder Vorgang ist ein Rückgängig-Schritt und lässt Segmente auswählen aktiv, mit den entstandenen Segmenten ausgewählt. Während Sie Segmente transformieren, bleiben andere Werkzeuge nicht verfügbar, bis Sie anwenden oder abbrechen; ein Wechsel zwischen Verschieben, Drehen, Skalieren und Spiegeln beginnt wieder bei den ursprünglichen Segmenten, und Esc kehrt zu ihnen zurück.

Halten Sie Strg, um Segmentlängen anzuzeigen. Wenn ein Segment eine ganze gerade Kante umfasst, klicken Sie auf seine Länge, um diese Kante wie bei der Objektauswahl zu bearbeiten.

![Ausgewählte Segmente mit Längen und Segmentaktionen](/manual/images/segment-selection.png)

## Ankerpunkte und Kurven bearbeiten

Alt+Klick auf eine Kante, die kein Text ist, fügt dort einen Ankerpunkt ein, wo das unterstützt wird. Wählen Sie einen einzelnen Pfad aus, um seine Ankerpunkte zu ziehen. Sie können Alt beim Klicken oder Ziehen sichtbarer Ankerpunkte und Kurvengriffe gedrückt halten. Ziehen Sie bei Kontrollpunktkurven die Griffe, um die Kurve zu formen; ein Doppelklick auf einen Ankerpunkt schaltet zwischen spitz und glatt um. Die Schaltflächen Spitz und Glatt finden Sie auch unter Eckpunktkoordinaten.

Halten Sie beim Ziehen eines Ankerpunkts Umschalt, um die Bewegung auf 45°-Schritte von seiner ursprünglichen Position zu beschränken, entlang der Achsen der Zeichenfläche, auch bei gedrehten Objekten. Drücken oder lösen Sie Umschalt während des Ziehens, um die Beschränkung sofort umzuschalten. Raster- und Objektfang wirken nur, wenn sie diese Richtung beibehalten; Alt umgeht das Fangen und behält die Winkelbeschränkung bei. Kurvengriffe verhalten sich wie gewohnt. Die Statusleiste unten links zeigt die Verschiebung in X/Y mit Vorzeichen gegenüber der ursprünglichen Position des Ankerpunkts in Ihren gewählten Einheiten, einschließlich Fangen und Beschränkungen. Esc bricht die Bearbeitung ab.

![Mit Umschalt beschränkte Bewegung eines Ankerpunkts](/manual/images/vertex-snap.png)

Entf oder Rücktaste entfernt die Auswahl, wenn die Zeichenfläche oder eine Objektzeile den Fokus hat. Umschalt+Klick auf Objektzeilen wählt einen zusammenhängenden Bereich, Strg/⌘+Klick schaltet einzelne Zeilen zum Löschen um. Während Sie ein Objekt umbenennen, bearbeiten diese Tasten seinen Namen. Strg/⌘+D dupliziert die Auswahl. Zum Verschieben, Drehen oder Skalieren siehe [Transformationen](#transforms).

Umgewandelte Nahtpfade lassen sich im Auswahlmodus auswählen, um ihre Geometrie zu bearbeiten. Alt+Klick fügt einen Ankerpunkt ein; ziehen Sie Ankerpunkte oder Kurvengriffe, um die Linie umzuformen. Die Naht folgt diesen Änderungen und bleibt über eingefügte Ankerpunkte hinweg durchgehend. Öffnen Sie **Nahtlinie**, um die Naht-Einstellungen zu ändern.

Doppelklicken Sie auf einen Ankerpunkt einer Polylinie, um ihn mit Griffen glatt zu machen; ein weiterer Doppelklick macht ihn wieder spitz. Halten Sie beim Ziehen eines Kurvengriffs Alt, um ihn unabhängig zu bewegen. Ziehen ohne Alt spiegelt wieder beide Griffe.

Ausgewählte Rechtecke zeigen vier Eckanker. Wird einer frei gezogen, wird das Rechteck in ein geschlossenes Polygon umgewandelt; ein Doppelklick macht diese Ecke glatt. Andere abgerundete Ecken behalten ihre Rundung. Ein bloßer Klick lässt das Rechteck unverändert.

## Duplizieren, kopieren und einfügen

Strg/⌘+D dupliziert die Auswahl. Strg/⌘+C kopiert ausgewählte Objekte in die Zwischenablage des Systems; Strg/⌘+V fügt sie ein, einschließlich der Nähte. Im Modell funktionieren beide Befehle auch, nachdem der Zeiger die Zeichenfläche verlassen hat; dann gilt seine letzte Position auf der Zeichenfläche. Bewegen Sie den Zeiger vor dem Einfügen an die gewünschte Stelle der Zeichenfläche, um die Kopien dort zu platzieren. Auf Druck-Tabs muss der Zeiger für beide Befehle auf der Zeichenfläche bleiben. Jedes Objekt behält beim Kopieren seinen Abstand zum Zeiger. Einfügen funktioniert über Tabs und Sitzungen hinweg und erzeugt einen Rückgängig-Schritt. Schließen Sie laufende Bearbeitungen ab, bevor Sie kopieren oder einfügen. Beim Tippen in einem Feld kopieren und fügen die Befehle dessen Text ein.

## Darstellung kopieren

Ein Rechtsklick auf ein Objekt im Bereich Modellobjekte bietet **Duplizieren**, **Stil kopieren**, **Stil einfügen** und **Umbenennen**. Ein Rechtsklick auf eine ausgewählte Zeile behält die Mehrfachauswahl bei; sonst wird diese Zeile ausgewählt. Duplizieren und Stil einfügen wirken auf die Auswahl, Stil kopieren und Umbenennen auf das angeklickte Objekt.

Stil kopieren kopiert Füllfarbe, Deckkraft und Füllmodus sowie Farbe, Deckkraft und Stil der Kontur in die Zwischenablage des Systems. Strg/⌘+V auf der Zeichenfläche oder einer Objektzeile oder Stil einfügen im Menü überträgt ihn in einem Rückgängig-Schritt auf ausgewählte Objekte mit füllbarer Fläche. Offene Pfade und Text werden übersprungen. Der Standardstil kopiert die aktuelle Farbe des Farbschemas und 5 % Deckkraft, ohne die Auswahlhervorhebung. Stil einfügen erscheint erst, nachdem Stil kopieren einen Stil in diesem Editor gespeichert hat. Einfügen über das Menü verwendet diese gespeicherte Kopie ohne Leseberechtigung für die Zwischenablage. Ist das Schreiben in die Zwischenablage des Systems blockiert, funktionieren Kopieren und Strg/⌘+V innerhalb dieses Editors trotzdem. Werden erneut Objekte kopiert, fügt Einfügen wieder Objekte ein.

![Kontextmenü eines Objekts](/manual/images/object-context-menu.png)

## Objekte ausblenden und sperren

Mit den Augen- und Schlosssymbolen rechts in jeder Objektzeile blenden Sie ein Objekt aus oder ein bzw. sperren oder entsperren es, ohne es vorher auszuwählen. Ein gefülltes graues Schloss kennzeichnet ein selbst gesperrtes Objekt oder eine selbst gesperrte Gruppe; ein offenes Schloss ist nur umrandet. Das Umschalten eines anderen Objekts behält Ihre Auswahl bei. Diese Schaltflächen sind während unfertiger Zeichnungen, Eigenschaftsänderungen und Vorschauen von Bearbeitungswerkzeugen deaktiviert; wenden Sie die Bearbeitung an oder brechen Sie sie ab, um sie wieder zu aktivieren. Ausgeblendete Objekte bleiben im Bereich, verschwinden aber von der Zeichenfläche, aus dem Fangen und aus dem Einpassen. Um eines zu finden, fahren Sie über seine Zeile oder über die Zeile einer Gruppe, die es enthält; eine gestrichelte Kontur zeigt, wo es auf der Zeichenfläche liegt. Ausblenden behält die Auswahl bei. Gehört die angeklickte Zeile zu einer Auswahl aus mehreren Objekten oder Gruppen, gilt ihr neuer Zustand für alle ausgewählten Elemente, sodass ein Klick sie alle aus- oder einblendet, sperrt oder entsperrt. Alt+Klick auf ein Auge zeigt nur die Auswahl (oder nur die angeklickte Zeile, wenn sie nicht ausgewählt ist) und blendet alles andere aus; ausgeblendete übergeordnete Gruppen werden dabei bei Bedarf eingeblendet. Ein weiterer Alt+Klick auf dieses Auge, solange alles andere noch ausgeblendet ist, zeigt wieder alle Objekte. Ist ein ausgewähltes Objekt gesperrt, sind alle Bearbeitungswerkzeuge (Verschieben, Drehen, Skalieren, Spiegeln, Ecken, Vereinen, Stutzen und Nahtlinie) deaktiviert. Gesperrte Objekte lassen sich auswählen, kopieren und duplizieren, aber erst nach dem Entsperren bearbeiten oder löschen. Duplikate sind anfangs entsperrt. Die Sichtbarkeit lässt sich auch im gesperrten Zustand ändern. Beide Zustände werden mit dem Projekt gespeichert, und das Umschalten unterstützt Rückgängig/Wiederholen.

![Bedienelemente für Sichtbarkeit und Sperre von Objekten](/manual/images/object-states.png)

## Objektgruppen

Der Bereich Modellobjekte listet das vorderste Objekt zuerst. Die Ordner-Plus-Schaltfläche (**Neue Gruppe**) erstellt eine Gruppe mit allen aktuell ausgewählten Objekten und Gruppen. Ist nichts ausgewählt, entsteht eine leere Gruppe. **Auswahl gruppieren** im Kontextmenü oder Strg/⌘+G gruppiert die Auswahl ebenfalls. Gruppen können Objekte und weitere Gruppen enthalten. Klicken Sie auf einen Gruppennamen, um ihren Inhalt auszuwählen; Strg/⌘+Klick schaltet die Gruppe um; Umschalt+Klick wählt einen sichtbaren Zeilenbereich. Klicks auf der Zeichenfläche wählen weiterhin einzelne Objekte aus.

Neue Gruppen öffnen sich mit markiertem Standardnamen, sodass Tippen ihn sofort ersetzt. Bestätigen Sie mit Eingabe. Mit dem Pfeil klappen Sie eine Gruppe ein oder aus. Das Einklappen blendet nur ihre Zeilen im Bereich aus. Doppelklick oder F2 benennt eine Gruppe um, wobei ihr aktueller Name zum Ersetzen markiert ist. **Gruppierung aufheben** lässt ihren Inhalt an Ort und Stelle. Entf auf einer ausgewählten Gruppe entfernt auch ihren Inhalt; gesperrter Inhalt verhindert das Löschen.

Auge und Schloss einer Gruppe gelten für alle untergeordneten Elemente. Wird eine Gruppe eingeblendet oder entsperrt, behält jedes untergeordnete Element seinen eigenen Zustand. Augen- und Schlosssymbole untergeordneter Elemente zeigen immer ihren eigenen Zustand. Ihre Bedienelemente ändern diesen eigenen Zustand auch dann, wenn eine übergeordnete Gruppe sie ausblendet oder sperrt. Ein geerbter Zustand bleibt wirksam, bis die übergeordnete Gruppe eingeblendet oder entsperrt wird. Gesperrte Elemente lassen sich im Bereich trotzdem neu ordnen.

## Objekte neu anordnen und verschachteln

Ziehen Sie eine Objekt- oder Gruppenzeile, um sie neu anzuordnen. Eine leere gestrichelte Kontur reserviert den Zielplatz, während die anderen Zeilen zur Seite rücken. Eine schwebende Vorschau folgt dem Zeiger und zeigt beim Verschieben mehrerer Elemente deren Anzahl. Bei Ordnern zielt die Mitte der Zeile auf das Einfügen in den Ordner, auch wenn er eingeklappt ist; die Kontur ist eingerückt, um die Zielebene zu zeigen. Ausgeklappte Gruppen bieten ihre untergeordneten Zeilen als Ziel an; leere Gruppen bieten eine unbeschriftete Ablagefläche. Beim Ziehen erscheint unter der scrollbaren Objektliste eine unbeschriftete Ablagefläche; legen Sie Elemente dort ab, um sie auf die oberste Ebene zu verschieben, auch wenn alle Objekte gruppiert sind. Sie können eine verschachtelte Zeile auch in ihren linken Einrückungsrand ziehen, um sie auf die oberste Ebene zu verschieben. Wird eine ausgewählte Zeile gezogen, bewegen sich alle ausgewählten Elemente gemeinsam. Esc bricht das Ziehen ab. Jede abgeschlossene Verschiebung ist ein Rückgängig-Schritt. Wird eine Gruppe verschoben, bewegt sich ihr gesamter Inhalt mit; eine Gruppe kann sich nicht selbst enthalten.

![Zielkontur beim Neuanordnen von Objekten](/manual/images/reorder-objects.png)

Zum Ordnen per Tastatur fokussieren Sie eine Zeile und verwenden Alt+Umschalt+Pfeil nach oben/unten zum Neuanordnen, Alt+Umschalt+Pfeil nach rechts zum Verschieben in die vorangehende Gruppe oder Alt+Umschalt+Pfeil nach links zum Verschieben auf die übergeordnete Ebene.

![Verschachtelte Objektgruppen](/manual/images/object-groups.png)

Fahren Sie über eine Objekt- oder Ordnerzeile, um eine mittelgroße Vorschau ihrer aktuellen Quellgrafik zu sehen. Die Vorschau ist schreibgeschützt und schließt sich, wenn Sie die Zeile verlassen oder mit dem Ziehen beginnen.

## Verbundergebnisse bearbeiten

Vereinen und die booleschen Werkzeuge können ein Verbundobjekt erzeugen, das eine äußere Kontur, Löcher oder getrennte Konturen enthält. Ziehen Sie seine Ankerpunkte und Griffe wie gewohnt; ein Doppelklick auf einen Ankerpunkt schaltet zwischen spitz und glatt um. Die numerischen Eckpunktfelder im Inspektor bleiben für die ursprünglichen Pfadtypen verfügbar.

Alt+Klick auf eine Kontur fügt einen Ankerpunkt ein. Vorhandene Nähte bleiben an der geteilten Kante und an unberührten Konturen; die Naht jeder geschlossenen Kontur bleibt erhalten. Rückgängig stellt Geometrie und Nähte gemeinsam wieder her.

Halten Sie Strg, um für jede kubische Kante ein Maß anzuzeigen; gekrümmte Kanten zeigen ihre Bogenlänge. Versetzen (O) akzeptiert auch Verbundobjekte. Abbrechen verwirft die Vorschau des Versatzes, ohne die Quelle zu ändern.

![Verbundkontur mit gekrümmter Kante, einem Loch und logischen Kantenmaßen](/manual/images/compound-editing.png)
