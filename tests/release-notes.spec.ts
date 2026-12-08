import { test, expect } from "@playwright/test";

test("the status-bar version opens release notes that link to the full changelog", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "New", exact: true })).toBeEnabled();
  const version = page.locator("footer .app-version");
  const number = (await version.innerText()).slice(1);
  await version.click();
  const dialog = page.getByRole("dialog", { name: "What's new" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: /What.s new/ })).toContainText(`v${number}`);
  const items = dialog.getByRole("listitem").and(dialog.locator("li:not(.release-more)"));
  expect(await items.count()).toBeGreaterThan(0);
  expect(await items.count()).toBeLessThanOrEqual(5);
  await page.evaluate(() => {
    window.open = (url) => { (window as any).__changelogUrl = String(url); return null; };
  });
  await dialog.getByRole("button", { name: "Full changelog on GitHub" }).click();
  expect(await page.evaluate(() => (window as any).__changelogUrl)).toMatch(/^https:\/\/github\.com\/wieli99\/Leather-Pattern-Studio\/blob\/main\/CHANGELOG\.md#[a-z0-9-]+$/);
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(version).toBeFocused();
});

test("a first visit records the version without opening the release notes", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "New", exact: true })).toBeEnabled();
  const number = (await page.locator("footer .app-version").innerText()).slice(1);
  expect(await page.evaluate(() => localStorage.getItem("leather-seen-version"))).toBe(number);
  await expect(page.getByRole("dialog", { name: "What's new" })).toHaveCount(0);
});
