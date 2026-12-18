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
  expect(systemLanguage(["de-AT", "en-US"])).toBe("de");
  expect(systemLanguage(["fr-CA", "de"])).toBe("fr");
  expect(systemLanguage(["it-IT", "de"])).toBe("it");
  expect(systemLanguage(["pt-BR", "de"])).toBe("de");
  expect(systemLanguage(["es-MX", "en"])).toBe("es");
});

test("a chosen language overrides the system language", () => {
  expect(resolveLanguage("en", ["de-DE"])).toBe("en");
  expect(resolveLanguage("de", ["en-US"])).toBe("de");
  expect(resolveLanguage("fr", ["de-AT"])).toBe("fr");
  expect(resolveLanguage("es", ["fr-FR"])).toBe("es");
  expect(resolveLanguage("it", ["es-ES"])).toBe("it");
  expect(resolveLanguage("auto", ["en-AU"])).toBe("en");
});
