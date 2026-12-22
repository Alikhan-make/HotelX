import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const { chromium, devices } = await import(process.env.HOTELX_PLAYWRIGHT_MODULE || "playwright");
const base = process.env.HOTELX_TEST_URL || "http://127.0.0.1:4181";
const server = process.env.HOTELX_TEST_URL ? null : spawn(process.execPath,
  ["scripts/preview-server.mjs", "--port", "4181"], { stdio: ["ignore", "pipe", "inherit"] });
if (server) await new Promise((resolve, reject) => {
  server.stdout.once("data", resolve);
  server.once("error", reject);
  server.once("exit", code => reject(new Error("Preview exited: " + code)));
});

const browser = await chromium.launch();
try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: "ru-RU" });
  const errors = [];
  desktop.on("pageerror", error => errors.push(error.message));
  const navigate = async (path, ready) => {
    const result = await desktop.goto(base + path);
    assert.equal(result.status(), 200);
    await desktop.locator(ready).first().waitFor();
  };
  await navigate("/hotel/dashboard", ".hx-kpi");
  assert.equal(await desktop.locator(".hx-kpi").count(), 8);
  await desktop.getByRole("button", { name: "Неделя", exact: true }).click();
  assert.equal(await desktop.getByRole("button", { name: "Неделя", exact: true }).getAttribute("aria-pressed"), "true");
  await desktop.getByLabel("Тема оформления").click();
  assert.equal(await desktop.locator(".hx-app").getAttribute("data-theme"), "dark");
  await desktop.getByLabel("Язык").selectOption("kk");
  assert.equal(await desktop.locator("html").getAttribute("lang"), "kk");
  await desktop.getByLabel("Тіл", { exact: true }).selectOption("en");
  assert.equal(await desktop.locator("h1").innerText(), "Dashboard");

  await desktop.route("**/dashboard/summary?*", route => route.abort());
  await desktop.route("**/dashboard/summary", route => route.abort());
  await navigate("/hotel/dashboard", ".hx-main [role=alert]");
  await desktop.unrouteAll({ behavior: "wait" });
  await desktop.getByRole("button", { name: "Retry", exact: true }).click();
  await desktop.locator(".hx-kpi").first().waitFor();

  await navigate("/hotel/revenue", ".hx-calendar");
  await desktop.locator('button[data-hx="rate"]').first().click();
  await desktop.locator("#hx-rate-review").waitFor();
  await desktop.locator("#hx-rate-review input[name=reason]").fill("Browser demo");
  await desktop.locator("#hx-rate-review input[name=price]").fill("41000");
  await desktop.locator('#hx-rate-review button[value="OVERRIDE"]').click();
  await desktop.locator("#hx-rate-review").waitFor({ state: "detached" });
  await desktop.getByRole("button", { name: "30 days" }).click();
  await desktop.locator(".hx-calendar").waitFor();
  assert.equal(await desktop.getByRole("button", { name: "30 days" }).getAttribute("aria-pressed"), "true");

  await navigate("/hotel/reservations", ".hx-table tbody button");
  await desktop.locator(".hx-table tbody button").first().click();
  await desktop.getByRole("heading", { name: "Reservation details" }).waitFor();
  await desktop.getByRole("button", { name: "Close", exact: true }).click();
  await desktop.getByRole("button", { name: "Calendar", exact: true }).click();
  await desktop.getByRole("columnheader", { name: "Reserved" }).waitFor();

  await navigate("/hotel/ai-copilot", "#hx-chat");
  await desktop.getByRole("button", { name: "What was our revenue?" }).click();
  await desktop.locator(".hx-chat-answer").first().waitFor();
  assert.match(await desktop.locator(".hx-chat-answer").innerText(), /Room revenue/);
  await navigate("/hotel/alerts", ".hx-main .hx-card");
  await navigate("/hotel/settings", ".hx-main .hx-setting-links");
  await navigate("/hotel/settings/team", ".hx-table");
  await navigate("/hotel/settings/permissions", ".hx-table");
  await navigate("/hotel/settings/profile", ".hx-profile");
  assert.deepEqual(errors, []);
  await desktop.close();

  const mobile = await browser.newPage({ ...devices["iPhone 13"], locale: "ru-RU" });
  const mobileErrors = [];
  mobile.on("pageerror", error => mobileErrors.push(error.message));
  await mobile.goto(base + "/hotel/dashboard");
  await mobile.locator(".hx-kpi").first().waitFor();
  assert(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await mobile.getByRole("button", { name: "Меню", exact: true }).click();
  await mobile.locator(".hx-sidebar a[href='/hotel/reservations']").click();
  await mobile.locator(".hx-table").first().waitFor();
  assert(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await mobile.route("**/api/me", route => route.fulfill({ status: 401, json: { error: "AUTH_REQUIRED" } }));
  await mobile.goto(base + "/hotel/dashboard");
  assert.equal(await mobile.getByRole("link", { name: /Продолжить с ChatGPT/ }).getAttribute("href"),
    "/signin-with-chatgpt?return_to=%2Fhotel%2Fdashboard");
  assert.deepEqual(mobileErrors, []);
  console.log("PASS desktop and mobile management routes, pricing review, reservations, Copilot, localization, theme, loading error and sign-in redirect");
} finally {
  await browser.close();
  server?.kill();
}
