import { expect, test } from "vitest";
import en from "./en";
import de from "./de";
import fr from "./fr";
import es from "./es";
import it from "./it";
import { context, glossary, sectionContext } from "./context";
import { i18n, t } from ".";

type Tree = { [key: string]: string | Tree };
function messages(tree: Tree, prefix = ""): [string, string][] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string" ? [[`${prefix}${key}`, value] as [string, string]] : messages(value, `${prefix}${key}.`));
}
function sections(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string" ? [] : [`${prefix}${key}`, ...sections(value, `${prefix}${key}.`)]);
}
const all = messages(en as Tree);
/** Named placeholders; escaped literal braces such as {'{'} are not placeholders. */
const placeholders = (message: string) => [...new Set([...message.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))];
const plural = (message: string) => message.includes(" | ");
const render = (key: string, values: Record<string, unknown>, n?: number) =>
  (n === undefined ? t(key as never, values) : t(key as never, values, n)) as string;

test("every message compiles and fills each placeholder", () => {
  for (const [key, message] of all) {
    const values = Object.fromEntries(placeholders(message).map((name) => [name, `«${name}»`]));
    for (const n of plural(message) ? [1, 2] : [undefined]) {
      const text = render(key, values, n);
      expect(text, key).not.toBe(key);
      for (const name of placeholders(message.split(" | ")[n === 1 ? 0 : message.split(" | ").length - 1]))
        expect(text, `${key} fills {${name}}`).toContain(`«${name}»`);
    }
  }
});

test("literal braces render as braces", () => {
  expect(t("variables.textKindTitle")).toBe("Detected as text: fills {name} placeholders");
});

test("plural messages choose their singular and plural forms", () => {
  expect(t("stitch.holeCount", { n: 1 }, 1)).toBe("1 hole");
  expect(t("stitch.holeCount", { n: 3 }, 3)).toBe("3 holes");
});

test("keys with hyphens resolve", () => {
  for (const [key] of all.filter(([key]) => key.includes("-"))) expect(render(key, {}), key).not.toBe(key);
});

test("every message with placeholders or plural forms has a note naming each placeholder", () => {
  const notes = (key: string) => [
    context[key as keyof typeof context] ?? "",
    ...Object.entries(sectionContext).filter(([section]) => key.startsWith(`${section}.`)).map(([, note]) => note),
  ].join(" ");
  const missing = all.flatMap(([key, message]) => {
    if (!placeholders(message).length && !plural(message)) return [];
    const note = notes(key);
    if (!note) return [`${key}: no note`];
    if (plural(message) && !note.includes("lural")) return [`${key}: note does not mention the plural`];
    return placeholders(message).filter((name) => !note.includes(`{${name}}`)).map((name) => `${key}: {${name}} not described`);
  });
  expect(missing).toEqual([]);
});

test("notes refer to existing messages and sections", () => {
  const keys = new Set(all.map(([key]) => key));
  const sectionKeys = new Set(sections(en as Tree));
  expect(Object.keys(context).filter((key) => !keys.has(key))).toEqual([]);
  expect(Object.keys(sectionContext).filter((key) => !sectionKeys.has(key))).toEqual([]);
  expect(Object.values({ ...context, ...sectionContext, ...glossary }).every((note) => note.trim().length > 0)).toBe(true);
});

const plurals = (message: string) => message.split(" | ").length;
const catalogues = { de, fr, es, it };

test("translations keep every key, placeholder and plural form", () => {
  for (const [locale, catalogue] of Object.entries(catalogues)) {
    const translated = new Map(messages(catalogue as Tree));
    expect([...translated.keys()], locale).toEqual(all.map(([key]) => key));
    for (const [key, message] of all) {
      const text = translated.get(key)!;
      expect(placeholders(text).sort(), `${locale} ${key}`).toEqual(placeholders(message).sort());
      expect(plurals(text), `${locale} ${key}`).toBe(plurals(message));
    }
  }
});

test("translated messages compile and fill each placeholder", () => {
  for (const locale of Object.keys(catalogues) as (keyof typeof catalogues)[]) {
    i18n.global.locale.value = locale;
    try {
      for (const [key, message] of all) {
        const values = Object.fromEntries(placeholders(message).map((name) => [name, `«${name}»`]));
        for (const n of plural(message) ? [1, 2] : [undefined]) {
          const text = render(key, values, n);
          expect(text, `${locale} ${key}`).not.toBe(key);
          if (n === undefined) for (const name of placeholders(message)) expect(text, `${locale} ${key} fills {${name}}`).toContain(`«${name}»`);
        }
      }
    } finally {
      i18n.global.locale.value = "en";
    }
  }
});

test("French uses the singular for zero and one", () => {
  i18n.global.locale.value = "fr";
  try {
    expect([0, 1, 2].map((n) => t("stitch.holeCount", { n }, n))).toEqual(["0 trou", "1 trou", "2 trous"]);
  } finally {
    i18n.global.locale.value = "en";
  }
});

test("Spanish uses the plural for zero", () => {
  i18n.global.locale.value = "es";
  try {
    expect([0, 1, 2].map((n) => t("stitch.holeCount", { n }, n))).toEqual(["0 agujeros", "1 agujero", "2 agujeros"]);
  } finally {
    i18n.global.locale.value = "en";
  }
});

test("Italian uses the plural for zero", () => {
  i18n.global.locale.value = "it";
  try {
    expect([0, 1, 2].map((n) => t("stitch.holeCount", { n }, n))).toEqual(["0 fori", "1 foro", "2 fori"]);
  } finally {
    i18n.global.locale.value = "en";
  }
});

test("tests run in English", () => {
  expect(i18n.global.locale.value).toBe("en");
});
