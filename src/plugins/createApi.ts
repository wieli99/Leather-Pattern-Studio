/** Builds the API object handed to one plugin. Every registration is undone through `scope`. */
import { editor } from "../editor/instance";
import { svgShapePath } from "../editor/printScene";
import { i18n, t } from "../i18n";
import { overrideText } from "../i18n/overrides";
import { shapeArea } from "../model/area";
import { flattenContours } from "../model/flattenOutline";
import { bounds, distance, transformShape } from "../model/geometry";
import { createId } from "../model/id";
import type { Point, Shape } from "../model/project";
import { resizeText } from "../model/text";
import { API_VERSION, arrangeAreas, type PluginApi, type PluginInfo, type ShapeOptions } from "./api";
import { editProject } from "./edits";
import { addEntry, arrangements, pluginExporters, pluginImporters, pluginPanels, pluginTools, type Guard } from "./registry";
import { parseShortcut } from "./shortcut";
import { checkSetting, forgetSettings, isPreviewTool } from "./tools";

export interface PluginScope {
  guard: Guard;
  /** Runs `dispose` when the plugin stops, unless the returned function ran it before. */
  own(dispose: () => void): () => void;
}
/** Plugin data is kept apart from the editor's own preferences. */
export const storagePrefix = (id: string) => `leather-plugin-data:${id}:`;

function checkFields(what: string, item: object, fields: Record<string, "string" | "function">) {
  if (!item || typeof item !== "object") throw TypeError(`${what} must be an object`);
  for (const [field, type] of Object.entries(fields)) {
    const value = (item as Record<string, unknown>)[field];
    if (typeof value !== type || value === "") throw TypeError(`${what} needs "${field}" (${type})`);
  }
}
const extension = (value: unknown) => {
  if (typeof value !== "string" || !/^[a-z0-9]{1,16}(\.[a-z0-9]{1,16})?$/i.test(value))
    throw TypeError('File extensions are letters and digits without a leading dot, such as "csv"');
};
function shape(kind: Shape["kind"], points: Point[], options: ShapeOptions = {}): Shape {
  if (!points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))) throw TypeError("Shape positions and sizes must be numbers");
  return { name: t(`objectNames.${kind}`), radius: 0, rotation: 0, ...options, kind, points: points.map(({ x, y }) => ({ x, y })), id: createId() };
}

export function createApi(info: PluginInfo, { guard, own }: PluginScope): PluginApi {
  function register<T extends { id: string }>(what: string, list: { key: string }[], item: T) {
    if (!/^[A-Za-z0-9][\w-]{0,63}$/.test(item.id)) throw TypeError(`${what} ids contain only letters, digits, "-" and "_"`);
    const key = `${info.id}/${item.id}`;
    if (list.some((entry) => entry.key === key)) throw Error(`${what} "${item.id}" already exists`);
    return { key, item, guard };
  }
  const api: PluginApi = {
    apiVersion: API_VERSION,
    appVersion: __APP_VERSION__,
    plugin: Object.freeze({ ...info }),
    project: {
      read: () => structuredClone(editor.document),
      get name() { return editor.name; },
      selection: () => structuredClone(editor.active),
      select(ids) {
        if (editor.toolSession) throw Error(t("plugins.errors.toolOpen"));
        const wanted = new Set(ids);
        editor.setMode("select");
        editor.selectedGroups = [];
        editor.selected = editor.document.shapes.filter((s) => wanted.has(s.id)).map((s) => s.id);
        editor.panelRevision++;
        editor.notify();
      },
      edit: editProject,
      onChange(listener) {
        const state = () => [editor.projectEpoch, editor.revision, editor.name, editor.units, editor.selected.join()].join("|");
        let last = state();
        return own(editor.subscribe(() => {
          const next = state();
          if (next === last) return;
          last = next;
          guard(listener);
        }));
      },
    },
    shapes: {
      rectangle: (x, y, width, height, options) => shape("rectangle", [{ x, y }, { x: x + width, y: y + height }], options),
      circle: (x, y, radius, options) => shape("circle", [{ x, y }, { x: x + radius, y }], options),
      path(points, { closed, ...options } = {}) {
        if (points.length < 2) throw TypeError("A path needs at least two points");
        const open = distance(points[0], points.at(-1)!) > 1e-9;
        return shape("polyline", closed && open ? [...points, points[0]] : points, options);
      },
      text: (x, y, text, options) => resizeText({ fontSize: 5, ...shape("text", [{ x, y }, { x: x + 1, y: y + 1 }], options), text }),
      move: (s, x, y) => transformShape(s, { a: 1, b: 0, c: 0, d: 1, e: x, f: y }),
      // Links to variables belong to the original; the copy keeps the resulting dimensions.
      copy: (s, options) => ({ ...structuredClone(s), bindings: undefined, stitchParentId: undefined, ...options, id: createId() }),
      bounds: (shapes) => bounds(shapes),
      area: shapeArea,
      contours: (s, tolerance = 0.05) => flattenContours(s, tolerance),
      svgPath: svgShapePath,
    },
    tools: {
      add(tool) {
        checkFields("A tool", tool, { id: "string", name: "string", ["preview" in tool ? "preview" : "run"]: "function" });
        if (isPreviewTool(tool)) for (const [id, setting] of Object.entries(tool.settings ?? {})) checkSetting(id, setting);
        const shortcut = tool.shortcut ? parseShortcut(tool.shortcut) : null;
        if (tool.shortcut && !shortcut) throw TypeError(`The shortcut "${tool.shortcut}" is not available to plugins`);
        const entry = { ...register("Tool", pluginTools, tool), shortcut };
        const remove = addEntry(pluginTools, entry);
        return own(() => {
          if (editor.pluginTool?.key === entry.key) editor.cancel();
          forgetSettings(entry.key);
          remove();
        });
      },
    },
    panels: {
      add(panel) {
        checkFields("A panel", panel, { id: "string", title: "string", render: "function" });
        return own(addEntry(pluginPanels, register("Panel", pluginPanels, panel)));
      },
    },
    files: {
      addExporter(exporter) {
        checkFields("An exporter", exporter, { id: "string", name: "string", export: "function" });
        extension(exporter.extension);
        return own(addEntry(pluginExporters, register("Exporter", pluginExporters, exporter)));
      },
      addImporter(importer) {
        checkFields("An importer", importer, { id: "string", name: "string", import: "function" });
        if (!Array.isArray(importer.extensions) || !importer.extensions.length) throw TypeError('An importer needs "extensions"');
        importer.extensions.forEach(extension);
        return own(addEntry(pluginImporters, register("Importer", pluginImporters, importer)));
      },
    },
    ui: {
      message(text) {
        editor.message = String(text);
        editor.notify();
      },
      get language() { return i18n.global.locale.value; },
      formatLength: (value) => t("plugins.length", { length: editor.formatLength(value), unit: editor.unitSymbol }),
      arrange(area, arrange) {
        if (!arrangeAreas.includes(area)) throw TypeError(`Unknown area "${area}"; use ${arrangeAreas.join(", ")}`);
        if (typeof arrange !== "function") throw TypeError("arrange needs a function that returns ids");
        return own(addEntry(arrangements, { area, arrange, guard }));
      },
      text: (messages, language) => own(overrideText(messages, language)),
      style(css) {
        const element = document.createElement("style");
        element.dataset.plugin = info.id;
        element.textContent = css;
        document.head.append(element);
        // The canvas reads theme colours when it draws.
        editor.notify();
        return own(() => {
          element.remove();
          editor.notify();
        });
      },
    },
    storage: {
      get(key, fallback) {
        try {
          const text = localStorage.getItem(storagePrefix(info.id) + key);
          return text === null ? fallback : JSON.parse(text);
        } catch { return fallback; }
      },
      set(key, value) {
        if (value === undefined) localStorage.removeItem(storagePrefix(info.id) + key);
        else localStorage.setItem(storagePrefix(info.id) + key, JSON.stringify(value));
      },
    },
    onDeactivate(cleanup) { own(cleanup); },
    editor,
  };
  return api;
}
