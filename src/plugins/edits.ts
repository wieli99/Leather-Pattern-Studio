/** Project changes made by plugins, always on a copy and through the editor's validation and history. */
import { editor } from "../editor/instance";
import { t } from "../i18n";
import type { Doc } from "../model/project";
import type { Change } from "./api";

/** Applies a change to a copy. Callbacks may return anything; only a returned project replaces the copy. */
export function changed(document: Doc, change: Change): Doc {
  const draft = structuredClone(document);
  const result = change(draft);
  if (result instanceof Promise) {
    // Its outcome cannot be used; the thrown error below reports the mistake.
    result.catch(() => {});
    throw TypeError("Project changes must finish immediately; load data before starting the change");
  }
  return resultingProject(result, draft);
}
/** The project a callback returned, or else the draft it changed. */
export function resultingProject(result: unknown, draft: Doc): Doc {
  const next = isDocument(result) ? result : draft;
  // The object tree holds each id once, so a second object would otherwise vanish without a message.
  const ids = new Set<string>();
  for (const { id } of next.shapes) {
    if (ids.has(id)) throw Error(`Two objects have the id "${id}"; give a copied object its own id`);
    ids.add(id);
  }
  return next;
}
const isDocument = (value: unknown): value is Doc =>
  !!value && typeof value === "object" && Array.isArray((value as Doc).shapes) && "version" in value;

/** Waits for open field edits and running commits, then refuses to work underneath an open tool. */
export async function readyToEdit() {
  await editor.settled();
  await editor.transactionQueue;
  if (!editor.ready) throw Error(t("plugins.errors.notReady"));
  if (editor.toolSession || editor.pending.length || editor.gesture) throw Error(t("plugins.errors.toolOpen"));
}
let edits: Promise<unknown> = Promise.resolve();
/** Runs project changes one after another, so that each starts from the result of the one before. */
export function inOrder<T>(action: () => Promise<T>): Promise<T> {
  const result = edits.then(action);
  edits = result.catch(() => {});
  return result;
}
export function editProject(change: Change): Promise<boolean> {
  return inOrder(async () => {
    await readyToEdit();
    return editor.commit(changed(editor.document, change));
  });
}
