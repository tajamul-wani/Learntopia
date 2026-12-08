import { test, expect } from "@playwright/test";

const SECTIONS = [
  "overview",
  "getting-started",
  "courses",
  "quizzes",
  "xp-badges",
  "leaderboards",
  "ai-tutor",
  "dashboard",
  "account",
  "privacy",
  "faq",
];

test.describe("In-app documentation (/doc)", () => {
  test("renders all 11 sections in English with no raw translation keys", async ({ page }) => {
    await page.goto("/doc", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: "Learntopia Documentation" })).toBeVisible();

    for (const id of SECTIONS) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    const bodyText = await page.locator("main").innerText();
    expect(bodyText).not.toMatch(/\bdoc\.[a-zA-Z0-9]+\b/);
    await expect(page.getByRole("heading", { name: "The Learning Loop" })).toBeVisible();
    await expect(page.getByText("Last updated: December 2026")).toBeVisible();
  });

  test("renders all 11 sections in Spanish with no raw translation keys", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("learntopia_lang", "es");
    });
    await page.goto("/doc", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: "Documentación de Learntopia" })).toBeVisible();

    for (const id of SECTIONS) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    const bodyText = await page.locator("main").innerText();
    expect(bodyText).not.toMatch(/\bdoc\.[a-zA-Z0-9]+\b/);
    await expect(page.getByRole("heading", { name: "El Ciclo de Aprendizaje" })).toBeVisible();
    await expect(page.getByText("Última actualización: Diciembre 2026")).toBeVisible();
  });

  test("desktop TOC click scrolls to section, highlights active item, and back-to-top returns to top", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1350, height: 900 });
    await page.goto("/doc", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: "Learntopia Documentation" })).toBeVisible();

    const toc = page.locator('aside nav[aria-label="On this page"]');
    const quizzesBtn = toc.getByRole("button", { name: "Quizzes", exact: true });
    await quizzesBtn.click();

    await expect(quizzesBtn).toHaveAttribute("aria-current", "location");
    await expect(page).toHaveURL(/#quizzes$/);

    const backTop = page.getByRole("button", { name: "Back to top" }).last();
    await expect(backTop).toBeVisible();
    await backTop.click();

    await expect
      .poll(async () => page.evaluate(() => window.scrollY), { timeout: 5000 })
      .toBeLessThan(100);
  });

  test("deep link /doc#privacy lands on the Privacy & Safety section", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/doc#privacy", { waitUntil: "domcontentloaded" });
    await expect(page.locator("#privacy")).toBeInViewport({ timeout: 5000 });
  });

  test("copy-link button updates hash and shows copied state", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/doc", { waitUntil: "domcontentloaded" });

    const copyBtn = page.getByRole("button", { name: /Copy section link: Quizzes/i });
    await copyBtn.click();
    await expect(page).toHaveURL(/#quizzes$/);
    await expect(copyBtn).toHaveAttribute("title", "Copied");
  });

  test("phone viewport (390px) has no horizontal overflow and sticky section bar works", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/doc", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: "Learntopia Documentation" })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);

    const mobileNav = page.locator('nav[aria-label="Quick jump"]');
    const faqPill = mobileNav.getByRole("button", { name: "FAQ", exact: true });
    await faqPill.click();

    await expect(faqPill).toHaveAttribute("aria-current", "location");
    await expect(page.locator("#faq")).toBeInViewport({ timeout: 5000 });
  });
});
