import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { parsePublicConfig } from "../../src/lib/env/public";

declare global {
  interface Window {
    blockedDevice(name: string): Promise<void>;
  }
}

const evidence = path.resolve(
  process.env.SECZERO_EVIDENCE_DIR || "test-results/foundation",
);
const screens = [
  "/",
  "/shop",
  "/account",
  "/cart",
  "/privacy",
  "/privacy-lab",
  "/attack-lab",
  "/admin",
  "/style-guide",
  "/security-center",
];
async function capture(page: Page, name: string) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = "eager";
        return image.decode();
      }),
    );
  });
  await page.screenshot({
    path: path.join(evidence, name + ".png"),
    animations: "disabled",
  });
}

test("T02/T03/T05/T11 production routes, navigation and privacy boundary", async ({
  page,
}) => {
  const faults: string[] = [],
    requests: string[] = [],
    permissions: string[] = [];
  page.on("pageerror", () => faults.push("page exception"));
  page.on("console", (m) => {
    if (m.type() === "error") faults.push("console error");
  });
  page.on("requestfailed", (r) => {
    if (r.failure()?.errorText !== "net::ERR_ABORTED")
      faults.push("request failure");
  });
  await page.route("**/*", async (route) => {
    const req = route.request();
    if (
      new URL(req.url()).origin !== "http://127.0.0.1:4173" ||
      req.method() !== "GET"
    ) {
      requests.push("unexpected network request");
      await route.abort();
    } else await route.continue();
  });
  await page.exposeFunction("blockedDevice", (name: string) =>
    permissions.push(name),
  );
  await page.addInitScript(() => {
    const trap = (object: object | undefined, key: string) => {
      if (object && key in object)
        Object.defineProperty(object, key, {
          configurable: true,
          value: () => {
            void window.blockedDevice(key);
            throw new Error("Unexpected device API");
          },
        });
    };
    for (const key of ["getUserMedia", "getDisplayMedia"])
      trap(navigator.mediaDevices, key);
    for (const key of ["getCurrentPosition", "watchPosition"])
      trap(navigator.geolocation, key);
    if ("Notification" in window) trap(Notification, "requestPermission");
    for (const key of ["read", "readText", "write", "writeText"])
      trap(navigator.clipboard, key);
  });
  for (const route of screens) {
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  }
  await page.goto("/");
  await expect(page).toHaveTitle("SecZero");
  await expect(
    page.getByRole("heading", { name: "A quieter kind of sound." }),
  ).toBeVisible();
  await capture(page, "home-1440");
  await page
    .getByRole("navigation", { name: "Primary", exact: true })
    .getByRole("link", { name: "Security Center" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Inside the storefront." }),
  ).toBeVisible();
  await capture(page, "security-center-1440");
  expect(faults).toEqual([]);
  expect(requests).toEqual([]);
  expect(permissions).toEqual([]);
});

test("T06 keyboard navigation, native dialog and five reflow widths", async ({
  page,
}) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 960 });
    for (const route of ["/", "/security-center", "/style-guide"]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await capture(page, "home-390");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  expect(
    await page
      .locator(":focus")
      .evaluate((el) => getComputedStyle(el).outlineStyle),
  ).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Tab");
  expect(
    await page.evaluate(() => !!document.activeElement?.closest("dialog")),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Privacy Lab" })
    .click();
  await expect(page).toHaveURL(/privacy-lab$/);
});

test("T07/T08 components, reduced motion, example states and actual 404", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/style-guide");
  expect(
    await page
      .locator("body")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe("rgb(255, 255, 255)");
  expect(
    await page
      .locator(".action")
      .first()
      .evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toBe("0s");
  await capture(page, "style-guide-1440");
  await expect(
    page.getByRole("button", { name: "Unavailable" }),
  ).toBeDisabled();
  await page.getByLabel("Preview state").selectOption("error");
  await expect(
    page.getByRole("heading", { name: "Page unavailable" }),
  ).toBeVisible();
  await page.getByLabel("Preview state").selectOption("loading");
  await expect(page.getByRole("status")).toContainText("Loading this page");
  await page.getByLabel("Preview state").selectOption("unavailable");
  await expect(
    page.getByRole("heading", { name: "Service unavailable" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open confirmation" }).click();
  await page
    .getByRole("button", { name: "Reset preview", exact: true })
    .click();
  await expect(page.getByLabel("Preview state")).toHaveValue("empty");
  expect((await page.goto("/unassigned-foundation-route"))?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await capture(page, "not-found-1440");
});
test("T07 accessibility scan of home, education and component reference", async ({
  page,
}) => {
  for (const route of ["/", "/security-center", "/style-guide"]) {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations.map((v) => v.id)).toEqual([]);
  }
});
test("T09 invalid configuration is sanitized and missing settings exit nonzero", () => {
  expect(parsePublicConfig("http://unsafe.invalid", "example").ok).toBe(false);
  // Run outside the project directory to prevent loading an owner's real .env.local.
  const env = {
    ...process.env,
    NEXT_PUBLIC_SUPABASE_URL: "",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "",
    SECZERO_SUPABASE_MODE: "",
  };
  const result = spawnSync(
    process.execPath,
    [path.resolve("scripts/check-supabase.mjs")],
    { cwd: path.resolve("tests"), env, encoding: "utf8" },
  );
  expect(result.status).toBe(1);
  expect(result.stderr).toContain("No request sent");
  expect(result.stderr).not.toContain(" at ");
});
