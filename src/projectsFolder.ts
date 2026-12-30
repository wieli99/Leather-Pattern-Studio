/**
 * Desktop projects folder: a user-chosen directory (for example inside a synced Obsidian vault)
 * that save and open dialogs start in and the project browser lists. The folder and
 * all access to it are owned by the native side; the webview only names folder-relative paths.
 */
import { ref } from "vue";
import { errorText } from "./i18n";
import { invoke, isTauri } from "@tauri-apps/api/core";
export interface FolderStatus { path: string; name: string; available: boolean }
export interface ProjectEntry { path: string; name: string; folder: string; modified: number | null; size: number }
export interface ProjectList { entries: ProjectEntry[]; truncated: boolean }
const status = ref<FolderStatus | null>(null), busy = ref(false), error = ref("");
let refreshing: Promise<void> | undefined;
/** Rereads the folder state, for example after the window regains focus. */
function refresh(): Promise<void> {
  if (!isTauri()) return Promise.resolve();
  refreshing ??= invoke<FolderStatus | null>("projects_folder")
    .then(value => { status.value = value; error.value = ""; })
    .catch(e => { error.value = errorText(e); })
    .finally(() => { refreshing = undefined; });
  return refreshing;
}
async function run(action: () => Promise<void>) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try { await action(); }
  catch (e) { error.value = errorText(e); }
  finally { busy.value = false; }
}
function choose() {
  return run(async () => {
    const chosen = await invoke<FolderStatus | null>("choose_projects_folder");
    if (chosen) status.value = chosen;
  });
}
function clear() {
  return run(async () => {
    await invoke("clear_projects_folder");
    status.value = null;
  });
}
export function listProjects() {
  return invoke<ProjectList>("list_projects");
}
export function useProjectsFolder() {
  return { status, busy, error, refresh, choose, clear };
}
