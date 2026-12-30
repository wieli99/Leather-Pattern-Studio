# Plugins

Plugins ergänzen den Editor um eigene Werkzeuge, Bereiche in der Seitenleiste und Dateiformate oder ändern seine Oberfläche. Ein Plugin ist eine einzelne JavaScript-Datei, die Sie selbst schreiben oder von jemandem erhalten, dem Sie vertrauen. Ohne Plugins funktioniert der Editor wie im übrigen Handbuch beschrieben.

## Ein Plugin installieren

1. Öffnen Sie **Einstellungen** und klicken Sie unter **Plugins** auf **Verwalten…**.
2. Klicken Sie auf **Plugin installieren…** und wählen Sie die `.js`-Datei des Plugins.
3. Prüfen Sie Name, Version und Autor und klicken Sie dann auf **Installieren**. Vorher wird nichts aus der Datei ausgeführt.

Plugins haben vollen Zugriff auf den Editor und Ihre Projekte und können Daten über das Internet senden. Installieren Sie nur Plugins, die Sie selbst geschrieben haben oder denen Sie vertrauen.

![Plugin-Verwaltung mit drei installierten Plugins](/manual/images/plugin-manager.png)

Plugins funktionieren auf der Website, offline und in der Desktop-Anwendung. Sie bleiben auf dem Gerät und in dem Browser, in dem Sie sie installiert haben, und sind nie Teil einer Projektdatei. Beim Löschen der Websitedaten des Browsers werden sie ebenfalls entfernt. Eine Datei mit derselben Plugin-ID ersetzt die installierte Version.

## Werkzeuge, Bereiche und Formate von Plugins verwenden

Plugin-Werkzeuge finden Sie über die [Werkzeugsuche](#workspace/search-and-favorites) (**F**), wo Sie sie auch zu den Favoriten hinzufügen können. Ein Plugin kann sein Werkzeug außerdem in die linke Werkzeugleiste aufnehmen oder ihm ein Tastenkürzel geben.

Ein Werkzeug mit Einstellungen öffnet einen Bereich und zeigt sein Ergebnis als Vorschau auf der Zeichenfläche. Ändern Sie die Einstellungen und wählen Sie dann **Anwenden**, drücken Sie Eingabe oder klicken Sie mit der rechten Maustaste, um das Ergebnis als einen einzigen Rückgängig-Schritt zu übernehmen. **Abbrechen** oder Esc verwirft die Vorschau.

![Plugin-Werkzeug Card slots mit Einstellungen und Vorschau](/manual/images/plugin-tool.png)

Plugin-Bereiche erscheinen in der rechten Seitenleiste. Bereiche und Werkzeuge mit Vorschau sind im Modell verfügbar, nicht auf Druck-Tabs. Dateiformate von Plugins finden Sie in der Kopfzeile im Menü **Plugins**, das es nur gibt, solange ein Plugin ein Format ergänzt. Auf Smartphones und in schmalen Fenstern stehen sie im Menü **Weitere Aktionen**.

## Ein Plugin ausschalten, aktualisieren oder entfernen

Öffnen Sie **Einstellungen → Plugins → Verwalten…**:

- Deaktivieren Sie das Kontrollkästchen neben einem Plugin, um es auszuschalten. Seine Werkzeuge, Bereiche und Änderungen der Oberfläche verschwinden sofort; seine gespeicherten Werte bleiben erhalten.
- Klicken Sie auf **Datei neu laden**, nachdem Sie die Plugin-Datei geändert haben. Manche Browser fordern Sie auf, die Datei erneut zu wählen.
- Klicken Sie auf **Entfernen** und bestätigen Sie, um das Plugin samt seinen gespeicherten Werten zu löschen.

Von einem Plugin erstellte Objekte bleiben in Ihren Projekten erhalten.

## Wenn ein Plugin Probleme verursacht

Ein Fehler erscheint in der Statusleiste und in der Plugin-Verwaltung unter dem Plugin. Wird der Editor unbenutzbar, laden Sie ihn mit **Strg/⌘+Alt+Umschalt+P** ohne Plugins neu. Speichern Sie vorher Ihr Projekt, falls das noch möglich ist.

Haben Plugins verhindert, dass der Editor vollständig startet, sind sie beim nächsten Mal angehalten. Schalten Sie das störende Plugin aus oder entfernen Sie es und klicken Sie dann auf **Plugins starten**. Auch ein Update der Anwendung kann ein Plugin unbrauchbar machen; fragen Sie dessen Autor nach einer neuen Version.

## Ein eigenes Plugin schreiben

Klicken Sie in der Plugin-Verwaltung auf **Plugins schreiben**, um die englische Anleitung für Entwickler mit Beispiel-Plugins zu öffnen. Dafür ist eine Internetverbindung erforderlich.
