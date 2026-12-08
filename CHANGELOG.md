# Release notes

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
