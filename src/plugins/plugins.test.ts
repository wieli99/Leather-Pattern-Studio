import { readdirSync, readFileSync } from "node:fs";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { emptyDocument, type Doc } from "../model/project";
const editor = vi.hoisted(() => ({
  message: "", notify: vi.fn(), cancel: vi.fn(), subscribe: vi.fn(() => () => {}),
  selected: [] as string[], pluginTool: null as { key: string } | null,
  toolSession: null as string | null, pending: [] as unknown[], gesture: null, ready: true, canUsePluginTool: true,
  document: null as unknown, transactionQueue: Promise.resolve(), settled: async () => {},
  revision: 0, projectEpoch: 0, name: "", setMode: vi.fn(), fit: vi.fn(),
  commit: vi.fn(async (_: unknown) => true), activatePluginTool: vi.fn(), refreshPluginTool: vi.fn(),
}));
const started = vi.hoisted(() => ({ promise: Promise.resolve() }));
vi.mock("../editor/instance", () => ({ editor, get editorStarted() { return started.promise; } }));
import { t } from "../i18n";
vi.stubGlobal("__APP_VERSION__", "0.0.0");
import type { PluginApi, PreviewTool } from "./api";
import { editProject } from "./edits";
import { readPluginHeader } from "./header";
import { runImporter } from "./files";
import { PluginHost } from "./host";
import { arranged, arrangements, findPluginTool, pluginImporters, pluginPanels, pluginTools, tidyDividers } from "./registry";
import { matchesShortcut, parseShortcut } from "./shortcut";
import type { PluginStore, StoredPlugin } from "./store";
import { activatePluginTool, setSetting, settingValues } from "./tools";

const source = (id: string, lines = "") => `/**\n * @plugin ${id}\n * @name Plugin ${id}\n * @version 1.2.0\n * @api 1\n${lines} */\n`;
function memoryStore(initial: StoredPlugin[] = []) {
  const saved = new Map(initial.map((plugin) => [plugin.id, plugin]));
  const store: PluginStore = {
    list: async () => [...saved.values()].sort((a, b) => a.order - b.order),
    save: async (plugin) => { saved.set(plugin.id, plugin); },
    remove: async (id) => { saved.delete(id); },
  };
  return { store, saved };
}
/** A host whose plugin files are replaced by the given functions. */
function host(activate: Record<string, (api: PluginApi) => unknown>, initial: StoredPlugin[] = []) {
  const { store, saved } = memoryStore(initial);
  return { saved, host: new PluginHost(store, async (_, id) => ({ default: activate[id] })) };
}
const hosts: PluginHost[] = [];
async function stopAll() {
  for (const running of hosts.splice(0)) for (const plugin of [...running.plugins]) await running.remove(plugin);
}
beforeEach(() => { editor.document = emptyDocument(); vi.spyOn(console, "error").mockImplementation(() => {}); });
afterEach(async () => { await stopAll(); editor.toolSession = null; vi.clearAllMocks(); });

test("the header describes a plugin without running it", () => {
  expect(readPluginHeader(source("card-slots", " * @author Ada\n * @description Adds slots.\n") + "throw 1")).toEqual({
    id: "card-slots", name: "Plugin card-slots", version: "1.2.0", author: "Ada", description: "Adds slots.",
  });
  expect(readPluginHeader("/* @license MIT */\n" + source("later")).id).toBe("later");
});
test("incomplete, invalid and incompatible headers are refused", () => {
  expect(() => readPluginHeader("export default () => {}")).toThrow("@plugin");
  expect(() => readPluginHeader(source("Bad_Id"))).toThrow(t("plugins.errors.id"));
  expect(() => readPluginHeader(source("a").replace(" * @version 1.2.0\n", ""))).toThrow("@version");
  expect(() => readPluginHeader(source("a").replace("@api 1", "@api 2"))).toThrow(t("plugins.errors.apiVersion", { version: 2, supported: 1 }));
});
test("every example plugin has a valid header", () => {
  const files = readdirSync("examples/plugins");
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) expect(`${readPluginHeader(readFileSync(`examples/plugins/${file}`, "utf8")).id}.js`).toBe(file);
});

test("shortcuts accept letters, digits and function keys but not reserved combinations", () => {
  expect(parseShortcut("shift+ctrl+k")).toEqual({ ctrl: true, shift: true, key: "K" });
  expect(parseShortcut("F2")).toEqual({ ctrl: false, shift: false, key: "F2" });
  for (const text of ["", "Ctrl+S", "Alt+K", "Enter", "Shift+Shift+K", "Ctrl"]) expect(parseShortcut(text), text).toBeNull();
  const press = { ctrlKey: false, metaKey: true, shiftKey: false, altKey: false, key: "k", code: "KeyK" };
  expect(matchesShortcut(parseShortcut("Ctrl+K")!, press)).toBe(true);
  expect(matchesShortcut(parseShortcut("K")!, press)).toBe(false);
  expect(matchesShortcut(parseShortcut("Shift+3")!, { ...press, metaKey: false, shiftKey: true, key: "#", code: "Digit3" })).toBe(true);
});

test("arranging keeps only existing ids and survives a failing plugin", () => {
  const guard = <T>(action: () => T) => { try { return action(); } catch { return undefined; } };
  expect(arranged("rail", ["a", "b", "c"])).toEqual(["a", "b", "c"]);
  arrangements.push(
    { area: "rail", guard, arrange: (ids) => ["c", "missing", "c", ...ids.filter((id) => id !== "b")] },
    { area: "rail", guard, arrange: () => { throw Error("broken"); } },
    { area: "rail", guard, arrange: () => undefined as never },
    { area: "sidebar", guard, arrange: () => [] },
  );
  expect(arranged("rail", ["a", "b", "c"])).toEqual(["c", "a"]);
  arrangements.splice(0);
  expect(tidyDividers(["divider:a", "x", "divider:b", "divider:c", "y", "divider:d"])).toEqual(["x", "divider:b", "y"]);
});

test("turning a plugin off undoes everything it registered, newest first", async () => {
  const order: string[] = [];
  const { host: h } = host({ all: (api) => {
    api.onDeactivate(() => order.push("first"));
    api.tools.add({ id: "run", name: "Run", run() {} });
    api.panels.add({ id: "panel", title: "Panel", render() {} });
    api.ui.arrange("rail", (ids) => ids);
    api.ui.text({ "tools.rectangle": "Panel" });
    api.onDeactivate(() => order.push("last"));
  } });
  hosts.push(h);
  await h.start();
  await h.install(source("all"));
  expect(findPluginTool("all/run")).toBeTruthy();
  expect([pluginPanels.length, arrangements.length, t("tools.rectangle")]).toEqual([1, 1, "Panel"]);
  await h.setEnabled(h.plugins[0], false);
  expect([pluginTools.length, pluginPanels.length, arrangements.length, t("tools.rectangle")]).toEqual([0, 0, 0, "Rectangle"]);
  expect(order).toEqual(["last", "first"]);
  expect(h.plugins[0].stored.enabled).toBe(false);
});
test("a plugin that fails to start leaves nothing behind and does not stop others", async () => {
  const { host: h } = host({
    bad: (api) => { api.tools.add({ id: "run", name: "Run", run() {} }); throw Error("broken"); },
    good: (api) => { api.tools.add({ id: "run", name: "Run", run() {} }); },
  }, ["bad", "good"].map((id, order) => ({ id, source: source(id), enabled: true, order })));
  hosts.push(h);
  await h.start();
  expect(pluginTools.map((entry) => entry.key)).toEqual(["good/run"]);
  expect(h.plugins.map((plugin) => [plugin.running, plugin.error])).toEqual([[false, "broken"], [true, ""]]);
  expect(editor.message).toBe(t("plugins.errors.failed", { name: "Plugin bad", problem: "broken" }));
});
test("reinstalling replaces the plugin, keeps its place and does not enable it", async () => {
  const activated = vi.fn();
  const { host: h, saved } = host({ a: activated, b() {} });
  hosts.push(h);
  await h.start();
  await h.install(source("a"));
  await h.install(source("b"));
  await h.setEnabled(h.plugins[0], false);
  await h.install(source("a").replace("1.2.0", "2.0.0"));
  expect(h.plugins.map((plugin) => [plugin.info.id, plugin.info.version, plugin.running])).toEqual([["a", "2.0.0", false], ["b", "1.2.0", true]]);
  expect(saved.get("a")).toMatchObject({ order: 0, enabled: false });
  expect(activated).toHaveBeenCalledTimes(1);
});
test("registrations made after a plugin stopped are undone at once", async () => {
  let late!: PluginApi;
  const { host: h } = host({ late: (api) => { late = api; } });
  hosts.push(h);
  await h.start();
  await h.install(source("late"));
  await h.setEnabled(h.plugins[0], false);
  late.tools.add({ id: "run", name: "Run", run() {} });
  expect(pluginTools).toHaveLength(0);
});
test("invalid registrations explain the mistake", async () => {
  const attempts: [string, (api: PluginApi) => unknown][] = [
    ['needs "name"', (api) => api.tools.add({ id: "x", run() {} } as never)],
    ['needs "run"', (api) => api.tools.add({ id: "x", name: "X" } as never)],
    ["not available", (api) => api.tools.add({ id: "x", name: "X", run() {}, shortcut: "Ctrl+Z" })],
    ["outside min and max", (api) => api.tools.add({ id: "x", name: "X", preview() {}, settings: { n: { type: "number", label: "N", value: 0, min: 1 } } })],
    ["whole numbers", (api) => api.tools.add({ id: "x", name: "X", preview() {}, settings: { n: { type: "number", integer: true, label: "N", value: 1.5 } } })],
    ["Unknown area", (api) => api.ui.arrange("footer" as never, (ids) => ids)],
    ["Unknown interface text", (api) => api.ui.text({ "tools.nothing": "x" })],
    ["leading dot", (api) => api.files.addExporter({ id: "x", name: "X", extension: ".csv", export: () => "" })],
  ];
  for (const [message, activate] of attempts) {
    const { host: h } = host({ wrong: activate });
    await h.start();
    await h.install(source("wrong"));
    expect(h.plugins[0].error, message).toContain(message);
  }
  expect(pluginTools).toHaveLength(0);
});

test("preview tools receive their settings and a fresh copy each time", async () => {
  const tool: PreviewTool = {
    id: "x", name: "X",
    settings: { count: { type: "number", integer: true, label: "Count", value: 2, min: 1 }, on: { type: "toggle", label: "On", value: true } },
    preview: vi.fn((draft: Doc) => { draft.shapes.push({ id: "new" } as never); }),
  };
  const { host: h } = host({ a: (api) => { api.tools.add(tool); } });
  hosts.push(h);
  await h.start();
  await h.install(source("a"));
  activatePluginTool("a/x");
  const [key, compute] = editor.activatePluginTool.mock.calls[0] as [string, (doc: Doc) => Doc];
  expect(key).toBe("a/x");
  const original = emptyDocument();
  expect(compute(original).shapes).toHaveLength(1);
  setSetting(findPluginTool(key)!, "count", 5);
  expect(compute(original).shapes).toHaveLength(1);
  expect(original.shapes).toHaveLength(0);
  expect(tool.preview).toHaveBeenLastCalledWith(expect.anything(), { count: 5, on: true });
  setSetting(findPluginTool(key)!, "count", NaN);
  expect(() => compute(original)).toThrow(t("field.invalid"));
  expect(tool.preview).toHaveBeenCalledTimes(2);
  expect(settingValues(findPluginTool(key)!).on).toBe(true);
});
test("edits commit a changed copy and are refused while a tool is open", async () => {
  await editProject((draft) => draft.shapes.push({ id: "a" } as never));
  expect((editor.commit.mock.calls[0][0] as Doc).shapes).toHaveLength(1);
  expect((editor.document as Doc).shapes).toHaveLength(0);
  await expect(editProject(async () => {})).rejects.toThrow("immediately");
  await expect(editProject((draft) => { draft.shapes.push({ id: "a" } as never, { id: "a" } as never); })).rejects.toThrow('id "a"');
  editor.toolSession = "offset";
  await expect(editProject(() => {})).rejects.toThrow(t("plugins.errors.toolOpen"));
  expect(editor.commit).toHaveBeenCalledTimes(1);
});
test("edits started together build on each other", async () => {
  editor.commit.mockImplementation(async (doc) => { await Promise.resolve(); editor.document = doc; return true; });
  const add = (id: string) => editProject((draft) => { draft.shapes.push({ id } as never); });
  const failing = editProject(() => { throw Error("broken"); });
  await Promise.all([add("a"), expect(failing).rejects.toThrow("broken"), add("b")]);
  expect((editor.document as Doc).shapes.map((shape) => shape.id)).toEqual(["a", "b"]);
  editor.commit.mockImplementation(async () => true);
});
test("an import is refused when finishing an open field edit changes the project", async () => {
  vi.stubGlobal("document", { createElement: () => {
    const input = { files: [{}], onchange: () => {}, click: () => input.onchange() };
    return input;
  } });
  let open = false;
  editor.settled = async () => { if (open) { open = false; editor.revision++; } };
  const { host: h } = host({ a: (api) => {
    api.files.addImporter({ id: "x", name: "X", extensions: ["x"], import: async (_, draft) => { draft.shapes.push({ id: "a" } as never); open = true; } });
  } });
  hosts.push(h);
  await h.start();
  await h.install(source("a"));
  await runImporter(pluginImporters[0]);
  expect(editor.commit).not.toHaveBeenCalled();
  expect(h.plugins[0].error).toBe(t("errors.importChanged"));
  editor.settled = async () => {};
  vi.unstubAllGlobals();
  vi.stubGlobal("__APP_VERSION__", "0.0.0");
});
test("problems found while drawing cannot redraw the interface endlessly", async () => {
  const { host: h } = host({ a: (api) => {
    let n = 0;
    api.ui.arrange("rail", () => { throw Error("A"); });
    api.ui.arrange("rail", () => { throw Error("B"); });
    api.ui.arrange("header", () => { throw Error(`Problem ${n++}`); });
  } });
  hosts.push(h);
  await h.start();
  let draws = 0;
  // The interface draws again after every notification; the cap only keeps a regression from hanging the test.
  editor.notify.mockImplementation(() => { if (++draws < 500) { arranged("rail", ["a"]); arranged("header", ["a"]); } });
  await h.install(source("a"));
  arranged("rail", ["a"]);
  arranged("header", ["a"]);
  await new Promise((resolve) => setTimeout(resolve, 20));
  expect(draws).toBeGreaterThan(1);
  expect(draws).toBeLessThanOrEqual(20);
  editor.notify.mockReset();
});
test("plugins start only once the editor is ready, and not when it failed", async () => {
  const activated = vi.fn();
  const stored = () => [{ id: "a", source: source("a"), enabled: true, order: 0 }];
  let ready = () => {};
  started.promise = new Promise((resolve) => { ready = resolve; });
  editor.ready = false;
  const { host: h } = host({ a: activated }, stored());
  hosts.push(h);
  const start = h.start();
  await new Promise((resolve) => setTimeout(resolve, 10));
  expect(activated).not.toHaveBeenCalled();
  editor.ready = true;
  ready();
  await start;
  expect(activated).toHaveBeenCalledTimes(1);
  editor.ready = false;
  const { host: failed } = host({ a: activated }, stored());
  hosts.push(failed);
  await failed.start();
  expect(activated).toHaveBeenCalledTimes(1);
  editor.ready = true;
  started.promise = Promise.resolve();
});

/** Storage, tab session and Web Locks shared by the given tabs. */
function tabs() {
  const area = (): Storage => {
    const data: Record<string, string> = {};
    const methods = { getItem: (key: string) => data[key] ?? null, setItem: (key: string, value: string) => { data[key] = value; }, removeItem: (key: string) => { delete data[key]; } };
    return new Proxy(data, { get: (_, key) => methods[key as keyof typeof methods] }) as unknown as Storage;
  };
  const held = new Set<string>(), shared = area();
  vi.stubGlobal("localStorage", shared);
  vi.stubGlobal("navigator", { locks: {
    request: async (name: string, run: () => Promise<void>) => { held.add(name); await run(); held.delete(name); },
    query: async () => ({ held: [...held].map((name) => ({ name })) }),
  } });
  return { held, shared, open: () => { const session = area(); const use = () => vi.stubGlobal("sessionStorage", session); use(); return { session, use }; } };
}
test("only a start that nobody will finish counts as a crash", async () => {
  const browser = tabs(), stored = [{ id: "a", source: source("a"), enabled: true, order: 0 }];
  const open = async () => { const { host: h } = host({ a() {} }, stored); hosts.push(h); await h.start(); return h.paused.value; };
  const first = browser.open();
  expect(await open()).toBeNull();
  expect(Object.keys(browser.shared)).toHaveLength(1);
  // Another tab opened meanwhile leaves the first one alone.
  browser.open();
  expect(await open()).toBeNull();
  // Reloading the first tab during its start means it froze.
  first.use();
  expect(await open()).toBe("crash");
  // So does a page that is gone.
  browser.held.clear();
  browser.open();
  expect(await open()).toBe("crash");
  // The pause lasts until the user ends it.
  browser.open();
  expect(await open()).toBe("crash");
  await hosts.at(-1)!.resume();
  expect(hosts.at(-1)!.paused.value).toBeNull();
  vi.unstubAllGlobals();
  vi.stubGlobal("__APP_VERSION__", "0.0.0");
});
test("turning off every plugin ends a requested pause for good", async () => {
  const { session } = tabs().open();
  session.setItem("leather-plugins-paused", "1");
  const { host: h } = host({ a() {} }, [{ id: "a", source: source("a"), enabled: false, order: 0 }]);
  hosts.push(h);
  await h.start();
  expect([h.paused.value, session.getItem("leather-plugins-paused")]).toEqual([null, null]);
  vi.unstubAllGlobals();
  vi.stubGlobal("__APP_VERSION__", "0.0.0");
});
test("interface text that cannot be shown is refused at once", async () => {
  const { overrideText } = await import("../i18n/overrides");
  for (const text of ["Pieces @ 1:1", "a {b", "@:tools.circle"]) expect(() => overrideText({ "tools.circle": text }), text).toThrow("literals");
  const undo = overrideText({ "tools.circle": "Disc {'@'} 1:1" });
  expect(t("tools.circle")).toBe("Disc @ 1:1");
  undo();
  expect(t("tools.circle")).toBe("Circle");
});
test("reworded interface text layers and restores in any order, in one language or all", async () => {
  const { overrideText } = await import("../i18n/overrides");
  const first = overrideText({ "tools.circle": "Disc" });
  const second = overrideText({ "tools.circle": "Round" }, "en");
  expect(t("tools.circle")).toBe("Round");
  expect(t("tools.circle", {}, { locale: "de" })).toBe("Disc");
  first();
  expect(t("tools.circle")).toBe("Round");
  second();
  second();
  expect([t("tools.circle"), t("tools.circle", {}, { locale: "de" })]).toEqual(["Circle", "Kreis"]);
});
