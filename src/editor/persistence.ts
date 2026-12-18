import { invoke, isTauri } from "@tauri-apps/api/core";
import { parseProject, type Doc } from "../model/project";
import { saveArtifact } from "../platform";
import { t } from "../i18n";

/** Parses a project the user opens, naming shapes migrated from version 1 in the interface language. */
export const parseOpenedProject = (text: string) =>
  parseProject(text, { legacyPieceName: t("objectNames.legacyPiece") });
export type Recovery = { document: Doc; name: string; time: number; collapsedGroupIds?: string[] };
function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open("leather-studio", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("recovery");
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
export async function recovery(
  value?: Recovery,
): Promise<Recovery | undefined> {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("recovery", value ? "readwrite" : "readonly"),
        store = tx.objectStore("recovery");
      const r = value ? store.put(value, "current") : store.get("current");
      let result: Recovery | undefined;
      r.onsuccess = () => {
        result = value ?? r.result;
      };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
/** Why a desktop save stopped before writing: see `save_project` in the desktop application. */
export type SaveConflict = "changed" | "missing";
export type SaveResult =
  | { outcome: "saved" | "downloaded" | "cancelled"; name: string }
  | { outcome: "conflict"; reason: SaveConflict; name: string };
/** Whether the open desktop file changed on disk since it was last read or written. */
export type DiskState = "unchanged" | "changed" | "missing";
type OpenedFile = { document: Doc; name: string; collapsedGroupIds?: string[] };
type NativeSaveReply = { outcome: "saved"; name: string; token: number } | { outcome: "conflict"; reason: SaveConflict; name: string };
export interface SaveOptions {
  /** Write even though the file changed or vanished on disk. */
  overwrite?: boolean;
  /** Ask for a destination even when the project already has one ("Save to…"). */
  choose?: boolean;
}
export class ProjectFiles {
  handle: any = null;
  /**
   * Desktop token of the project's most recent file. Unlike {@link handle} it survives a rename,
   * so the save dialog can start in that file's folder.
   */
  location: number | null = null;
  /**
   * Desktop token of the folder this project was last exported to. It lasts for the session
   * only and is never saved in the project file.
   */
  exportLocation: number | null = null;
  private bind(token: number) {
    this.handle = token;
    this.location = token;
  }
  private opened([text, name, token]: [string, string, number]): OpenedFile {
    const document = parseOpenedProject(text);
    this.bind(token);
    return { document, name, collapsedGroupIds: projectCollapsedGroups(text) };
  }
  private saved(reply: NativeSaveReply | null, name: string): SaveResult {
    if (!reply) return { outcome: "cancelled", name };
    if (reply.outcome === "conflict") return reply;
    this.bind(reply.token);
    return { outcome: "saved", name: reply.name };
  }
  /** True when the project is bound to a desktop file, so disk checks and reloads apply. */
  get nativeFile() {
    return isTauri() && typeof this.handle === "number";
  }
  /**
   * Saves an export. On the desktop the dialog starts where this project was last exported,
   * else in its file's folder, else in the projects folder.
   */
  async saveExport(blob: Blob, filename: string): Promise<void> {
    if (!isTauri()) return saveArtifact(blob, filename);
    const bytes = Array.from(new Uint8Array(await blob.arrayBuffer()));
    const folder = await invoke<number | null>("save_artifact", { name: filename, bytes, exported: this.exportLocation, location: this.location });
    if (folder !== null) this.exportLocation = folder;
  }
  /** Opens a project listed in the desktop projects folder. */
  async openInFolder(path: string): Promise<OpenedFile> {
    return this.opened(await invoke<[string, string, number]>("open_folder_project", { path }));
  }
  /** Reads the bound desktop file again. */
  async reload(): Promise<OpenedFile> {
    if (!this.nativeFile) throw Error(t("files.notLinked"));
    return this.opened(await invoke<[string, string, number]>("reload_project", { token: this.handle }));
  }
  async diskState(): Promise<DiskState | null> {
    if (!this.nativeFile) return null;
    return invoke<DiskState | null>("project_disk_state", { token: this.handle });
  }
  /** Saves a new file named `name` beside the bound desktop file, keeping both versions. */
  async saveCopy(document: Doc, name: string, collapsedGroupIds: string[] = []): Promise<SaveResult> {
    if (!this.nativeFile) throw Error(t("files.notLinked"));
    const reply = await invoke<NativeSaveReply>("save_project_copy", { text: projectText(document, collapsedGroupIds), name, token: this.handle });
    return this.saved(reply, name);
  }
  async open(requestId?: number): Promise<OpenedFile | undefined> {
    if (isTauri()) {
      const result = await invoke<[string, string, number] | null>("open_project", { requestId: requestId ?? null });
      return result ? this.opened(result) : undefined;
    }
    if ("showOpenFilePicker" in window) {
      try {
        const [h] = await (window as any).showOpenFilePicker({
          types: [
            {
              description: t("files.type"),
              accept: { "application/json": [".leather", ".json"] },
            },
          ],
        });
        const f = await h.getFile();
        if (f.size > 1e7) throw Error(t("model.errors.project.tooLarge"));
        const text = await f.text();
        const document = parseOpenedProject(text);
        const collapsedGroupIds = projectCollapsedGroups(text);
        this.handle = h;
        return { document, name: f.name, collapsedGroupIds };
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        throw e;
      }
    }
    return new Promise((resolve, reject) => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".leather,.json";
      input.oncancel = () => resolve(undefined);
      input.onchange = async () => {
        try {
          const f = input.files?.[0];
          if (!f) {
            resolve(undefined);
            return;
          }
          if (f.size > 1e7) throw Error(t("model.errors.project.tooLarge"));
          const text = await f.text();
          const document = parseOpenedProject(text);
          const collapsedGroupIds = projectCollapsedGroups(text);
          this.handle = null;
          resolve({ document, name: f.name, collapsedGroupIds });
        } catch (e) {
          reject(e);
        }
      };
      input.click();
    });
  }
  async save(
    document: Doc,
    name: string,
    collapsedGroupIds: string[] = [],
    options: SaveOptions = {},
  ): Promise<SaveResult> {
    const text = projectText(document, collapsedGroupIds);
    if (isTauri()) {
      const reply = await invoke<NativeSaveReply | null>("save_project", {
        text,
        name,
        token: typeof this.handle === "number" ? this.handle : null,
        location: this.location,
        overwrite: options.overwrite ?? false,
        choose: options.choose ?? false,
      });
      return this.saved(reply, name);
    }
    if ("showSaveFilePicker" in window) {
      try {
        const h =
          this.handle ||
          (await (window as any).showSaveFilePicker({
            suggestedName: name,
            types: [
              {
                description: t("files.type"),
                accept: { "application/json": [".leather", ".json"] },
              },
            ],
          }));
        const writable = await h.createWritable();
        await writable.write(text);
        await writable.close();
        this.handle = h;
        return { outcome: "saved", name: h.name };
      } catch (e) {
        if ((e as Error).name === "AbortError") return { outcome: "cancelled", name };
        throw e;
      }
    }
    const url = URL.createObjectURL(
      new Blob([text], { type: "application/json" }),
    );
    const a = window.document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return { outcome: "downloaded", name };
  }
}

/** Names the copy kept beside a file that changed on disk, e.g. `Wallet (conflict 2026-12-05 14.03.07).leather`. */
export function conflictCopyName(name: string, time: Date): string {
  const two = (n: number) => String(n).padStart(2, "0");
  const stamp = `${time.getFullYear()}-${two(time.getMonth() + 1)}-${two(time.getDate())} ${two(time.getHours())}.${two(time.getMinutes())}.${two(time.getSeconds())}`;
  const base = name.replace(/\.leather(?:\.json)?$|\.json$/i, "") || t("editor.untitled");
  return `${t("files.conflictName", { name: base, time: stamp })}.leather`;
}

function projectText(document: Doc, collapsedGroupIds: string[]) {
  return JSON.stringify({ ...document, ui: { collapsedGroupIds } }, null, 2);
}

function projectCollapsedGroups(text: string): string[] {
  const value = JSON.parse(text)?.ui?.collapsedGroupIds;
  return Array.isArray(value) ? value.filter((id: unknown): id is string => typeof id === "string").slice(0, 100000) : [];
}
