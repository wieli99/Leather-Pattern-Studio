# Nahtlinien

## Werkzeugleiste und Optionen

Wählen Sie **Nahtlinie** (die abgerundete Kante mit eingerückten Stichmarken, die der Naht folgen) über Text in der Hauptwerkzeugleiste, oder drücken Sie **I**, wenn die Zeichenfläche den Fokus hat. Die Zeile unten in der Mitte enthält dann Nahtwerkzeuge anstelle von Verschieben, Drehen und den anderen Transformationswerkzeugen. Fahren Sie über ein Werkzeug, um seinen Namen und eine Anleitung zu sehen. Nicht verfügbare Werkzeuge bleiben an ihrem Platz und erklären, welche Auswahl sie benötigen.

Wählen Sie ein Werkzeug, um seine Einstellungen im kleineren Optionsfeld neben der Seitenleiste anzuzeigen. **Anwenden** und **Abbrechen** bleiben in diesem Feld. Anwenden, Eingabe oder Rechtsklick übernimmt den aktiven Vorgang in einem Rückgängig-Schritt. Abbrechen verwirft seine Vorschau. Beides kehrt zur Auswahl im Nahtmodus zurück; klicken Sie auf eine Linie oder wählen Sie **Naht setzen oder bearbeiten**, um die Linieneinstellungen wieder zu öffnen.

**Ein Werkzeugwechsel verwirft nicht angewendete Änderungen**, wie bei Verschieben und Drehen. Wenden Sie vor dem Wechsel an, wenn Sie die Vorschau behalten möchten. Ein Klick auf das bereits aktive Werkzeug behält sie bei. Esc verlässt zuerst die Bearbeitung einzelner Löcher, bricht dann den Vorgang ab und kehrt im Ruhezustand zu Auswählen zurück. Bei ungültigen Einstellungen bleibt die Vorschau zur Korrektur verfügbar.

![Nahtwerkzeugleiste mit Optionen für Verknüpfen sowie Anwenden und Abbrechen](/manual/images/stitch-toolbar.png)

| Werkzeug | Funktion und Optionen |
| --- | --- |
| Naht setzen oder bearbeiten | Linien setzen und Art, Größe, Stichabstand, Randabstand, Ausrichtung, Freiräume und Lochanzahl bearbeiten |
| Stichreihe fortsetzen | Den gewählten Abschnitt fortsetzen; Lücke, Lochanzahl, Stichabstand und Freiraum am Ende anpassen |
| Naht übertragen | Gewählte Nähte mit einer schwebenden Quellvorschau auf Gegenstücke setzen |
| Verknüpfen / Verknüpfung lösen | Hinzufügen oder Entfernen von Zählverknüpfungen in der Vorschau zeigen |
| Zusammenführen | Verbinden verbundener Linien in Auswahlreihenfolge mit den Einstellungen der ersten Linie in der Vorschau zeigen |
| Teilen | Trennen aller Kanten oder Teilen an einem gewählten Übergang in der Vorschau zeigen |
| In Nahtlinie umwandeln | Umwandlung des gewählten Pfads ohne Naht in der Vorschau zeigen |

Die Verwaltung der Vorgaben bleibt neben den Vorgaben. Ablösen und Übertragung entfernen bleiben neben ihren einzelnen Übertragungseinträgen.

## Nähte setzen und auswählen

1. Aktivieren Sie Nahtlinie und wählen Sie die gewünschten Linieneinstellungen.
2. Fahren Sie über eine Kante, um die Naht in der Vorschau zu sehen. Zeigen Sie bei offenen Pfaden auf die gewünschte Seite. Geschlossene Schnittteile werden innen genäht. Jede Kante, jedes Kurvensegment und jede abgerundete Ecke ist ein eigenes Ziel; Kreise und Ellipsen verwenden ihren ganzen Umfang.
3. Klicken Sie, um eine Vorschau zu setzen. Fügen Sie mit Umschalt eine angrenzende Seite eines abgerundeten Rechtecks hinzu, um die dazwischenliegende Ecke ohne Naht einzuschließen. Umschalt beim Setzen führt passende benachbarte Nähte zusammen; abweichende Einstellungen der Nachbarn werden abgelehnt.
4. Wenden Sie an, um das Ergebnis zu behalten, oder brechen Sie ab, um es zu verwerfen.

Klicken Sie auf den sichtbaren Nahtpfad, um ihn auszuwählen; ein Klick auf die Quellkante ist nicht nötig. Im Auswahlmodus öffnet ein Klick auf eine gewöhnliche angehängte Naht die Naht-Einstellungen. Umschalt+Klick fügt Linien hinzu oder entfernt sie. Alt+Klick wählt alle sichtbaren, entsperrten Nähte eines Schnittteils aus; Alt+Umschalt+Klick fügt sie hinzu.

![Nahtlinien-Einstellungen und ein genähtes abgerundetes Rechteck](/manual/images/stitch-lines.png)

## Einstellungen und Ausrichtung

Der Stichabstand ist standardmäßig **3.85 mm**, mit den Vorschlägen **3.00, 3.38, 3.85, 4.00, 5.00**. Der Randabstand ist standardmäßig **3.00 mm**, mit den Vorschlägen **2.50, 2.00, 3.00, 4.00, 5.00**. Geben Sie eigene Werte ein oder verwenden Sie die Vorschläge im Dropdown. Der Stichabstand muss mindestens 0.01 mm betragen; Randabstand und Freiräume dürfen null sein.

Französisch ist ein schmaler schräger Schlitz; Japanisch ist eine schräge Raute; Rund ist kreisförmig; Flach ist ein entlang des Pfads ausgerichteter Schlitz. Der Durchmesser von Rund ist standardmäßig 0.8 mm, die Länge von Flach 1.4 mm. Ihre Maßfelder akzeptieren 0.1–5 mm. Die Dicke von Flach wächst proportional mit. Größen ändern die Lochpositionen nicht; große Löcher können sich überlappen. **Eisen gewendet** spiegelt die Schräge, ohne Löcher zu verschieben oder die Nummerierung umzukehren; runde Löcher sehen unverändert aus.

Mitte verteilt die Restlänge auf beide Enden; Anfang lässt sie am Ende; Ende lässt sie am Anfang. Der Pfeil zeigt die Richtung des Pfads. Der Stichabstand folgt dem eingerückten Pfad in physischen Millimetern. Freiräume am Anfang und Ende verkürzen den nutzbaren Bereich, bevor die Ausrichtung angewendet wird.

Geschlossene Schleifen behalten den Stichabstand bei und lassen eine Restlücke. Ihre Kreismarkierung kennzeichnet die Bezugsnahtstelle: Anfang setzt die Lücke davor, Ende dahinter und Mitte darüber. Das Loch an der Nahtstelle wird nicht doppelt gesetzt.

Einstellungen und Beschriftungen von Vorgaben folgen Einstellungen → Einheiten. Der Zoll-Modus akzeptiert Brüche und Dezimalzahlen und behält die physischen Maße bei. Siehe [Maße und Fangen](#measurements).

## Einzelne Löcher und Vorgaben

Strg+Klick auf ein Loch zeigt nur seine Art, den zutreffenden Durchmesser bzw. die Länge und **Auf Linieneinstellungen zurücksetzen**. Strg+Umschalt+Klick fügt Löcher hinzu oder entfernt sie, auch Löcher auf verschiedenen bearbeitbaren Linien. Gemischte Auswahlen zeigen gemischte Werte. Änderungen erscheinen sofort in der Vorschau; Anwenden übernimmt sie. Wählen Sie **Linieneinstellungen** oder klicken Sie normal auf eine Linie, um zu den Einstellungen der ganzen Stichreihe zurückzukehren.

Stichabstand, Randabstand, Ausrichtung, Lochanzahl und Eisen gewendet gehören zur Linie. Überschreibungen der Darstellung folgen bei geändertem Stichabstand den Lochnummern; vorübergehend außerhalb des Bereichs liegende Überschreibungen bleiben gespeichert. Zusammenführen und Teilen behalten passende Überschreibungen bei und erklären Konflikte. Verknüpfte übertragene Löcher folgen ihrer Quelle; lösen Sie sie ab, bevor Sie sie unabhängig bearbeiten.

Die Auswahl **Vorgabe laden** unter **Vorgaben** wendet eine Browser-Vorgabe auf die Vorschau an. Anwenden übernimmt die Linieneinstellungen. Der Abschnitt **Vorgaben** bietet außerdem Speichern unter, Aktualisieren, Umbenennen und Löschen. Vorgaben werden sofort in diesem Browser gespeichert, unabhängig vom Rückgängig-Verlauf des Dokuments. Vorgaben exportieren lädt eine Sicherung herunter; Vorgaben importieren prüft sie und bietet Zusammenführen oder Ersetzen an. Alte Projektvorgaben bleiben lesbar und lassen sich gezielt importieren.

## Gezählte Stichreihen und gewollte Lücken

Wählen Sie **Lochanzahl → Feste Anzahl** und geben Sie die Anzahl der Löcher ein. Zwei Löcher mit 3.38 mm Abstand überspannen genau 3.38 mm, statt sich über die ganze Kante zu verteilen. Die Ausrichtung positioniert die Stichreihe innerhalb der verfügbaren Länge. Anzahlen, die nicht passen, werden abgelehnt.

Stichreihe fortsetzen erfordert einen vorangehenden Abschnitt mit fester Anzahl; die Fortsetzung kann eine automatische Anzahl verwenden. Wenden Sie die erste Stichreihe an, wählen Sie sie dann aus und klicken Sie mit Umschalt auf eine freie Position weiter entlang derselben Kante. Geben Sie eine Anzahl und **Lücke zum nächsten Loch** ein, gemessen vom letzten Loch der vorangehenden Stichreihe. Setzen Sie zum Beispiel zwei Löcher mit 3.38 mm Abstand und setzen Sie mit einer größeren Lücke fort, um die Kante einer Tasche auszusparen. Änderungen an Anzahl oder Stichabstand davor verschieben die Fortsetzung; wird die vorangehende Stichreihe gelöscht, behält die folgende ihre Position als unabhängige Stichreihe.

Ein Klick auf eine freie Position einer teilweise genähten Kante beginnt einen unabhängigen Abschnitt. Seine anfängliche Stichreihe mit einem Loch lässt sich durch Eingabe einer Anzahl verlängern. Abschnitte können eine automatische oder feste Anzahl verwenden; überlappende Bereiche und doppelte Positionen werden abgelehnt. Zusammenführen und Teilen arbeiten mit Linien über die volle Länge, nicht mit gezählten Stichreihen.

## Zusammenführen, Teilen und Verknüpfen

Wählen Sie zwei oder mehr verbundene Linien auf demselben Schnittteil aus und wählen Sie dann **Zusammenführen**. Jede weitere gewählte Linie muss die verbundene Kette fortsetzen; ein nicht verbundener Zwischenschritt wird abgelehnt. Prüfen Sie die Vorschau des durchgehenden Stichabstands und wenden Sie an. Die zuerst gewählte Linie liefert die Einstellungen. Offene Pfade erfordern übereinstimmende Seiten. Spitze Ecken verwenden Gehrungsverbindungen; ungültige Verbindungen werden abgelehnt.

Wählen Sie eine Linie über mehrere Kanten aus und wählen Sie **Teilen**. Wählen Sie **Alle Kanten** oder **Am Übergang** und wählen Sie eine Teilungsstelle. Ein Übergang öffnet eine geschlossene Schleife an dieser Stelle oder teilt eine offene Kette. Ein Wechsel der Methode baut die Vorschau aus der ursprünglichen Linie neu auf. Die Ergebnisse behalten ihre Einstellungen und werden unabhängig ausgerichtet.

Wählen Sie **Verknüpfen** (das Symbol mit verbundener Kette) für unabhängige Linien mit gleicher Lochanzahl. Die Vorschau verschiebt keine Löcher und passt keinen Stichabstand an. Bestehende ausgewählte Verknüpfungen werden zusammengefasst. **Verknüpfung lösen** verwendet das passende Kettensymbol mit unterbrochener Mitte und zeigt das Entfernen der gewählten Mitglieder in der Vorschau; Verknüpfungen mit weniger als zwei Mitgliedern verschwinden.

![Verknüpfte Nahtlinien mit nummerierten Kettenmarken](/manual/images/stitch-links.png)

Intakte Verknüpfungen zeigen eine Kette und eine Nummer, solange Nahtlinie aktiv ist oder Strg gehalten wird. Abweichende Anzahlen zeigen rote Marken mit unterbrochener Kette, bis sie behoben sind. Bei einer Auswahl von zwei Mitgliedern nennt die Information den Unterschied der Anzahl. Teilen und Löschen entfernen die betroffenen Mitgliedschaften.

## Geometrie und Warnungen

Nähte folgen Verschiebungen, Drehungen, Skalierungen und Kantenänderungen, während Randabstand, Stichabstand und Größen physisch gleich bleiben. Wird eine Kante entfernt, wird auch ihre Naht entfernt; verbleibende Stichreihen behalten ihre Einstellungen. Ungültige Geometrie des Randabstands zeigt eine Warnung. Bei Verbundkonturen muss die Naht im Material bleiben, ohne ein Loch oder die äußere Begrenzung zu schneiden; verringern Sie den Randabstand, wenn eine andere Kontur im Weg ist.

Wird eine Ecke abgerundet, die von einer zusammengeführten Gruppe überspannt wird, kommt der neue Bogen zu dieser Gruppe, und der durchgehende Stichabstand wird neu berechnet. Ist nur eine angrenzende Kante genäht oder gehören die Kanten zu getrennten Gruppen, bleibt der Bogen ohne Naht.

![Zusammengeführte Naht, die sich abgerundeten Ecken anpasst](/manual/images/rounded-stitching.png)

Bei spitzen Polygonen endet die Naht an den Schnittpunkten benachbarter eingerückter Kanten, sodass die Löcher auch von angrenzenden Seiten ohne Naht Abstand halten. Freiräume werden von diesen Schnittpunkten aus gemessen.

![Nahtlinien, eingerückt von allen drei Dreiecksseiten](/manual/images/triangle-stitching.png)

## Einen Pfad umwandeln und bearbeiten

Wählen Sie einen Pfad ohne Naht aus und aktivieren Sie Nahtlinie. Wählen Sie in der unteren Werkzeugleiste **In Nahtlinie umwandeln** (die S-förmige Kurve aus kleinen Stichmarken). Die Vorschau zeigt eine durchgehende Naht über den ganzen Pfad mit Randabstand null; Anwenden behält sie, Abbrechen stellt die Kontur wieder her. Wird ihre letzte Nahtgruppe gelöscht, wird auch der umgewandelte Pfad entfernt.

Wechseln Sie zu **Auswählen (V)**, um die Geometrie des Nahtpfads zu bearbeiten. Alt+Klick fügt Ankerpunkte ein; ziehen Sie Ankerpunkte oder Kurvengriffe, um ihn umzuformen. Die Naht bleibt über eingefügte Ankerpunkte hinweg durchgehend. Dieser Wechsel wendet eine unbestätigte Nahtvorschau nicht an.

![Ein umgewandelter Pfad im Werkzeug Nahtlinie](/manual/images/converted-stitching.png)

## Naht übertragen

Anders als gewöhnliche Zählverknüpfungen behält Naht übertragen die tatsächlichen Lochpositionen der Quelle bei, statt jede Linie auf dem Gegenstück einzeln zu zentrieren.

1. Wählen Sie die zu übertragenden Linien von einem oder mehreren Quellteilen aus. Ihre aktuellen relativen Positionen und Winkel bleiben beim Platzieren erhalten.
2. Wählen Sie in der unteren Werkzeugleiste **Naht übertragen** (zwei genähte Ecken, verbunden durch einen Pfeil). Die schwebende Vorschau zeigt die Kontur der Quelle und nur die gewählten Linien.
3. Bewegen Sie sie mit dem üblichen Raster- und Objektfang über die Gegenstücke. Das Mausrad dreht um 1°, Strg/⌘+Mausrad zoomt, Umschalt ergibt 5°, und Alt erlaubt freies Drehen und umgeht das Fangen beim Platzieren. Halten Sie die Leertaste, um in der Ansicht zu navigieren; Leertaste+Strg+Mausrad zoomt.
4. Prüfen Sie die Ergebnisse auf den Gegenstücken. Ein Linksklick setzt und fixiert die Vorschau. Weitere Linksklicks setzen sie neu. Anwenden, Rechtsklick oder Eingabe übernimmt dann alle geeigneten Gegenstücke gemeinsam. Gibt es kein geeignetes Gegenstück, bleibt die Vorschau mit einer Erklärung aktiv. Abbrechen verwirft sie.

![Schwebende Quellvorschau beim Übertragen gewählter Nähte](/manual/images/stitch-transfer.png)

![Übertragen von Nähten mehrerer Quellteile gleichzeitig](/manual/images/stitch-transfer-multiple.png)

Sichtbare, entsperrte geschlossene Schnittteile, die Mittelpunkte gewählter Löcher enthalten, können Nähte empfangen. Mittelpunkte außerhalb werden ausgeschlossen; rote Ringe kennzeichnen Lochflächen, die eine Kante berühren oder schneiden. Die Statusmeldung nennt erfolgreiche und übersprungene Schnittteile. Wiederholtes Verwenden des Werkzeugs fügt unabhängige Platzierungen hinzu, auch auf demselben Gegenstück.

Änderungen an der Quelle aktualisieren verknüpfte Übertragungen; Verschiebungen und Drehungen im Layout behalten die Ausrichtung zueinander bei. Nummerierte Marken mit Kette und Gleichheitszeichen unterscheiden Übertragungen von Zählverknüpfungen. Eine Platzierung verwendet dieselbe Nummer auf ihrer Quelle und allen empfangenden Linien; mehrere Platzierungen auf einer Quelle führen ihre Nummern auf. Die Nummern bleiben beim Speichern und beim Löschen anderer Platzierungen erhalten. Fahren Sie über eine Marke oder fokussieren Sie die Übertragungsfelder, um zugehörige Nähte hervorzuheben. Wählen Sie eine übertragene Linie aus, um ihre Quelle zu bearbeiten oder ihre einzelnen Übertragungseinträge zu verwalten. Defekte alte Übertragungen behalten ihre Daten und zeigen Warnungen.

**Ablösen** behält die aktuell enthaltenen Löcher und erzeugt unabhängige, bearbeitbare eigene Führungspfade; getrennte beschnittene Stichreihen behalten ihre Lücken. Stichabstand, Randabstand, Ausrichtung, Lochanzahl und Darstellung werden bearbeitbar. Pfad bearbeiten ändert die Führung, ohne die Materialkontur zu ändern. Führungsobjekte folgen den Verschiebungen und Drehungen ihres Gegenstücks im Layout.

Wird ein Gegenstück innerhalb der aktuellen Editorsitzung kopiert, behält es seine verknüpfte Quelle. Einfügen in ein anderes Projekt oder einen anderen Editor erzeugt unabhängige, bearbeitbare Nähte. Werden Quelle und Gegenstück gemeinsam kopiert, bleiben die Verknüpfungen zwischen ihren Kopien erhalten. Wird eine Quelle entfernt, werden auch ihre verknüpften Übertragungen entfernt.


## Nähte löschen

Drücken Sie bei Fokus auf der Zeichenfläche Entf, um ausgewählte Linien sofort in einem Rückgängig-Schritt zu entfernen. Rückgängig stellt sie wieder her. Verwenden Sie Auswählen (V), um umgewandelte Nahtpfade zu bearbeiten; wird ihre letzte Nahtgruppe gelöscht, wird auch der umgewandelte Pfad entfernt.

## Sicherungen der Vorgaben

Öffnen Sie **Vorgaben** neben den Linieneinstellungen, um Ihre Bibliothek zu laden oder zu verwalten. Schließen Sie sie mit derselben Schaltfläche oder mit Esc. Vorgaben gehören zu diesem Browser; exportieren Sie daher eine Sicherung, bevor Sie zu einem anderen Browser oder Gerät wechseln. Importieren zeigt die eingehende Bibliothek zur Prüfung: Wählen Sie **Zusammenführen**, um sie mit den vorhandenen Vorgaben zu kombinieren, oder **Alle Vorgaben ersetzen**, um die Bibliothek zu ersetzen. Alte Projektvorgaben lassen sich über dieselbe Prüfung importieren.

![Vorgabenbereich neben den Naht-Einstellungen](/manual/images/stitch-presets.png)
