# Writing plugins

A plugin is one JavaScript file that adds tools, sidebar panels and file formats to Leather Pattern Studio, or changes its interface. Plugins work the same in the browser, offline and in the desktop app. They are stored on the device where they were installed and are never part of a project file.

> **Plugins have full access.** They run inside the editor and can read, change and send away everything it can. There is no sandbox. Install only plugins you wrote yourself or trust.

## Your first plugin

Save this as `hello.js`:

```js
/**
 * @plugin hello
 * @name Hello
 * @version 1.0.0
 * @api 1
 * @description Adds a 50 mm square.
 */
export default function activate(api) {
  api.tools.add({
    id: "square",
    name: "Add a square",
    run: () => api.project.edit((draft) => {
      draft.shapes.push(api.shapes.rectangle(0, 0, 50, 50, { name: "Square" }));
    }),
  });
}
```

1. Open **Settings** in the status bar and click **Manage…** under **Plugins**.
2. Click **Install plugin…**, choose the file and confirm.
3. Press **F** and search for “square”.

After changing the file, click **Reload file** in the plugin manager. Chromium-based browsers read the same file again; others ask you to choose it.

Larger examples are in [`examples/plugins`](../examples/plugins): a tool with a live preview, a sidebar panel, an import and export format, and a rearranged workspace.

## The file

The comment at the top describes the plugin. It is read without running the file.

| Line | Meaning |
| --- | --- |
| `@plugin` | Required. Unique id of lowercase letters, digits and hyphens. A file with the same id replaces the installed plugin. |
| `@name`, `@version` | Required. Shown in the plugin manager. |
| `@api` | Required. The API version the plugin was written for, currently `1`. |
| `@description`, `@author` | Optional. |

The file is a JavaScript module whose default export is a function. It receives the `api` object and may be `async`, but must finish within 10 seconds. It cannot import other local files; bundle them into one file first.

Everything registered through `api` is undone when the plugin is turned off, reloaded or removed. Clean up anything else, such as your own event listeners or timers, in `api.onDeactivate(cleanup)`. Each registration also returns a function that undoes just that one.

## Projects

All lengths are millimetres, whatever unit the user chose.

- `api.project.read()` and `api.project.selection()` return copies. Changing them has no effect.
- `api.project.edit(change)` passes your function a copy to change and commits it as **one undo step**. It resolves to `false` if the editor refused the result, for example because of invalid geometry. It fails while a tool is open.
- `api.project.select(ids)`, `api.project.name` and `api.project.onChange(listener)`, which runs after the project, its name, the selection or the unit changes.

Edits run one after another, each on the result of the one before. The change function must finish immediately. Load data first, then edit. New objects need no entry in `objectTree`; they are added on top. The shape format is described by [`src/generated/Shape.ts`](../src/generated/Shape.ts).

`api.shapes` builds and measures objects:

| Function | Result |
| --- | --- |
| `rectangle(x, y, width, height, options)` | A rectangle |
| `circle(x, y, radius, options)` | A circle around `x`, `y` |
| `path(points, options)` | A polyline; `{ closed: true }` closes it |
| `text(x, y, text, options)` | A text object |
| `move(shape, x, y)` | The object moved by `x`, `y`, with the same id |
| `copy(shape, options)` | A copy with its own id and no links to variables |
| `bounds(shapes)` | `{ x, y, width, height }` |
| `area(shape)` | Square millimetres, or `null` for open paths |
| `contours(shape, tolerance)` | `[{ points, closed }]` with straight edges |
| `svgPath(shape)` | SVG path data |

`options` holds further shape properties such as `name`, `radius` or `strokeColor`.

## Tools

`api.tools.add(tool)` adds a tool to tool search (**F**), where users can also make it a favorite.

| Property | Meaning |
| --- | --- |
| `id`, `name` | Required. |
| `aliases` | More words that find the tool. |
| `description` | Shown in the tool's panel and under **Tool help**. |
| `icon` | SVG path data, drawn as an outline in a 24 × 24 box. |
| `shortcut` | A letter, digit or function key, optionally with `Ctrl` (⌘ on a Mac) and `Shift`. It wins over a built-in shortcut, except **F** and **Ctrl+Shift+F**. `Ctrl` with A, C, S, V, X, Y or Z is refused. |
| `rail` | `true` also shows the tool in the tool rail. |
| `available` | Function that returns `false` to disable the tool. |

A tool has either `run`, which runs once, or `preview`:

```js
api.tools.add({
  id: "slots",
  name: "Card slots",
  settings: {
    count: { type: "number", integer: true, label: "Pockets", value: 3, min: 1, max: 12 },
    width: { type: "length", label: "Width", value: 95, min: 10 },
  },
  preview(draft, settings) {
    for (let i = 0; i < settings.count; i++)
      draft.shapes.push(api.shapes.rectangle(0, i * 12, settings.width, 60));
  },
});
```

The editor builds the panel from `settings`, with units, formulas, arrow keys and Alt+scroll. It calls `preview` with a fresh copy of the **unchanged** project after every change, so never keep state between calls. **Apply**, Enter or right-click commits the preview as one undo step; **Cancel** or Esc discards it. Throw an `Error` to show a problem in the panel and block **Apply**.

Setting types are `length`, `number`, `text`, `toggle` and `choice`, which also needs `options: { value: "Label" }`. `min`, `max` and `step` apply to `length` and `number`; `min` and `max` of a length are millimetres.

## Sidebar panels

```js
api.panels.add({
  id: "count",
  title: "Pieces",
  render(element) {
    const update = () => { element.textContent = `${api.project.read().shapes.length} pieces`; };
    update();
    return api.project.onChange(update);
  },
});
```

`render` fills an empty element each time the panel appears. A function it returns runs when the panel goes away. Plain `button` and `input` elements take on the editor's style, as does a `label` with the class `field` around a `span` and an `input`. Set user text with `textContent`, not `innerHTML`.

## File formats

- `api.files.addExporter({ id, name, extension, export(project) })` returns text, a `Blob`, an `ArrayBuffer` or a `Uint8Array`, directly or as a promise.
- `api.files.addImporter({ id, name, extensions, import(file, draft) })` adds a [`File`](https://developer.mozilla.org/docs/Web/API/File) to the draft. The import is one undo step, and the new objects are selected.

They appear in a **Plugins** menu in the header, which exists only while a plugin adds a format. On phones they are in the **⋯** menu.

## Changing the interface

**Hide or reorder.** `api.ui.arrange(area, (ids) => ids)` receives the current ids and returns the ones to show, in order. Hidden tools keep their built-in shortcuts.

| Area | Ids |
| --- | --- |
| `rail` | `select`, `polyline`, `rectangle`, `circle`, `polygon`, `divider:stitching`, `stitch-line`, `divider:text`, `text`, `measurement`, `arrow`, `image-import`, `divider:plugins`, `divider:history`, `history` |
| `sidebar` | `objects`, `properties`, `help` |
| `header` | `new`, `open`, `save`, `save-to` (desktop), `export` (print tabs) |
| `tools` | Tool search and favorites: the ids in [`toolCatalog.ts`](../src/vue/toolCatalog.ts) |

Plugin tools and panels have the id `<plugin id>/<item id>`. The areas `rail` and `sidebar` are those of the Model workspace; print tabs keep theirs.

**Reword.** `api.ui.text({ "tools.rectangle": "Panel" }, "en")` replaces interface text by its key in [`src/i18n/en.ts`](../src/i18n/en.ts). Without a language it applies to all of them. Write the characters `{ } @ $ |` as literals, such as `{'@'}`; the text is refused otherwise, except that an unescaped `|` separates plural forms.

**Restyle.** `api.ui.style(css)` adds a stylesheet. Colours are custom properties such as `--accent`, `--panel` and `--canvas`, defined in [`src/style.css`](../src/style.css). Use `:root:root` to override them in every theme.

Also available: `api.ui.message(text)` for the status bar, `api.ui.formatLength(mm)` and `api.ui.language`.

## Loading data from the internet

`fetch` works with `https:` addresses whose server allows requests from other sites (CORS), in the browser and in the desktop app. The desktop app refuses plain `http:` addresses, and images from other sites unless you fetch them first.

## Saved values

`api.storage.get(key, fallback)` and `api.storage.set(key, value)` keep JSON values on this device. Removing the plugin deletes them; turning it off or reloading it does not.

## Beyond the API

`api.editor` is the editor's own controller, and the whole page is reachable through `document` and `window`. Both can change in **every** release without notice, so a plugin that uses them can break after an update. The rest of `api` stays compatible within an API version.

## When something goes wrong

An error in a plugin appears in the status bar, below the plugin in the plugin manager and, with its stack, in the browser's developer console. The editor keeps running.

If a plugin makes the editor unusable, press **Ctrl/⌘+Alt+Shift+P**. The editor reloads without plugins; save first if you still can, although recovery normally offers your last changes. If plugins froze the editor while starting, they are paused on the next start by themselves. Turn off or remove the plugin in the plugin manager, then click **Start plugins**.

## In the source

| Path | Responsibility |
| --- | --- |
| `src/plugins/api.ts` | Types of the public API |
| `src/plugins/host.ts` | Installing, starting, stopping, pausing and error reporting |
| `src/plugins/registry.ts` | What running plugins added; read by the interface |
| `src/plugins/createApi.ts` | The object passed to a plugin |
| `src/vue/Plugin*.vue` | Plugin manager, tool panel, sidebar panel and header menu |

The desktop app's content security policy allows `blob:` scripts, because plugin files are loaded as modules from memory, and `https:` connections, so that plugins can load data as they can in the browser.
