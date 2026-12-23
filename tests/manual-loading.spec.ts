import { test, expect } from "@playwright/test";

test("manual loads directly in standards mode without module errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("/manual/index.html");
  await expect(
    page.getByRole("heading", { name: "User manual", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.compatMode)).toBe("CSS1Compat");
  expect(errors).toEqual([]);
});

test("manual opens after visiting the editor with JavaScript module responses", async ({ page }) => {
  const errors: string[] = [];
  const modules: string[] = [];
  page.on("console", message => {
    if (message.type() === "error" && message.text().includes("file:///")) errors.push(message.text());
  });
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    if (!/markdown[-_]it.*\.js/.test(response.url())) return;
    modules.push(response.url());
    if (!response.ok() || !/javascript/.test(response.headers()["content-type"] ?? "")) {
      errors.push(`${response.status()} ${response.headers()["content-type"]} ${response.url()}`);
    }
  });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Rectangle (R)", exact: true })).toBeEnabled();
  await page.goto("/manual/index.html");
  await expect(page.getByRole("heading", { name: "User manual", exact: true })).toBeVisible();
  await page.getByRole("searchbox").fill("Tab");
  await expect(page.getByRole("region", { name: "Search results" })).toContainText("Measurements and snapping");
  // Production bundles do not retain dependency filenames; dev requests do.
  if (process.env.VITE_CACHE_DIR && modules.length) expect(modules.every(url => !url.includes("/node_modules/.vite/"))).toBe(true);
  expect(errors).toEqual([]);
});

test("manual follows the interface language and keeps English section links", async ({ page, context }) => {
  await page.goto("/manual/index.html");
  await page.evaluate(() => localStorage.setItem("leather-language", "de"));
  // Editor deep links and bookmarks use English section ids in every language.
  await page.goto("/manual/index.html#transforms/rotation");
  await page.reload();
  const heading = page.getByRole("heading", { name: "Drehung", exact: true });
  await expect(heading).toBeInViewport();
  await expect(heading).toHaveAttribute("id", "rotation");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.locator("article")).toHaveAttribute("lang", "de");
  await expect(page).toHaveTitle("Transformationen und Konturwerkzeuge · Handbuch zu Leather Pattern Studio");
  await page.getByRole("navigation", { name: "Auf dieser Seite" }).getByRole("link", { name: "Vereinen", exact: true }).click();
  await expect(page).toHaveURL(/#transforms\/join$/);
  // Navigation clears the search, so let it finish first.
  await expect(page.getByRole("heading", { name: "Vereinen", exact: true })).toBeInViewport();
  await page.getByRole("searchbox", { name: "Handbuch durchsuchen" }).fill("Bezugspunkt");
  await expect(page.getByRole("region", { name: "Suchergebnisse" })).toContainText("Transformationen und Konturwerkzeuge");
  // A language chosen in another tab, as in the editor's Settings, applies to the open manual.
  const editor = await context.newPage();
  await editor.goto("/manual/index.html");
  await editor.evaluate(() => localStorage.setItem("leather-language", "en"));
  await page.getByRole("searchbox", { name: "Search manual" }).fill("pivot");
  await expect(page.getByRole("region", { name: "Search results" })).toContainText("Transforms and outline tools");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
