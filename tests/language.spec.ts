import { test, expect } from "@playwright/test";

test("the interface language is chosen in Settings and remembered", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Rectangle (R)", exact: true })).toBeEnabled();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByText("Settings", { exact: true }).click();
  const language = page.getByLabel("Language", { exact: true });
  await expect(language).toHaveValue("auto");
  await expect(language.locator("option")).toHaveText(["System (English)", "English"]);
  await language.selectOption("en");
  expect(await page.evaluate(() => localStorage.getItem("leather-language"))).toBe("en");
  await page.reload();
  await expect(page.getByRole("button", { name: "Rectangle (R)", exact: true })).toBeEnabled();
  await page.getByText("Settings", { exact: true }).click();
  await expect(page.getByLabel("Language", { exact: true })).toHaveValue("en");
  await page.getByLabel("Language", { exact: true }).selectOption("auto");
  expect(await page.evaluate(() => localStorage.getItem("leather-language"))).toBeNull();
  await expect(page).toHaveTitle(/Leather Pattern Studio/);
});
