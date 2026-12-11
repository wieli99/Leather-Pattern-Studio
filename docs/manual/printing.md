# Print layouts and export

Print tabs arrange linked copies of Model objects and independent text, measurements, indicators, and images on physical sheets. They start empty. A project without print layouts shows an **A4** tab beside **Model**; select it to create an A4 layout with a 10 mm margin in the project units. The project is unchanged until you select it, and the tab returns after you delete every layout. Editing a source on Model updates its linked print copies without changing their print position or rotation.

## Create and configure a layout

To use another paper format or several layouts:

1. Press **+** beside the workspace tabs.
2. Choose A5–A0, Letter, Legal, Tabloid, or **Custom**. Custom width, height, and margin entries use the selected units.
3. Choose millimetres, decimal inches, or fractional inches. Choose one of the right-aligned portrait/landscape paper icons; hover for labels.
4. Press **Create**. Duplicate paper formats are allowed; automatic names receive a numeric suffix. The name follows format changes until you edit it; an edited name is preserved.

Right-click a print tab and choose **Layout settings** to rename a tab or change its paper, margin, and units. Switching units converts the existing dimensions; it never scales artwork. The initial margin is 10 mm. Dimensions must leave a positive printable area and cannot exceed 5,000 mm. Each layout supports up to 500 pages. **Delete layout** in the same tab menu removes that layout after confirmation; undo restores it.

![Portrait and landscape icon-only orientation choices](/manual/images/print-orientation.png)

Drag print tabs left or right to reorder them. An empty dashed outline reserves the destination while the surrounding tabs move aside. A floating tab follows the pointer. Escape cancels; dropping outside the tab strip leaves the order unchanged. Model stays first. The order is saved with the project and supports undo/redo.

![Print tab destination outline](/manual/images/reorder-tabs.png)

## Draw directly on a print tab

The left tool sidebar uses the same button layout, selection styling, and shortcut captions as Model. Print keeps its own existing tool set: Select, Move, Rotate, Mirror, Align and distribute, Text, Measurements, Drawing tools, Import image, Undo, Redo, and Fit.

Choose **Text (T)**, **Measurements (D)**, **Drawing tools (A)**, or **Import image** below Align and distribute in the print toolbar. Measurements contains Measurement, Square size guide, and Ruler size guide; D and Shift+D cycle these variants. Drawing tools contains Arrow, Bodyless arrow, and Crosshair; A and Shift+A cycle these variants. Placement, numeric construction fields (Tab enters them, Enter confirms and returns to the canvas), Shift constraints, Alt snapping bypass, and cancellation work as on Model. Measurements use this layout’s units.

New objects belong only to the active print tab. They are never linked or synced to Model or another print tab. Select an independent object to edit its Properties below Pages in the right sidebar. Double-click text on paper to edit it; Ctrl/⌘+Enter applies and Escape cancels. Image import uses the same formats and initial viewport-relative size as Model. Each completed creation or edit is one undo step; switching tabs cancels unfinished placement.

![Text and measurement tools on a print tab](/manual/images/print-drawing-tools.png)

## Import and arrange objects

Both object lists scroll independently when they contain many rows, like the object list on Model. Their headings remain above the scrolling rows.

The **Model objects** panel shows the source object and folder hierarchy. Clicking outside the Model objects list or switching tabs clears its source selection. Press **Import** beside an object or folder. Repeated imports create independent linked placements. Imported folders retain their nesting and source membership: future additions appear, and removed source members disappear.

Hover an object or folder in either Model objects panel to preview its source artwork. Drag selected source rows onto paper to place linked copies together, preserving their relative arrangement. A placement preview follows the pointer over a sheet; release to import it. Sheet margins place the artwork at the nearest printable position. Dropping outside paper does nothing; Escape or right-click cancels.

![Dragging source artwork onto a sheet before release](/manual/images/print-drag-preview.png)

![Source folder hover preview](/manual/images/object-hover-preview.png)

![Moving selected print objects to the bottom of the list](/manual/images/reorder-print-objects.png)

## Move and rotate print objects

Select a row in **Print objects**, or click artwork on paper. Shift-click rows for a range; Ctrl/⌘-click toggles individual rows. Drag a selection box on empty paper to select several placements; Shift adds to the selection.

- Drag selected artwork to move it; drag its rotation ring to rotate. Release to apply.
- Select objects before choosing **Move (G)** or **Rotate (E)** for numeric values, axis handles and pivot controls. Targets are confirmed when the tool opens. Click **Select Objects** to reselect and click **Confirm Selection**. While choosing, canvas clicks replace selection and Shift-click toggles; panel Shift-click still selects a range. Gizmos and Apply wait for confirmation. Pending edits on retained targets are preserved. Press Tab to enter fields. Move values are relative distances in the layout units; rotation is in degrees.
- Use the shared **Pivot** icon row (hover over an icon to see its name): **Bounding box** centers the combined bounds, **Median** averages object centers with equal weight, and **Custom** starts placement. Click Custom again or press **V** to repeat custom placement; click to place it. Escape restores the previous pivot mode without discarding the preview. Alt bypasses positional snapping. New tool sessions start with Bounding box. Select a folder to transform its contents together.
- For dedicated tool previews, Apply, Enter or right-click commits; Esc or Cancel discards. Finish the preview before editing something else.
- Rotation steps are 1° normally, Shift 5°, Ctrl 10°, or Alt for free rotation.

## Manage linked and independent copies

- **Hide** and **Lock** affect only print instances. Model visibility and locking are independent.
- The **chain** button after Hide and Lock unlinks an imported object from Model immediately, preserving its current geometry, dimensions, text, images, styles, and stitching. Unlinking an imported folder freezes its entire current subtree and stops membership updates. Individual children can also be unlinked; their folder then stops following Model membership (see below). Detached artwork survives changes to or deletion of its Model source.
- An unlinked entry shows a disabled **broken chain** button. Its hint reads “Unlinked. Cannot be re-linked; use Undo to restore the link.” There is no re-link action; normal Undo restores the link and Redo detaches it again. Unlinking is one undo step. Locally created folders have no chain button.
- Ctrl/⌘+C copies selected print placements; Ctrl/⌘+V pastes copies at the pointer, preserving their offsets from the pointer at copy time, just like Model. Keep the pointer over the print canvas and finish active edits first. All selectable objects and groups can be copied between Model and print tabs, and between print tabs. Pasted print objects are independent snapshots; pasted Model objects are ordinary independent objects. Physical dimensions and appearance are preserved across different tab units.
- Right-click a Print objects entry for **Duplicate**, **Group**, and **Delete**. Right-clicking a selected entry preserves the selection; right-clicking another entry selects it. **Duplicate** preserves the original’s linked or unlinked status, while copy/paste always creates independent objects. **Group** groups selected siblings.
- Double-click a row name to rename it locally.
- Drag rows to reorder them. An empty dashed outline shows the destination, and surrounding rows move aside. Use the upper or lower half of an object row to place items before or after it; use the middle of a folder row to append inside it. Dragging a selected row moves the selected movable items together in tree order. A floating preview shows the number of moved items. Drop on the outlined area below the last row to append a free item at the top level. Reordering inside an imported folder keeps it linked. Moving rows into or out of an imported folder stops that folder following Model membership (see below). Escape cancels. Each completed move is one undo step.
- **Delete** removes print placements. Deleting an entire imported folder removes it; other imports are unaffected.

An imported folder is linked either as a whole or member by member, never partially:

- While an imported folder is intact, objects and subfolders added to, changed in, or deleted from its Model folder are added to, changed in, or deleted from that import too.
- Deleting, unlinking, or moving a single member out of the folder, or moving another row into it, turns it into an ordinary print folder. Its remaining objects stay linked individually and still follow geometry, style, and deletion changes, but objects added to the Model folder are no longer imported. Intact subfolders stay linked as whole folders. The folder loses its chain button. Use Undo to restore the whole-folder link.
- You can import a folder and any of its members as often as you like, including a member that is already part of an imported folder. Every import is a separate link; deleting or unlinking one import does not affect the others.

![Linked and unlinked print object controls](/manual/images/print-unlink.png)

Choose **Mirror (M)** to reflect selected placements. Choose X, Y, or a diagonal axis in the tool panel, or click a straight artwork edge. Local/world axes and pivot controls work as in Model. Apply, Enter, or right-click commits; Escape or Cancel discards the preview. Mirroring affects linked print placements, including text and images, and survives saving and export.

![Mirror tool with axis choices and linked artwork preview](/manual/images/print-mirror.png)

![Print object context menu](/manual/images/print-object-menu.png)

Source geometry, dimensions, text, images, styles, and stitching remain linked until you unlink a print copy. Moving or rotating a source on Model does not move or rotate existing print placements. Deleting a source removes its linked print copies in the same undo step. Undo/redo is shared across Model and all print tabs.

Return to Model to edit source geometry, resize pattern pieces, or paste styling. Print tabs provide text, measurements, indicators, and image import for page-specific annotations.

![Print layout with linked source and print object panels, inch rulers, dimensions, stitching, and images](/manual/images/print-layout.png)

![Select-mode rotation ring](/manual/images/print-gizmo.png)

![Rotation preview with degree readout](/manual/images/print-rotation-readout.png)

## Align and distribute print objects

Select placements or groups and choose **Align and distribute (L)** in the print toolbar. The panel matches [Align and distribute](#transforms/align-and-distribute) on Model: choose up to one Horizontal and one Vertical arrangement, a **Relative to** reference, and Equal or Exact **Gaps**. A selected group moves as one object. Positions use the layout's units and each placement's outer bounds; attached stitching does not widen its piece.

While the panel is open, canvas drags do not move artwork and there is no pivot. Apply, Enter, or right-click moves the placements in one undo step; Escape or Cancel discards the preview, and V returns to Select. Relative to and Gaps are shared with Model.

## Pages and assembly

White sheets show the physical paper; dashed inset lines show printable areas. Grey gutters separate sheets on screen and do not add distance to the artwork. Hold **Ctrl** to reveal **+** controls at exposed edges, then click one to add a blank neighbouring sheet.

Artwork crossing a printable boundary is clipped onto adjacent sheets, which are added automatically after placement or source edits. Matching half-diamonds sit inside each closed pattern piece at the page join. Trim adjoining margins along the dashed guides, then match the halves into complete diamonds and tape the edges together. The marks remain on the piece after cutting away excess paper. Matching page-pair identifiers sit clear of the diamond tips and distinguish joins; labels are omitted where space is limited or a concave outline cuts into their area. Pieces that only touch a page join receive no connector. Narrow spans receive smaller diamonds; very small spans and open paths receive no automatic connector. The Pages section is a read-only list of sheets and the objects they contain. An object spanning sheets appears under each of them.

![Assembly diamonds inside a four-sheet pattern piece](/manual/images/print-assembly.png)

Hold **Ctrl** to show add-page + icons, page delete buttons and page numbers (top-left to bottom-right, skipping empty cells). Ctrl-click exposed paper to toggle page selection; objects in front take priority. Delete/Backspace deletes selected pages and their objects, but refuses if an affected object also appears on an unselected page. Select every page containing that object to delete it. Deleting all sheets leaves one empty sheet.

The delete button removes its page and artwork using the same spanning-artwork restrictions as Delete/Backspace.

Ctrl-drag exposed paper to move one page and its contents. A page containing a spanning object cannot move. Drop on an insertion edge: horizontal insertion pushes that contiguous row right, vertical insertion pushes that contiguous column down. Small drags retain the original slot. The source gap closes within its contiguous row or column; existing gaps and unrelated sheets stay in place. Insertion also refuses if it would split shared artwork. The destination sheet appears as an empty dashed outline, displaced sheets preview their new positions, and a floating page thumbnail follows the pointer. Hold Ctrl and start on blank paper on the canvas, rather than the read-only Pages list. The proposed arrangement is previewed before release; Escape or right-click cancels.

![Page destination outline during a Ctrl-drag](/manual/images/reorder-pages.png)

![Ctrl page selection and temporary numbering](/manual/images/print-page-selection.png)

New print tabs fit and center all sheets. Returning to a tab restores its view. Tool settings open at the top-left beside the tools. Grid snap also aligns artwork centers with page centers and displays alignment guides; Alt bypasses snapping. Alt+right-click flips the clicked placement left/right along its local axes; add Ctrl to flip top/bottom.

The wheel pans vertically; horizontal trackpad scrolling pans horizontally. Ctrl/⌘+wheel zooms around the pointer, and Space-drag pans. The **Fit** icon (a rectangle inside four framing corners) below Redo shows all sheets. With no artwork, Fit or Ctrl/⌘+Shift+F restores the default page-centered view. Undo and Redo use the same arrow buttons as Model, below a separator. Movement snapping can be switched off below the canvas; Alt temporarily bypasses snapping. Print dimensions, measurements, and size-guide labels use the layout's units, including when Model uses different units. Arbitrary text is unchanged.

## Preview and export

1. Activate the print tab and press **Export** in the header.
2. Choose **PDF**, **SVG**, **PNG (300 DPI)**, or **DXF (cutting layers)**.
3. Inspect the generated, non-editable preview. Use Previous/Next page and Preview zoom.
4. Press **Export** to download the generated artifact. The desktop application asks where to save it instead, starting where the project was last exported; see [Desktop application](#files/desktop-application).

PDF contains all sheets as vector pages, with images embedded. SVG and PNG produce one file for one sheet; multiple sheets are packaged as numbered files in a ZIP. Pages run left-to-right, then top-to-bottom, including deliberately added blank pages. SVG includes physical millimetre dimensions and an embedded print font; PNG includes 300-DPI resolution metadata.

![Generated PDF preview with format selection and page navigation](/manual/images/print-preview.png)

Print PDF at **Actual size / 100%** and disable “Fit to page.” Check a printed size guide with a ruler before cutting material. Browser preview zoom does not change exported dimensions. Very large paper may exceed raster memory limits; choose PDF or SVG if PNG generation reports this.

Export and PDF preview work offline after caching completes. See [Files, recovery and offline use](#files).

### DXF for cutting software

DXF downloads one continuous drawing at actual size in millimetres, split into colour-coded layers that cutting software can assign to separate operations. Tick the layers to include beside the format:

- **Cut outlines** (layer `CUT`, red): piece outlines and cutout areas.
- **Stitch holes** (layer `STITCH_HOLES`, blue): every stitch hole at its printed size and angle. Round holes are circles; French, Japanese and flat holes are closed outlines.
- **Markings** (layer `MARKINGS`, green): outlines of skiving and glueing areas, and dashed or dotted outlines such as fold lines, for scoring or engraving.

![DXF export with cut, stitch-hole and marking layers](/manual/images/print-dxf-layers.png)

The file lists markings first, then stitch holes, then cut outlines; within each layer, enclosed outlines such as cutouts come before the outline around them. Software that follows file order therefore finishes inner work before freeing a piece. Every file of a layout shares the same origin whichever layers you tick, so separate holes and cut files stay registered. Entities take their colour from their layer, so recolouring a layer in your cutting software recolours its contents. If a stitching run cannot be computed, the dialog names the piece and the export continues without that run. Complete outlines cross paper boundaries without clipping; paper margins, screen gutters and assembly marks are omitted. Placement, rotation, mirroring and repeated copies are preserved. Text, images, measurements, indicators and fill patterns are omitted. The preview shows each layer in its colour on a white background. If the chosen layers contain nothing, the dialog says so and Export stays disabled.

Curves export as closely spaced straight segments. Closed outlines, including closed curves and full-circle arcs, stay closed; open paths stay open. Excessively complex outlines or layouts report an export error rather than reducing accuracy. Import using millimetres if your cutting software does not detect units. Check a known dimension after import. Arrange pieces and configure kerf, cutting order and machine settings in your cutting software. DXF export does not nest pieces or remove overlapping copies.
