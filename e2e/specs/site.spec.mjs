import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const sitemap = readFileSync(new URL("../../frontend/public/sitemap.xml", import.meta.url), "utf8");
const routes = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname))];

test("the sitemap provides public routes to audit", () => {
  expect(routes).toEqual(expect.arrayContaining(["/", "/contact", "/work", "/project-readiness-checker"]));
});

for (const path of routes) {
  for (const theme of ["light", "dark"]) {
    test(`${path} renders in ${theme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      const response = await page.goto(path);
      expect(response?.ok()).toBeTruthy();
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      expect(new URL(page.url()).pathname).toBe(path);
    });
  }
}

for (const [from, to] of [["/jobs", "/open-positions"], ["/audit", "/services/ai-operational-audit"], ["/technical-ledger", "/blog"], ["/privacy#cookies", "/privacy-policy#cookies"], ["/e2e-missing-page", "/404"]]) {
  test(`${from} redirects to ${to}`, async ({ page }) => {
    await page.goto(from);
    await expect(page).toHaveURL(new URL(to, page.url()).href);
  });
}

test("appearance choice persists when revisiting the site", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByLabel("Switch to dark mode", { exact: true }).first().click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/about");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("mobile menu opens, navigates, and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const navigation = page.getByRole("navigation", { name: "Mobile navigation links" });
  const about = navigation.getByRole("button", { name: "About", exact: true });
  await about.click();
  await expect(about).toHaveAttribute("aria-expanded", "true");
  await navigation.getByRole("link", { name: /The Studio/i }).click();
  await expect(page).toHaveURL(/\/about#the-studio$/);
  await expect(navigation).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});

test("FAQ can open and close a question", async ({ page }) => {
  await page.goto("/faq");
  const question = page.locator(".faq-accordion-trigger[aria-expanded='false']").first();
  const name = (await question.innerText()).trim();
  const button = page.getByRole("button", { name, exact: true });
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("essential-only cookie choice survives a reload", async ({ page }) => {
  await page.goto("/");
  const banner = page.getByTestId("cookie-consent-banner");
  await expect(banner).toBeVisible();
  await banner.getByRole("button", { name: "Essential Only", exact: true }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(banner).toBeHidden();
  for (const category of ["performance", "functional", "targeting"]) {
    await expect(page.locator("html")).toHaveAttribute(`data-cookie-${category}`, "denied");
  }
});

test("readiness checker blocks an empty first step and persists a choice", async ({ page }) => {
  await page.goto("/project-readiness-checker");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Project overview" })).toBeVisible();
  await expect(page.locator(".prc-error").first()).toBeVisible();
  await page.getByRole("radio", { name: "Business Website" }).check();
  await page.reload();
  await expect(page.getByRole("radio", { name: "Business Website" })).toBeChecked();
});

test("empty contact form does not send an inquiry", async ({ page }) => {
  const writes = [];
  page.on("request", (request) => {
    if (request.method() === "POST" && new URL(request.url()).pathname === "/api/leads") writes.push(request.url());
  });
  await page.goto("/contact");
  await page.getByRole("button", { name: /submit inquiry/i }).click();
  await expect(page.locator("form input:invalid, form select:invalid, form textarea:invalid").first()).toBeVisible();
  expect(writes).toEqual([]);
});

test("careers UI receives the jobs API response", async ({ page }) => {
  const jobs = page.waitForResponse((response) =>
    new URL(response.url()).pathname === "/api/jobs" && response.request().method() === "GET",
  );
  await page.goto("/open-positions");
  const response = await jobs;
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.items).toEqual(expect.any(Array));
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  if (body.items.length) {
    const first = body.items[0];
    const detail = page.locator(`a[href="/open-positions/${encodeURIComponent(first.slug)}"]`).first();
    await expect(detail).toBeVisible();
    await detail.click();
    await expect(page.getByRole("heading", { name: first.title, level: 1 })).toBeVisible();
  }
});
