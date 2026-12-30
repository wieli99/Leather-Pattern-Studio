# Plugins

Plugins add your own tools, sidebar panels and file formats to the editor, or change its interface. A plugin is one JavaScript file that you write yourself or get from someone you trust. Without plugins, the editor works as described in the rest of this manual.

## Install a plugin

1. Open **Settings** and click **Manage…** under **Plugins**.
2. Click **Install plugin…** and choose the plugin's `.js` file.
3. Check the name, version and author, then click **Install**. Nothing in the file runs before that.

Plugins have full access to the editor and your projects, and can send data over the internet. Install only plugins you wrote yourself or trust.

![Plugin manager with three installed plugins](/manual/images/plugin-manager.png)

Plugins work on the website, offline and in the desktop application. They stay on the device and in the browser where you installed them and are never part of a project file. Clearing the browser's site data also removes them. Installing a file with the same plugin id replaces the installed version.

## Use plugin tools, panels and formats

Find plugin tools with [tool search](#workspace/search-and-favorites) (**F**), where you can also add them to your favorites. A plugin can also place its tool in the left toolbar or give it a shortcut.

A tool with settings opens a panel and previews its result on the canvas. Change the settings, then choose **Apply**, press Enter or right-click to add the result as one undo step. **Cancel** or Esc discards the preview.

![Card slots plugin tool with its settings and preview](/manual/images/plugin-tool.png)

Plugin panels appear in the right sidebar. Panels and tools with a preview are available on Model, not on print tabs. File formats from plugins are in the **Plugins** menu in the header, which exists only while a plugin adds a format. On phones and narrow windows they are in the **More actions** menu.

## Turn off, update or remove a plugin

Open **Settings → Plugins → Manage…**:

- Clear the checkbox beside a plugin to turn it off. Its tools, panels and interface changes disappear at once, and it keeps its saved values.
- Click **Reload file** after changing the plugin's file. Some browsers ask you to choose the file again.
- Click **Remove** and confirm to delete the plugin together with its saved values.

Projects keep the objects a plugin created.

## If a plugin causes problems

An error appears in the status bar and below the plugin in the plugin manager. If the editor becomes unusable, press **Ctrl/⌘+Alt+Shift+P** to reload it without plugins. If you still can, save your project first.

If plugins kept the editor from starting completely, they are paused the next time. Turn off or remove the plugin that causes the problem, then click **Start plugins**. An application update can also break a plugin; ask its author for a new version.

## Write your own plugin

Click **How to write plugins** in the plugin manager to open the developer guide with example plugins. It requires an internet connection.
