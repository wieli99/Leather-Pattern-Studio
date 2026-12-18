import { test, expect } from "@playwright/test";

test("the interface language is chosen in Settings and remembered", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Rectangle (R)", exact: true })).toBeEnabled();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByText("Settings", { exact: true }).click();
  const language = page.getByLabel("Language", { exact: true });
  await expect(language).toHaveValue("auto");
  await expect(language.locator("option")).toHaveText(["System (English)", "English", "Deutsch", "Français", "Español", "Italiano"]);
  await language.selectOption("en");
  expect(await page.evaluate(() => localStorage.getItem("leather-language"))).toBe("en");
  await page.reload();
  await expect(page.getByRole("button", { name: "Rectangle (R)", exact: true })).toBeEnabled();
  await page.getByText("Settings", { exact: true }).click();
  await expect(page.getByLabel("Language", { exact: true })).toHaveValue("en");
  await page.getByLabel("Language", { exact: true }).selectOption("de");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.getByRole("button", { name: "Neu", exact: true })).toBeVisible();
  // Styles must not depend on interface text.
  await expect(page.getByRole("link", { name: "Hilfe", exact: true })).toHaveCSS("text-decoration-line", "none");
  await expect(page.getByLabel("Sprache", { exact: true })).toHaveValue("de");
  await page.reload();
  await expect(page.getByRole("button", { name: "Öffnen", exact: true })).toBeVisible();
  await page.getByText("Einstellungen", { exact: true }).click();
  await page.getByLabel("Sprache", { exact: true }).selectOption("auto");
  expect(await page.evaluate(() => localStorage.getItem("leather-language"))).toBeNull();
  await expect(page.getByRole("button", { name: "New", exact: true })).toBeVisible();
  await expect(page).toHaveTitle(/Leather Pattern Studio/);
});

test("the system language picks German when the browser prefers it", async ({ browser }) => {
  const context = await browser.newContext({ locale: "de-AT" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await page.getByText("Einstellungen", { exact: true }).click();
  await expect(page.getByLabel("Sprache", { exact: true }).locator("option").first()).toHaveText("System (Deutsch)");
  await context.close();
});

test("the system language picks French when the browser prefers it", async ({ browser }) => {
  const context = await browser.newContext({ locale: "fr-CH" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("button", { name: "Ouvrir", exact: true })).toBeVisible();
  // The editor is created in the chosen language, not switched to it afterwards.
  await expect(page.getByLabel("Nom du fichier du projet", { exact: true })).toHaveValue("Sans titre");
  await page.getByText("Paramètres", { exact: true }).click();
  await expect(page.getByLabel("Langue", { exact: true }).locator("option").first()).toHaveText("Système (Français)");
  await context.close();
});

test("the system language picks Spanish when the browser prefers it", async ({ browser }) => {
  const context = await browser.newContext({ locale: "es-MX" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("button", { name: "Abrir", exact: true })).toBeVisible();
  await expect(page.getByLabel("Nombre de archivo del proyecto", { exact: true })).toHaveValue("Sin título");
  await page.getByText("Ajustes", { exact: true }).click();
  await expect(page.getByLabel("Idioma", { exact: true }).locator("option").first()).toHaveText("Sistema (Español)");
  await context.close();
});

test("the system language picks Italian when the browser prefers it", async ({ browser }) => {
  const context = await browser.newContext({ locale: "it-CH" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "it");
  await expect(page.getByRole("button", { name: "Apri", exact: true })).toBeVisible();
  await expect(page.getByLabel("Nome file del progetto", { exact: true })).toHaveValue("Senza titolo");
  await page.getByText("Impostazioni", { exact: true }).click();
  await expect(page.getByLabel("Lingua", { exact: true }).locator("option").first()).toHaveText("Sistema (Italiano)");
  await context.close();
});
