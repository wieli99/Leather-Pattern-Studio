/**
 * Interface translations. `en.ts` is the source catalogue and the fallback for every other
 * language; `context.ts` explains keys whose meaning or constraints a translator cannot see.
 *
 * Components use `$t` in templates; scripts and editor modules import `t` from here. Text looked
 * up during render or inside `computed` follows language changes; text stored earlier, such as
 * the current status message, keeps the language it was written in.
 *
 * Messages use vue-i18n syntax: `{name}` interpolates, ` | ` separates plural forms, and the
 * characters `{ } @ $ |` must be written as literals, e.g. `{'{'}`, to appear in text.
 */
import { createI18n } from "vue-i18n";
import en from "./en";
import de from "./de";
import fr from "./fr";
import es from "./es";
import it from "./it";
import { ModelError, type ModelMessage } from "../model/message";

export type MessageSchema = typeof en;
declare module "vue-i18n" {
  // Typed keys for `$t` and `useI18n().t`.
  export interface DefineLocaleMessage extends MessageSchema {}
}

/** French uses the singular for 0 and 1 ("0 trou", "1 trou", "2 trous"). */
const frenchPlural = (choice: number, choicesLength: number) => Math.min(Math.abs(choice) < 2 ? 0 : 1, choicesLength - 1);

export const i18n = createI18n<[MessageSchema], "en" | "de" | "fr" | "es" | "it", false>({
  legacy: false,
  locale: "en",
  fallbackLocale: "en",
  messages: { en, de, fr, es, it },
  pluralRules: { fr: frenchPlural },
});

export const t = i18n.global.t;

/** Interface text for a message from the model layer (see `src/model/message.ts`). */
export function messageText(message: ModelMessage): string {
  const params = Object.fromEntries(
    Object.entries(message.params ?? {}).map(([name, value]) => [name, typeof value === "object" ? messageText(value) : value]),
  );
  const key = `model.${message.code}`;
  return typeof params.n === "number" ? t(key, params, params.n) : t(key, params);
}

/** Text for an error shown in the interface: translated for model errors, otherwise its message. */
export function errorText(error: unknown): string {
  if (error instanceof ModelError) return messageText(error.detail);
  return error instanceof Error ? error.message : String(error);
}
