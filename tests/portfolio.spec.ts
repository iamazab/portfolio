import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { cases } from "../features/work/model";

for (const width of [320, 360, 390, 430, 640, 768, 1024, 1366, 1440, 1920]) {
  test("layout " + width, async ({ browser }) => {
    const page = await browser.newPage({
      viewport: { width, height: width < 700 ? 844 : 950 },
      isMobile: width < 700,
      hasTouch: width < 850,
      reducedMotion: "reduce",
    });
    await page.goto("/#top");
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".portrait").evaluate(async (el) => {
      const img = el as HTMLImageElement;
      img.loading = "eager";
      await img.decode();
    });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(
      await page
        .locator("a:not(.skip),button,h1,h2,h3,p,summary,select,.paper,.stage")
        .evaluateAll((nodes) =>
          nodes
            .filter(
              (el) =>
                el.getBoundingClientRect().right > innerWidth + 1 ||
                el.getBoundingClientRect().left < -1,
            )
            .map((el) => el.textContent),
        ),
    ).toEqual([]);
    await page.screenshot({
      path: "screenshots/home-" + width + ".png",
      fullPage: true,
    });
    await page.locator(".actions a").first().click();
    await expect(page).toHaveURL(/#work$/);
    await page.locator(".projects a").first().click();
    await expect(page).toHaveURL(/work\/hiring-agents$/);
    await page.screenshot({
      path: "screenshots/case-" + width + ".png",
      fullPage: true,
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.locator(".mast .button").click();
    await expect(page.getByText("Save as PDF")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.emulateMedia({ media: "print" });
    await expect(page.getByText("Save as PDF")).toBeHidden();
    await page.close();
  });
}
test("case routes, metadata and links", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const project of cases) {
    const path = "/work/" + project.slug;
    expect(sitemap).toContain(path);
    await page.goto(path);
    await expect(page.locator("h1")).toHaveText(project.title);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      new RegExp(path + "$"),
    );
    await page.locator(".study .read").click();
    await expect(page.locator("h1")).not.toHaveText(project.title);
  }
  expect((await request.get("/work/missing")).status()).toBe(404);
});
test("motion, keyboard controls, copy and anchors", async ({
  page,
  context,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#top");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  await page.locator("nav a").nth(1).click();
  await page.locator("summary").first().press("Enter");
  await expect(page.locator("details[open]")).toHaveCount(1);
  await page.locator("nav a").last().click();
  await expect(page.locator(".email")).toHaveAttribute(
    "href",
    "mailto:mouu7amed@gmail.com",
  );
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByText("Email copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "mouu7amed@gmail.com",
  );
  expect(errors).toEqual([]);
});
test("accessibility", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    "/",
    ...cases.map((p) => "/work/" + p.slug),
    "/resume",
  ]) {
    await page.goto(route);
    expect(await page.locator("body").textContent()).not.toContain("\u2014");
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
      [],
    );
  }
});
test("mobile art stays clear of copy", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#top");
  for (const width of [320, 390, 430, 640]) {
    await page.setViewportSize({ width, height: 844 });
    const art = await page.locator(".art").boundingBox();
    const copy = await page.locator(".intro").boundingBox();
    expect(art!.y + art!.height).toBeLessThanOrEqual(copy!.y);
  }
});
test("mobile production page stays inside resource budget", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#top");
  await expect(
    page.getByRole("button", { name: "Pause artwork" }),
  ).toBeVisible();
  const bytes = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .reduce(
        (sum, r) => sum + (r as PerformanceResourceTiming).encodedBodySize,
        0,
      ),
  );
  console.log("Mobile encoded resource bytes", bytes);
  expect(bytes).toBeLessThan(600000);
});
test("static content works without hydration", async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 780 },
  });
  await page.goto("/#work");
  await expect(page.getByRole("button", { name: "Copy email" })).toHaveCount(0);
  await expect(
    page.locator(".projects button:visible, .projects select:visible"),
  ).toHaveCount(0);
  await expect(page.locator(".projects .read:visible")).toHaveCount(
    cases.length,
  );
  await expect(page.locator(".work-intro p")).toHaveText(
    "The demos use sample data.",
    { useInnerText: true },
  );
  await page.locator(".projects a").first().click();
  await expect(page.locator("h1")).toHaveText(cases[0].title);
  await expect(page.locator(".email")).toBeVisible();
  await page.close();
});
test("laptop actions fit the first screen", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#top");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".actions")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "screenshots/laptop.png" });
});

test("social cards have the right title, URL and image on every public page", async ({
  page,
  request,
}) => {
  const image = await request.get("/opengraph-image");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toContain("image/png");
  for (const path of ["/", "/resume", ...cases.map((p) => "/work/" + p.slug)]) {
    await page.goto(path);
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(new URL(canonical!).pathname).toEqual(path);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      canonical!,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      await page.title(),
    );
    for (const selector of [
      'meta[property="og:image"]',
      'meta[name="twitter:image"]',
    ]) {
      const url = await page.locator(selector).getAttribute("content");
      expect(new URL(url!).pathname).toEqual("/opengraph-image");
    }
  }
});

test("touch navigation, returning to the project and reduced motion", async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 360, height: 780 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  await page.goto("/#top");
  await page.locator(".mast nav a").first().tap();
  await expect(page.locator("#work h2")).toBeInViewport();
  await page.locator("#case-03 .read").tap({ timeout: 5000 });
  await expect(page).toHaveURL(/voice-interviews$/);
  await page.getByText("All projects", { exact: false }).tap();
  await expect(page.locator("#case-03")).toBeInViewport();
  await expect(page.locator(".signal")).not.toHaveAttribute(
    "style",
    /transform/,
  );
  await page.locator("nav a").last().tap();
  await expect(page.locator(".email")).toBeInViewport();
  await page.getByText("Back to top", { exact: false }).tap();
  await expect(page.locator("h1")).toBeInViewport();
  await page.close();
});

test("clipboard failure keeps email reachable and announces fallback", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.locator('.copy-address [role="status"]')).toHaveText(
    "Select the address to copy it.",
  );
  await expect(page.locator(".email")).toHaveAttribute(
    "href",
    "mailto:mouu7amed@gmail.com",
  );
});

test("resume links and print action", async ({ page }) => {
  await page.goto("/resume");
  for (const item of cases)
    await expect(page.getByRole("link", { name: item.title })).toHaveAttribute(
      "href",
      "/work/" + item.slug,
    );
  await page.evaluate(() => {
    window.print = () =>
      document.body.setAttribute("data-print-requested", "true");
  });
  await page.getByRole("button", { name: "Save as PDF" }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-print-requested",
    "true",
  );
  await page.screenshot({ path: "screenshots/resume.png", fullPage: true });
});

test("artwork runs, pauses and honors a live change to reduced motion", async ({
  page,
}) => {
  await page.goto("/#top");
  const art = page.locator(".signal");
  const transform = () => art.evaluate((el) => getComputedStyle(el).transform);
  await page.getByRole("button", { name: "Pause artwork" }).click();
  const paused = await transform();
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  expect(await transform()).toEqual(paused);
  await page.getByRole("button", { name: "Play artwork" }).click();
  await expect.poll(transform).not.toBe(paused);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".motion-toggle")).toHaveCount(0);
});

for (const width of [320, 390, 768, 1440]) {
  test("product examples at " + width, async ({ browser }) => {
    const touch = width <= 768;
    const page = await browser.newPage({
      viewport: { width, height: 830 },
      hasTouch: touch,
      isMobile: touch,
      reducedMotion: "reduce",
    });
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/#work");
    const act = async (name: string) => {
      const button = page.getByRole("button", { name, exact: true });
      if (touch) await button.tap();
      else await button.click();
    };
    await act("Next draft");
    await expect(page.locator(".sample-question")).toContainText("index");
    await act("Approve");
    await expect(page.locator(".state")).toHaveText("Approved");
    await act("Undo");
    await expect(page.locator(".state")).toHaveText("Draft");
    await act("Analytics");
    await expect(page.locator(".sources-list")).toContainText("PostHog");
    await act("Tools");
    await expect(page.locator(".sources-list")).toContainText("Semrush");
    await act("Replay transcript");
    await act("Pause transcript");
    await expect(page.locator(".transcript")).toHaveAttribute(
      "data-playing",
      "false",
    );
    await act("Resume transcript");
    await expect(page.locator(".speech [data-past=true]")).not.toHaveCount(0);
    const appointment = page.locator(".appointment strong");
    await expect(appointment).toContainText("19:00");
    await page.getByLabel("Time zone").selectOption({ label: "New York" });
    await expect(appointment).toContainText("12:00");
    await act("Mon 8");
    await expect(appointment).toContainText("09:00");
    await expect(page).toHaveURL(/#work$/);
    expect(
      await page
        .locator(".paper")
        .evaluateAll((panels) =>
          panels
            .filter((el) => el.scrollWidth > el.clientWidth + 1)
            .map((el) => el.className),
        ),
    ).toEqual([]);
    expect(errors).toEqual([]);
    await page.close();
  });
}
test("case examples are keyboard accessible and isolated", async ({ page }) => {
  await page.goto("/work/hiring-agents");
  await page.getByRole("button", { name: "Approve" }).press("Enter");
  await expect(page.locator(".state")).toHaveText("Approved");
  await page.locator(".study .read").click();
  await expect(page).toHaveURL(/marketing-data$/);
  await page.getByRole("button", { name: "Analytics" }).press("Space");
  await expect(page.locator(".sources-list")).toContainText(
    "Microsoft Clarity",
  );
  await page.locator(".study .read").click();
  await expect(page).toHaveURL(/voice-interviews$/);
  await page.locator(".transcript").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: "Pause transcript" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Replay transcript" }),
  ).toBeVisible({ timeout: 7500 });
  await page.locator(".study .read").click();
  await expect(page.getByLabel("Time zone")).toHaveValue("Cairo");
});
