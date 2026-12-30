# Zeichenwerkzeuge

Wählen Sie ein Werkzeug, setzen Sie seine bestimmenden Punkte und geben Sie mit **Tab** Maße ein, wenn Sie eine exakte Größe brauchen. Formen aus zwei Punkten lassen sich auch durch Klicken und Ziehen erstellen. Drücken Sie **Esc**, um eine unfertige Konstruktion abzubrechen.

## Eine Werkzeugvariante wählen

Klicken Sie mit der rechten Maustaste auf eine gruppierte Schaltfläche der Werkzeugleiste oder halten Sie sie gedrückt, um eine Variante zu wählen. Drücken Sie P/R/C/H erneut, um vorwärts durch die Varianten zu schalten; Umschalt+Buchstabe schaltet rückwärts.

Nach dem Setzen einer Form bleibt das Zeichenwerkzeug aktiv, sodass Sie eine weitere setzen können. Solange nicht gezeichnet wird, stehen die untere Auswahlleiste und ihre Tastenkürzel (etwa G für Verschieben und I für Nahtlinie) für die Auswahl zur Verfügung. Auswahl-Zusatztasten wechseln in den Auswahlmodus; Anwenden oder Abbrechen lässt Auswählen aktiv. Nahtlinie öffnet einen eigenen Modus der Werkzeugleiste, und Anwenden lässt ihn aktiv. Tastenkürzel benötigen den Fokus auf der Zeichenfläche und sind nicht verfügbar, während Sie eine Form konstruieren oder in ein Feld tippen. Esc kehrt ebenfalls in den Auswahlmodus zurück.

## Pfade (P)
Die Varianten sind Polylinie, Kurve und Kontrollpunktkurve. Eine Polylinie verbindet gerade Segmente; eine Kurve verläuft durch die angeklickten Punkte; eine Kontrollpunktkurve verwendet Ankerpunkte und Griffe. Ein Klick erzeugt spitze Ankerpunkte; Ziehen erzeugt glatte Griffe.

Eingabe oder Rechtsklick schließt einen Pfad ab. Ein Doppelklick schließt Polylinien und beide Kurvenvarianten, sobald mindestens drei Ankerpunkte gesetzt sind; die Position des Doppelklicks wird nicht hinzugefügt. Umschalt beschränkt Segmente einer Polylinie auf 45°. Die Rücktaste entfernt den zuletzt gesetzten Ankerpunkt. Esc bricht ab.

## Rechtecke (R)
- Rechteck über Ecken: erste Ecke, gegenüberliegende Ecke; Ziehen funktioniert ebenfalls.
- Rechteck vom Mittelpunkt: Mittelpunkt, dann eine Ecke, die halbe Breite und halbe Höhe festlegt.
- Rechteck aus drei Punkten: erste Ecke, Breite und Richtung, dann die Höhe. Beim Wählen des zweiten Punkts folgt eine Grundlinie dem Zeiger; sie bleibt beim Festlegen der Höhe sichtbar.

![Grundlinie des Rechtecks aus drei Punkten beim Wählen des zweiten Punkts](/manual/images/three-point-rectangle-guide.png)

## Kreise, Ellipsen und Bögen (C)
- Kreis um Mittelpunkt: Mittelpunkt, Radiuspunkt.
- Kreis über Durchmesser: die beiden Endpunkte des Durchmessers.
- Kreis durch drei Punkte: drei nicht auf einer Geraden liegende Punkte auf dem Umfang. Beim Wählen von Punkt 2 zeigt ein vorläufiger Kreis die Punkte 1–2 als Endpunkte des Durchmessers. Beim Wählen von Punkt 3 verläuft der Vorschaukreis durch alle drei Punkte.
- Ellipse im Rahmen: gegenüberliegende Ecken des umschließenden Rahmens.
- Ellipse um Mittelpunkt: Mittelpunkt, erster Radius und Richtung, dann der rechtwinklige Radius.
- Bogen um Mittelpunkt: Mittelpunkt, Anfang, dann der Endpunkt des Bogens. Bewegen Sie den Zeiger um den Mittelpunkt, um den Öffnungswinkel festzulegen.
- Bogen durch drei Punkte: Anfang, Ende, dann ein Punkt, der die Wölbung bestimmt.

![Vorläufiger Durchmesserkreis beim Wählen des zweiten Punkts](/manual/images/three-point-circle-guide.png)

## Polygone (H)
Polygon vom Mittelpunkt verwendet einen Mittelpunkt, gefolgt von Radius und Drehung. Polygon im Rahmen verwendet gegenüberliegende Ecken. Pfeil nach oben/unten oder Umschalt+Mausrad ändert die Anzahl der Seiten.

Für exakte Maße verwenden Sie [Zahleneingaben](#measurements).

![Polylinienmenü mit geraden und gekrümmten Pfadvarianten](/manual/images/tool-variants.png)

## Proportionen und Richtungen einschränken

Umschalt beschränkt Rechtecke über Ecken oder vom Mittelpunkt sowie Ellipsen und Polygone im Rahmen auf gleiche Breite und Höhe. Bei Kreisen um Mittelpunkt oder über Durchmesser, Polygonen vom Mittelpunkt, dem ersten Radius von Ellipsen um Mittelpunkt und dem Endpunkt von Bögen durch drei Punkte rastet die Richtung in 45°-Schritten ein. Kurven rasten die Richtungen von Ankerpunkten und Griffen in 45°-Schritten ein. Bögen um Mittelpunkt rasten Startrichtung und Öffnungswinkel in 45°-Schritten ein. Eingegebene Maße haben Vorrang. Umschalt+Mausrad ändert weiterhin die Seitenzahl von Polygonen.

Jedes geschlossene Objekt hat eine dezente Innenfüllung, auch geschlossene Polylinien und Kurven sowie Vollkreisbögen. Getrennte Objekte, die gemeinsam eine Fläche umschließen, werden nicht als eine Form gefüllt.

Wählen Sie die Menüs **Bemaßungen (D)** und **Zeichenwerkzeuge (A)** unter Text für [Pfeile, Fadenkreuze und Maßhilfen](#indicators).
