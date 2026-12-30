import en from "../i18n/en";
import type { LeafKeys } from "../i18n/keys";

/**
 * Interface text produced by the model layer: a key of the `model` section of the message
 * catalogue and its values. The model layer stays free of translations; the interface turns a
 * message into text with `messageText` from `src/i18n`. A value that is itself a message is
 * translated first, such as an object's description inside a sentence.
 */
export type ModelMessageCode = LeafKeys<(typeof en)["model"]>;
export type ModelMessage = { code: ModelMessageCode; params?: Record<string, string | number | ModelMessage> };
export const modelMessage = (code: ModelMessageCode, params?: ModelMessage["params"]): ModelMessage =>
  params ? { code, params } : { code };

/** The English text of a message, for logs, tests and errors thrown outside the interface. */
export function englishText(message: ModelMessage): string {
  const template = message.code.split(".").reduce<unknown>((tree, key) => (tree as Record<string, unknown>)[key], en.model);
  return String(template).replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = message.params?.[name];
    return value === undefined ? match : typeof value === "object" ? englishText(value) : String(value);
  });
}

/**
 * An error the user can cause and fix, such as an offset that collapses an outline. Its message
 * is English; the interface shows `errorText(error)` from `src/i18n`, which translates `detail`.
 * Integrity errors in project files stay plain English errors.
 */
export class ModelError extends Error {
  readonly detail: ModelMessage;
  constructor(code: ModelMessageCode, params?: ModelMessage["params"]) {
    const detail = modelMessage(code, params);
    super(englishText(detail));
    this.detail = detail;
  }
}
