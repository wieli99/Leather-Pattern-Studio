# Troubleshooting and limitations

## A shortcut does nothing
Click the canvas. Single-letter commands are suppressed in fields and menus. Transforms require a selection.

## A shape cannot be created
Check for zero dimensions, collinear circle points, or invalid numeric fields. Esc cancels the construction without adding it to history.

## The wrong variant opens
Grouped tools remember their last variant. Open the menu to choose explicitly, or cycle with the group key.

## The app does not start
Save any accessible work before reloading. If startup reports an error or times out, reload and retry online. If it keeps failing, report the error and application version. Reloading does not intentionally clear recovery, but keep saved project files independent of browser storage.

## A tool or property is disabled
Check whether the selection is locked or incompatible with the tool. Finish or cancel active drawings, transforms, or stitch sessions before changing properties. Use Model to edit source geometry.

## A plugin fails or blocks the editor
Press Ctrl/⌘+Alt+Shift+P to reload without plugins, then turn off or remove the plugin under **Settings → Plugins → Manage…**. See [If a plugin causes problems](#plugins/if-a-plugin-causes-problems).

## Recovery is unavailable
Save project files regularly. Browser storage access and persistence depend on browser settings.

## Offline loading fails
First load a production build online and allow caching to finish. Keep saved files independent of the browser cache.

## The projects folder is unavailable
The desktop application cannot reach the folder chosen in **Settings → Projects folder**, for example because its drive is disconnected or the folder was moved, renamed or deleted. Reconnect the drive, or click the pencil button and choose the folder again. Open and Save keep working with file dialogs meanwhile. See [Use a projects folder on the desktop](#files/use-a-projects-folder-on-the-desktop).

## A project is missing on another device
Sync services copy files only while they run, and some skip unknown file types or large files. Check that the service has finished on both devices. For Obsidian Sync, turn on **Sync all other types** on every device and check your plan's file size limit. See [Sync services](#files/sync-services).

## Conflict copies appear beside a project
Files named `Name (conflict …).leather` are saved by **Keep both (save a copy)** when a file changed on disk before saving. Open both versions, keep the one you want, and delete or rename the other. Waiting until the sync service has finished before editing on another device avoids conflicts. See [Files changed on another device](#files/files-changed-on-another-device).

## Printing at the wrong size
Export a PDF from a print layout, print at Actual size / 100%, and disable Fit to page. Measure a printed size guide before cutting. Preview zoom does not change exported dimensions.

## Current limits
The editor is a 2D pattern workspace. In Model, choose **Import image**, select an SVG, then choose **Convert to editable geometry** or **Import as image**. Editable conversion starts with **Detect stitching lines** checked. Review the supported subset and omissions in [Files](#files/editable-svg-import). Join, Subtract, Intersect and Exclude support closed-outline boolean operations, including curves and holes. Open-path Join has separate endpoint-joining requirements. See [Join](#transforms/join) and [boolean tools](#transforms/subtract-intersect-and-exclude) for supported selections.

## Report a bug
Click the bug icon to the right of the version number in the status bar of either workspace. On phones and narrow windows, choose **Report a bug** from the header's **More actions** menu. Project JSON and system information are enabled by default; turn either off to exclude it. The project snapshot includes committed unsaved changes, but not unfinished gestures. Reporting does not save or modify your project.

Click **Open GitHub issue**, fill in reproduction steps, expected and actual behavior, frequency, and any screenshots, then submit on GitHub. A GitHub account and internet connection are required. Submitted reports are public, including any project text or embedded images you include.

Large projects cannot fit in the issue link. Use **Download project JSON**, then attach the downloaded file to the issue manually. Opening GitHub requires an internet connection. System information includes browser/platform, language, viewport, pixel ratio, and online status; app version, workspace, and active tool are always included.

![Bug report dialog with optional project and system information](/manual/images/bug-report.png)
