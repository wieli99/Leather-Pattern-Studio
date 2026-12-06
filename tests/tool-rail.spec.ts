import { test, expect, type Locator } from "@playwright/test";

// Headless Chromium hides scrollbars unless this default flag is dropped; with
// it dropped, Chromium draws classic, space-taking scrollbars as on Windows.
// Firefox and WebKit draw overlay scrollbars here, so only Chromium can
// reproduce a scrollbar squeezing the rail.
test.use({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } });

const railMetrics = (rail: Locator) =>
  rail.evaluate((nav) => {
    const probe = document.createElement("div");
    probe.style.cssText = "position: absolute; overflow: scroll; width: 100px; height: 100px";
    document.body.append(probe);
    const scrollbarWidth = probe.offsetWidth - probe.clientWidth;
    probe.remove();
    return {
      scrollbarWidth,
      width: nav.getBoundingClientRect().width,
      overflows: nav.scrollHeight > nav.clientHeight,
      horizontalOverflow: nav.scrollWidth - nav.clientWidth,
      buttons: [...nav.querySelectorAll(":scope > button, :scope > .tool-group > button")].map(
        (button) => button.getBoundingClientRect().width,
      ),
    };
  });

test("a classic scrollbar widens the tool rail instead of squeezing its buttons", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 1280, height: 1600 });
  await page.goto("/");
  const rail = page.getByRole("navigation", { name: "Drawing tools" });
  await expect(
    rail.getByRole("button", { name: "Rectangle (R)", exact: true }),
  ).toBeEnabled();
  const roomy = await railMetrics(rail);
  expect(roomy.overflows).toBe(false);
  if (browserName === "chromium") expect(roomy.scrollbarWidth).toBeGreaterThan(0);

  await page.setViewportSize({ width: 1280, height: 420 });
  await expect.poll(async () => (await railMetrics(rail)).overflows).toBe(true);
  const short = await railMetrics(rail);
  expect(short.horizontalOverflow).toBe(0);
  // The reserved gutter keeps the rail from jumping when it starts to scroll.
  expect(short.width).toBe(roomy.width);
  expect(short.buttons.length).toBeGreaterThan(5);
  for (const width of [...roomy.buttons, ...short.buttons]) expect(width).toBe(45);
});

test("the phone tool bar keeps buttons inside their tool groups", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const rail = page.getByRole("navigation", { name: "Drawing tools" });
  await expect(
    rail.getByRole("button", { name: "Rectangle (R)", exact: true }),
  ).toBeEnabled();
  const items = await rail.evaluate((nav) =>
    [...nav.querySelectorAll(":scope > button, :scope > .tool-group")].map((item) => {
      const button = item.matches("button") ? item : item.querySelector(":scope > button")!;
      const box = item.getBoundingClientRect();
      return { left: box.left, right: box.right, buttonWidth: button.getBoundingClientRect().width };
    }),
  );
  expect(items.length).toBeGreaterThan(5);
  items.forEach((item, index) => {
    expect(item.buttonWidth).toBe(48);
    expect(item.right - item.left).toBe(48);
    if (index) expect(item.left).toBeGreaterThanOrEqual(items[index - 1].right);
  });
});
