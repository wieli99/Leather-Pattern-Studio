# Kontrollmarken

Wählen Sie **Bemaßungen (D)** für Bemaßung, Maßquadrat und Maßlineal, oder **Zeichenwerkzeuge (A)** für Pfeil, Pfeil ohne Schaft und Fadenkreuz. Beide Schaltflächen erscheinen im Modell und in Drucklayouts unter Text. Klicken Sie mit der rechten Maustaste auf eine Schaltfläche, halten Sie sie gedrückt oder fokussieren Sie sie und drücken Sie Pfeil nach unten, um ihr Menü zu öffnen. Jede Gruppe merkt sich ihre letzte Variante. D / Umschalt+D und A / Umschalt+A schalten vorwärts / rückwärts durch die jeweilige Gruppe.

![Beispiele für Kontrollmarken und Variantenmenü](/manual/images/indicators.png)

## Eine Kontrollmarke platzieren

Alle Varianten lassen sich mit zwei Klicks oder durch Klicken und Ziehen platzieren. Das Fangen funktioniert wie bei anderen Zeichenwerkzeugen; halten Sie Alt, um es zu umgehen. Esc oder die Wahl eines anderen Modus bricht eine unfertige Platzierung ab. Jede fertige Kontrollmarke ist ein Rückgängig-Schritt, und das Werkzeug bleibt für eine weitere Platzierung aktiv.

- **Pfeil:** Klicken Sie auf die Spitze, dann auf das Ende. Die offene Spitze ist standardmäßig 3 mm lang. Unter Eigenschaften ändern Sie Länge und Spitzengröße (lokal mm).
- **Pfeil ohne Schaft:** Klicken Sie auf die Spitze und legen Sie dann die Zeigerichtung fest. Der Abstand des Zeigers ändert die Spitzengröße nicht; neue Spitzen sind 3 mm groß. Ändern Sie danach die Spitzengröße (mm) unter Eigenschaften.
- **Fadenkreuz:** Klicken Sie auf den Mittelpunkt, dann auf einen Punkt, dessen Abstand vom Mittelpunkt den Armradius festlegt. Ein Ziehen beginnt am Mittelpunkt. Der zweite Punkt legt auch die Ausrichtung fest. Unter Eigenschaften ändern Sie die Gesamtgröße von Ende zu Ende und die Drehung.
- **Maßquadrat:** Klicken Sie auf eine Ecke, dann auf die gegenüberliegende Ecke. Raster- und Objektfang verwenden dieselben kartesischen Koordinaten wie bei Rechtecken. Der größere waagrechte oder senkrechte Abstand des Zeigers bestimmt beide Seiten. Unter Eigenschaften ändern Sie die Seitenlänge in den gewählten Einheiten. Das Skalieren einer Auswahl, die ein Maßquadrat enthält, skaliert immer gleichmäßig.
- **Maßlineal:** Klicken Sie auf den Nullpunkt, dann auf das Ende. Das Lineal folgt dieser Richtung, mit Millimeterstrichen (länger bei 5 mm und alle 10 mm beziffert) oder 1/16-Zoll-Strichen (länger bei halben Zoll und jeden Zoll beziffert) sowie einer Angabe der Gesamtlänge. Unter Eigenschaften ändern Sie die Länge in den gewählten Einheiten.

## Den physischen Maßstab prüfen

Maßquadrate zeigen ihre Maße außerhalb zweier benachbarter Kanten. Maßhilfen zeigen immer Maße, die aus ihrer aktuellen Geometrie in den gewählten Einheiten berechnet werden. Verschieben, Drehen, Spiegeln und Skalieren aktualisieren die Anzeige. Linealstriche und Beschriftung behalten beim Skalieren ihre physische Größe. Millimeterangaben zeigen bis zu zwei Nachkommastellen; ≈ bedeutet, dass der angezeigte Wert gerundet wurde. Bei außergewöhnlich langen Linealen über 10 000 mm wird der Strichabstand größer, damit der Editor flüssig bleibt.

Kontrollmarken unterstützen gewöhnliche Auswahl, Gruppierung, Duplizieren, Sichtbarkeit, Sperren und Konturstil. Nähte, Stutzen, Eckenradien und Flächenmessung unterstützen sie nicht. Gespeicherte Projekte behalten ihre bearbeitbaren Kontrollmarkentypen und Maße.

Zeichnen Sie Kontrollmarken direkt auf ein [Drucklayout](#printing) oder importieren Sie Maßhilfen aus dem Modell, um den physischen Maßstab zu prüfen. Auf einem Druck-Tab gezeichnete Kontrollmarken sind von allen anderen Tabs unabhängig. Ihre erzeugten Beschriftungen verwenden die Einheiten des Layouts. Exportieren Sie ein PDF, drucken Sie es in Tatsächlicher Größe / 100 % und messen Sie eine Maßhilfe mit einem Lineal nach, bevor Sie zuschneiden.

## Darstellung ändern

Konturbreite (mm) unter Darstellung gilt für alle Formen mit Kontur. Der Standardwert ist 0.35 mm; beim Skalieren bleibt die physische Breite erhalten.

Halten Sie beim Platzieren von Pfeilen, Pfeilen ohne Schaft, Maßlinealen oder Endpunkten von Bemaßungen Umschalt, um die Richtung auf 45°-Schritte zu beschränken. Alt umgeht Raster- und Objektfang und behält diese Winkelbeschränkung bei. Der dritte Klick einer Bemaßung legt weiterhin den Abstand der Maßlinie fest.

Bei Fadenkreuzen klicken Sie auf den Mittelpunkt, dann auf einen Armendpunkt: Der Abstand legt den Radius fest, die Richtung die Drehung. Halten Sie Umschalt für 45°-Schritte. Das gilt sowohl für das Platzieren mit zwei Klicks als auch für das Ziehen. Beim Platzieren von Maßquadraten verhält sich Umschalt wie bei Rechtecken.

Bemaßungsbeschriftungen und Linealeinteilungen folgen Einstellungen → Einheiten. Zoll in Brüchen verwendet Linealstriche im Abstand von 1/16 Zoll und auf 1/64 Zoll gerundete Beschriftungen, mit ≈ für Näherungswerte. Beim Wechsel der Einheiten bleiben die physischen Maße der Maßhilfen erhalten.
