# Dateien, Wiederherstellung und Offline-Nutzung

Speichern öffnet je nach Browser einen Dateidialog oder lädt eine Projektdatei herunter. Eine Download-Benachrichtigung garantiert nicht, dass die Datei auf Ihrem Datenträger angekommen ist. Öffnen akzeptiert gespeicherte Projektdateien. Neu und Öffnen fragen nach, bevor ungespeicherte Arbeit ersetzt wird.

Die Wiederherstellung wird nicht automatisch zwischen Browsern, Geräten oder Website-Adressen übertragen. Speichern Sie Projekte vor einem Wechsel in Dateien und verwenden Sie am neuen Ort Öffnen.

Die Wiederherstellung wird getrennt im Browserspeicher abgelegt und beim Start angeboten. Sie ersetzt keine gespeicherten Dateien: Ihr Browser kann die Speicherung verhindern oder den Speicher später leeren.

Projekte aus älteren Versionen werden beim Öffnen aktualisiert. Speichern Sie eine neue Kopie, bevor Sie ein Projekt mit jemandem teilen, der eine ältere Programmversion verwendet: Ältere Versionen können neuere Dateien eventuell nicht öffnen.

## Offline arbeiten

Öffnen Sie die App zuerst online und warten Sie, bis der Editor und seine Offline-Dateien vollständig geladen sind. Bevor Sie sich ohne Internetverbindung darauf verlassen, speichern Sie Ihr Projekt und versuchen Sie, die App bei getrennter Netzwerkverbindung erneut zu öffnen. Auch das Handbuch sowie der PDF-, SVG- und PNG-Export sind offline verfügbar. Schlägt das erneute Öffnen fehl, stellen Sie die Verbindung wieder her und lassen Sie das Laden online abschließen, bevor Sie es erneut versuchen.

Öffnen Sie das Handbuch mit **Hilfe (?)** oder dem Tastenkürzel **?** auf der Zeichenfläche. Nachdem die Offline-Dateien geladen sind, können Sie seinen Tab offline neu laden und Artikel-Links öffnen.

Verwenden Sie denselben Browser und dieselbe Website-Adresse. Das Löschen von Websitedaten kann Offline-Dateien und die Wiederherstellung entfernen. Bewahren Sie gespeicherte Projektdateien außerhalb des Browserspeichers auf.

Wenn ein Programm-Update **Neu laden** anbietet, speichern Sie Ihr Projekt, bevor Sie es annehmen.

## Ein Projekt speichern und wieder öffnen

Bearbeiten Sie den Dateinamen direkt oben links. Die Endung .leather (und die alte Endung .leather.json) ist im bearbeitbaren Feld ausgeblendet; gespeicherte Dateinamen behalten sie. Eingabe übernimmt den Namen und speichert das Projekt sofort. Ein Klick außerhalb übernimmt den Namen, ohne zu speichern; Esc bricht ab. Leere Namen werden ignoriert. Namen ohne die Endung .leather oder .json erhalten .leather. Eine Umbenennung kennzeichnet das Projekt als ungespeichert und trennt die bisherige Datei auf dem Datenträger, ohne sie zu ändern.

Wählen Sie **Speichern** (Strg/⌘+S). Öffnet Speichern einen Dateidialog, wählen Sie beim ersten Speichern oder nach einer Umbenennung ein Ziel; spätere Speichervorgänge überschreiben diese gewählte Datei. Andere Browser laden eine Kopie mit dem aktuellen Dateinamen herunter. Der Browser bestimmt das Ziel und kann doppelte Dateien umbenennen. Aktivieren Sie in Firefox in den Download-Einstellungen des Browsers **Jedes Mal nachfragen, wo Dateien gespeichert werden sollen**, wählen Sie dann die vorhandene Datei aus und bestätigen Sie das Ersetzen, damit sich keine Kopien ansammeln. Die App kann bei gewöhnlichen Downloads kein Ersetzen anfordern.

„Download gestartet“ entfernt die Änderungsanzeige für den exportierten Stand, bestätigt aber nicht, dass die Datei geschrieben wurde. Bewahren Sie die Datei auf und verwenden Sie **Öffnen**, um sie wieder zu bearbeiten. Die Wiederherstellung im Browser bleibt davon getrennt.

![Bearbeiten des Projektdateinamens](/manual/images/rename.png)

## Ein Bild importieren

Wählen Sie **Bild importieren** und dann eine PNG-, JPEG-, WebP- oder SVG-Datei. Für ein SVG im Arbeitsbereich Modell wählen Sie im Dialog **Als Bild importieren** und klicken auf **Importieren**. Das Bild wird in der Mitte der Ansicht hinter den vorhandenen Objekten eingefügt, mit beibehaltenem Seitenverhältnis. Verschieben Sie es mit Auswählen, und skalieren, drehen oder spiegeln Sie es mit den Transformationswerkzeugen. Der Inspektor bietet Breite, Höhe und Deckkraft des Bilds. Das Verknüpfungssymbol zwischen Breite und Höhe unter Geometrie hält beide Maße standardmäßig proportional. Klicken Sie darauf, um sie zu entkoppeln und jedes Maß einzeln zu bearbeiten; ein weiterer Klick stellt die proportionale Bearbeitung wieder her.

Im Objektbereich ordnen Sie Bilder neu an, blenden sie aus oder sperren sie. Bilder werden in gespeicherte Projekte und in die Wiederherstellung eingebettet und bleiben offline verfügbar. Das Gesamtlimit eines Projekts beträgt 10 MB; einzelne Importe über 7 MB werden abgelehnt. Mit [Drucklayouts und Export](#printing) ordnen Sie verknüpfte Kopien an oder importieren ein unabhängiges Bild direkt auf einen Druck-Tab und exportieren Seiten in physischer Größe.

![Importiertes Bild ausgewählt, mit Feldern für Maße und Deckkraft](/manual/images/image-import.png)

Ein als Bild importiertes SVG bleibt beim Skalieren scharf und wird als einzelnes Objekt ausgewählt. Verwenden Sie in sich geschlossene SVG-Dateien; externe Bilder, Schriften und andere verknüpfte Ressourcen werden für die Offline-Nutzung nicht unterstützt.

![Als Bildobjekt importiertes SVG](/manual/images/svg-import.png)

## Ein importiertes Bild kalibrieren

Ein importierter Scan oder ein Foto beginnt in einer beliebigen Größe. Um es im echten Maßstab nachzuzeichnen, wählen Sie das Bild aus und öffnen Sie **Bild kalibrieren** über die Werkzeugsuche mit **F**. Klicken Sie auf zwei Punkte im Bild, deren echten Abstand Sie kennen, etwa die Enden eines Lineals im Foto. Punkte neben dem Bild werden abgelehnt, und Umschalt hält den zweiten Punkt in einem Vielfachen von 45° zum ersten. Esc beim Wählen des zweiten Punkts kehrt zum ersten zurück.

Geben Sie den echten Abstand unter **Bekannter Abstand** ein; das Feld erhält den Fokus, sobald beide Punkte gewählt sind. Die Vorschau skaliert das Bild gleichmäßig um den ersten Punkt, sodass alles, was dort ausgerichtet ist, an seinem Platz bleibt. **Gemessen** zeigt den Abstand im Bild vor dem Skalieren, und **Maßstab** zeigt die sich ergebende Änderung. Mit **Punkt 1 wählen** oder **Punkt 2 wählen** setzen Sie einen Punkt neu; Esc kehrt zum vorherigen Punkt zurück. Drücken Sie Eingabe oder klicken Sie mit der rechten Maustaste, um in einem Rückgängig-Schritt anzuwenden, oder wählen Sie **Abbrechen** (Esc), um das Bild unverändert zu lassen.

Die Kalibrierung benötigt ein sichtbares, entsperrtes Bild. Ist die Position oder Größe des Bilds mit einer Variable verknüpft, lösen Sie die Verknüpfung zuerst. Für einen genauen Maßstab zoomen Sie vor dem Wählen hinein und wählen weit auseinanderliegende Punkte.

![Kalibrieren eines Bilds über zwei Punkte und einen bekannten Abstand](/manual/images/image-calibration.png)

Drucklayouts und ihre Verknüpfungen sind in gespeicherten Projekten und in der Wiederherstellung enthalten. Der Tab Modell ist die Quelle der Geometrie; der Export eines Drucklayouts speichert das Projekt nicht. PDF-, SVG- und PNG-Export funktionieren offline, sobald der Produktionscache vollständig installiert ist.

## Bearbeitbarer SVG-Import

Wählen Sie im Arbeitsbereich Modell **Bild importieren** und eine SVG-Datei. Lassen Sie **In bearbeitbare Geometrie umwandeln** gewählt und prüfen Sie die Geometrievorschau, die Maße der Grafik, die Maße der SVG-Seite und die Warnungen. Wählen Sie **Importieren**, um eine nach der Datei benannte Gruppe in Originalgröße in der Mitte der Ansicht hinzuzufügen, oder **Abbrechen** (Esc), um das Projekt unverändert zu lassen. Ein einziges Rückgängig entfernt den gesamten Import. Vorhandene Objekte bleiben im Projekt.

**Nahtlinien erkennen** ist für jedes SVG zunächst aktiviert. Hervorgehobene Markierungen werden zu eigenständigen, bearbeitbaren Nähten. Der DXF-Export legt eigene Nähte auf die Ebene Stichlöcher. Schalten Sie die Erkennung aus, um die ursprünglichen Markierungen als DXF-Schnittkonturen zu behalten. Die Nahterkennung arbeitet innerhalb jeder Quellgruppe und lässt unsichere Markierungen zur Bearbeitung übrig.

![Prüfung beim bearbeitbaren SVG-Import](/manual/images/editable-svg-import.png)

Pfade, Linien, Polylinien, Polygone, Rechtecke (auch mit abgerundeten Ecken), Kreise und Ellipsen werden zu bearbeitbaren Konturen. Gruppen, Namen, relative Platzierung und Transformationen bleiben erhalten. Offene Pfade mit Kontur behalten ihre offenen Mittellinien. Ein einzelner offener Pfad ohne Kontur, aber mit Füllung wird zu einer offenen Kontur. Bei Pfaden mit mehreren Teilpfaden berechnet der Import die gefüllte Begrenzung nach der Füllregel des SVG, einschließlich Teilpfaden, die die Füllung implizit schließt. Pfade ohne Kontur und ohne gefüllte Fläche entfallen. Offene Teilpfade mit zusammenfallenden Endpunkten entfallen mit einer Warnung, weil das Dokumentmodell von LPS zusammenfallende Endpunkte als geschlossen behandelt. Wählen Sie eine Kontur in der Objektliste aus, um sie zu bearbeiten, ändern Sie ihre Maße mit Skalieren und fügen Sie mit den normalen Nahtwerkzeugen LPS-Nähte hinzu. Kubische und quadratische Kurven behalten ihre Geometrie; elliptische Bögen werden mit einem geometrischen Fehler unter 0.01 mm in kubische Kurven umgewandelt. SVG-Exporte stellen weder LPS-Nähte noch Projektmetadaten wieder her. Beschnittene SVGs von Druckseiten können Grafik auslassen; verwenden Sie das ursprüngliche Zeichnungs-SVG, oder öffnen Sie das ursprüngliche .leather-Projekt, um alle LPS-Informationen zu erhalten.

Physische Einheiten (mm, cm, Zoll, Punkt und Pica), viewBox und Seitenverhältnis-Zuordnung bestimmen den Maßstab. Pixelangaben und Maße ohne Einheit verwenden 96 Pixel pro Zoll. Eine fehlende Seitenabmessung wird aus dem Seitenverhältnis der viewBox abgeleitet, wenn die andere angegeben ist; sonst werden die Maße der viewBox oder der Standard-Viewport verwendet. Prozentangaben für Längen werden nicht unterstützt. Prüfen Sie ein bekanntes Maß, bevor Sie ein Schnittmuster anfertigen. Die Maße der Grafik beschreiben die importierte Geometrie; die SVG-Seite kann größer sein. Konturbreiten folgen den Mittellinien der Pfade und werden nicht zu Schnittkonturen erweitert. Einfarbige Füllungen, einfarbige Konturen und Deckkraft werden unterstützt; Linienenden, Linienverbindungen, Strichelungen und ungleichmäßig transformierte Konturdarstellung können abweichen.

Präsentationsattribute, eingebettete Malstile und eingebettete Regeln mit einfachen Klassenselektoren werden unterstützt. Bei wirksamen CSS-Werten mit Escape-Sequenzen, Variablen oder revert-layer vereinfachen Sie das Stylesheet oder wählen **Als Bild importieren**. Geben Sie die Deckkraft als Zahl oder Prozentwert an. Für CSS-Ausdrücke der Deckkraft wie `calc()` verwenden Sie **Als Bild importieren** oder ersetzen den Ausdruck durch seinen Wert. Der bearbeitbare Import erfordert SVG-Attribute für Geometrie, Maße und Transformationen. Setzt eingebettetes CSS diese Eigenschaften, verwenden Sie **Als Bild importieren** oder wandeln Sie diese Stile vor dem Import in SVG-Attribute um. Bei einem eigenen Transformationsursprung rechnen Sie die Transformation in die Grafik ein oder wählen **Als Bild importieren**. Der Import erkennt Adobe-Namensraum-Aliase und kann die Ersatzgrafik in Illustrator-Exporten verwenden. Externe Stylesheets, Text, Bilder, use-Instanzen, Marker, Verläufe, Muster, Skripte und verschachtelte SVG-Viewports werden nicht unterstützt. Warnungen nennen ausgelassene Inhalte. Der bearbeitbare Import lässt Objekte aus, die von Beschneidungspfaden, Masken oder Filtern betroffen sind. Setzt ein eingebettetes Stylesheet diese Effekte, die Sichtbarkeit oder die Malfarbe in einer Regel, die der Import nicht auswerten kann, wählen Sie **Als Bild importieren** oder vereinfachen das Stylesheet. Konturen ohne sichtbare Farbe entfallen im bearbeitbaren Projekt. Die Begrenzung der SVG-Seite beschneidet keine Geometrie. Pfade und Polygone nur mit Füllung werden zu ihren gefüllten Begrenzungen normalisiert. Konturen ohne Linie und ohne gefüllte Fläche entfallen. Meldet die bearbeitbare Umwandlung eine gemeinsame Konturkante, fassen Sie diese Begrenzungen in der Quellgrafik zusammen oder wählen **Als Bild importieren**. Sichtbare Verbundfüllungen nach der Nonzero-Regel und Füllungen, die auf implizit geschlossene Pfade mit Kontur angewiesen sind, werden ebenfalls normalisiert. Hat ein Pfad auch sichtbare Konturen, werden seine Füllung und seine ursprünglichen Konturlinien als getrennte bearbeitbare Objekte gruppiert. Der DXF-Export verwendet die ursprünglichen Konturlinien und überspringt die erzeugte optische Füllung. Gewöhnliche Objekte nur mit Füllung werden weiterhin als Schnittkonturen exportiert. Ein fehlender oder externer Paint-Server verwendet seinen angegebenen Ersatz oder trägt keine Farbe bei, wenn kein Ersatz angegeben ist. Nicht unterstützte Farbangaben können zu einer ungefüllten Kontur werden, wenn die Quelle eine gefüllte Fläche oder eine sichtbare Kontur hat. Bild importieren bleibt für Referenzgrafiken verfügbar.

Der bearbeitbare Import liest SVG-Dateien in UTF-8, UTF-16, ISO-8859-1 und Windows-1252. Nicht unterstützte Kodierungen und ungültige Bytefolgen verhindern den bearbeitbaren Import. Dateien sind auf 10 MiB, 100 Verschachtelungsebenen im SVG, 10 000 importierte Objekte und insgesamt 100 000 umgewandelte Segmente begrenzt. Ein bearbeitbarer Import kann bis zu 61 verschachtelte Gruppen behalten, weil das gespeicherte Projekt eine Gruppe für den Dateinamen hinzufügt. Überschreitet die Umwandlung diese Tiefe, verringern Sie die Gruppenverschachtelung oder wählen **Als Bild importieren**. Jede Kontur ist auf 10 000 Punkte oder Segmente begrenzt. Die Normalisierung von Füllbegrenzungen ist auf 5000 Eingangssegmente pro normalisierter Kontur begrenzt. Ungültige Geometrie oder eine Projektänderung während des Imports verhindert das Einfügen. Bleibt keine unterstützte Geometrie übrig, ist Importieren deaktiviert.

Gespeicherte Projekte verwenden Format 25, um [Projektvariablen](#measurements/reuse-values-with-variables) und verknüpfte Felder zu erhalten. Projekte im Format 24 und älter lassen sich weiterhin öffnen. Verwenden Sie eine Version, die Format 25 unterstützt, um in dieser Version gespeicherte Projekte wieder zu öffnen.

## Desktop-Anwendung

Der Desktop-Editor verwendet dieselben Bedienelemente wie die Website. Neue Projekte verwenden `.leather` mit JSON-Inhalt; vorhandene Projekte mit `.leather.json` und `.json` bleiben lesbar. Öffnen und Speichern verwenden die Dialoge des Betriebssystems. Das erste Speichern eines neuen Projekts fragt nach Name und Ziel. Eine Umbenennung trennt die bisherige Datei, ohne sie zu ändern; das nächste Speichern fragt erneut und beginnt im Ordner dieser Datei. **Speichern unter…** (Strg/⌘+Umschalt+S) fragt immer nach einem Ziel, und spätere Speichervorgänge gehen in die neue Datei. Der Export verwendet einen Speicherdialog für die erzeugte PDF-, SVG-, PNG-, DXF- oder ZIP-Datei. Er beginnt dort, wohin das geöffnete Projekt in dieser Sitzung zuletzt exportiert wurde, sonst im Ordner der Projektdatei, sonst im [Projektordner](#files/use-a-projects-folder-on-the-desktop). Das Handbuch ist enthalten und öffnet sich ohne Netzwerkverbindung in einem eigenen Programmfenster.

Die Desktop-Anwendung prüft bei jedem Start einmal automatisch auf GitHub, ob es Updates gibt. Eine neuere kompatible Version löst eine Benachrichtigung aus; Prüfungen offline oder fehlgeschlagene Prüfungen im Hintergrund unterbrechen die Arbeit nicht. Öffnen Sie **Einstellungen → Nach Updates suchen**, um erneut manuell zu prüfen. Ist ein Update verfügbar, öffnet **GitHub-Release öffnen** Ihren Browser. Speichern Sie Ihr Projekt, schließen Sie die Anwendung und installieren Sie das Paket für Ihr System und Ihren Prozessor. Linux-Flatpak-Bundles müssen für ein Update erneut installiert werden; sie bieten keine automatische Update-Quelle. Die Wiederherstellung im Browser und die Wiederherstellung in der Desktop-Anwendung sind getrennt.

Wird der Desktop-Editor bei ungespeicherten Änderungen geschlossen oder die Beenden-Aktion des Betriebssystems gewählt (auch ⌘+Q unter macOS), fragt er, ob die Änderungen verworfen werden sollen. **OK** verwirft die Änderungen und schließt den Editor; **Abbrechen** lässt den Editor geöffnet. Speichern Sie zuerst, um Ihre Änderungen zu behalten. Während eines Dateivorgangs ist das Schließen gesperrt.

## Einen Projektordner auf dem Desktop verwenden

Ein Projektordner ist ein Ordner, den Sie als Ablage für Ihre Projekte wählen, zum Beispiel einer, den Syncthing, Dropbox, OneDrive, iCloud Drive oder Obsidian Sync zwischen Ihren Geräten abgleicht. Die Anwendung liest und schreibt dort nur gewöhnliche Dateien; der Synchronisierungsdienst kopiert sie zwischen den Geräten.

Öffnen Sie **Einstellungen** und klicken Sie unter **Projektordner** auf die Stift-Schaltfläche, um einen Ordner zu wählen. Die Einstellungen zeigen nur den Namen des Ordners; fahren Sie darüber, um den vollständigen Pfad zu sehen. Klicken Sie erneut auf den Stift, um einen anderen Ordner zu wählen, oder auf **×**, um ihn nicht mehr zu verwenden. Das Entfernen des Ordners ändert keine Dateien darin.

![Projektordner und Update-Einstellungen in den Einstellungen, im Farbschema Hoher Kontrast](/manual/images/desktop-updates.png)

Mit einem festgelegten Projektordner:

- **Öffnen** listet die Projekte im Ordner und in bis zu vier Ebenen von Unterordnern auf, die neuesten zuerst. Tippen Sie in **Projekte filtern**, um die Liste nach Name oder Unterordner einzugrenzen, und klicken Sie dann auf ein Projekt oder drücken Sie Eingabe, um den ersten Treffer zu öffnen. Versteckte Ordner wie `.obsidian` und `.trash` werden übersprungen. **Anderer Ort…** öffnet den üblichen Dialog für Dateien an anderen Orten.
- Die Dialoge für Speichern, Speichern unter… und Öffnen beginnen im Projektordner, sofern das Projekt nicht bereits eine Datei in einem anderen Ordner hat.
- Der Export beginnt im Projektordner, bis das Projekt gespeichert oder exportiert wurde.

![Projektbrowser mit dem Inhalt des Projektordners](/manual/images/project-browser.png)

Sehr große Ordner werden nur teilweise aufgelistet. Wählen Sie einen kleineren Ordner, etwa einen Unterordner Ihres Vaults, um jedes Projekt zu sehen. Liegt der Ordner auf einem getrennten Laufwerk oder wurde er verschoben oder gelöscht, melden die Einstellungen **Ordner nicht verfügbar**; verbinden Sie das Laufwerk erneut oder wählen Sie den Ordner neu.

## Synchronisierungsdienste

Synchronisierungsdienste laufen getrennt von dieser Anwendung, daher erscheint eine Änderung auf einem anderen Gerät erst, nachdem der Dienst sie übertragen hat. Warten Sie, bis er fertig ist, bevor Sie das Projekt auf dem anderen Gerät öffnen.

Schalten Sie bei Obsidian Sync auf jedem Gerät unter **Settings → Sync** die Option **Sync all other types** ein, da `.leather`-Dateien sonst nicht synchronisiert werden. Obsidian Sync überträgt Dateien nur, solange Obsidian läuft. Der Standard-Tarif synchronisiert Dateien bis 5 MB, Projekte mit eingebetteten Bildern können aber 10 MB erreichen; größere Projekte erfordern den Plus-Tarif oder einen anderen Synchronisierungsdienst.

## Auf einem anderen Gerät geänderte Dateien

Bevor die Desktop-Anwendung eine Datei überschreibt, prüft sie, ob sich die Datei seit dem Öffnen oder letzten Speichern geändert hat oder verschwunden ist, etwa weil ein Synchronisierungsdienst eine Version von einem anderen Gerät übertragen hat. Diese Prüfung gilt für jede Desktop-Datei, nicht nur für Dateien in einem Projektordner. Neu geschriebene Dateien mit identischem Inhalt gelten nicht als Änderung.

Hat sich die Datei geändert, fragt Speichern, welche Version behalten werden soll:

- **Beide behalten (Kopie speichern)** speichert Ihre Version neben dem Original als `Name (Konflikt YYYY-MM-DD HH.MM.SS).leather` und arbeitet mit der Kopie weiter. Ist dieser Name vergeben, wird eine Nummer angehängt.
- **Mit meiner Version überschreiben** ersetzt die Datei auf dem Datenträger.
- **Vom Datenträger neu laden** verwirft Ihre ungespeicherten Änderungen und öffnet die Datei in ihrem jetzigen Zustand. Neu und Öffnen fragen zuerst nach, wenn Sie ungespeicherte Änderungen haben.
- **Abbrechen** lässt Ihre Änderungen ungespeichert.

![Speichern-Abfrage für eine auf dem Datenträger geänderte Datei](/manual/images/save-conflict.png)

Wurde die Datei verschoben oder gelöscht, wählen Sie **Hier erneut speichern**, um sie neu anzulegen, **Speichern unter…**, um ein anderes Ziel zu wählen, oder **Abbrechen**.

Solange das Fenster den Fokus hat, prüft die Anwendung die geöffnete Datei außerdem alle paar Sekunden und wenn Sie zum Fenster zurückkehren. Ein Hinweis meldet, wenn die Datei auf dem Datenträger aktualisiert wurde, mit **Neu laden**, um die neue Version zu öffnen, oder wenn sie nicht mehr auf dem Datenträger ist.
