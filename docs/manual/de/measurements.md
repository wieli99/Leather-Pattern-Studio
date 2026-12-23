# Maße und Fangen

Zoom und Einheitenwahl ändern nie die physische Größe Ihres Schnittmusters. Verwenden Sie Zahleneingaben für exakte Maße und das Fangen, um sich an vorhandenen Elementen auszurichten.

## Exakte Maße eingeben

Beim Konstruieren einer Form wechselt Tab in die verfügbaren Maßfelder und markiert den aktuellen Wert, sodass Tippen ihn ersetzt. Geben Sie einen Wert ein und bestätigen Sie mit Eingabe; Esc kehrt zur Zeichenfläche zurück. Tab und Umschalt+Tab wechseln vorwärts und rückwärts durch die Konstruktionsfelder und springen an beiden Enden um, ohne zu anderen Bedienelementen der Seite zu wechseln. Jedes neu fokussierte Feld markiert seinen aktuellen Wert. Ein einzelnes Feld behält den Fokus und markiert seinen Wert erneut. Leere Konstruktionsfelder heben ihre Fixierung auf. Ungültige Werte werden nicht übernommen. Die Höhe von Rechtecken aus drei Punkten und von Ellipsen um Mittelpunkt akzeptiert positive oder negative Werte ungleich null: Das Vorzeichen wählt die Seite der ersten beiden Punkte. Drücken Sie Eingabe, um eine der beiden Richtungen zu bestätigen.

![Eingabe exakter Breite und Höhe beim Konstruieren eines Rechtecks](/manual/images/construction-dimensions.png)

Halten Sie Strg, um die Längen ausgewählter Kanten anzuzeigen. Klicken Sie auf ein Maß, um es zu bearbeiten, oder verwenden Sie Tab, wenn die Felder sichtbar sind. Die Seiten eines einfachen Rechtecks stehen für seine Breite und Höhe: Ist dieser Wert [mit einer Variable verknüpft](#measurements/reuse-values-with-variables), zeigt seine Beschriftung die Formel und darunter das Ergebnis, und die Eingabe von `{name}` dort verknüpft ihn. Tab und Umschalt+Tab wechseln durch die Maße. Liegt ein Feld außerhalb der Ansicht, verschiebt sich die Zeichenfläche, um es zu zeigen, während die Bedienelemente an ihrem Platz bleiben. Eingabe übernimmt die Änderung; Esc verlässt das Feld.

![Zeichenfläche verschoben, um ein Maßfeld außerhalb der Ansicht zu zeigen](/manual/images/offscreen-measurement-focus.png)

Wählen Sie die Einheiten in den Einstellungen. Zollfelder akzeptieren Dezimalwerte (`1.375`), Brüche (`3/8`) und gemischte Brüche (`1 3/8`), auch negative Koordinaten (`-1 3/8`). Bruchangaben werden auf das nächste 1/64 Zoll gerundet und zeigen ≈, wenn sie angenähert sind. Fokussieren Sie ein Maßfeld, um seinen genauen Dezimalwert zu sehen; bleibt es unverändert, bleibt das gespeicherte Maß erhalten. Flächen verwenden dezimale Quadratzoll. Winkel und Skalierungsfaktoren behalten ihre bisherigen Einheiten. Die Einstellung gilt für Eigenschaften, Konstruktionsmaße, Transformationen, Nähte, Hilfslinien, Lineale, Koordinaten und Bemaßungsobjekte. Freier Text bleibt unverändert.

Im Zoll-Modus verwenden Hilfslinien- und Eckenanpassungen normalerweise 1/16 Zoll, mit Umschalt 1/4 Zoll und mit Strg 1 Zoll. Alt behält sein bisheriges Verhalten für freies Platzieren bzw. alle Ecken. Drehschritte bleiben in Grad.

## Werte in Zahlenfeldern berechnen

Jedes Zahlenfeld akzeptiert `+`, `-`, `*`, `/`, Klammern, negative Zahlen und wissenschaftliche Schreibweise, etwa `(10+5)*2` oder `1e-3`. Punktrechnung geht vor Strichrechnung. Die Werte aktualisieren sich live, sobald der Ausdruck gültig ist; der Ausdruck bleibt beim Tippen sichtbar. Eingabe oder das Verlassen des Felds verwendet das Ergebnis, nach dem üblichen Bestätigungsverhalten des Felds. Tab wechselt weiterhin durch die Konstruktionsfelder; Eingabe bestätigt ein Konstruktionsmaß oder die Änderung einer ausgewählten Kante.

Längenformeln verwenden die aktuelle Einheit des Felds: `(2+1)/2` bedeutet im Millimeter-Modus 1.5 mm und im Zoll-Modus 1.5 Zoll. Gemischte Zollbrüche werden weiterhin unterstützt: `(1 1/2)*2` ergibt 3 Zoll. Formeln können auch [Projektvariablen](#measurements/reuse-values-with-variables) in der Form `{name}` verwenden. Einheitenzusätze und Funktionen werden nicht unterstützt. Anzahlen erfordern weiterhin ganze Zahlen, und jedes Feld behält seine Grenzen.

Unvollständige Formeln, Division durch null und Ergebnisse außerhalb des zulässigen Bereichs ändern die letzte gültige Geometrie nicht. Ungültige Werkzeugeingaben verhindern das Bestätigen, bis sie korrigiert oder verworfen sind. Beim Verlassen eines Eigenschafts- oder Einstellungsfelds wird ein ungültiger Entwurf verworfen. Esc behält das übliche Abbruchverhalten des Felds. Alt+Mausrad verstellt das berechnete Ergebnis und ersetzt die Formel durch eine Zahl; ungültige Entwürfe ignoriert es.

Angezeigte und bearbeitbare Werte blenden Rundungsrauschen von Gleitkommazahlen aus. Das Runden der Anzeige ändert nie die gespeicherte Geometrie, und ein Feld zu fokussieren, ohne es zu ändern, behält seine gespeicherte Genauigkeit. Formeln nur aus Zahlen sind eine vorübergehende Eingabe: Gespeichert wird die berechnete Zahl.

![Eine Formel im Rasterabstand](/manual/images/numeric-formula.png)

## Werte mit Variablen wiederverwenden

Variablen sind benannte Werte, die mit dem Projekt gespeichert werden, etwa eine Kartenbreite oder eine Lederstärke. Klicken Sie in der Fußleiste auf **Variablen**, um sie anzulegen und zu bearbeiten. Geben Sie in der leeren Zeile unten einen Namen und einen Wert ein: Sobald beide gültig sind, wird die Zeile zu einer Variable, und darunter erscheint eine neue leere Zeile. Eingabe springt vom Namen zum Wert und vom Wert zur nächsten Zeile. Namen bestehen aus Buchstaben, Ziffern und Unterstrichen, beginnen mit einem Buchstaben oder Unterstrich, und Groß- und Kleinschreibung wird unterschieden. Eine Umbenennung gilt, wenn Sie Eingabe drücken oder die Zeile verlassen, und aktualisiert alles, was die Variable verwendet. Die Fußleiste zeigt, wie viele Variablen das Projekt hat.

Eine Variable lässt sich auf zwei Arten verwenden:

- `{name}` **verknüpft** den Wert: Er folgt späteren Änderungen der Variable, zum Beispiel `{card_w} + 2*{t}` bei Breite oder `{marke} Kartenfach` als Objektname.
- `{=name}` **übernimmt den aktuellen Wert einmalig**: `{=card_w}` wird als Zahl eingetragen, in Namen und Beschriftungen als Text, sodass spätere Änderungen der Variable ihn nicht betreffen.

Sie können beides mischen, etwa `{card_w} + {=t}`: Die Breite folgt dann `card_w`, während `t` als aktuelle Zahl eingetragen wird. Wenn Sie `{` oder `{=` tippen, erscheinen passende Variablen unter dem Feld: Zahlenfelder listen Zahlenvariablen, Namen, Beschriftungen und Variablenwerte listen alle. In Feldern, die nicht verknüpft bleiben können, fügt die Liste `{=name}` ein. Tippen Sie weiter, um die Liste einzugrenzen, markieren Sie mit Pfeil nach unten oder oben eine Variable, und fügen Sie sie mit Eingabe oder Tab ein, oder klicken Sie darauf. Tab fügt auch den einzigen verbleibenden Treffer ein. Esc schließt die Liste. Eingabe ohne markierte Variable bestätigt das Feld wie gewohnt.

Der Wert entscheidet, welche Art von Variable es ist:

- Eine Zahl oder Formel wie `86`, `3 1/2` oder `{card_w} - 2*{t}` ist eine **Zahl**. Eine Formel zeigt darunter ihr Ergebnis. Sie kann sich weder direkt noch über andere Variablen auf sich selbst beziehen. Eine Formel mit einem unbekannten Namen wie `{card_ww} + 2` wird als Fehler gemeldet.
- Alles andere, etwa `Acme` oder `Karte 2`, ist **Text** und wird mit *Text* gekennzeichnet. Textvariablen füllen `{name}` in Objektnamen, Gruppennamen und Textbeschriftungen. Ein Textwert kann andere Variablen kombinieren, etwa `{marke} {modell}` oder `Teil {n}`; schreiben Sie `{{` und `}}` für wörtliche geschweifte Klammern. Variablen können sich nicht im Kreis aufeinander beziehen.

Zahlenvariablen sind einfache Zahlen ohne Einheit. Ein Feld liest sie in seiner eigenen Einheit: `{card_w}` mit dem Wert `86` bedeutet im Millimeter-Modus 86 mm und im Zoll-Modus 86 Zoll. Ein Wechsel der Einheiten rechnet Variablen nicht um; die Statusleiste warnt, wenn das Projekt Zahlenvariablen hat. Bereits mit einer Variable verknüpfte Felder behalten ihre Größe, denn jede Verknüpfung merkt sich die Einheit, in der sie eingegeben wurde. Fokussieren Sie ein solches Feld, zeigt es seine Formel mit dieser Einheit daneben, etwa `in`.

Änderungen gelten schon beim Tippen. Ein ungültiger Wert wird markiert und ändert das Projekt nicht; beim Verlassen der Zeile bleibt der letzte gültige Wert erhalten. Änderungen innerhalb einer Zeile bilden einen Rückgängig-Schritt, und Esc stellt die Zeile so wieder her, wie sie vor Beginn der Bearbeitung war. Pfeiltasten und Alt+Mausrad verstellen Zahlenwerte schrittweise; Textwerte nicht.

### Verknüpfte Werte

Wenn Sie eine Variable eingeben, wird der Wert **verknüpft**, und eine spätere Änderung der Variable aktualisiert ihn:

- **Eigenschaften:** Neben der Feldbeschriftung erscheint ein Verknüpfungssymbol; beim Darüberfahren zeigt das Feld die Formel, und wenn Sie es fokussieren, können Sie die Formel bearbeiten. Verknüpfen ist möglich für Position, Größe, Radius, Öffnungswinkel, Drehung, Konturbreite, Pfeil- und Kontrollmarkengrößen, Schriftgröße, Zeilenabstand sowie Abschnitte und Abstand von Bemaßungen.
- **Konstruktionsfelder:** Breite, Höhe, Radius, Durchmesser, Öffnungswinkel und Abstand werden mit der passenden Eigenschaft des neuen Objekts verknüpft, etwa der Breite eines Rechtecks oder einer Ellipse oder dem Öffnungswinkel eines Bogens. Hat das fertige Objekt keine solche Eigenschaft, meldet die Statusleiste, dass der Wert einmalig verwendet wurde.
- **Kantenlängen (Strg):** Die Seiten eines einfachen Rechtecks verknüpfen seine Breite oder Höhe und zeigen beim Bearbeiten die Formel.
- **Namen und Beschriftungen:** `{name}` zeigt immer den aktuellen Wert. Listen, Zeichenfläche, Vorschauen und Druckausgabe zeigen den Wert; beim Bearbeiten erscheint wieder `{name}`. Schreiben Sie `{{` und `}}` für wörtliche geschweifte Klammern. Ein unbekanntes `{name}` bleibt wie eingegeben, und das Namensfeld listet es auf. Beschriftungsrahmen passen sich dem angezeigten Text an.

Wenn Sie eine Variable ändern, aktualisieren sich alle verknüpften Werte; die Änderung und alle aktualisierten Objekte bilden einen Rückgängig-Schritt. Eine verknüpfte Bildgröße behält das Seitenverhältnis nur, wenn die Seitenverhältnissperre beim Verknüpfen aktiv war. Eine Kurve kann ihre Breite oder Höhe oder ihre Drehung verknüpfen, aber nicht beides. Beschriftungen behalten eine verknüpfte Position, wenn sich ihr Text oder ihre Größe ändert. Passt ein neuer Wert nicht in ein verknüpftes Feld, etwa eine Breite unter 0.001 mm, wird die Änderung abgelehnt, und die Meldung nennt Objekt und Feld. Verknüpfte Objekte müssen entsperrt sein, damit eine Variablenänderung sie aktualisieren kann.

Eine Verknüpfung endet, wenn Sie eine einfache Zahl eingeben, Alt+Mausrad oder Pfeiltasten im Feld verwenden oder diese Eigenschaft direkt ändern, etwa indem Sie das Objekt ziehen, skalieren oder verschieben. Die Statusleiste meldet, welches Feld gelöst wurde. Rückgängig stellt die Verknüpfung wieder her.

Manche Felder können nicht verknüpft bleiben: Länge und Richtung von Pfadsegmenten beim Zeichnen, Kantenlängen außer den Seiten eines einfachen Rechtecks, Eckpunktkoordinaten, Deckkraft, Werkzeugbeträge wie Werte für Verschieben, Drehen, Skalieren, Versetzen und Anordnungen, Nahtfelder, Rasterabstand sowie Verschieben und Drehen im Druck. Verwenden Sie dort `{=name}`; ein verknüpftes `{name}` wird mit einer Meldung abgelehnt, die `{=name}` vorschlägt. Felder in Drucklayouts verhalten sich genauso. Die Felder für Seitengröße und Rand im Druck akzeptieren keine Variablen.

Löschen Sie eine Variable mit dem × am Ende ihrer Zeile. Wird eine verwendete Variable gelöscht, fragt das Programm nach einer Bestätigung: **Löschen und Werte behalten** behält jedes verknüpfte Feld auf seinem aktuellen Wert, ersetzt Formeln in anderen Variablen durch ihre Ergebnisse und schreibt den aktuellen Text in Namen und Beschriftungen.

Mit der Stecknadel bleibt Variablen geöffnet, während Sie unter Eigenschaften oder auf der Zeichenfläche arbeiten; Tastenkürzel und Tab in Konstruktionsfelder funktionieren weiterhin. Klicken Sie erneut auf **Variablen**, um den Bereich zu schließen. Solange ein Werkzeug wie Verschieben, Nähte oder eine Anordnung aktiv ist, ist Variablen pausiert: Wenden Sie das Werkzeug zuerst an oder brechen Sie es ab. Die Änderung einer Variable wird gespeichert, sobald Sie ihre Zeile verlassen, sodass ein danach gewähltes Werkzeug mit den neuen Werten beginnt.

Kopien in Drucklayouts sind Platzierungen: Ihre Beschriftungen zeigen aktuelle Variablenwerte, ihre Geometrie folgt Variablen aber nicht. Verwenden Sie in Feldern von Drucklayouts `{=name}`.

![Variablen geöffnet neben einem verknüpften Feld Breite](/manual/images/variables.png)

## Objekte mit dem Fangen ausrichten

Rasterfang und Objektfang sind unabhängige Bedienelemente in der Fußleiste. Objektfang ist standardmäßig aktiviert und merkt sich Ihre Einstellung. Er fängt an exakten Objektmerkmalen wie Ecken, Endpunkten, Mittelpunkten und Zentren und richtet Punkte außerdem an den achsparallelen Begrenzungskanten sowie den waagrechten und senkrechten Mitten anderer Objekte aus. Das Referenzobjekt wird mit einer kontrastierenden Kontur hervorgehoben. Gestrichelte Hilfslinien enden an den achsparallelen Grenzen des Referenzobjekts; die Ausrichtung an der Mitte zeigt die entsprechende waagrechte oder senkrechte Achse. Das Fangen am Mittelpunkt des Objekts hebt beide Achsen hervor. Beschriftungen nennen die Ausrichtung und das Referenzobjekt. Exakte Objektmerkmale haben Vorrang vor der Ausrichtung, danach folgt der Rasterfang. Den Rasterabstand finden Sie in den Einstellungen. Halten Sie Alt, um das Fangen an Positionen beim Zeichnen, Verschieben oder Setzen eines Bezugspunkts zu umgehen.

Unter Eigenschaften finden Sie Positionen, Maße, Radien von Kreisen und Bögen, Drehung und Pfadeckpunkte. Als lokal bezeichnete Radien affin transformierter Formen beziehen sich auf die lokalen Maße der Form. Eckenradien bearbeiten Sie mit dem [Werkzeug Ecken](#transforms) über dessen Felder für den Eckenradius und alle Ecken. Unter Eigenschaften werden keine Felder für Eckenradien angezeigt.

Objektfang bietet außerdem die mittlere Position aller Polygonecken als Mittelpunkt an. Abgerundete Polygone verwenden ihre ursprünglichen Ecken. Das Fangen am Mittelpunkt zeigt bei aktiviertem Objektfang beide Achsen.

![Beide Mittelachsen am Referenzrechteck hervorgehoben](/manual/images/smart-snapping.png)

Umschalt beschränkt Rechtecke über Ecken oder vom Mittelpunkt sowie Ellipsen und Polygone im Rahmen auf gleiche Breite und Höhe. Bei Kreisen um Mittelpunkt oder über Durchmesser, Polygonen vom Mittelpunkt, dem ersten Radius von Ellipsen um Mittelpunkt und dem Endpunkt von Bögen durch drei Punkte rastet die Richtung in 45°-Schritten ein. Kurven rasten die Richtungen von Ankerpunkten und Griffen in 45°-Schritten ein. Bögen um Mittelpunkt rasten Startrichtung und Öffnungswinkel in 45°-Schritten ein. Eingegebene Maße haben Vorrang. Umschalt+Mausrad ändert weiterhin die Seitenzahl von Polygonen.

Bei Rechtecken über Ecken oder vom Mittelpunkt setzt Umschalt mit einer eingegebenen Seite beide Seiten auf diesen Wert. Zwei eingegebene Seiten behalten ihre Werte, auch wenn sie ungleich sind. Drücken oder Loslassen von Umschalt aktualisiert die Vorschau sofort. Die Maße eines Rechtecks vom Mittelpunkt sind die volle Breite und Höhe.

Kantenmaße folgen dem Winkel der Kante mit sichtbarem Abstand. Breite und Höhe eines Rechtecks vom Mittelpunkt bleiben getrennt, auch unmittelbar nach dem Setzen des Mittelpunkts.

![Getrennte Maße eines Rechtecks vom Mittelpunkt](/manual/images/center-rectangle-measurements.png)

## Hilfslinien erstellen und verschieben

Aktivieren Sie Achsenlineale in den Einstellungen. Ziehen Sie vom oberen Lineal für eine waagrechte Hilfslinie oder vom linken Lineal für eine senkrechte Hilfslinie. Mit Auswählen ziehen Sie eine Hilfslinie, um sie zu verschieben; legen Sie sie auf einem Lineal ab, um sie zu entfernen. Hilfslinien werden mit dem Projekt gespeichert und unterstützen Rückgängig/Wiederholen. Im Millimeter-Modus erfolgt das Platzieren in Schritten von 1 mm, mit Strg 10 mm und mit Umschalt 5 mm (Strg hat Vorrang). Bei aktiviertem Objektfang haben exakte Objektmerkmale Vorrang vor der Ausrichtung, danach folgen diese Schritte. Alt umgeht sowohl das Fangen als auch die Schritte. Objektfang macht Hilfslinien zu Zielen für die Ausrichtung. Esc bricht das Ziehen einer Hilfslinie ab.

Die Koordinate der Hilfslinie erscheint beim Ziehen neben dem Zeiger und bleibt innerhalb der Zeichenfläche.

Beim Ziehen einer Hilfslinie heben Objektfangpunkte die Referenzform hervor und zeigen neben der Koordinate die Ausrichtung und den Objektnamen, zum Beispiel „Horizontale Mitte · Rechteck 1“. Alt blendet diese Rückmeldung aus und umgeht das Fangen.

![Rückmeldung zur Ausrichtung einer Hilfslinie](/manual/images/guideline-snapping.png)

Die Schritte für Hilfslinien ändern sich, sobald sich die Zusatztasten ändern, auch ohne Zeigerbewegung und auch bei gewähltem Zeichenwerkzeug.

## Dauerhafte Bemaßungen

Wählen Sie **Bemaßung** (das Linealsymbol) unter Text in der Werkzeugleiste, oder drücken Sie **D**, wenn die Zeichenfläche den Fokus hat. Klicken Sie auf Punkt A und dann auf Punkt B, oder ziehen Sie von A nach B und lassen Sie los. Bewegen Sie den Zeiger dann rechtwinklig zu A–B und klicken Sie ein drittes Mal, um die Maßlinie zu platzieren. Die Vorschau zeigt den direkten Abstand A–B in den gewählten Einheiten, mit geschlossenen Pfeilspitzen und Maßhilfslinien bis zu den Messpunkten. Die Maßlinie kann auf beiden Seiten der Endpunkte liegen. Bei kurzen Maßen liegen die Pfeilspitzen außerhalb der Endpunkte und die Beschriftung über der Linie, damit sie lesbar bleiben.

Nachdem Sie B gewählt haben, drücken Sie Tab, um einen **Abstand** mit Vorzeichen in den gewählten Einheiten einzugeben. Ein positiver Wert platziert die Maßlinie links der Richtung von A nach B, ein negativer auf der anderen Seite. Eingabe bestätigt die Platzierung, oder klicken Sie auf die Zeichenfläche, um sie mit dem eingegebenen Abstand zu platzieren. Leeren Sie das Feld, steuert wieder der Zeiger. Esc oder ein Werkzeugwechsel bricht eine unfertige Bemaßung ab. Das Werkzeug bleibt nach dem Platzieren für eine weitere Bemaßung aktiv.

Mit Auswählen wählen Sie die Bemaßung über ihre Beschriftung oder ihre Linien aus. Eigenschaften bietet **Abstand**, die schreibgeschützte **Distanz** (beide in den gewählten Einheiten) und die Positionen der Endpunkte unter **Eckpunktkoordinaten**. Verschieben, drehen, spiegeln, skalieren, duplizieren, ausblenden, sperren oder löschen Sie sie wie andere Objekte. Rückgängig entfernt eine fertige Bemaßung in einem Schritt. Bemaßungen werden mit dem Projekt gespeichert und nach dem Neuladen wiederhergestellt. Ihre Endpunkte bleiben, wo sie platziert wurden, auch wenn sich die zum Fangen verwendeten Objekte ändern. Bemaßungen unterstützen weder Nähte noch Pfadbearbeitung.

Um Bemaßungen vorübergehend aus dem Weg zu räumen, drücken Sie **Umschalt+M**, wenn die Zeichenfläche den Fokus hat. Alle Bemaßungen verschwinden von der Modell-Zeichenfläche und lassen sich dort weder auswählen noch als Fangpunkte nutzen, bis Sie erneut Umschalt+M drücken oder neben dem Hinweis **Bemaßungen ausgeblendet** in der Fußleiste auf **Einblenden** klicken. Das ändert nur die Ansicht: Das Augensymbol jeder Bemaßung bleibt, wie es ist, nichts wird dem Rückgängig-Verlauf hinzugefügt, das Projekt ändert sich nicht, und nach dem Neuladen sind die Bemaßungen wieder sichtbar.

![Dauerhafte Bemaßung mit Pfeilspitzen und Abstandseigenschaften](/manual/images/persistent-measurement.png)

## Fläche und Darstellung

Wählen Sie eine geschlossene Form aus, um unter Eigenschaften ihre schreibgeschützte **Fläche (mm² oder in²)** mit zwei Nachkommastellen zu sehen. Der Wert berücksichtigt abgerundete Ecken, Kurven und Transformationen und aktualisiert sich nach Änderungen sowie Rückgängig/Wiederholen. Der Zoom beeinflusst die Fläche nicht. Offene Pfade, Text und Mehrfachauswahlen zeigen keine Fläche.

Geschlossene Formen bieten unter Eigenschaften außerdem **Füllfarbe** und **Fülldeckkraft (%)** nebeneinander. Die Deckkraft reicht von 0 % (durchsichtig) bis 100 %. Diese Einstellungen betreffen nur die Innenfläche.

Geschlossene Formen bieten eine Auswahl **Füllmodus**: **Vollfläche**, **Schärfen** (schräge Linien über die ganze Länge), **Kleben** (Wellen) und **Ausschnitt** (kreuzschraffierte diagonale Linien über die ganze Länge). Markierungen liegen über der Füllung und ignorieren die Fülldeckkraft. **Konturfarbe** und **Konturdeckkraft (%)** steuern sowohl Konturen als auch Markierungen. Der Musterabstand ist in Millimetern festgelegt. Die Konturfelder gelten auch für offene Pfade, Text und Bemaßungen.

Pfade und Formen bieten außerdem unter **Konturbreite (mm)** eine Auswahl **Konturstil**: **Durchgezogen** (Standard), **Gestrichelt** oder **Gepunktet**. Striche sind 3 mm lang mit 1.5 mm Lücken, Punkte haben 1 mm Abstand; beide wachsen bei Konturen breiter als 0.35 mm proportional mit, und der Zoom ändert sie nicht. Der Stil gilt für die Kontur auf der Zeichenfläche und im Druckexport; Füllmarkierungen, Stiche und DXF-Schnittlinien bleiben durchgezogen. Text, Bilder, Bemaßungen und Kontrollmarken bieten diese Auswahl nicht.

### Gleiche Bemaßungsabschnitte

Eine Bemaßung beginnt mit einem Abschnitt. Umschalt+Mausrad oder Pfeil nach oben/unten ändert beim Platzieren die Anzahl von 1 bis 100, auch während der Abstand mit dem dritten Klick gewählt wird. Jeder gleiche Abschnitt zeigt seine eigene Distanz und Pfeile. Die Anzahl bleibt für weitere Platzierungen erhalten; Eigenschaften bietet Abschnitte und Abstand. Alle Abschnitte teilen sich den Abstand und bilden eine Bemaßung für Rückgängig, Speichern und Drucken. Beim Drehen oder Transformieren einer Bemaßung bleiben ihre gleichen Abschnitte entlang derselben Maßlinie ausgerichtet. Die Werkzeughilfe führt Pfeil nach oben/unten und Umschalt+Mausrad während des gesamten Platzierens als „Gleiche Abschnitte hinzufügen / entfernen“ auf.
