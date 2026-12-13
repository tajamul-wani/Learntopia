import { test, expect } from "@playwright/test";
import { createLearner, signIn } from "./support/emulator.js";

test.describe("Light and dark theme (LT-69)", () => {
  test("defaults to dark, toggles to light in Navbar, and persists across reload", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme ?? null);
    expect(initialTheme).toBeNull();

    const toggle = page.getByTestId("theme-toggle");
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");

    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe("rgb(231, 226, 244)");

    // Persists across reload via pre-paint script & ThemeContext
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.getByTestId("theme-toggle")).toHaveAttribute("aria-pressed", "true");

    // Toggle back to dark
    await page.getByTestId("theme-toggle").click();
    const afterToggle = await page.evaluate(() => document.documentElement.dataset.theme ?? null);
    expect(afterToggle).toBeNull();
  });

  test("phone viewport (390px) toggles theme and stays free of horizontal overflow across routes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await page.getByTestId("theme-toggle-mobile").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    for (const route of ["/", "/courses", "/quiz", "/doc", "/login"]) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `horizontal overflow in light mode on ${route}`).toBe(false);
    }
  });

  test("signed-in learner can toggle theme from Dashboard Account tab and persist across reload", async ({
    page,
  }, testInfo) => {
    const learner = await createLearner(testInfo);
    await signIn(page, learner);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/dashboard", { waitUntil: "domcontentloaded" });
    await expect(page.getByLabel("Loading page")).toBeHidden({ timeout: 20000 });
    await expect(page.getByTestId("profile-tabs")).toBeVisible({ timeout: 20000 });
    await page.getByTestId("profile-tabs").getByRole("tab", { name: "Account" }).click();

    const accountToggle = page.getByTestId("account-theme-toggle");
    await expect(accountToggle).toBeVisible();
    await accountToggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.getByLabel("Loading page")).toBeHidden({ timeout: 20000 });
    await expect(page.getByTestId("profile-tabs")).toBeVisible({ timeout: 20000 });
    await page.getByTestId("profile-tabs").getByRole("tab", { name: "Account" }).click();
    await expect(page.getByTestId("account-theme-toggle")).toHaveAttribute("aria-pressed", "true", {
      timeout: 20000,
    });

    // Toggle back to dark
    await page.getByTestId("account-theme-toggle").click();
    const afterToggle = await page.evaluate(() => document.documentElement.dataset.theme ?? null);
    expect(afterToggle).toBeNull();
  });
});
