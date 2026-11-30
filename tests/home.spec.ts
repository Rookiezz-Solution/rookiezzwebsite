import { expect, test } from "@playwright/test";

test("homepage shows the hero and every section", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Run your business");
  for (const id of ["services", "odoo", "process", "clients", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
});

test("no sideways scrolling", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("reduced motion keeps cards still while scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(300);
  const moved = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>("[data-depth]")).some((c) => c.style.translate !== ""),
  );
  expect(moved).toBe(false);
});

test("phone menu opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
});
