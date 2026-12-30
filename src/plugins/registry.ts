/**
 * Everything running plugins added to the interface. Components read these lists; without plugins
 * they are empty and every arranged area keeps its built-in order, so nothing changes on screen.
 * This module must not import the editor: the tool catalog and hints use it.
 */
import { shallowReactive } from "vue";
import type { Arrange, ArrangeArea, PluginExporter, PluginImporter, PluginPanel, PluginTool } from "./api";
import type { Shortcut } from "./shortcut";

/**
 * Runs plugin code, reporting a failure against its plugin and returning undefined instead of throwing.
 * `again` also reports a problem that is already shown, for actions the user starts.
 */
export type Guard = <T>(action: () => T, again?: boolean) => T | undefined;
export interface Entry<T> {
  /** `<plugin id>/<item id>`; built-in ids never contain a slash. */
  key: string;
  item: T;
  guard: Guard;
}
export const pluginTools = shallowReactive<(Entry<PluginTool> & { shortcut: Shortcut | null })[]>([]);
export const pluginPanels = shallowReactive<Entry<PluginPanel>[]>([]);
export const pluginExporters = shallowReactive<Entry<PluginExporter>[]>([]);
export const pluginImporters = shallowReactive<Entry<PluginImporter>[]>([]);
export const arrangements = shallowReactive<{ area: ArrangeArea; arrange: Arrange; guard: Guard }[]>([]);

export const isPluginKey = (id: string) => id.includes("/");
export const findPluginTool = (key: string) => pluginTools.find((entry) => entry.key === key);
export function addEntry<T>(list: T[], entry: T) {
  list.push(entry);
  return () => {
    const index = list.indexOf(entry);
    if (index >= 0) list.splice(index, 1);
  };
}

/** The ids of an area as plugins arranged them, each at most once and only ids that exist. */
export function arranged<Id extends string>(area: ArrangeArea, ids: readonly Id[]): Id[] {
  let current: Id[] = [...ids];
  for (const entry of arrangements) {
    if (entry.area !== area) continue;
    const next = entry.guard(() => {
      const result = entry.arrange([...current]);
      if (!Array.isArray(result)) throw TypeError(`arrange("${area}") must return an array of ids`);
      return result;
    });
    if (next) current = [...new Set(next)].filter((id): id is Id => current.includes(id as Id));
  }
  return current;
}
/** Drops separators that would start, end or double up after items were hidden. */
export function tidyDividers<Id extends string>(ids: Id[]): Id[] {
  const divider = (id?: string) => id === undefined || id.startsWith("divider:");
  const kept: Id[] = [];
  for (const id of ids) if (!divider(id) || !divider(kept.at(-1))) kept.push(id);
  while (kept.length && divider(kept.at(-1))) kept.pop();
  return kept;
}
