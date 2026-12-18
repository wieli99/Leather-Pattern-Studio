import { expect, test } from "vitest";
import { languages, resolveLanguage, systemLanguage } from "./language";
import { i18n } from "./index";

test("every listed language has a catalogue", () => {
  for (const { code } of languages) expect(i18n.global.availableLocales).toContain(code);
});

test("the system language matches by primary subtag and falls back to English", () => {
  expect(systemLanguage(["en-GB"])).toBe("en");
  expect(systemLanguage(["EN"])).toBe("en");
  expect(systemLanguage(["xx-YY", "en-US"])).toBe("en");
  expect(systemLanguage(["xx"])).toBe("en");
  expect(systemLanguage([])).toBe("en");
});

test("a chosen language overrides the system language", () => {
  expect(resolveLanguage("en", ["xx"])).toBe("en");
  expect(resolveLanguage("auto", ["en-AU"])).toBe("en");
});
