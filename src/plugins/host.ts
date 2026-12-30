/**
 * Installs, starts and stops plugins. A plugin that fails is contained where possible: its error is
 * shown in the plugin manager and the editor keeps running. Because plugins have full access, one can
 * still freeze or cover the editor, so an unfinished start or the recovery shortcut pauses all of them.
 */
import { ref, shallowReactive } from "vue";
import { editor, editorStarted } from "../editor/instance";
import { errorText, t } from "../i18n";
import type { PluginApi, PluginInfo } from "./api";
import { createApi, storagePrefix } from "./createApi";
import { readPluginHeader } from "./header";
import type { Guard } from "./registry";
import { safeStorage, session } from "./safeStorage";
import { clearStarts, markStart, unfinishedStarts } from "./startMark";
import { browserStore, type PluginStore, type StoredPlugin } from "./store";

type PluginModule = { default?: unknown };
export interface InstalledPlugin {
  info: PluginInfo;
  stored: StoredPlugin;
  running: boolean;
  /** The latest problem, shown until the plugin starts again. */
  error: string;
}
/** Lasts for the window's session, so a restart of the app runs plugins again. */
const pausedKey = "leather-plugins-paused";
const settleTime = 2000;
const activationLimit = 10_000;
/** Different problems reported per plugin while the interface draws; each report draws it again. */
const reportLimit = 20;

/** Runs a plugin file as a module of its own; a new address each time makes a reload run it afresh. */
export async function loadModule(source: string, id: string): Promise<PluginModule> {
  const url = URL.createObjectURL(new Blob([source, `\n//# sourceURL=plugin-${id}.js`], { type: "text/javascript" }));
  try { return await import(/* @vite-ignore */ url); }
  finally { URL.revokeObjectURL(url); }
}

export class PluginHost {
  readonly plugins = shallowReactive<InstalledPlugin[]>([]);
  /** Why no plugin runs in this window, or null when they do. */
  readonly paused = ref<"crash" | "requested" | null>(null);
  /** Why the installed plugins could not be read. */
  readonly loadError = ref("");
  private readonly cleanups = new Map<InstalledPlugin, (() => void)[]>();
  /** Starting, stopping and saving run one after another, whatever is clicked meanwhile. */
  private queue: Promise<unknown> = Promise.resolve();
  constructor(private readonly store: PluginStore = browserStore, private readonly load = loadModule) {}

  private enqueue<T>(action: () => Promise<T>): Promise<T> {
    const result = this.queue.then(action);
    this.queue = result.catch(() => {});
    return result;
  }
  /** Reads the installed plugins and starts the enabled ones. */
  start() {
    return this.enqueue(async () => {
      this.unfinished = await unfinishedStarts();
      if (this.unfinished.length) this.paused.value = "crash";
      else if (safeStorage.get(session, pausedKey)) this.paused.value = "requested";
      try {
        for (const stored of await this.store.list()) {
          let info: PluginInfo, error = "";
          try { info = readPluginHeader(stored.source); }
          catch (problem) {
            // Kept in the list so that it can be replaced or removed, for example after an API change.
            info = { id: stored.id, name: stored.id, version: "", description: "", author: "" };
            error = errorText(problem);
          }
          this.plugins.push(shallowReactive({ info, stored, running: false, error }));
        }
      } catch (error) {
        this.loadError.value = errorText(error);
        return;
      }
      if (!this.plugins.some((plugin) => plugin.stored.enabled)) {
        this.endPause();
        return;
      }
      // Plugins may use the project as soon as they start.
      await editorStarted;
      // Without a working editor every plugin would fail and hide the message that explains why.
      if (editor.ready) await this.activateAll(this.plugins);
    });
  }
  /** Marks of earlier starts that never finished; kept until the user ends the pause. */
  private unfinished: string[] = [];
  private endPause() {
    clearStarts(this.unfinished);
    this.unfinished = [];
    safeStorage.set(session, pausedKey, null);
    this.paused.value = null;
  }
  private clearMark = () => {};
  /** Set until plugins have run for a moment, as one can also freeze the editor shortly after its start. */
  private settling: ReturnType<typeof setTimeout> | undefined;
  private async activateAll(plugins: readonly InstalledPlugin[]) {
    const waiting = plugins.filter((plugin) => plugin.stored.enabled && !plugin.running);
    if (this.paused.value || !waiting.length) return;
    const limit = activationLimit * waiting.length;
    const clearMark = await markStart(limit + settleTime);
    this.settled();
    this.clearMark = clearMark;
    this.settling = setTimeout(() => this.settled(), limit);
    for (const plugin of waiting) await this.activate(plugin);
    clearTimeout(this.settling);
    this.settling = setTimeout(() => this.settled(), settleTime);
  }
  private settled() {
    clearTimeout(this.settling);
    this.settling = undefined;
    this.clearMark();
  }
  /** Ends a pause. */
  resume() {
    return this.enqueue(async () => {
      this.endPause();
      await this.activateAll(this.plugins);
    });
  }
  /** Listens before any plugin runs, so that the shortcut also works when one breaks the interface. */
  listenForRecovery() {
    window.addEventListener("keydown", (event) => {
      if (!(event.ctrlKey || event.metaKey) || !event.altKey || !event.shiftKey) return;
      // Alt changes the typed character on some systems, so the key also counts by position.
      if (event.code !== "KeyP" && event.key.toLowerCase() !== "p") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      safeStorage.set(session, pausedKey, "1");
      location.reload();
    }, { capture: true });
    // Leaving the page during a start is not a crash; a frozen page cannot run this.
    window.addEventListener("pagehide", () => { if (this.settling !== undefined) this.settled(); });
  }

  /** The problems each plugin has shown since it last started. */
  private readonly reported = new WeakMap<InstalledPlugin, Set<string>>();
  private report(plugin: InstalledPlugin, error: unknown, again = false) {
    const text = errorText(error);
    console.error(`Plugin ${plugin.info.id} failed`, error);
    // Plugin code also runs while components render, which must not change what they show.
    queueMicrotask(() => {
      // Reporting redraws the interface, which can run into the same or other problems again. Without
      // these limits the reports would follow each other endlessly and freeze the editor.
      const reported = this.reported.get(plugin) ?? new Set();
      if (!again && (reported.has(text) || reported.size >= reportLimit)) return;
      this.reported.set(plugin, reported.add(text));
      plugin.error = text;
      editor.message = t("plugins.errors.failed", { name: plugin.info.name, problem: text });
      editor.notify();
    });
  }
  private guard(plugin: InstalledPlugin): Guard {
    return <T>(action: () => T, again = false) => {
      try {
        const result = action();
        return (result instanceof Promise ? result.catch((error) => this.report(plugin, error, again)) : result) as T;
      } catch (error) {
        this.report(plugin, error, again);
        return undefined;
      }
    };
  }
  private async activate(plugin: InstalledPlugin) {
    const cleanups: (() => void)[] = [];
    this.cleanups.set(plugin, cleanups);
    this.reported.delete(plugin);
    let stopped = false;
    const guard = this.guard(plugin);
    const own = (dispose: () => void) => {
      const once = () => {
        const index = cleanups.indexOf(once);
        if (index < 0) return;
        cleanups.splice(index, 1);
        dispose();
      };
      cleanups.push(once);
      // Something registered after the plugin was stopped must not stay behind.
      if (stopped) guard(once);
      return once;
    };
    cleanups.push(() => { stopped = true; });
    try {
      readPluginHeader(plugin.stored.source);
      const run = async () => {
        const module = await this.load(plugin.stored.source, plugin.info.id);
        if (typeof module.default !== "function") throw Error(t("plugins.errors.noActivate"));
        await (module.default as (api: PluginApi) => unknown)(createApi(plugin.info, { guard, own }));
      };
      let timer: ReturnType<typeof setTimeout> | undefined;
      const limit = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(Error(t("plugins.errors.timeout"))), activationLimit);
      });
      try { await Promise.race([run(), limit]); }
      finally { clearTimeout(timer); }
      plugin.running = true;
      plugin.error = "";
    } catch (error) {
      this.deactivate(plugin);
      this.report(plugin, error);
    }
  }
  private deactivate(plugin: InstalledPlugin) {
    const guard = this.guard(plugin);
    // Newest first, as later registrations can depend on earlier ones.
    const cleanups = this.cleanups.get(plugin) ?? [];
    for (const cleanup of [...cleanups].reverse()) guard(cleanup);
    this.cleanups.delete(plugin);
    plugin.running = false;
  }

  find(id: string) {
    return this.plugins.find((plugin) => plugin.info.id === id);
  }
  /** Installs a plugin or replaces the one with the same id, then starts it unless plugins are paused. */
  install(source: string, handle?: FileSystemFileHandle) {
    return this.enqueue(async () => {
      const info = readPluginHeader(source);
      const previous = this.find(info.id);
      const stored: StoredPlugin = {
        id: info.id, source, enabled: previous?.stored.enabled ?? true,
        order: previous?.stored.order ?? Math.max(-1, ...this.plugins.map((plugin) => plugin.stored.order)) + 1,
        ...(handle ? { handle } : {}),
      };
      await this.save(stored);
      if (previous) this.deactivate(previous);
      const plugin = shallowReactive({ info, stored, running: false, error: "" });
      if (previous) this.plugins.splice(this.plugins.indexOf(previous), 1, plugin);
      else this.plugins.push(plugin);
      await this.activateAll([plugin]);
    });
  }
  private async save(stored: StoredPlugin) {
    try { await this.store.save(stored); }
    catch (error) {
      if (!stored.handle) throw error;
      // Not every browser can store file handles; the plugin itself must still be saved.
      delete stored.handle;
      await this.store.save(stored);
    }
  }
  setEnabled(plugin: InstalledPlugin, enabled: boolean) {
    return this.enqueue(async () => {
      const stored = { ...plugin.stored, enabled };
      await this.save(stored);
      plugin.stored = stored;
      if (!enabled) {
        this.deactivate(plugin);
        plugin.error = "";
      } else await this.activateAll([plugin]);
    });
  }
  /** Removes a plugin with the values it stored. */
  remove(plugin: InstalledPlugin) {
    return this.enqueue(async () => {
      await this.store.remove(plugin.info.id);
      this.deactivate(plugin);
      this.plugins.splice(this.plugins.indexOf(plugin), 1);
      const prefix = storagePrefix(plugin.info.id);
      try { for (const key of Object.keys(localStorage)) if (key.startsWith(prefix)) localStorage.removeItem(key); }
      catch { /* Nothing was stored without storage access. */ }
    });
  }
}
export const pluginHost = new PluginHost();
