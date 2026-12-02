import { expect, test } from "@playwright/test";

const api = process.env.E2E_API_URL ?? "http://localhost:4000";
const url = (path) => new URL(path, api).href;

test("backend health endpoint responds with JSON", async ({ request }) => {
  const response = await request.get(url("/api/health"));
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(await response.json()).toEqual(expect.any(Object));
});

for (const path of [
  "/api/jobs", "/api/jobs/filters", "/api/technical-ledger/articles",
  ...["hero", "navbar", "about", "contact", "footer", "settings", "services", "projects",
    "blogs", "team", "testimonials", "faqs", "jobs", "bundle"].map((name) => `/api/cms/${name}`),
]) {
  test(`${path} serves public JSON`, async ({ request }) => {
    const response = await request.get(url(path));
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/json");
    expect(await response.json()).not.toBeNull();
  });
}

for (const path of ["/api/leads", "/api/job-applications", "/api/chat"]) {
  test(`${path} rejects a non-JSON submission`, async ({ request }) => {
    const response = await request.post(url(path), {
      headers: { "content-type": "text/plain" },
      data: "e2e invalid submission",
    });
    expect(response.status()).toBe(415);
    expect(await response.json()).toHaveProperty("error");
  });
}

for (const path of ["/api/admin/auth/me", "/api/admin/dashboard", "/api/admin/jobs", "/api/admin/media", "/api/admin/contact-queries", "/api/admin/crawls"]) {
  test(`${path} requires a staff login`, async ({ request }) => {
    const response = await request.get(url(path));
    expect(response.status()).toBe(401);
  });
}
