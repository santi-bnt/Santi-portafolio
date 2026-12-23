import { expect, test } from "@playwright/test";

test("project storytelling is available on project detail pages", async ({ page }) => {
  for (const slug of ["internship-radar", "cuty"]) {
    await page.goto("/projects/" + slug);
    await expect(page.locator(".project-story")).toBeVisible();
    await expect(page.locator(".story-step").first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("reduced motion disables entrance animations, sticky motion, parallax and hidden reveals", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  await expect(page.locator(".hero h1")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".scroll-progress")).toHaveCSS("display", "none");
  for (const stage of await page.locator(".story-stage").all()) await expect(stage).toHaveCSS("position", "relative");
  for (const visual of await page.locator(".small-project-media").all()) await expect(visual).toBeVisible();
  for (const element of await page.locator("[data-reveal]").all()) await expect(element).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("html")).toHaveAttribute("data-motion", "full");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
});

test("projects are available immediately with and without JavaScript", async ({ page, browser }) => {
  await page.goto("/");
  await expect(page.locator(".projects-grid .small-project")).toHaveCount(10);
  const context = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await context.newPage();
  await staticPage.goto("http://localhost:3099/");
  await expect(staticPage.getByRole("heading", { level: 1 })).toContainText("Santiago");
  await expect(staticPage.locator(".projects-grid .small-project")).toHaveCount(10);
  await context.close();
});

test("C.U.T.Y. cover uses the complete CAD render and detail retains photos and repository media", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const card = page.locator(".small-project").filter({ hasText: "Companion Unit That Yaps" });
  const cover = card.locator(".small-project-media img");
  await cover.scrollIntoViewIfNeeded();
  await expect(cover).toHaveAttribute("src", /cuty-v17-front-render/);
  await expect(card.locator(".small-project-media-label")).toHaveText("CAD render");
  await expect.poll(() => cover.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
  await page.screenshot({ path: "test-results/cuty-robot-cover.png" });
  await page.goto("/projects/cuty");
  await expect(page.locator(".detail-image")).toHaveCount(5);
  await expect(page.locator(".detail-image").first().locator("img")).toHaveAttribute("src", /cuty-v17-front-render/);
  await expect(page.locator(".detail-image").first().locator("figcaption")).toHaveText(/CAD render/);
  await expect(page.locator(".detail-image").nth(1).locator("img")).toHaveAttribute("src", /cuty-real/);
  await expect(page.locator(".detail-image").nth(3).locator("img")).toHaveAttribute("src", /cuty-carrier-gerber-top/);
});

test("Radar UI cover and MATT source-interface material stay attributed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const [selector, name] of [[".small-project-media:has(img[src*=radar-interface])", "radar-interface"], ['.small-project-media:has(img[src*="matt-system-illustration"])', "matt-system-illustration"]]) {
      const preview = page.locator(selector);
      await preview.scrollIntoViewIfNeeded();
      await expect(preview.locator("img")).toHaveAttribute("src", new RegExp(name));
      await expect.poll(() => preview.locator("img").evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.screenshot({ path: `test-results/${name}-card-${width}.png` });
    }
  }
  for (const slug of ["internship-radar", "matt"]) {
    await page.goto(`/projects/${slug}`);
    const original = page.locator(`.detail-image:has(img[src*="${slug === "matt" ? "matt-interface" : "radar-interface"}"])`);
    await expect(original).toHaveCount(1);
    await expect(original.locator("figcaption")).toContainText("screenshot");
    await expect(original.locator("a")).toHaveAttribute("href", /^https:\/\/github.com\/santi-bnt\//);
  }
});

test("SkiliAir enclosure and internal hardware images load and enlarge without cropping", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const card = page.locator('[data-project-card="skiliair"]');
    await expect(card.locator("img")).toHaveAttribute("src", /skiliair-enclosure\.webp/);
    await expect(card.locator(".small-project-media-label")).toHaveText("Enclosure visualization");
    await expect.poll(() => card.locator("img").evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    await card.locator(".small-project-heading a").click();
    await expect(page).toHaveURL(/\/projects\/skiliair$/);
    const headerImage = page.locator(".project-header-image");
    await expect(headerImage).toBeVisible();
    await expect(headerImage.locator("img")).toHaveAttribute("src", /skiliair-enclosure\.webp/);
    await expect(headerImage.locator("figcaption")).toHaveText("Enclosure visualization");
    await page.screenshot({ path: `test-results/skiliair-header-${width}.png` });
    const media = page.locator(".detail-image");
    await expect(media).toHaveCount(2);
    await expect(media.nth(0).locator("figcaption")).toContainText("Enclosure Design");
    await expect(media.nth(1).locator("figcaption")).toContainText("Internal Hardware");
    for (const [index, asset] of ["skiliair-enclosure.webp", "skiliair-internal-hardware.webp"].entries()) {
      const figure = media.nth(index);
      await figure.scrollIntoViewIfNeeded();
      const image = figure.locator("img");
      await expect(image).toHaveAttribute("src", new RegExp(asset));
      await expect.poll(() => image.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
      await figure.getByRole("button", { name: /Enlarge image/ }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.locator("img")).toHaveAttribute("src", new RegExp(asset));
      await dialog.getByRole("button", { name: "Close enlarged image" }).click();
      await expect(dialog).toHaveCount(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/skiliair-visual-${width}.png` });
  }
  for (const [slug, asset] of [["dc-motor-control", "webxr-motor-interaction.svg"], ["tic-cat-toe", "tic-cat-toe-vr.svg"]]) {
    await page.goto(`/projects/${slug}`);
    const media = page.locator(".detail-image").first();
    await media.scrollIntoViewIfNeeded();
    await expect(media.locator("img")).toHaveAttribute("src", new RegExp(asset));
    await expect(media.locator("figcaption")).toContainText(/illustrat|reconstruct/i);
    await expect(media.locator("a")).toHaveAttribute("href", /^https:\/\/github.com\/santi-bnt\//);
  }
});

test("MATT scan effect animates and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/images/matt-system-illustration.svg");
  const sweep = page.locator(".scan-sweep");
  await expect(sweep).toHaveCSS("animation-name", "scan-board");
  const initial = await sweep.evaluate(element => getComputedStyle(element).transform);
  await expect.poll(() => sweep.evaluate(element => getComputedStyle(element).transform)).not.toBe(initial);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(sweep).toHaveCSS("animation-name", "none");
  await expect(sweep).toBeVisible();
});

test("illustrated MATT and FPGA covers preserve their reference material", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const asset of ["matt-system-illustration", "fpga-de10-lite-concept"]) {
      const cover = page.locator(`.small-project-media:has(img[src*="${asset}"])`);
      await cover.scrollIntoViewIfNeeded();
      await expect(cover.locator("img")).toHaveCSS("object-fit", "contain");
      const ratio = await cover.locator("img").evaluate(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.width / bounds.height;
      });
      expect(ratio).toBeGreaterThan(1.5);
      expect(ratio).toBeLessThan(2.2);
      await expect.poll(() => cover.locator("img").evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.screenshot({ path: `test-results/${asset}-${width}.png` });
    }
  }
  for (const [slug, imageCount] of [["matt", 3], ["fpga-digital-design", 2]] as const) {
    await page.goto(`/projects/${slug}`);
    await expect(page.locator(".detail-image")).toHaveCount(imageCount);
    await expect(page.locator(".detail-image").first().locator("figcaption")).toContainText(/illustrat|reconstruct/i);
    if (slug === "matt") {
      const assembledRobot = page.locator('.detail-image:has(img[src*="matt-assembled-robot"])');
      await expect(assembledRobot.locator("figcaption")).toContainText("Assembled Robot");
      await expect(assembledRobot.locator("img")).toHaveAttribute("alt", /Assembled MATT writing robot/);
      const assembledAsset = await page.request.get("/images/matt-assembled-robot.webp");
      expect(assembledAsset.ok()).toBe(true);
      expect(assembledAsset.headers()["content-type"]).toContain("image/webp");
      await expect(page.getByRole("heading", { name: "Video Demonstrations" })).toHaveCount(0);
    }
  }
});
