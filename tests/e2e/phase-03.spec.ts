import { expect, test as base, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { protectedRoutes } from "../../src/config/review-routes";
declare global {
  interface Window {
    recordForbiddenPermission(): Promise<void>;
  }
}
const evidence = path.resolve("docs/phase-03/evidence"),
  shots = path.join(evidence, "screenshots");
const inventory = readFileSync(
  path.join(evidence, "../route-inventory.csv"),
  "utf8",
)
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) =>
    Array.from(line.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g), (m) =>
      m[1].replaceAll('""', '"'),
    ),
  )
  .filter((r) => r[2]);
const test = base.extend<{ observed: Page }>({
  observed: async ({ page }, use) => {
    const faults: string[] = [];
    page.on("pageerror", () => faults.push("page exception"));
    page.on("console", (m) => {
      if (m.type() === "error" && !m.text().includes("404"))
        faults.push(m.text().slice(0, 170));
    });
    page.on("requestfailed", (r) => {
      if (r.failure()?.errorText !== "net::ERR_ABORTED")
        faults.push("unexpected request failure");
    });
    await page.route("**/*", (r) => {
      const req = r.request();
      if (
        new URL(req.url()).origin !== "http://127.0.0.1:4173" ||
        req.method() !== "GET"
      ) {
        faults.push("Unexpected origin or method");
        return r.abort();
      }
      return r.continue();
    });
    await page.exposeFunction("recordForbiddenPermission", () =>
      faults.push("device API invoked"),
    );
    await page.addInitScript(() => {
      const guard = (o: object | undefined, k: string) => {
        if (o && k in o)
          Object.defineProperty(o, k, {
            configurable: true,
            value: () => {
              void window.recordForbiddenPermission();
              throw new Error("Device access forbidden");
            },
          });
      };
      for (const k of ["getUserMedia", "getDisplayMedia"])
        guard(navigator.mediaDevices, k);
      for (const k of ["getCurrentPosition", "watchPosition"])
        guard(navigator.geolocation, k);
      for (const k of ["read", "readText", "write", "writeText"])
        guard(navigator.clipboard, k);
      if ("Notification" in window) guard(Notification, "requestPermission");
    });
    await use(page);
    expect(faults).toEqual([]);
  },
});
const h = (p: Page) => p.getByRole("heading", { level: 1 });
const button = (p: Page, n: string) =>
  p.getByRole("button", { name: n, exact: true });
const link = (p: Page, n: string) =>
  p.getByRole("link", { name: n, exact: true });
test("P01 every inventory URL, protected boundary, preview and internal link", async ({
  observed: p,
  request,
}) => {
  test.setTimeout(450000);
  const seen = new Set<string>(),
    links = new Set<string>(),
    records = [];
  for (const row of inventory) {
    const [, , url, preview] = row;
    if (preview) {
      const denied = await request.get(url, { maxRedirects: 0 });
      expect(denied.status(), url).toBe(307);
      expect(
        new URL(denied.headers().location, "http://127.0.0.1:4173").pathname,
      ).toBe("/auth/sign-in");
      seen.add(url);
    }
    const target = preview || url;
    const status = (await p.goto(target))?.status();
    expect(status, target).toBe(target === "/404" ? 404 : 200);
    await expect(h(p), target).toHaveCount(1);
    if (preview)
      await expect(p.locator("main")).toContainText(
        /synthetic|simulated security incident/i,
      );
    for (const dest of await p
      .locator("a[href]")
      .evaluateAll((anchors) =>
        anchors.map((a) => (a as HTMLAnchorElement).pathname),
      ))
      links.add(dest);
    seen.add(target);
    records.push({ url, preview, status });
  }
  expect(inventory.filter((r) => r[3]).length).toBe(protectedRoutes.size);
  for (const target of links)
    expect(seen.has(target), "Unreconciled internal link " + target).toBe(true);
  for (const url of [
    "/products/missing",
    "/shop/category/missing",
    "/attack-lab/scenarios/missing",
    "/preview/lab/results/missing",
    "/preview/admin/unknown",
    "/security-center/controls/missing",
    "/privacy-lab/missing",
    "/preview/account/orders/missing",
  ]) {
    expect((await p.goto(url))?.status(), url).toBe(404);
  }
  writeFileSync(
    path.join(evidence, "route-sweep.json"),
    JSON.stringify(
      { destinations: seen.size, linkedPaths: links.size, records },
      null,
      2,
    ),
  );
});
test("P02 catalogue, gallery, stock, bag and mock checkout", async ({
  observed: p,
}) => {
  await p.goto("/");
  await link(p, "Audio")
    .or(p.getByRole("link", { name: /^Audio Headphones/ }))
    .first()
    .click();
  await expect(h(p)).toHaveText("Audio");
  await p.getByLabel("Search products").fill("  HALO ");
  await expect(p.getByRole("status")).toContainText("1 product");
  await p.getByLabel("Search products").fill("unknown");
  await expect(p.getByText(/No products match/)).toBeVisible();
  await button(p, "Reset filters").click();
  await p.goto("/shop");
  await p.getByLabel("Sort by").selectOption("price");
  await expect(p.locator(".product h3").first()).toHaveText("Loop Stand");
  await button(p, "Next page").click();
  await p.reload();
  await expect(p.getByRole("status")).toContainText("Page 2");
  await p.goto("/products/loop-stand");
  await expect(button(p, "Add to bag")).toBeDisabled();
  await p.goto("/products/halo-one");
  await button(p, "Finish detail").click();
  await expect(button(p, "Finish detail")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await p.getByLabel("Quantity").fill("13");
  await expect(button(p, "Add to bag")).toBeDisabled();
  await p.getByLabel("Quantity").fill("1");
  await button(p, "Add to bag").click();
  await link(p, "View bag").click();
  await button(p, "Increase Halo One").click();
  await expect(p.locator("dd").last()).toHaveText("₹17,829");
  await button(p, "Decrease Halo One").click();
  await button(p, "Remove Halo One").click();
  await button(p, "Confirm removal").or(button(p, "Remove item")).click();
  await expect(p.getByText("Your bag is empty")).toBeVisible();
  await p.goto("/products/halo-one");
  await button(p, "Add to bag").click();
  await link(p, "View bag").click();
  await link(p, "Preview checkout").click();
  await p.getByLabel("Address option").selectOption("custom");
  await button(p, "Preview order confirmation").click();
  await expect(p.getByText("Enter a fictional city.")).toBeVisible();
  await p.getByLabel("Fictional location label").fill("Demo studio");
  await p.getByLabel("Fictional city").fill("Demo City");
  await button(p, "Preview order confirmation").click();
  await expect(h(p)).toHaveText("Order confirmation preview");
  await expect(p.locator("dd").last()).toHaveText("₹8,914.5");
  await p.reload();
  await expect(p.getByText("No checkout to review")).toBeVisible();
});
test("P03 identity, photo consent, cookie choices and session boundary", async ({
  observed: p,
}) => {
  await p.goto("/admin");
  await expect(h(p)).toHaveText("Sign in.");
  await button(p, "Preview sign-in").click();
  await expect(p.getByText("Select the supplied example.")).toBeVisible();
  await button(p, "Use sample credentials").click();
  await button(p, "Show sample password").click();
  await expect(
    p.getByLabel("Sample password", { exact: true }),
  ).toHaveAttribute("type", "text");
  await button(p, "Preview sign-in").click();
  await expect(p.getByRole("status")).toContainText("No session");
  await p.goto("/preview/account/photo");
  await button(p, "Take photo preview").click();
  await button(p, "Preview denial").click();
  await button(p, "Cancel / return").click();
  await button(p, "Upload photo preview").click();
  await button(p, "Review sample").click();
  await button(p, "Confirm sample upload").click();
  await button(p, "Delete photo").click();
  await button(p, "Delete sample").click();
  await button(p, "Skip").click();
  await expect(p.getByText("Photo skipped.")).toBeVisible();
  await p.goto("/cookies");
  await button(p, "Accept all").click();
  await button(p, "Reject optional").click();
  await expect(p.getByRole("status")).toContainText("necessary only");
  expect(
    await p.evaluate(() => ({
      cookies: document.cookie,
      keys: Object.keys(localStorage),
    })),
  ).toEqual({ cookies: "", keys: [] });
});
test("P04 tour, control and fictional incident lifecycle", async ({
  observed: p,
}) => {
  await p.goto("/products/halo-one");
  await link(p, "How checkout totals will be checked").click();
  await link(p, "Preview guided tour").click();
  await button(p, "Next").click();
  await button(p, "Back").click();
  await button(p, "Skip tour").click();
  await expect(h(p)).toHaveText("Inside the storefront.");
  await link(p, "Preview the tour").click();
  await button(p, "Next").click();
  await button(p, "Next").click();
  await link(p, "Explore order ownership").click();
  await link(p, "View sample result").click();
  await expect(p.getByText("SIMULATED SECURITY INCIDENT")).toBeVisible();
  await p.getByRole("link", { name: /Impact analysis/ }).click();
  await expect(
    p.getByRole("heading", { name: "Hypothetical impact" }),
  ).toBeVisible();
  await p.getByRole("link", { name: /^Remediation/ }).click();
  await p.getByRole("link", { name: /Retest preview/ }).click();
  await expect(h(p)).toContainText("not executed");
  await link(p, "Return to feature").click();
  await expect(p).toHaveURL(/preview\/account\/orders$/);
});
test("P05 permission, resource use, receipt and deletion are independent", async ({
  observed: p,
}) => {
  for (const slug of [
    "camera",
    "microphone",
    "location",
    "clipboard",
    "screen-sharing",
    "notifications",
  ]) {
    await p.goto("/privacy-lab/" + slug);
    await button(p, "Continue to permission preview").click();
    const select = p.getByLabel("Permission state preview");
    await select.selectOption("Denied");
    await expect(p.getByText(/request was declined/)).toBeVisible();
    await select.selectOption("Unsupported");
    await select.selectOption("Granted");
    await button(
      p,
      slug === "clipboard"
        ? "Preview explicit clipboard read"
        : "Start sample use",
    ).click();
    if (slug === "camera") await button(p, "Show two-minute reveal").click();
    await button(p, "Review sample submission").click();
    await button(p, "Confirm sample receipt preview").click();
    await button(p, "Stop sample use").click();
    await expect(p.getByText("Sample retained for 24 hours")).toBeVisible();
    await button(p, "Delete Now · preview").click();
    await expect(
      p.getByText("Deletion preview", { exact: true }),
    ).toBeVisible();
    await button(p, "Cancel and reset").click();
    await expect(p.getByText("Not requested", { exact: true })).toBeVisible();
  }
});
test("P06 admin filters, sort, pagination, details and focus", async ({
  observed: p,
}) => {
  await p.goto("/preview/admin/security-events");
  await button(p, "Next").click();
  await expect(p.getByRole("status")).toHaveText("Page 2 of 4");
  await p.getByLabel("Sort records").selectOption("name");
  await p.getByLabel("Status", { exact: true }).selectOption("Priority");
  await p.getByLabel("Search records").fill("IDOR");
  const inspect = button(p, "Inspect SZ-01");
  await inspect.click();
  await expect(p.getByRole("dialog")).toContainText("SIMULATED");
  await p.keyboard.press("Escape");
  await expect(inspect).toBeFocused();
  await p.getByLabel("Search records").fill("absent");
  await expect(p.getByText("No matching records")).toBeVisible();
});
test("P07 global search, navigation and safe temporary state", async ({
  observed: p,
}) => {
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("/");
  await button(p, "Search").click();
  await p.getByLabel("Product or collection").fill("orbit");
  await button(p, "Search products").click();
  await expect(p.getByLabel("Search products")).toHaveValue("orbit");
  await p.goBack();
  await expect(h(p)).toHaveText("A quieter kind of sound.");
  await p.evaluate(() => localStorage.setItem("seczero.cart", "{bad json"));
  await p.goto("/cart");
  await expect(p.getByText("Your bag is empty")).toBeVisible();
  await button(p, "Open navigation").click();
  await p.keyboard.press("Escape");
  await expect(button(p, "Open navigation")).toBeFocused();
});
test("P08 responsive reflow, screenshots and accessibility", async ({
  observed: p,
}) => {
  test.setTimeout(300000);
  p.setDefaultTimeout(12000);
  mkdirSync(shots, { recursive: true });
  const records = [];
  const targets = [
    "/",
    "/shop",
    "/products/halo-one",
    "/cart",
    "/preview/checkout",
    "/auth/sign-in",
    "/preview/account",
    "/about",
    "/security-center",
    "/privacy-lab/camera",
    "/attack-lab",
    "/attack-lab/scenarios/idor",
    "/preview/lab/impact/idor",
    "/preview/lab/remediation/idor",
    "/preview/admin",
    "/preview/admin/security-events",
  ];
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await p.setViewportSize({ width, height: width < 600 ? 844 : 960 });
    for (const route of targets) {
      if (route === "/cart") {
        await p.goto("/products/halo-one");
        await button(p, "Add to bag").click();
        await expect(p.getByRole("status")).toContainText(
          "added to the preview bag",
        );
        await link(p, "View bag").click();
      } else if (route === "/preview/checkout")
        await link(p, "Preview checkout").click();
      else await p.goto(route);
      await expect(p).toHaveURL("http://127.0.0.1:4173" + route);
      await expect(h(p)).toBeVisible();
      const size = await p.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: innerWidth,
      }));
      expect(size.content, route + " @ " + width).toBeLessThanOrEqual(
        size.viewport + 1,
      );
      if (
        width === 390 ||
        width === 1440 ||
        (width === 768 && route === "/shop")
      ) {
        const name =
          (route.slice(1).replaceAll("/", "-") || "home") +
          "-" +
          width +
          ".png";
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode();
            }),
          );
        });
        await p.screenshot({
          path: path.join(shots, name),
          animations: "disabled",
        });
        records.push({
          route,
          width,
          height: width < 600 ? 844 : 960,
          image: name,
        });
        if (
          route === "/preview/admin/security-events" ||
          route === "/privacy-lab/camera"
        ) {
          if (route === "/preview/admin/security-events") {
            await p
              .getByRole("region", { name: "Sample records" })
              .scrollIntoViewIfNeeded();
          } else {
            await button(p, "Continue to permission preview").click();
            await p
              .getByLabel("Permission state preview")
              .selectOption("Denied");
            await p.getByText(/request was declined/).scrollIntoViewIfNeeded();
          }
          const detail = name.replace(".png", "-detail.png");
          await p.screenshot({
            path: path.join(shots, detail),
            animations: "disabled",
          });
          records.push({
            route,
            width,
            height: width < 600 ? 844 : 960,
            image: detail,
          });
        }
      }
    }
  }
  const axeResults = [];
  for (const route of [
    "/",
    "/shop",
    "/products/halo-one",
    "/auth/sign-in",
    "/preview/account/photo",
    "/privacy-lab/camera",
    "/attack-lab/scenarios/idor",
    "/preview/admin/security-events",
  ]) {
    await p.goto(route);
    const a = await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    axeResults.push({
      route,
      violations: a.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    });
  }
  await p.setViewportSize({ width: 768, height: 960 });
  await p.goto("/shop");
  await p.addStyleTag({ content: "html {font-size:200%}" });
  expect(
    await p.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
    "200% root text size",
  ).toBe(true);
  writeFileSync(
    path.join(evidence, "screenshots.json"),
    JSON.stringify(records, null, 2),
  );
  writeFileSync(
    path.join(evidence, "accessibility.json"),
    JSON.stringify(axeResults, null, 2),
  );
  expect(axeResults.filter((a) => a.violations.length)).toEqual([]);
});
