# Transformationen und Konturwerkzeuge

1. Wählen Sie ein oder mehrere geeignete Objekte auf der Zeichenfläche oder unter Modellobjekte aus. Bearbeitungsvorgänge bleiben deaktiviert, bis eine erste Auswahl besteht.
2. Wählen Sie Verschieben (G), Drehen (E) oder Skalieren (S).
3. Ziehen Sie das Gizmo oder drücken Sie Tab, um Zahlenwerte einzugeben.
4. Wenden Sie mit Eingabe, Rechtsklick oder Anwenden an. Esc bricht die Vorschau ab.

## Achsen und Bezugspunkt
Verschieben und Skalieren unterstützen Beschränkungen auf die X- oder Y-Achse. Bei einem einzelnen Objekt wählen Sie lokale oder globale Achsen. Die Symbolzeile **Bezugspunkt** bietet **Begrenzungsrahmen** (die Mitte der gemeinsamen Begrenzung), **Median** (der gleich gewichtete Mittelwert der Objektmitten) und **Benutzerdefiniert**. Automatische Bezugspunkte folgen der aktuellen Vorschauauswahl. Klicken Sie auf Benutzerdefiniert oder drücken Sie V, und klicken Sie dann, um einen eigenen Bezugspunkt zu setzen; ein erneuter Klick auf Benutzerdefiniert oder V setzt ihn neu. Fahren Sie über die Symbole, um ihre Namen zu sehen. Esc bricht das Setzen ab und stellt den vorherigen Bezugspunktmodus wieder her. Eigene Bezugspunkte bleiben bei Änderungen der Auswahl fest. Wählen Sie Begrenzungsrahmen oder Median, um zur automatischen Positionierung zurückzukehren. Ein Wechsel des Bezugspunkts behält die ausstehende Geometrie bei. Neue Werkzeugsitzungen beginnen mit Begrenzungsrahmen. Alt umgeht das Fangen des Bezugspunkts.

## Drehung
Ziehen dreht in Schritten von 1°. Strg verwendet 10°, Umschalt 5°, und Alt erlaubt freies Drehen. Zahlenwinkel erlauben eine exakte Eingabe.

## Skalieren
Ziehen Sie für proportionales Skalieren, verwenden Sie einen Achsgriff, um in eine Richtung zu skalieren, oder geben Sie unabhängige X/Y-Faktoren ein. Ein Faktor von 1 behält dieses Maß bei. So lässt sich auch importierte SVG-Grafik strecken: Verwenden Sie X mit Y auf 1, um nur die Breite zu ändern, oder Y mit X auf 1, um nur die Höhe zu ändern. Das Kontrollkästchen für das Seitenverhältnis unter Eigenschaften steuert die Felder Breite und Höhe getrennt davon.

Transformationen bleiben Vorschauen, bis sie angewendet werden. Werkzeuge öffnen sich mit bestätigten Anfangszielen. Klicken Sie auf die Schaltfläche **Objekte wählen**, um die Ziele neu zu wählen, und dann auf **Auswahl bestätigen**. Während der Wahl sind Gizmos, das Setzen des Bezugspunkts und Anwenden deaktiviert; die Vorschau bleibt sichtbar. Auf der Zeichenfläche wählt ein einfacher Klick nur dieses Objekt, Umschalt+Klick fügt es hinzu oder entfernt es. Beim Wählen mehrerer Ziele erscheint unter Auswahl bestätigen ein Hinweis. Objektbereiche behalten Bereiche mit Umschalt+Klick und das Umschalten mit Strg/⌘+Klick bei. Wird ein Ziel entfernt, werden seine nicht angewendeten Änderungen verworfen, die ausstehenden Änderungen an den übrigen Zielen bleiben. Neu ausgewählte Objekte verwenden die aktuellen Transformationseinstellungen; Ecken und Stutzen beginnen bei neu ausgewählten Objekten ohne Änderungen. Abbrechen stellt die Auswahl von vor dem Öffnen des Werkzeugs wieder her. Wenden Sie an oder brechen Sie ab, bevor Sie Eigenschaften bearbeiten.

## Versatz

Wählen Sie eine oder mehrere Konturen aus und drücken Sie **O**, oder finden Sie **Versetzen** über die Suche (**F**). Geben Sie einen Abstand mit Vorzeichen ein oder ziehen Sie die Vorschaukontur, um ihn festzulegen. Das Ziehen einer Vorschau ändert den Versatz aller ausgewählten Objekte um denselben Abstand; nach dem Loslassen bleibt die Vorschau zur Prüfung stehen. Wählen Sie die Ecken **Spitz** oder **Gerundet**; Spitz ist Standard. Anwenden, Eingabe oder Rechtsklick erzeugt getrennte, ungefüllte Konturkopien in einem Rückgängig-Schritt. Esc oder Abbrechen verwirft die Vorschau. Die ursprünglichen Objekte und ihre Nähte bleiben unverändert; die neuen Versätze sind nach dem Anwenden ausgewählt.

Positive Abstände vergrößern geschlossene Konturen, negative verkleinern sie. Bei einer offenen Linie oder einem offenen Pfad liegt der Versatz bei positivem Wert links, gesehen vom Anfang zum Ende; bei negativem rechts. Abstände verwenden die gewählten Einheiten. Unterstützt werden Linien, Pfade, Kurven, Rechtecke, Kreise, Ellipsen und Bögen. Die Vorschau muss eine gültige Kontur bleiben. Ergibt der Abstand ein zusammengefallenes oder überlappendes Ergebnis, verringern Sie ihn oder ändern Sie den Eckenstil vor dem Anwenden.

Versetzen ist nicht verfügbar, wenn die Auswahl Text, Bilder, Kontrollmarken, ausgeblendete oder gesperrte Objekte oder reine Nahtführungen enthält. Fällt ein nach innen versetzter Umriss zusammen oder lässt sich eine andere ausgewählte Kontur nicht versetzen, nennt der Bereich das betroffene Objekt, und Anwenden bleibt deaktiviert. Ändern Sie Abstand oder Eckenstil, um fortzufahren.

Alt+Mausrad oder die Pfeiltasten im Abstandsfeld überspringen die Null beim Wechsel zwischen positiven und negativen Werten. Eine eingetippte Null bleibt ungültig.

Beim Ziehen gelten Rasterfang und Objektfang, sofern aktiviert. Halten Sie beim Ziehen Alt, um das Fangen zu umgehen.

![Vorschau eines nach innen gerichteten Versatzes und Abstandseinstellungen](/manual/images/offset.png)

![Skalierungsvorschau mit Zahlenfaktoren und Bezugspunkt-Einstellungen](/manual/images/transforms.png)

![SVG-Grafik unabhängig entlang X und Y skaliert](/manual/images/svg-resize.png)

## Einzelne Eckenradien

Wählen Sie Rechtecke oder geschlossene Polygone mit geraden Seiten aus und wählen Sie dann Ecken (B) neben Verschieben, Drehen und Skalieren. Ziehen Sie die Punkte nach innen, um eine Ecke abzurunden. Ziehen Sie nach außen, um den Radius auf null zu verringern, und weiter nach außen, um eine gerade Fase wachsen zu lassen. Ziehen nach innen kehrt den Übergang um. Klicken Sie auf einen Punkt, um Rundung oder Fase zu wählen und einen exakten Radius oder Fasenabstand einzugeben. Der Fasenabstand misst gleiche Strecken entlang beider angrenzender Kanten. Beim Wechsel des Stils bleiben die Schnittpunkte erhalten. Die Felder Stil aller Ecken und Alle Ecken stehen zur Verfügung, sobald Ecken geöffnet ist, und wirken auf jedes ausgewählte Objekt. Bei gemischten Stilen müssen Sie Rundung oder Fase wählen, bevor Sie ein Maß eingeben. Ein Klick auf einen Punkt fügt unter den gemeinsamen Feldern die Felder für einzelne Ecken hinzu. Angezeigte Eckenradien folgen den gewählten Einheiten; die gespeicherte Geometrie behält die volle Genauigkeit. Werte verwenden lokale Längen. Im Millimeter-Modus betragen die Schritte standardmäßig 1 mm, mit Umschalt 5 mm, mit Strg 10 mm (Strg hat Vorrang).

Alt wendet die aktuelle Eckenform und das Maß auf alle Ecken der betroffenen Form an und lässt sich mit Umschalt oder Strg kombinieren. Passen Sie mehrere Ecken in einer Vorschau an; Eingabe, Rechtsklick oder Anwenden übernimmt sie in einem Rückgängig-Schritt. Esc oder Abbrechen verwirft die Vorschau. Eckenmaße enden an den verfügbaren Kantenlängen. Strg zeigt außerhalb dieses Werkzeugs Maße an. Offene Pfade und Kurven haben keine Radiuspunkte.

![Fasenabstand und Eckenfelder](/manual/images/corner-chamfer.png)

![Einzelner Eckenradius, Eckpunkte, Kantenmaße und exakte Zahleneingabe](/manual/images/corner-radii.png)

Werkzeugeinstellungen erscheinen neben der Seitenleiste. Scrollen Sie in langen Bereichen, um weitere Bedienelemente zu erreichen.

## Stutzen

Stutzen ändert nur ausgewählte Objekte; sichtbare, nicht ausgewählte Konturen liefern trotzdem Schnittgrenzen. Wählen Sie das Scherensymbol, um Stutzen zu aktivieren, oder drücken Sie **K**, wenn die Zeichenfläche den Fokus hat. Wählen Sie bei Bedarf über Objekte wählen die Ziele. Das Symbol bleibt hervorgehoben, solange Stutzen aktiv ist; Esc hebt die Hervorhebung auf. Fahren Sie über eine Kontur, um den zu entfernenden Abschnitt mit einer dicken rosafarbenen Linie und einem kontrastierenden Lichthof hervorzuheben. Klicken Sie, um das Entfernen dieses Abschnitts zwischen Ecken oder Schnittpunkten in der Vorschau zu sehen. Setzen Sie mehrere Schnitte und speichern Sie sie dann mit Anwenden, Eingabe oder Rechtsklick als einen Rückgängig-Schritt. Abbrechen oder Esc verwirft alle Schnitte und beendet Stutzen. Auch Kurven, Kreise, Ellipsen, Bögen und abgerundete Ecken lassen sich stutzen. Schnitte enden an Schnittpunkten, offenen Endpunkten oder spitzen Ecken; Ankerpunkte von Kurven und Kontrollpunktkurven beenden Schnitte ebenfalls, auch glatte. Bei anderen Konturen beenden glatte Übergänge und geschlossene Nahtstellen einen Schnitt nicht. Ein Klick auf einen einzeln stehenden Kreis oder eine Ellipse entfernt sie vollständig. Stutzen wechselt zu Auswählen; Anwenden und Abbrechen lassen Auswählen aktiv. Verbleibende Kurven bleiben bearbeitbar; interpolierte Kurven werden nach dem Stutzen zu Kontrollpunktkurven. Um solche Abschnitte zu verschieben, zu drehen, zu skalieren, zu spiegeln, zu trennen oder zu kopieren, statt sie zu entfernen, verwenden Sie [Segmente auswählen](#selection/select-segments).

![Zwischen Schnittpunkten zum Stutzen hervorgehobener gekrümmter Abschnitt](/manual/images/trim.png)

## Spiegeln

Wählen Sie Objekte aus und wählen Sie Spiegeln (M) neben Skalieren. Klicken Sie auf der Zeichenfläche auf eine X-, Y-, +45°- oder −45°-Achsenlinie, um an ihr durch den Bezugspunkt zu spiegeln. Beim Darüberfahren werden wählbare Achsen und gerade Kanten hervorgehoben. Das Aktivieren lässt die Geometrie unverändert, bis Sie auf ein Ziel klicken. Das Fenster behält das Auswahlfeld für lokale bzw. globale Achsen. X spiegelt an der X-Achse und kehrt Y um. Verwenden Sie globale bzw. lokale Achsen und die Bezugspunktauswahl wie bei anderen Transformationen.

Klicken Sie auf ein gerades Kontursegment, um seine unendlich verlängerte Gerade zu verwenden. Auch ausgewählte Objekte können die Bezugskante liefern. Kurven können keine Achse liefern. Anwenden, Eingabe oder Rechtsklick ersetzt die Auswahl in einem Rückgängig-Schritt; Abbrechen oder Esc verwirft die Vorschau.

## Ausrichten und verteilen

Wählen Sie zwei oder mehr Objekte aus und drücken Sie **L**, oder wählen Sie **Ausrichten und verteilen** über die Suche (**F**). Fügen Sie es zu den Favoriten hinzu, um es mit einem Klick zu erreichen. **Relativ zu** legt fest, woran sich die Objekte ausrichten: an der Begrenzung der **Auswahl** (Standard) oder an einem Bezugsobjekt, das an seinem Platz bleibt: **Zuerst gewählt**, **Zuletzt gewählt**, **Größtes** oder **Kleinstes**.

Der Bereich hat eine Spalte **Horizontal** und eine Spalte **Vertikal**. Wählen Sie in jeder höchstens eine Schaltfläche, um sie zu kombinieren, etwa waagrecht zentrieren und gleichzeitig senkrechte Abstände angleichen. Eine andere Schaltfläche in derselben Spalte ersetzt diese Wahl; die gewählte Schaltfläche hebt sie auf.

- **Ausrichten** richtet linke Kanten, Mitten oder rechte Kanten bzw. obere Kanten, Mitten oder untere Kanten aneinander aus.
- **Mitten verteilen** verteilt die Objektmitten gleichmäßig. **Abstände angleichen** macht die Zwischenräume zwischen den Objekten gleich. Beides erfordert drei oder mehr Objekte und lässt die beiden äußersten Objekte an ihrem Platz. Gleiche Abstände lassen die am weitesten außen liegenden Objekte fest und sind nicht verfügbar, wenn die Objekte zu breit sind, um nebeneinander zwischen ihnen Platz zu finden.
- **Abstände** legt fest, wie **Abstände angleichen** die Objekte verteilt. **Gleich** teilt den vorhandenen Raum zwischen den äußeren Objekten auf. **Exakt** setzt die Objekte in festem **Abstand** zueinander, in ihrer Reihenfolge entlang der Achse; null setzt sie direkt aneinander. Das Bezugsobjekt bleibt an seinem Platz, oder, relativ zur Auswahl, das Objekt, das entlang der Achse als erstes beginnt. Exakte Abstände erfordern zwei oder mehr Objekte und schieben auch überlappende Objekte auseinander.

Die Vorschau wird immer aus den ursprünglichen Positionen berechnet, sodass eine geänderte Wahl oder ein anderes Bezugsobjekt nie auf einer früheren Vorschau aufbaut. Positionen verwenden globale Achsen und die äußere Begrenzung jedes Objekts. Anwenden, Eingabe auf der Zeichenfläche oder Rechtsklick verschiebt die Objekte in einem Rückgängig-Schritt. Abbrechen oder Esc verwirft die Vorschau, ebenso Rückgängig oder Wiederholen bei geöffnetem Bereich.

Eine ausgewählte Gruppe bewegt sich wie ein Objekt, und Nähte folgen ihrem Schnittteil. Gesperrte oder ausgeblendete Objekte lassen sich nicht ausrichten. Mit **Objekte wählen** ändern Sie die Ziele; Klicks auf der Zeichenfläche ändern sie nicht, solange der Bereich geöffnet ist. Ausrichten und verteilen funktioniert auch auf Druck-Tabs; siehe [Druckobjekte ausrichten und verteilen](#printing/align-and-distribute-print-objects).

![Bereich Ausrichten und verteilen mit kombinierter waagrechter und senkrechter Vorschau](/manual/images/align-distribute.png)

## Vereinen

Vereinen ist immer neben den anderen Auswahlwerkzeugen sichtbar. Wählen Sie zum Start ein passendes Objekt aus und wählen Sie dann weitere Objekte auf der Zeichenfläche oder unter Modellobjekte. Vereinen bildet die Vereinigung geschlossener Konturen, auch abgerundeter Formen, Kreise, Ellipsen und geschlossener Kurven. Ergebnisse können Löcher und getrennte Teile innerhalb eines Verbundobjekts enthalten. Ein Vereinen, das DXF-Schnittkonturen mit rein optischen SVG-Füllebenen mischt, erfordert ein einziges zusammenhängendes Ergebnis. Bei offenen geraden Pfaden muss die gesamte Auswahl einen unverzweigten Pfad mit passenden Endpunkten bilden. Text, gemischte Auswahlen aus offenen und geschlossenen Objekten, sich selbst schneidende Konturen, gesperrte oder ausgeblendete Objekte sowie Objekte mit aktiven Nähten oder Nahtübertragungen werden nicht unterstützt.

Wählen Sie Vereinen oder drücken Sie im Auswahlmodus mit Fokus auf der Zeichenfläche **J**, um seine Objektauswahl zu öffnen. Wählen Sie weitere Objekte, um das Ergebnis in der Vorschau zu sehen, und speichern Sie es dann mit Anwenden, Eingabe auf der Zeichenfläche oder Rechtsklick als einen Rückgängig-Schritt. Abbrechen oder Esc stellt die ursprünglichen Objekte wieder her. Das unterste ausgewählte Objekt ist das anfängliche Ziel; das Ergebnis übernimmt Namen und Darstellung des Ziels. Ergebnisse aus geschlossenen Konturen sind Verbundpfade mit bearbeitbaren Ankerpunkten und Kurvengriffen; offene gerade Pfade bleiben Polylinien.

Vereinen kann auch zwei oder mehr Kurven und Kontrollpunktkurven an passenden Endpunkten verbinden. Wählen Sie nur Kurven aus, die eine offene, unverzweigte Kette bilden. Das Ergebnis ist eine Kontrollpunktkurve, die die vorhandenen Segmente und jede Ecke an einer Verbindungsstelle beibehält; sie werden nicht geglättet. Kurven werden bei Bedarf automatisch umgekehrt. Kreuzungen im Inneren sind keine Verbindungen. Beim Verbinden offener Pfade werden geschlossene Schleifen, Verzweigungen und mit geraden Objekten gemischte Kurven nicht unterstützt. Geschlossene Kurven, Kreise, Ellipsen und Vollkreisbögen können stattdessen an der Vereinigung geschlossener Konturen teilnehmen.

![Verbundene Kurven in der Vorschau von Vereinen, nur Vereinen hervorgehoben, mit Anwenden und Abbrechen](/manual/images/merge.png)

## Subtrahieren, Schnittmenge und Ausschließen

Diese Werkzeuge erscheinen neben Vereinen und arbeiten mit geschlossenen Konturen. Sie unterstützen Kurven, abgerundete Ecken, Löcher und getrennte Teile. Offene Pfade und sich selbst schneidende Konturen können nicht teilnehmen. Entfernen Sie aktive Nähte und Nahtübertragungen, bevor Sie ein Objekt als Quelle verwenden.

- **Subtrahieren** entfernt alle anderen ausgewählten Objekte vom untersten ausgewählten Objekt in der Zeichenreihenfolge.
- **Schnittmenge** behält die Fläche, die allen Operanden gemeinsam ist.
- **Ausschließen** behält Flächen, die von einer ungeraden Anzahl von Operanden bedeckt sind (exklusives Oder).

Wählen Sie bei einem einzelnen ausgewählten Objekt Subtrahieren und dann **Abzuziehende Objekte wählen**, um Schneidobjekte durch Klick auf ihre Konturen oder Innenflächen auf der Zeichenfläche oder auf ihre Namen im Objektbereich zu wählen. Schneidobjekte erscheinen unter Modellobjekte rot. Auswahlschaltflächen zeigen Anzahlen; ändern Sie die ausgewählten Objekte über die Zeichenfläche oder den Objektbereich rechts. Klicken Sie bei aktiver Auswahl erneut auf ein gewähltes Schneidobjekt, um es auszuschließen. Mit **Ziel wählen** wählen Sie eine andere Basis; die bisherige Basis wird zu einem weiteren Operanden. Die aktive Auswahl hat einen Akzenthintergrund und -rahmen. Vereinen, Subtrahieren, Schnittmenge und Ausschließen zeigen den Hinweis zu Umschalt+Klick, solange ihre Auswahl für mehrere Objekte aktiv ist; beim Wählen des einzelnen Ziels ist er ausgeblendet. Gewöhnliche Klicks schalten boolesche Operanden ebenfalls um. Klicken Sie erneut auf die Schaltfläche, um die Auswahl zu beenden. Die Vorschau bleibt sichtbar, und Anwenden bleibt verfügbar, solange die aktuellen Operanden gültig sind. Die Wahl eines Ziels aktiviert die Auswahl der anderen Objekte. Beim Wählen anderer Objekte bleibt die Live-Vorschau sichtbar. Dieselbe Objektauswahl gibt es für Vereinen (auch für offene Pfade), Schnittmenge und Ausschließen.

Prüfen Sie die Vorschau, bevor Sie Anwenden, Eingabe oder Rechtsklick verwenden. Ein gültiges leeres Ergebnis wird ausdrücklich gekennzeichnet: Wenn Sie es anwenden, werden alle Eingangsobjekte entfernt. Fehler deaktivieren Anwenden. Abbrechen oder Esc stellt die ursprünglichen Objekte und die Auswahl wieder her. Das Anwenden verbraucht die Operanden und erzeugt einen Rückgängig-Schritt; Rückgängig und Wiederholen stellen den gesamten Vorgang wieder her.

Tab und Umschalt+Tab wechseln zwischen Bedienelementen. Eingabe oder Leertaste aktiviert die fokussierte Schaltfläche, auch Auswahlschaltflächen; Eingabe auf der Zeichenfläche oder Rechtsklick wendet eine gültige Vorschau an. Esc bricht von der Zeichenfläche, den Optionen oder dem Objektbereich aus ab. Anwenden und Abbrechen geben den Fokus an die Zeichenfläche zurück. Es kommen keine neuen globalen Tastenkürzel hinzu; Vereinen behält J.

Ergebnisse bleiben bearbeitbar: Ziehen Sie ihre Konturanker und Griffe, verwenden Sie Transformationen, Stutzen, Versetzen, oder setzen Sie Nähte an eine einzelne Kontur. Getrennte Konturen bilden nie eine durchgehende Stichreihe. Gespeicherte Projekte und Druckexporte behalten Löcher bei.

![Vorschau von Subtrahieren mit rotem Schneidobjekt und Operandenfeldern](/manual/images/boolean-subtract.png)

Stutzen erfordert, dass jedes Ziel eine passende Kontur ist; Text, Kontrollmarken und Bemaßungen können keine Ziele sein. Nahtlinie ist deaktiviert, wenn nur Text ausgewählt ist, und bleibt bei einer gemischten Auswahl für passende Konturen verfügbar. Bei gesperrten Auswahlen bleiben diese Werkzeuge deaktiviert.

Im Zoll-Modus betragen die Schritte für Hilfslinien- und Eckenabstände normalerweise 1/16 Zoll, mit Umschalt 1/4 Zoll und mit Strg 1 Zoll. Zur Eingabe von Brüchen siehe [Maße und Fangen](#measurements). Drehschritte bleiben in Grad.


## Entlang Pfad kopieren

Wählen Sie ein Objekt aus und wählen Sie **Entlang Pfad kopieren**. Mit **Quelle wählen** und **Pfad wählen** wählen Sie Objekte auf der Zeichenfläche oder unter Modellobjekte. Der Pfad kann ein offener Pfad oder eine einzelne geschlossene Kontur sein. Sein gespeicherter Anfang und seine Richtung bestimmen die Platzierung; positionieren Sie die Quelle relativ zu diesem Anfang, bevor Sie das Werkzeug aufrufen.

Wählen Sie **Abstand** für feste Abstände oder **Anzahl** für eine Anzahl neuer Kopien. Die Anzahl zählt das Original nicht mit und akzeptiert ganze Zahlen von 1 bis 1000; der Abstand muss mindestens 0.01 mm betragen. Pfeiltasten und Alt+Mausrad halten diese Grenzen ein. Offene Pfade schließen im Modus Anzahl den Endpunkt ein; geschlossene Konturen verteilen die Kopien rund um die Schleife, ohne die Nahtstelle doppelt zu belegen. **Mit Pfad drehen** dreht jede Kopie um ihre eigene Mitte, während sich der Pfad krümmt. Die Mitten der Kopien bleiben mit und ohne diese Option an denselben Positionen; der Versatz der Quelle zum Pfadanfang bleibt erhalten. Deaktivieren Sie die Option, um die ursprüngliche Ausrichtung beizubehalten.

Prüfen Sie die Vorschau und wählen Sie **Anwenden**, drücken Sie Eingabe auf der Zeichenfläche oder klicken Sie mit der rechten Maustaste. Esc oder **Abbrechen** verwirft die Vorschau. Anwenden erzeugt einen Rückgängig-Schritt und behält Quelle und Pfad bei. Bis zu 1000 Kopien werden unterstützt. Kopien übernehmen den Stil der Quelle und die zugehörigen Nähte.

![Vorschau und Einstellungen von Entlang Pfad kopieren](/manual/images/copy-along-path.png)

## Rechteckige Anordnung

Wählen Sie **Rechteckige Anordnung** in der Werkzeugsuche (**F**). Bewegen Sie den Zeiger, um die erste Richtung in der Vorschau zu sehen, und klicken Sie dann, um **Endpunkt 1** zu bestätigen. X/Y beschränken diese Richtung. Die Anordnung beginnt mit acht Elementen und einer Reihe. Das Original wird mitgezählt.

**Gesamt** misst vom Original bis zum letzten Element; **Abstand** misst zwischen entsprechenden Punkten benachbarter Elemente. Eine Änderung der Anzahl behält die gewählte Gesamtlänge bzw. den Abstand bei; ein Wechsel des Modus behält die Anordnung bei. Mit **Endpunkt 1 wählen** setzen Sie ihn neu.

Für eine zweite Richtung wählen Sie **Endpunkt 2 wählen**, bewegen den Zeiger und klicken. Das aktiviert eine zweite Wiederholung. Die Standardrichtung ist rechtwinklig; ein anderer Endpunkt erlaubt schräge Raster. Bearbeiten Sie **Abstand 2** und **Reihen** für exakte Werte. Esc beim Neusetzen stellt die bestätigte Anordnung wieder her.

![Bedienelemente und Vorschau der rechteckigen Anordnung](/manual/images/rectangular-array.png)

## Kreisförmige Anordnung

Wählen Sie **Kreisförmige Anordnung** und fahren Sie dann über die Zeichenfläche, um Kopien um einen gefangenen möglichen **Mittelpunkt** in der Vorschau zu sehen. Klicken Sie, um den Mittelpunkt zu bestätigen. Das anfängliche Muster enthält acht Elemente über 360°. Spätere Zeigerbewegungen lassen die Anordnung unverändert. **Mittelpunkt wählen** oder **V** öffnet das Platzieren erneut; Esc stellt den vorherigen Mittelpunkt wieder her.

**Gesamt** teilt Grad durch Anzahl, auch bei Teilkreisen. Zum Beispiel platziert 180° mit vier Elementen diese bei 0°, 45°, 90° und 135°. **Abstand** legt den Winkel zwischen den Elementen fest. Ein Wechsel des Modus behält die Anordnung bei. Positive Winkel verlaufen auf der Zeichenfläche im Uhrzeigersinn; negative kehren die Richtung um. **Kopien drehen** legt fest, ob sich ihre Ausrichtung mit ihrer Position dreht. Es wird nur ein Ring erzeugt.

![Bedienelemente und Vorschau der kreisförmigen Anordnung](/manual/images/radial-array.png)

In beiden Werkzeugen ändert **Umschalt+Mausrad über der Zeichenfläche** die Anzahl, oder Reihen beim Wählen von Endpunkt 2. Alt+Mausrad über Zahlenfeldern behält die übliche Zahlenanpassung. Leertaste+Ziehen oder Ziehen mit der mittleren Maustaste verschiebt die Ansicht, und Strg/⌘+Mausrad zoomt. Eingabe oder Rechtsklick bestätigt eine aktive Punktauswahl; ein weiteres Eingabe oder ein weiterer Rechtsklick bei der Prüfung, oder **Anwenden**, erzeugt unabhängige Kopien in einem Rückgängig-Schritt. **Abbrechen** verwirft die Sitzung. Die Objektauswahl ändert die Quellen. Höchstens 1000 neue Platzierungen sind erlaubt.

Beim Platzieren von Punkten in beiden Anordnungen rastet **Umschalt** die Richtung von der Auswahlmitte aus in 45°-Schritten ein. **X/Y** beschränkt eine Achse (dieselbe Taste erneut hebt die Beschränkung auf); **Alt** umgeht Objekt- und Rasterfang und behält diese Richtungsbeschränkungen bei. Änderungen der Zusatztasten aktualisieren die Vorschau ohne Mausbewegung. Die Werkzeughilfe zeigt die Tastenkürzel für den aktiven Schritt.

Eingabe auf einer fokussierten Schaltfläche aktiviert diese Schaltfläche, auch **Abbrechen** und die Felder zur Punktauswahl. Eingabe in einem Zahlenfeld bestätigt einen ausstehenden Punkt oder wendet die geprüfte Anordnung an.
