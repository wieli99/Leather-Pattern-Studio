import { DOCUMENT_VERSION } from "./model/project";
import { versionMismatch } from "./editor/workerErrors";
import init, { Editor } from "./wasm/leather_document";
let core: Editor;
const ready = init().then(() => {
  core = new Editor();
  if (
    typeof core.capabilities !== "function" ||
    !JSON.parse(core.capabilities()).documentVersions.includes(DOCUMENT_VERSION)
  ) {
    // The page translates this code; the worker has no interface language.
    throw Error(versionMismatch);
  }
});
self.onmessage = async (event: MessageEvent) => {
  const { id, operation, document, revision } = event.data;
  try {
    await ready;
    const result =
      operation === "snapshot"
        ? core.snapshot()
        : core.apply(operation, JSON.stringify(document ?? null), revision);
    self.postMessage({ id, result: JSON.parse(result) });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
