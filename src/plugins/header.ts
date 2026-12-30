/** Reads a plugin's details from the comment at the top of its file, without running any of it. */
import { t } from "../i18n";
import { API_VERSION, type PluginInfo } from "./api";

const maxSourceLength = 5_000_000;
const limits = { name: 80, version: 40, author: 120, description: 500 };

/**
 * The details are the `@plugin`, `@name`, `@version` and `@api` lines, and optionally
 * `@description` and `@author`, of the first block comment that names a plugin id.
 */
export function readPluginHeader(source: string): PluginInfo {
  if (source.length > maxSourceLength) throw Error(t("plugins.errors.tooLarge"));
  const comment = [...source.matchAll(/\/\*[\s\S]*?\*\//g)].map((match) => match[0]).find((text) => /^[\s/*]*@plugin\s/m.test(text));
  if (!comment) throw Error(t("plugins.errors.noHeader"));
  const fields = new Map(
    [...comment.matchAll(/^[\s/*]*@(\w+)[ \t]+(.+?)[ \t]*(?:\*\/)?$/gm)].map((match) => [match[1], match[2]] as const),
  );
  const id = fields.get("plugin") ?? "";
  if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(id)) throw Error(t("plugins.errors.id"));
  for (const field of ["name", "version", "api"])
    if (!fields.get(field)) throw Error(t("plugins.errors.missingField", { field: `@${field}` }));
  const api = fields.get("api")!;
  if (Number(api) !== API_VERSION) throw Error(t("plugins.errors.apiVersion", { version: api, supported: API_VERSION }));
  const field = (name: keyof typeof limits) => (fields.get(name) ?? "").slice(0, limits[name]);
  return { id, name: field("name"), version: field("version"), description: field("description"), author: field("author") };
}
