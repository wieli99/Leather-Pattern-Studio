import { t } from "../i18n";
import { findPluginTool, isPluginKey } from "../plugins/registry";
/** Catalog tools and their shortcut keys; names and search aliases are in `catalog` of `src/i18n/en.ts`. */
export const toolCatalog: [id: string, shortcut: string][] = [
  ["move", "G"],
  ["rotate", "E"],
  ["scale", "S"],
  ["mirror", "M"],
  ["corner", "B"],
  ["trim", "K"],
  ["offset", "O"],
  ["align", "L"],
  ["rectangular-array", ""],
  ["radial-array", ""],
  ["path-copy", ""],
  ["join", "J"],
  ["subtract", ""],
  ["intersect", ""],
  ["exclude", ""],
  ["calibrate-image", ""],
];

/** The tool's name in the interface language, or a plugin tool's own name. */
export function toolName(id: string) {
  if (isPluginKey(id)) return findPluginTool(id)?.item.name ?? id;
  return t(`catalog.${id}.name`);
}
/**
 * Whether every search word appears in the tool's name or aliases, in the interface language or
 * in English, so that names from the English manual or videos still find the tool.
 */
export function matchesTool(id: string, query: string) {
  const plugin = findPluginTool(id)?.item;
  const text = (plugin ? [plugin.name, plugin.aliases ?? ""] : [t(`catalog.${id}.name`), t(`catalog.${id}.aliases`), t(`catalog.${id}.name`, {}, { locale: "en" }), t(`catalog.${id}.aliases`, {}, { locale: "en" })]).join(" ").toLowerCase();
  return query.toLowerCase().trim().split(/\s+/).every((word) => text.includes(word));
}

export const defaultFavorites = toolCatalog.slice(0, 6).map((tool) => tool[0]);
export const favoritesStorageKey = "tool-favorites-v1";
export function parseFavorites(raw: string | null): string[] {
  if (raw === null) return [...defaultFavorites];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [...defaultFavorites];
    return [
      ...new Set(
        value
          .map((id) =>
            id === "grid-array"
              ? "rectangular-array"
              : id === "circular-array"
                ? "radial-array"
                : id,
          )
          .filter(
            (id): id is string =>
              typeof id === "string" &&
              // Plugins start later, or may be turned off for now: their tools keep their places.
              (isPluginKey(id) || toolCatalog.some((tool) => tool[0] === id)),
          ),
      ),
    ].slice(0, 10);
  } catch {
    return [...defaultFavorites];
  }
}
