/** Runs plugin importers and exporters. */
import { editor } from "../editor/instance";
import { t } from "../i18n";
import type { FileContent, PluginExporter, PluginImporter } from "./api";
import { inOrder, readyToEdit, resultingProject } from "./edits";
import type { Entry } from "./registry";

const toBlob = (content: FileContent) => {
  if (content instanceof Blob) return content;
  if (typeof content === "string" || content instanceof ArrayBuffer || ArrayBuffer.isView(content)) return new Blob([content]);
  throw TypeError("An exporter must return text, a Blob, an ArrayBuffer or a Uint8Array");
};
export function runExporter({ item, guard }: Entry<PluginExporter>) {
  return guard(async () => {
    await editor.settled();
    await editor.transactionQueue;
    const content = await item.export(structuredClone(editor.document));
    const name = editor.name.replace(/\.leather(?:\.json)?$|\.json$/i, "");
    await editor.saveExport(toBlob(content), `${name}.${item.extension}`);
  }, true);
}

export function chooseFile(accept: string): Promise<File | undefined> {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.oncancel = () => resolve(undefined);
    input.onchange = () => resolve(input.files?.[0]);
    input.click();
  });
}
export function runImporter({ item, guard }: Entry<PluginImporter>) {
  return guard(async () => {
    const file = await chooseFile(item.extensions.map((extension) => `.${extension}`).join(","));
    if (!file) return;
    await readyToEdit();
    const source = editor.document, revision = editor.revision, epoch = editor.projectEpoch;
    const draft = structuredClone(source);
    const result = await item.import(file, draft);
    const next = resultingProject(result, draft);
    const committed = await inOrder(async () => {
      // This also finishes an open field edit, so only afterwards is it certain that nothing changed.
      await readyToEdit();
      if (editor.revision !== revision || editor.projectEpoch !== epoch) throw Error(t("errors.importChanged"));
      return editor.commit(next);
    });
    // The editor already shows why it refused a file's geometry.
    if (!committed) return;
    const known = new Set(source.shapes.map((shape) => shape.id));
    const added = editor.document.shapes.filter((shape) => !known.has(shape.id) && !shape.stitchParentId).map((shape) => shape.id);
    if (!added.length) return;
    editor.setMode("select");
    editor.selectedGroups = [];
    editor.selected = added;
    editor.fit(true);
  }, true);
}
