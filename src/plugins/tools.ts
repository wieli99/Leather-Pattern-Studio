/** Starts plugin tools and connects their settings to the editor's preview session. */
import { shallowReactive } from "vue";
import { editor } from "../editor/instance";
import { t } from "../i18n";
import type { PluginSetting, PluginTool, PreviewTool, SettingValue, SettingValues } from "./api";
import { changed } from "./edits";
import { findPluginTool, pluginTools, type Entry } from "./registry";
import { matchesShortcut } from "./shortcut";

export const isPreviewTool = (tool: PluginTool): tool is PreviewTool => "preview" in tool;

/** Chosen settings by tool key. Like the built-in tools' distances, they last until the app closes. */
const chosen = shallowReactive(new Map<string, SettingValues>());
export function settingValues(entry: Entry<PluginTool>): SettingValues {
  const settings = (isPreviewTool(entry.item) && entry.item.settings) || {};
  const values = chosen.get(entry.key) ?? {};
  return Object.fromEntries(Object.entries(settings).map(([id, setting]) => [id, values[id] ?? setting.value]));
}
/** Stores a setting and recomputes the preview; NaN marks a field holding an invalid number. */
export function setSetting(entry: Entry<PluginTool>, id: string, value: SettingValue) {
  chosen.set(entry.key, { ...settingValues(entry), [id]: value });
  editor.refreshPluginTool();
}
export function forgetSettings(key: string) {
  chosen.delete(key);
}

export function pluginToolAvailable(entry: Entry<PluginTool>): boolean {
  if (!editor.ready || (isPreviewTool(entry.item) && !editor.canUsePluginTool)) return false;
  const { available } = entry.item;
  return !available || !!entry.guard(() => available());
}
export function activatePluginTool(key: string) {
  const entry = findPluginTool(key);
  if (!entry || !pluginToolAvailable(entry)) return;
  const tool = entry.item;
  if (!isPreviewTool(tool)) {
    entry.guard(() => tool.run(), true);
    return;
  }
  editor.activatePluginTool(key, (document) => {
    const values = settingValues(entry);
    if (Object.values(values).some((value) => typeof value === "number" && !Number.isFinite(value))) throw Error(t("field.invalid"));
    return changed(document, (draft) => tool.preview(draft, values));
  });
}
/** Runs the plugin tool a key press belongs to; unmodified keys only work on the canvas. */
export function handlePluginShortcut(event: KeyboardEvent, canvas: boolean): boolean {
  const entry = pluginTools.find(({ shortcut }) => shortcut && (canvas || shortcut.ctrl) && matchesShortcut(shortcut, event));
  if (!entry) return false;
  event.preventDefault();
  activatePluginTool(entry.key);
  return true;
}

/** Checks a setting when it is registered, so a mistake shows at once instead of in the open tool. */
export function checkSetting(id: string, setting: PluginSetting) {
  const fail = (problem: string) => { throw TypeError(`Setting "${id}" ${problem}`); };
  if (!setting || typeof setting.label !== "string" || !setting.label) fail("needs a label");
  switch (setting.type) {
    case "length": case "number": {
      if (typeof setting.value !== "number" || !Number.isFinite(setting.value)) fail("needs a number as its value");
      if (setting.value < (setting.min ?? -Infinity) || setting.value > (setting.max ?? Infinity)) fail("has a value outside min and max");
      if (setting.step !== undefined && !(setting.step > 0)) fail("needs a step above zero");
      if (setting.type === "number" && setting.integer && ![setting.value, setting.min ?? 0, setting.max ?? 0, setting.step ?? 1].every(Number.isInteger))
        fail("is an integer, so value, min, max and step must be whole numbers");
      return;
    }
    case "text": if (typeof setting.value !== "string") fail("needs text as its value"); return;
    case "toggle": if (typeof setting.value !== "boolean") fail("needs true or false as its value"); return;
    case "choice":
      if (!setting.options || !Object.hasOwn(setting.options, setting.value)) fail("needs one of its options as its value");
      return;
    default: fail("has an unknown type");
  }
}
