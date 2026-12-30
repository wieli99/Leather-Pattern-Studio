# Release notes

## 0.6.0 — 2026-12-30

Adds personal plugins, and the interface and manual in German, French, Spanish and Italian.

### New since 0.5.0

- **Plugins:** extend the editor with your own tools, sidebar panels and file formats, or change its interface. A plugin is one JavaScript file: open **Settings → Plugins → Manage…**, click **Install plugin…** and choose the file. Plugins work on the website, offline and in the desktop app, and stay on your device. They have full access to the editor and your projects, so install only plugins you wrote yourself or trust. Without plugins, the editor looks as before.
  ![A plugin tool previewing overlapping card pockets beside its settings](public/manual/images/plugin-tool.png "focus 45% 60% zoom 1.2")
- **German, French, Spanish and Italian:** choose the interface language under **Settings → Language**. By default it follows your system. Numbers keep the decimal point in every language.
  ![Settings with the unit, theme and language choices](public/manual/images/inch-settings.png "focus 52% 70%")
- **Translated manual:** the **?** manual follows the interface language, offline too. Its screenshots show the English interface.
- **Write your own plugins:** the [plugin guide](docs/plugins.md) explains how to add tools with live previews and one-step undo, panels, import and export formats, and changes to the interface. The [example plugins](examples/plugins) add card slots, a leather cost calculator, a cut list as CSV and a rearranged workspace.
- **Recover from a faulty plugin:** press **Ctrl/⌘+Alt+Shift+P** to reload without plugins, then turn off or remove the plugin. Plugins that kept the editor from starting are paused the next time.
- Fixed: the first visit no longer announces "An update is ready" when there is no update.
- Fixed: right-clicking a row in the object list no longer changes the selection while a tool such as Offset, Align or Calibrate image is open.
- **Desktop:** the app's content security policy now lets plugins run and load data over `https:`. Plain `http:` addresses stay blocked.

### Saved-project format

Projects still use **format 25**, so 0.5.0 and 0.6.0 can open each other's projects. Plugins are not saved in project files.

### Known limitations

- Plugins can break when the app is updated, and they cannot rearrange the tools or sidebar on print tabs.
- The translations have not been reviewed by native speakers yet. Corrections are welcome through **Feedback**.

## 0.5.0 — 2026-12-11

Adds project variables, align and distribute, segment selection, phone support and a desktop projects folder. From this release, beta versions are numbered without a `-beta` suffix: new features raise the middle number and fixes the last one, until 1.0.0 ends the beta.

### New since 0.4.0-beta.4

- **Project variables:** click **Variables** in the status bar to define named lengths, numbers and text once, then type `{name}` in dimensions, formulas, object names and labels. Linked fields update when the variable changes; `{=name}` inserts the current value once instead. Hold Ctrl to see and edit the formula behind a linked edge length.
  ![Variables open beside a linked Width field](public/manual/images/variables.png "focus 45% 95%")
- **Align and distribute (L):** line up selected objects by their edges or centers, relative to the selection or a reference object, or space them evenly or a set gap apart. Works in the model and on print tabs.
  ![Align and distribute arranging selected objects](public/manual/images/align-distribute.png)
- **Select segments (2):** select parts of outlines between crossings, corners and anchors, then move, rotate, resize, mirror or delete them like objects. Press **1** to return to Select objects.
  ![Selected segments with lengths and segment actions](public/manual/images/segment-selection.png "focus 45% 45% zoom 2.5")
- **Phones and tablets:** the editor, including stitching, works in a phone's browser with touch input. Tools move to a scrolling bar below the canvas, and the project actions to the **⋯** menu.
- **Desktop projects folder:** choose a folder in **Settings → Projects folder**, for example one synced by Syncthing, Dropbox, OneDrive or iCloud Drive. Open then lists its projects, new projects are saved there, and **Save to…** (Ctrl/⌘+Shift+S) always asks for a location. Before saving, the desktop app checks whether the file changed or disappeared on disk and offers to keep both versions, overwrite or reload; it also tells you when the open file changes elsewhere.
- **Layered DXF export:** **DXF (cutting layers)** splits the drawing into cut, stitch-hole and marking layers, which you can include or leave out individually.
- **Calibrate image:** select an imported scan or photo, open **Calibrate image** through **F** tool search, click two points and enter their real distance to scale the image to real size.
- **What's new:** click the version number in the status bar to see the most important changes of the release. It opens once by itself after an update.
- **Dashed and dotted outlines:** choose an **Outline style** under **Outline width** for paths and shapes.
- **Shift+M** hides or shows all measurements on the Model canvas.
- **Tab** edits measurement fields on print tabs too.
- Projects without print layouts start with a default A4 print tab.
- Imported print folders can be synced as a whole or member by member.
- The object panel's eye and lock buttons apply to the whole selection. Hidden objects are revealed from the panel instead of by hovering over the canvas.
- Feedback and bug reports moved to icons beside the version number in the status bar; the header report buttons were removed.
- Fixed: print copies, including stitched ones, no longer lose their link to the model, show an error or leave the editor blank after drawing on a print tab.
- Fixed: locking a shape made by Join, Subtract, Intersect or Exclude no longer blocks every following edit.
- Fixed: Join, Subtract, Intersect and Exclude accept rectangles rounded with larger corner radii.
- Fixed: the tool rail keeps its buttons full size when it scrolls on systems with space-taking scrollbars, such as Windows.
- Fixed: the placement cursor stays visible while placing measurements, and measurement arrowheads are drawn cleanly.
- Tool icons show their placement dots consistently.
- A failed editor startup shows the error details to include in a bug report.
- The editor is now served at `studio.leather-pattern.at`, and the project website at `leather-pattern.at`.
- **Desktop:** the apps use Tauri 2.13. On Linux, glib now includes the upstream fix for RUSTSEC-2024-0429 instead of a project backport.

### Saved-project format

Projects now use **format 25** to store project variables and linked fields. Format 24 and earlier projects open and upgrade automatically. Older versions cannot open projects saved by 0.5.0; keep a copy of the original if you need to open it in an older build.

## 0.4.0-beta.4 — 2026-11-22

Imports SVG patterns as editable outlines and fixes the Linux Flatpak startup.

### New since 0.4.0-beta.3

- **Editable SVG import:** **Import image** converts SVG patterns into editable outlines at actual size, with a preview before inserting. Keep the file as a reference image instead if it uses unsupported features. Inserting is one undo step.
  ![Editable SVG import review with detected stitch lines and DXF guidance](public/manual/images/editable-svg-import.png "focus 50% 75% zoom 1")
- **Stitch detection:** stitching marks in the SVG are detected and highlighted in the preview, then imported as stitch lines. Turn detection off to keep the original marks for DXF cutting.
- **Flatpak:** the Linux Flatpak starts reliably again, and packaged launches are now verified before release.
- After an offline update, the manual opens in its own tab again.

### Saved-project format

Projects now use **format 24**, which keeps DXF exclusions through editing and saving. Format 23 projects open and upgrade automatically.

## 0.4.0-beta.3 — 2026-11-18

Adds desktop apps for Linux, Windows and macOS on x64 and ARM64, alongside new shape-editing tools. 0.4.0-beta.2 was superseded before publication; its changes are included here.

### New since 0.4.0-beta.1

- **Offset and combine shapes:** offset outlines, and combine shapes with Join, Subtract, Intersect and Exclude.
  ![Subtract previewing one outline cut from another](public/manual/images/boolean-subtract.png)
- **Corners and repeats:** round or chamfer corners in bulk, and repeat pieces with rectangular and radial arrays or Copy along path.
  ![Rectangular array previewing rows and columns of copies](public/manual/images/rectangular-array.png)
- **Tool search and favorites:** press **F** to find tools by name, and keep up to ten favorites in the toolbar.
  ![Tool search with matching tools and the favorites menu](public/manual/images/tool-search.png)
- **Desktop apps** for Linux, Windows and macOS on x64 and ARM64 open `.leather` files directly and announce new versions.
- **Formulas** in numeric fields, and equal sections on measurement annotations.
- **Text formatting** with bundled fonts that work offline.
- Improved selection and pivot controls; Shift constrains vertex dragging to 45°.
- Improved stitching transfer and copy, print assembly marks, DXF export and clipboard handling, and a revised offline manual.
- **Security:** the Linux desktop app includes the fix for RUSTSEC-2024-0429 in its glib dependency.

### Saved-project format

Projects now use **format 23**. Format 21 projects open and upgrade automatically.

## 0.4.0-beta.1 — 2026-11-08

Redesigns the stitching tools and improves editor interactions.

### New since 0.3.0-beta.3

- **Stitching tools:** redesigned stitching tools, and stitching that can be transferred between outlines.
  ![Stitching transferred from one outline to another](public/manual/images/stitch-transfer.png)
- **Stitching presets** in a panel attached to the stitching tools.
  ![Stitching presets panel](public/manual/images/stitch-presets.png)
- Pending tool actions are kept when you switch to another window.
- Feedback and Help line up with the header buttons.
- Refreshed illustrations in the offline manual.

### Saved-project format

This beta does not change the saved-project format.

## 0.3.0-beta.3

Adds a **Feedback** link in the editor header that opens GitHub Discussions for ideas and general feedback. The bundled manual now explains how to use it, and its illustrations have been refreshed for this release.

Browser acceptance tests now wait for print-page creation before selecting the new page. This release does not change the saved-project format.

## 0.2.0 — preparation

This release prepares Leather Pattern Studio for public use with refreshed project and validation documentation, updated dependencies and CI tooling, and a documented release workflow.

The current editor supports precision drawing, stitch lines, measurements, text, embedded images, grouping, and linked print layouts with PDF/SVG/PNG export. These capabilities already exist on `main`; they are not all new in this release.

Projects use document format 18. Application version 0.2.0 does not change that format. Older supported projects migrate on opening; retain original backups because older application builds cannot read newer formats. Save projects before accepting an offline application update.

Desktop browser testing covers Chromium, Firefox, and WebKit on Linux. Physical printer scale, native OS dialogs, and real device compatibility require manual verification. Recovery storage is not a substitute for saved project files.

Before publishing: merge the separate manual update and validate the combined release candidate. Tags and GitHub Releases are created manually after release approval.
