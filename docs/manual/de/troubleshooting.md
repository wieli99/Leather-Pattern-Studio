# Fehlerbehebung und Einschränkungen

## Ein Tastenkürzel bewirkt nichts
Klicken Sie auf die Zeichenfläche. Befehle mit einzelnen Buchstaben sind in Feldern und Menüs unterdrückt. Transformationen erfordern eine Auswahl.

## Eine Form lässt sich nicht erstellen
Prüfen Sie auf Maße von null, auf einer Geraden liegende Kreispunkte oder ungültige Zahlenfelder. Esc bricht die Konstruktion ab, ohne sie dem Verlauf hinzuzufügen.

## Die falsche Variante öffnet sich
Gruppierte Werkzeuge merken sich ihre letzte Variante. Öffnen Sie das Menü, um gezielt zu wählen, oder schalten Sie mit der Gruppentaste durch die Varianten.

## Die App startet nicht
Speichern Sie alle erreichbare Arbeit, bevor Sie neu laden. Meldet der Start einen Fehler oder eine Zeitüberschreitung, laden Sie neu und versuchen Sie es online erneut. Schlägt es weiterhin fehl, melden Sie den Fehler und die Programmversion. Neu laden löscht die Wiederherstellung nicht absichtlich, bewahren Sie gespeicherte Projektdateien aber trotzdem unabhängig vom Browserspeicher auf.

## Ein Werkzeug oder eine Eigenschaft ist deaktiviert
Prüfen Sie, ob die Auswahl gesperrt oder für das Werkzeug ungeeignet ist. Schließen Sie laufende Zeichnungen, Transformationen oder Nahtbearbeitungen ab oder brechen Sie sie ab, bevor Sie Eigenschaften ändern. Quellgeometrie bearbeiten Sie im Modell.

## Ein Plugin schlägt fehl oder blockiert den Editor
Drücken Sie Strg/⌘+Alt+Umschalt+P, um ohne Plugins neu zu laden, und schalten Sie das Plugin dann unter **Einstellungen → Plugins → Verwalten…** aus oder entfernen Sie es. Siehe [Wenn ein Plugin Probleme verursacht](#plugins/if-a-plugin-causes-problems).

## Die Wiederherstellung ist nicht verfügbar
Speichern Sie Projektdateien regelmäßig. Zugriff auf den Browserspeicher und dessen Dauerhaftigkeit hängen von den Browsereinstellungen ab.

## Das Laden offline schlägt fehl
Laden Sie zuerst eine Produktionsversion online und lassen Sie das Zwischenspeichern abschließen. Bewahren Sie gespeicherte Dateien unabhängig vom Browsercache auf.

## Der Projektordner ist nicht verfügbar
Die Desktop-Anwendung erreicht den unter **Einstellungen → Projektordner** gewählten Ordner nicht, etwa weil sein Laufwerk getrennt ist oder der Ordner verschoben, umbenannt oder gelöscht wurde. Verbinden Sie das Laufwerk erneut, oder klicken Sie auf die Stift-Schaltfläche und wählen Sie den Ordner neu. Öffnen und Speichern funktionieren in der Zwischenzeit weiter mit Dateidialogen. Siehe [Einen Projektordner auf dem Desktop verwenden](#files/use-a-projects-folder-on-the-desktop).

## Ein Projekt fehlt auf einem anderen Gerät
Synchronisierungsdienste kopieren Dateien nur, solange sie laufen, und manche überspringen unbekannte Dateitypen oder große Dateien. Prüfen Sie, ob der Dienst auf beiden Geräten fertig ist. Schalten Sie bei Obsidian Sync auf jedem Gerät **Sync all other types** ein und prüfen Sie die Dateigrößengrenze Ihres Tarifs. Siehe [Synchronisierungsdienste](#files/sync-services).

## Konfliktkopien erscheinen neben einem Projekt
Dateien mit dem Namen `Name (Konflikt …).leather` werden von **Beide behalten (Kopie speichern)** gespeichert, wenn sich eine Datei vor dem Speichern auf dem Datenträger geändert hat. Öffnen Sie beide Versionen, behalten Sie die gewünschte und löschen oder benennen Sie die andere um. Wenn Sie warten, bis der Synchronisierungsdienst fertig ist, bevor Sie auf einem anderen Gerät bearbeiten, vermeiden Sie Konflikte. Siehe [Auf einem anderen Gerät geänderte Dateien](#files/files-changed-on-another-device).

## Ausdruck in falscher Größe
Exportieren Sie ein PDF aus einem Drucklayout, drucken Sie es in Tatsächlicher Größe / 100 % und deaktivieren Sie „An Seite anpassen“. Messen Sie eine gedruckte Maßhilfe nach, bevor Sie zuschneiden. Der Vorschauzoom ändert die exportierten Maße nicht.

## Aktuelle Grenzen
Der Editor ist ein 2D-Arbeitsbereich für Schnittmuster. Wählen Sie im Modell **Bild importieren**, wählen Sie ein SVG und dann **In bearbeitbare Geometrie umwandeln** oder **Als Bild importieren**. Die bearbeitbare Umwandlung beginnt mit aktiviertem **Nahtlinien erkennen**. Den unterstützten Umfang und Auslassungen finden Sie unter [Dateien](#files/editable-svg-import). Vereinen, Subtrahieren, Schnittmenge und Ausschließen unterstützen boolesche Operationen mit geschlossenen Konturen, auch mit Kurven und Löchern. Vereinen offener Pfade hat eigene Anforderungen an die Endpunkte. Unterstützte Auswahlen finden Sie unter [Vereinen](#transforms/join) und [boolesche Werkzeuge](#transforms/subtract-intersect-and-exclude).

## Einen Fehler melden
Klicken Sie in der Statusleiste eines der beiden Arbeitsbereiche auf das Käfersymbol rechts neben der Versionsnummer. Auf Smartphones und in schmalen Fenstern wählen Sie **Fehler melden** im Menü **Weitere Aktionen** der Kopfzeile. Projekt-JSON und Systeminformationen sind standardmäßig aktiviert; schalten Sie eines davon aus, um es auszuschließen. Die Projekt-Momentaufnahme enthält übernommene, ungespeicherte Änderungen, aber keine unfertigen Gesten. Das Melden speichert oder ändert Ihr Projekt nicht.

Klicken Sie auf **GitHub-Issue öffnen**, beschreiben Sie die Schritte zum Nachvollziehen, das erwartete und das tatsächliche Verhalten, die Häufigkeit und fügen Sie eventuelle Screenshots hinzu, und senden Sie die Meldung dann auf GitHub ab. Ein GitHub-Konto und eine Internetverbindung sind erforderlich. Abgeschickte Meldungen sind öffentlich, einschließlich aller Projekttexte oder eingebetteten Bilder, die Sie anhängen.

Große Projekte passen nicht in den Issue-Link. Verwenden Sie **Projekt-JSON herunterladen** und hängen Sie die heruntergeladene Datei dann von Hand an das Issue an. Das Öffnen von GitHub erfordert eine Internetverbindung. Die Systeminformationen umfassen Browser/Plattform, Sprache, Viewport, Pixelverhältnis und Online-Status; App-Version, Arbeitsbereich und aktives Werkzeug sind immer enthalten.

![Dialog Fehler melden mit optionalen Projekt- und Systeminformationen](/manual/images/bug-report.png)
