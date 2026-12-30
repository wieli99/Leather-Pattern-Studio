import { readFileSync } from "node:fs";
import { test, expect, type Page } from "@playwright/test";
import { manualScreenshot } from "./manual-capture";

const example = (name: string) => readFileSync(`examples/plugins/${name}.js`, "utf8");
const plugin = (id: string, body: string, version = "1.0.0") =>
  `/**\n * @plugin ${id}\n * @name ${id}\n * @version ${version}\n * @api 1\n */\nexport default function activate(api) {\n${body}\n}\n`;
const manager = (page: Page) => page.getByRole("dialog", { name: "Plugins" });
const objects = (page: Page) => page.locator(".objects .object-select");

async function start(page: Page) {
  // Playwright cannot drive the native pickers; the file input fallback runs the same code after them.
  await page.addInitScript(() => { delete (window as any).showOpenFilePicker; delete (window as any).showSaveFilePicker; });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Save", exact: true })).toBeEnabled();
}
async function openManager(page: Page) {
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page.getByRole("button", { name: "Manage…" }).click();
  await expect(manager(page)).toBeVisible();
}
async function choose(page: Page, button: string, source: string, name = "plugin.js") {
  const chooser = page.waitForEvent("filechooser");
  await manager(page).getByRole("button", { name: button }).click();
  await (await chooser).setFiles({ name, mimeType: "text/javascript", buffer: Buffer.from(source) });
}
async function install(page: Page, source: string) {
  await openManager(page);
  await choose(page, "Install plugin…", source);
  await manager(page).getByRole("button", { name: "Install", exact: true }).click();
  await expect(manager(page).getByRole("button", { name: "Install plugin…" })).toBeEnabled();
  await manager(page).getByRole("button", { name: "Close" }).click();
  await expect(manager(page)).toBeHidden();
}

test("the manual shows installed plugins and a plugin tool", { tag: "@manual" }, async ({ page }) => {
  await start(page);
  for (const name of ["card-slots", "leather-calculator", "cut-list"]) await install(page, example(name));
  await openManager(page);
  await expect(manager(page).getByRole("listitem")).toHaveCount(3);
  await manualScreenshot(manager(page), "plugin-manager.png");
  await manager(page).getByRole("button", { name: "Close" }).click();
  await page.keyboard.press("Escape");
  await page.getByRole("navigation", { name: "Drawing tools" }).getByRole("button", { name: "Card slots" }).click();
  await expect(page.getByRole("region", { name: "Card slots settings" }).getByRole("button", { name: "Apply" })).toBeEnabled();
  await manualScreenshot(page, "plugin-tool.png");
});

test("installing asks first, and a plugin tool previews, applies and undoes in one step", async ({ page }) => {
  await start(page);
  await expect(page.locator(".header-plugins")).toHaveCount(0);
  await openManager(page);
  await choose(page, "Install plugin…", example("card-slots"));
  await expect(manager(page)).toContainText("full access to the editor and your projects");
  await expect(page.getByRole("button", { name: /^Card slots/ })).toHaveCount(0);
  await manager(page).getByRole("button", { name: "Install", exact: true }).click();
  await expect(manager(page).getByRole("checkbox", { name: "Card slots" })).toBeChecked();
  await manager(page).getByRole("button", { name: "Close" }).click();

  await page.getByRole("navigation", { name: "Drawing tools" }).getByRole("button", { name: "Card slots" }).click();
  const panel = page.getByRole("region", { name: "Card slots settings" });
  const pockets = panel.getByLabel("Pockets");
  await expect(panel.getByRole("button", { name: "Apply" })).toBeEnabled();
  await expect(objects(page)).toHaveCount(0);

  // Typing, arrow keys and Alt+scroll respect the plugin's bounds and whole numbers.
  await pockets.fill("12");
  await pockets.press("ArrowUp");
  await expect(pockets).toHaveValue("12");
  await pockets.fill("2.5");
  await expect(panel.getByRole("alert")).toHaveText("Enter a valid value.");
  await expect(panel.getByRole("button", { name: "Apply" })).toBeDisabled();
  await pockets.fill("2");
  await pockets.press("ArrowDown");
  await pockets.press("ArrowDown");
  await expect(pockets).toHaveValue("1");
  await pockets.hover();
  await page.keyboard.down("Alt");
  await page.mouse.wheel(0, -100);
  await expect(pockets).toHaveValue("2");
  await page.keyboard.down("Shift");
  await page.mouse.wheel(0, -100);
  await expect(pockets).toHaveValue("7");
  await page.keyboard.up("Shift");
  await page.keyboard.up("Alt");
  await pockets.fill("4");

  await panel.getByLabel("Visible edge (mm)").fill("60");
  await expect(panel.getByRole("alert")).toHaveText("The visible edge must be smaller than the height.");
  await panel.getByLabel("Visible edge (mm)").fill("12");
  await expect(panel.getByRole("alert")).toHaveCount(0);
  await panel.getByRole("button", { name: "Apply" }).click();
  await expect(panel).toHaveCount(0);
  await expect(objects(page)).toHaveCount(4);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(objects(page)).toHaveCount(0);

  // The shortcut works on the canvas, and Escape discards the preview.
  await page.getByLabel("Pattern drawing canvas").focus();
  await page.keyboard.press("Shift+C");
  await expect(panel).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(objects(page)).toHaveCount(0);
});

test("plugin tools appear in tool search and stay favorites across reloads", async ({ page }) => {
  await start(page);
  await install(page, example("card-slots"));
  await page.getByRole("button", { name: "Search tools" }).click();
  await page.keyboard.type("wallet");
  await expect(page.locator(".search-row")).toHaveCount(1);
  await page.locator(".search-options").click();
  await expect(page.getByRole("menuitem")).toHaveCount(1);
  await page.getByRole("menuitem").click();
  const favorite = page.locator('[data-favorite="card-slots/slots"]');
  await expect(favorite).toBeVisible();
  await page.reload();
  await expect(favorite).toBeVisible();
});

test("a sidebar panel follows the project, keeps its values and leaves with the plugin", async ({ page }) => {
  await start(page);
  await install(page, example("leather-calculator"));
  const panel = page.getByRole("region", { name: "Leather needed" });
  await expect(panel).toContainText("0 pieces");
  await page.getByRole("button", { name: "Rectangle (R)", exact: true }).click();
  const canvas = page.getByLabel("Pattern drawing canvas");
  await canvas.click({ position: { x: 150, y: 180 } });
  await canvas.click({ position: { x: 350, y: 300 } });
  await expect(panel).toContainText("1 pieces");
  await panel.getByLabel("Price per dm²").fill("2");
  await page.reload();
  await expect(panel.getByLabel("Price per dm²")).toHaveValue("2");
  await openManager(page);
  await manager(page).getByRole("checkbox").uncheck();
  await expect(panel).toHaveCount(0);
});

test("a plugin rearranges the interface, and turning it off restores everything", async ({ page }) => {
  await start(page);
  const rail = page.getByRole("navigation", { name: "Drawing tools" });
  const before = await rail.innerHTML();
  const accent = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim());
  const color = await accent();
  await install(page, example("focused-workspace"));
  await expect(rail.getByRole("button", { name: "Panel (R)" })).toBeVisible();
  await expect(rail.getByRole("button", { name: /Shapes/ })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Pieces" })).toBeVisible();
  expect(await accent()).toBe("#7fc8a9");
  await openManager(page);
  await manager(page).getByRole("checkbox").uncheck();
  await expect(rail.getByRole("button", { name: /Shapes/ })).toBeVisible();
  // Reka numbers its menus as they are created.
  const plain = (html: string) => html.replace(/ (id|aria-controls)="[^"]*"/g, "");
  expect(plain(await rail.innerHTML())).toBe(plain(before));
  expect(await accent()).toBe(color);
});

test("plugin formats import in one undo step and export the project", async ({ page }) => {
  await start(page);
  await install(page, example("cut-list"));
  const menu = page.getByRole("button", { name: "Plugins", exact: true });
  const pick = async (name: string, content: string) => {
    await menu.click();
    const chooser = page.waitForEvent("filechooser");
    await page.getByRole("menuitem", { name: "Import Cut list (CSV)…" }).click();
    await (await chooser).setFiles({ name, mimeType: "text/csv", buffer: Buffer.from(content) });
  };
  await pick("bad.csv", "nonsense");
  await expect(page.locator(".status-message")).toContainText("The first line must be");
  const csv = 'name,width,height\n"Front ""A""",100.00,80.00\n"Pocket",90.00,50.00\n';
  await pick("list.csv", csv);
  await expect(objects(page)).toHaveCount(2);
  await menu.click();
  const download = page.waitForEvent("download");
  await page.getByRole("menuitem", { name: "Export Cut list (CSV)…" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("Untitled.csv");
  expect(readFileSync((await file.path())!, "utf8").split("\n").sort()).toEqual(csv.split("\n").sort());
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(objects(page)).toHaveCount(0);
});

test("a failing plugin shows its error, and reloading a fixed file recovers it", async ({ page }) => {
  await start(page);
  await install(page, plugin("wobbly", 'throw Error("Not today");'));
  await expect(page.locator(".status-message")).toContainText("Plugin wobbly: Not today");
  await openManager(page);
  await expect(manager(page).getByRole("listitem")).toContainText("Not today");
  await choose(page, "Reload wobbly from its file", plugin("other", ""));
  await expect(manager(page).getByRole("alert")).toContainText("different plugin");
  await choose(page, "Reload wobbly from its file", plugin("wobbly", 'api.ui.message("Fixed");', "1.0.1"));
  await expect(manager(page).getByRole("listitem")).toContainText("Version 1.0.1");
  await expect(manager(page).getByRole("listitem")).not.toContainText("Not today");
  await manager(page).getByRole("button", { name: "Remove wobbly" }).click();
  await manager(page).getByRole("button", { name: "Remove", exact: true }).click();
  await expect(manager(page)).toContainText("No plugins installed.");
});

test("files that are not plugins are refused before anything runs", async ({ page }) => {
  await start(page);
  await openManager(page);
  await choose(page, "Install plugin…", "globalThis.__ran = true; export default () => {};");
  await expect(manager(page).getByRole("alert")).toContainText("no comment with a @plugin line");
  expect(await page.evaluate(() => (globalThis as any).__ran)).toBeUndefined();
});

test("the recovery shortcut reloads without plugins until they are started again", async ({ page }) => {
  await start(page);
  await install(page, plugin("cover", 'api.ui.style("main { visibility: hidden; }"); addEventListener("keydown", (e) => e.stopImmediatePropagation(), true);'));
  await expect(page.locator("main > header")).toBeHidden();
  await page.keyboard.press("Control+Alt+Shift+KeyP");
  await expect(page.getByText("Plugins are paused until you start them")).toBeVisible();
  await expect(page.locator("main > header")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Start plugins" })).toBeVisible();
  await page.getByRole("button", { name: "Start plugins" }).click();
  await expect(page.locator("main > header")).toBeHidden();
});

test("plugins stay paused after a start that never finished", async ({ page }) => {
  await start(page);
  await install(page, plugin("frozen", 'globalThis.__started = (globalThis.__started ?? 0) + 1;'));
  // A frozen page is closed without running its cleanup, so the mark of the unfinished start remains.
  await page.goto("about:blank");
  await page.addInitScript(() => {
    if (location.protocol === "http:" && !sessionStorage.getItem("marked")) {
      sessionStorage.setItem("marked", "1");
      localStorage.setItem("leather-plugins-starting:closed", String(Date.now() + 60_000));
    }
  });
  await page.goto("/");
  await expect(page.getByText("did not finish starting them last time")).toBeVisible();
  await page.reload();
  await expect(page.getByText("did not finish starting them last time")).toBeVisible();
  expect(await page.evaluate(() => (globalThis as any).__started)).toBeUndefined();
  await page.getByRole("button", { name: "Start plugins" }).click();
  await expect.poll(() => page.evaluate(() => (globalThis as any).__started)).toBe(1);
  await expect(page.getByText("did not finish starting them last time")).toHaveCount(0);
});

test("a second tab opened during the start of plugins runs them too", async ({ page, context }) => {
  await start(page);
  await install(page, plugin("steady", 'api.panels.add({ id: "p", title: "Steady", render() {} });'));
  // The first tab keeps its mark for two more seconds.
  await page.reload();
  await expect(page.getByRole("region", { name: "Steady" })).toBeVisible();
  const second = await context.newPage();
  await second.goto("/");
  await expect(second.getByRole("region", { name: "Steady" })).toBeVisible();
  await expect(second.getByText("did not finish starting them last time")).toHaveCount(0);
});

test("a plugin can edit the project at startup and replace its own panel", async ({ page }) => {
  await start(page);
  await install(page, plugin("eager", `
    const add = (n) => api.project.edit((draft) => { draft.shapes.push(api.shapes.rectangle(n * 20, 0, 10, 10)); });
    const panel = (title) => api.panels.add({ id: "p", title, render(element) { element.append(title + " content"); return () => { globalThis.__cleared = title; }; } });
    let dispose = panel("Old");
    setTimeout(() => { dispose(); dispose = panel("New"); }, 300);
    return Promise.all([add(0), add(1)]);`));
  await expect(objects(page)).toHaveCount(2);
  await expect(page.getByRole("region", { name: "New" })).toContainText("New content");
  await expect(page.getByRole("region", { name: "New" })).not.toContainText("Old");
  expect(await page.evaluate(() => (globalThis as any).__cleared)).toBe("Old");
  await page.reload();
  await expect(page.getByRole("region", { name: "New" })).toBeVisible();
  await expect(page.locator(".status-message")).not.toContainText("eager");
});

test("callbacks failing in turn while drawing leave the editor usable", async ({ page }) => {
  await start(page);
  await install(page, plugin("noisy", ["A", "B"].map((id) =>
    `api.tools.add({ id: "${id}", name: "${id}", rail: true, run() {}, available() { throw Error("${id} " + Math.random()); } });`).join("\n")));
  await expect(page.locator(".status-message")).toContainText("Plugin noisy");
  await page.getByRole("button", { name: "Rectangle (R)", exact: true }).click();
  await expect(page.getByRole("button", { name: "Rectangle (R)", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("right-clicking another object keeps the selection of an open plugin tool", async ({ page }) => {
  await start(page);
  await install(page, example("card-slots"));
  await install(page, plugin("two", 'return api.project.edit((d) => { d.shapes.push(api.shapes.rectangle(0, 0, 10, 10, { name: "First" }), api.shapes.rectangle(50, 0, 10, 10, { name: "Second" })); });'));
  const row = (name: string) => objects(page).filter({ hasText: name });
  await row("First").click();
  await page.getByRole("navigation", { name: "Drawing tools" }).getByRole("button", { name: "Card slots" }).click();
  await expect(page.getByRole("region", { name: "Card slots settings" })).toBeVisible();
  await row("Second").click({ button: "right" });
  await expect(page.getByRole("menuitem").first()).toBeVisible();
  await expect(page.locator(".objects .object-select.selected")).toHaveText(/First/);
});

test.describe("desktop", () => {
  // The desktop app has no service worker; in WebKit it would also bypass the mocked server.
  test.use({ serviceWorkers: "block" });
  test("plugins run and load data under the desktop content security policy", async ({ page }) => {
    const { app } = JSON.parse(readFileSync("src-tauri/tauri.conf.json", "utf8"));
    await page.route("**/*", async (route) => {
      if (!route.request().isNavigationRequest()) return route.continue();
      const response = await route.fetch();
      await route.fulfill({ response, headers: { ...response.headers(), "content-security-policy": app.security.csp } });
    });
    await page.route("https://prices.example/**", (route) => route.fulfill({ body: "42", headers: { "access-control-allow-origin": "*" } }));
    await start(page);
    await install(page, example("focused-workspace"));
    await expect(page.getByRole("region", { name: "Pieces" })).toBeVisible();
    await install(page, plugin("online", 'return fetch("https://prices.example/list").then((r) => r.text()).then((text) => api.ui.message("Price " + text));'));
    await expect(page.locator(".status-message")).toContainText("Price 42");
  });
});

test("the plugin manager fits a phone", async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await start(page);
  await install(page, example("cut-list"));
  await page.getByRole("button", { name: "More actions" }).click();
  await expect(page.getByRole("menuitem", { name: "Export Cut list (CSV)…" })).toBeVisible();
  await page.keyboard.press("Escape");
  await openManager(page);
  const box = (await manager(page).boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(390);
  await page.screenshot({ path: info.outputPath("plugin-manager-phone.png") });
});
