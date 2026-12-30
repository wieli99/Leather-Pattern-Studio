/** Temporary replacements of interface text, layered over the catalogues in the order they were added. */
import { createI18n } from "vue-i18n";
import { i18n } from ".";

type Tree = { [key: string]: string | Tree };
type Locale = (typeof i18n.global.availableLocales)[number];
type Override = { messages: Record<string, string>; language?: string };
const overrides: Override[] = [];
const originals = new Map<Locale, Tree>();

function lookup(tree: Tree, path: string[]): string | Tree | undefined {
  return path.reduce<string | Tree | undefined>(
    (node, part) => (typeof node === "object" && Object.hasOwn(node, part) ? node[part] : undefined), tree);
}
/** Catalogues are reactive, which `structuredClone` refuses. */
const copy = (tree: Tree): Tree =>
  Object.fromEntries(Object.entries(tree).map(([key, value]) => [key, typeof value === "string" ? value : copy(value)]));
function apply() {
  for (const locale of i18n.global.availableLocales) {
    if (!originals.has(locale)) originals.set(locale, copy(i18n.global.getLocaleMessage(locale) as Tree));
    const messages = copy(originals.get(locale)!);
    for (const override of overrides) {
      if (override.language && override.language !== locale) continue;
      for (const [key, text] of Object.entries(override.messages)) {
        const path = key.split("."), last = path.pop()!;
        (lookup(messages, path) as Tree)[last] = text;
      }
    }
    i18n.global.setLocaleMessage(locale, messages as never);
  }
}
/** The typed keys of the real catalogue do not fit a single unnamed message. */
const compile = createI18n as unknown as (options: object) => { global: { t(key: string): string } };
/** Refuses text the interface could not show; otherwise drawing it would fail later, for every component using it. */
function checkSyntax(key: string, text: string) {
  try {
    // Links to other messages can form an endless circle.
    if (text.replace(/\{'[^']*'\}/g, "").includes("@")) throw Error();
    compile({ legacy: false, locale: "en", missingWarn: false, fallbackWarn: false, messages: { en: { text } } }).global.t("text");
  } catch {
    throw Error(`The text for "${key}" is not valid; write the characters { } @ $ | as literals, such as {'@'}`);
  }
}
export function overrideText(messages: Record<string, string>, language?: string): () => void {
  if (language && !(i18n.global.availableLocales as string[]).includes(language)) throw Error(`Unknown language "${language}"`);
  const catalogue = i18n.global.getLocaleMessage("en") as Tree;
  for (const [key, text] of Object.entries(messages)) {
    if (typeof lookup(catalogue, key.split(".")) !== "string") throw Error(`Unknown interface text "${key}"`);
    if (typeof text !== "string") throw TypeError(`The text for "${key}" must be a string`);
    checkSyntax(key, text);
  }
  const override = { messages: { ...messages }, language };
  overrides.push(override);
  apply();
  return () => {
    const index = overrides.indexOf(override);
    if (index < 0) return;
    overrides.splice(index, 1);
    apply();
  };
}
