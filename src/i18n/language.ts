/**
 * The interface language: the user's choice, stored in this browser, or the system language when
 * the choice is "auto". Number formatting does not follow the language.
 */
import { ref } from "vue";
import { i18n, t } from "./index";

/**
 * Supported languages, each named in its own language so people can find theirs. Each needs a
 * catalogue registered in `index.ts`.
 */
export const languages = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "fr", name: "Français" },
  { code: "es", name: "Español" },
  { code: "it", name: "Italiano" },
] as const;
export type Language = (typeof languages)[number]["code"];
export type LanguagePreference = Language | "auto";

/** Where the choice is stored; the manual tab reads it and follows changes to it. */
export const languageStorageKey = "leather-language";
const fallback: Language = "en";

const isLanguage = (value: unknown): value is Language => languages.some((language) => language.code === value);

/** The first supported language in the system's list, matched by primary subtag ("de-AT" → "de"). */
export function systemLanguage(preferred: readonly string[] = navigator.languages ?? [navigator.language]): Language {
  for (const tag of preferred) {
    const primary = tag.toLowerCase().split("-")[0];
    if (isLanguage(primary)) return primary;
  }
  return fallback;
}

export const resolveLanguage = (preference: LanguagePreference, preferred?: readonly string[]): Language =>
  preference === "auto" ? systemLanguage(preferred) : preference;

/** The stored choice, or "auto" when there is none or storage is unavailable. */
export function readPreference(): LanguagePreference {
  try {
    const stored = localStorage.getItem(languageStorageKey);
    return isLanguage(stored) ? stored : "auto";
  } catch {
    return "auto";
  }
}

/** The choice shown in Settings. */
export const languagePreference = ref<LanguagePreference>("auto");

function apply() {
  const language = resolveLanguage(languagePreference.value);
  i18n.global.locale.value = language;
  document.documentElement.lang = language;
  document.title = t("app.documentTitle");
}

/** Applies the stored choice and follows system language changes while it is "auto". */
export function startLanguage() {
  languagePreference.value = readPreference();
  apply();
  window.addEventListener("languagechange", () => {
    if (languagePreference.value === "auto") apply();
  });
}

export function setLanguage(preference: LanguagePreference) {
  languagePreference.value = preference;
  try {
    if (preference === "auto") localStorage.removeItem(languageStorageKey);
    else localStorage.setItem(languageStorageKey, preference);
  } catch {
    // Private browsing may refuse storage; the choice still applies until the page closes.
  }
  apply();
}
