import { test, expect } from "@playwright/test";

test("footer Feedback opens GitHub Discussions and the header has no feedback or bug buttons", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header");
  await expect(header.getByRole("button", { name: "New", exact: true })).toBeVisible();
  await expect(header.getByRole("link", { name: "Feedback" })).toHaveCount(0);
  await expect(header.getByRole("button", { name: "Report a bug" })).toHaveCount(0);
  const feedback = page.locator("footer").getByRole("button", { name: "Feedback", exact: true });
  await expect(feedback).toBeVisible();
  await page.evaluate(() => {
    window.open = (url, target, features) => { (window as any).__feedback = [String(url), target, features]; return null; };
  });
  await feedback.focus();
  await expect(feedback).toBeFocused();
  await page.keyboard.press("Enter");
  expect(await page.evaluate(() => (window as any).__feedback)).toEqual([
    "https://github.com/wieli99/Leather-Pattern-Studio/discussions",
    "_blank",
    "noopener,noreferrer",
  ]);
});

test("Print's status bar shares the version, bug report and feedback buttons", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Create print layout", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Create", exact: true }).click();
  const status = page.locator(".print-status");
  await expect(status.locator(".app-version")).toBeVisible();
  await expect(status.getByRole("button", { name: "Feedback", exact: true })).toBeVisible();
  await status.getByRole("button", { name: "Report a bug" }).click();
  const dialog = page.getByRole("dialog", { name: "Report a bug" });
  await expect(dialog).toBeVisible();
  await page.evaluate(() => {
    window.open = (url) => { (window as any).__reportUrl = String(url); return null; };
  });
  await dialog.getByRole("button", { name: "Open GitHub issue" }).click();
  const body = new URL(await page.evaluate(() => (window as any).__reportUrl)).searchParams.get("body")!;
  expect(body).toContain("Workspace: Print");
});
