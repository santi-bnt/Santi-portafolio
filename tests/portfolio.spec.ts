import { expect, test } from "@playwright/test";
import { projects } from "../data/projects";

test("DC motor detail plays its local recording and links the Drive alternative", async ({ page }) => {
  await page.goto("/projects/dc-motor-control");
  await expect(page.getByRole("heading", { name: "Video Demonstrations" })).toBeVisible();
  const video = page.locator(".project-video-card");
  await expect(video).toHaveCount(1);
  await expect(video).toContainText("DC Motor Control with Meta Quest");
  await expect(video.locator("video")).toHaveAttribute("preload", "none");
  await expect(video.locator("video source")).toHaveAttribute("src", "/videos/dc-motor.mp4");
  await expect(video.locator("video")).toHaveAttribute("poster", "/images/dc-motor-video.jpg");
  await expect(video.getByRole("link", { name: /Google Drive alternative/ })).toHaveAttribute("href", "https://drive.google.com/file/d/12N1Gltyewns34_CadHbi_T2PODK1XmWu/view?usp=sharing");
  expect(await page.locator("#overview").evaluate(element => element.parentElement?.nextElementSibling?.getAttribute("aria-labelledby"))).toBe("demonstrations");
  await expect(video.locator(".eyebrow")).toHaveCount(0);
});

test("Tic-Cat-Toe detail shows both real team video demonstrations", async ({ page }) => {
  await page.goto("/projects/tic-cat-toe");
  await expect(page.getByRole("heading", { name: "Video Demonstrations" })).toBeVisible();
  await expect(page.locator("#built").locator("..")).toContainText("Team project");
  const videos = page.locator(".project-video-card");
  await expect(videos).toHaveCount(2);
  await expect(videos.nth(0)).toContainText("prueba 1");
  await expect(videos.nth(0).locator("a")).toHaveAttribute("href", "https://drive.google.com/file/d/1nqwA9axBqRkADD1vAZuHD0s31LBe4D8G/view?usp=sharing");
  await expect(videos.nth(1)).toContainText("Video funcionando");
  await expect(videos.nth(1).locator("a")).toHaveAttribute("href", "https://drive.google.com/file/d/1JBA71WN50Dz40CQce6cUPVEovs9jez5n/view?usp=sharing");
  for (const image of await videos.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
  }
});

test("Video demonstrations fit mobile and desktop project pages", async ({ page }) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ["dc-motor-control", "tic-cat-toe"]) {
      await page.goto(`/projects/${slug}`);
      const section = page.locator("#demonstrations");
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeVisible();
      expect(await page.locator("#overview").evaluate(element => element.parentElement?.nextElementSibling?.getAttribute("aria-labelledby"))).toBe("demonstrations");
      await expect(page.locator(".project-video-copy .eyebrow")).toHaveCount(0);
      expect(await page.locator("main").innerText()).not.toMatch(/Ã|Â|â(?:†|–|€)/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const cards = await page.locator(".project-video-card").evaluateAll(elements => elements.map(element => element.getBoundingClientRect().width));
      expect(cards.length).toBe(slug === "dc-motor-control" ? 1 : 2);
      expect(cards.every(cardWidth => cardWidth > 0 && cardWidth <= width)).toBe(true);
      await page.locator(".project-video-grid").screenshot({ path: `test-results/video-demos-${slug}-${width}.png` });
    }
  }
});

for (const width of [375, 768, 1440]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${width}px / ${colorScheme}: responsive content, images and no browser errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      const response = await page.goto("/");
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Santiago");
      await expect(page.getByRole("navigation")).toBeVisible();
      await expect(page.locator(".small-project")).toHaveCount(projects.length);
      for (const img of await page.locator("img").all()) {
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
      }
      await page.locator("#contact").scrollIntoViewIfNeeded();
      await expect(page.locator("#contact")).toBeVisible();
      await expect.poll(() => page.locator("img").evaluateAll(images => images.every(img => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0))).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const clipped = await page.locator("a, button, h1, h2, h3").evaluateAll(elements => elements.filter(element => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && (rect.right > innerWidth + 1 || rect.left < -1) && !element.classList.contains("skip-link");
      }).map(element => element.textContent));
      expect(clipped).toEqual([]);
      expect(errors).toEqual([]);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `test-results/portfolio-${width}-${colorScheme}.png`, fullPage: true });
      await page.screenshot({ path: `test-results/viewport-${width}-${colorScheme}.png` });
    });
  }
}

test("filters show the correct area and can be reset", async ({ page }) => {
  await page.goto("/");
  const hardware = page.getByRole("button", { name: "Hardware", exact: true });
  await hardware.focus();
  await page.keyboard.press("Enter");
  await expect(hardware).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".featured-project")).toHaveCount(2);
  await expect(page.locator(".small-project")).toHaveCount(projects.filter(project => !project.featured && project.categories.includes("Hardware")).length);
  await expect(page.locator("#project-results")).not.toContainText("Internship Radar");
  await page.getByRole("button", { name: /^All/ }).click();
  await expect(page.locator(".featured-project")).toHaveCount(projects.filter(project => project.featured).length);
  await expect(page.locator(".small-project")).toHaveCount(projects.filter(project => !project.featured).length);
});

test("TUKI uses the existing featured card, authentic imagery, filters and detail route", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    const card = page.locator(".small-project").filter({ has: page.getByRole("heading", { name: "TUKI", exact: true }) });
    await card.scrollIntoViewIfNeeded();
    await expect(card.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/santi-bnt/T.U.K.I.");
    await expect(card.getByRole("link", { name: "Website" })).toHaveAttribute("href", "https://tuki-arm.vercel.app/");
    await expect.poll(() => card.locator("img").evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(card.locator(".small-project-caption")).toContainText("V2N + V4 R1");
    await expect(card).not.toContainText(/PID|closed.loop|angular feedback|physical validation|experimental|pending/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await card.screenshot({ path: `test-results/tuki-card-${width}.png` });
    for (const filter of ["Robotics", "Embedded"]) {
      await page.getByRole("button", { name: filter, exact: true }).click();
      await expect(card).toBeVisible();
    }
    await page.getByRole("button", { name: "Software", exact: true }).click();
    await expect(card).toHaveCount(1);
      await expect(card).not.toBeVisible();
    await page.getByRole("button", { name: /^All/ }).click();
    await card.getByRole("link", { name: "Project details" }).click();
    await expect(page).toHaveURL(/\/projects\/tuki$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("TUKI.");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveAttribute("href", "https://tuki-arm.vercel.app/");
    await expect(page.locator(".detail-image")).toHaveCount(2);
    await expect(page.locator(".detail-image").first().locator("img")).toHaveAttribute("src", /tuki-v2n-v4-r1/);
    await expect(page.locator("#status").locator("..")).toContainText("browser runs simulation separately from the firmware");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const img of await page.locator(".detail-image img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `test-results/tuki-detail-${width}.png`, fullPage: true });
  }
  expect(errors).toEqual([]);
});

test("satzivo stays linked to its live app and verified project detail", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.getByRole("button", { name: "Software", exact: true }).click();
    const card = page.locator(".small-project").filter({ has: page.getByRole("heading", { name: "satzivo", exact: true }) });
    await expect(card).toBeVisible();
    await expect(card.getByRole("link", { name: "Website" })).toHaveAttribute("href", "https://satzivo.vercel.app");
    await expect(card.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/santi-bnt/satzivo");
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => card.locator("img").evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    await page.screenshot({ path: `test-results/satzivo-card-${width}.png` });
    await card.getByRole("link", { name: "Project details" }).click();
    await expect(page).toHaveURL(/\/projects\/satzivo$/);
    await expect(page.locator("h1")).toContainText("satzivo");
    await expect(page.locator("#status").locator("..")).toContainText("Authenticated learning flows were not exercised");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("C.U.T.Y. presents team scope, current implementation, authentic media and demos", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    const card = page.locator(".small-project").filter({ hasText: "Companion Unit That Yaps" });
    await expect(card).toBeVisible();
    await expect(card.getByRole("link", { name: "Visit Website" })).toHaveAttribute("href", "https://cuty.mx");
    await expect(card.getByRole("link", { name: "View Source" })).toHaveAttribute("href", "https://github.com/santi-bnt/C.U.T.Y");
    await expect(card.locator("img").first()).toHaveAttribute("alt", /Photograph of the assembled C\.U\.T\.Y\./);
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => card.locator("img").first().evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(card).not.toContainText("Future UART");
    await card.getByRole("link", { name: "Project details" }).click();
    await expect(page).toHaveURL(/\/projects\/cuty$/);
    await expect(page.getByRole("heading", { name: "C.U.T.Y", exact: false })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Team implementation" })).toBeVisible();
    await expect(page.locator("#built").locator("..")).toContainText("Team project");
    await expect(page.locator("#status").locator("..")).toContainText("profile-gated three-axis PWM");
    await expect(page.locator("#status").locator("..")).toContainText("does not record all 19 validation stages");
    await expect(page.locator("#status").locator("..")).not.toContainText("No firmware UART or STM32 implementation");
    await expect(page.locator("#status").locator("..")).not.toContainText("physical motion and PCB validation pending");
    await expect(page.locator("#demonstrations")).toBeVisible();
    const videos = page.locator(".project-video-card");
    await expect(videos).toHaveCount(2);
    await expect(videos.nth(0).locator("a")).toHaveAttribute("href", "https://drive.google.com/file/d/18gS6-x06Or9xOns-f3th8akWCQ4lYdX0/view?usp=sharing");
    await expect(videos.nth(0)).toContainText("Touchscreen menu on Raspberry Pi 5");
    await expect(videos.nth(1).locator("a")).toHaveAttribute("href", "https://drive.google.com/file/d/18wS_ljNYKt5sPT36ad47nEqohMF8MrIP/view?usp=sharing");
    await expect(videos.nth(1)).toContainText("Animated face and camera interaction");
    const images = page.locator(".cuty-material-grid img, .project-video-thumb img");
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/cuty-detail-${width}.png`, fullPage: true });
  }
});

test("manual theme persists; system mode follows device preference", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByLabel("Color theme").selectOption("dark");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe("dark");
  await page.reload();
  await expect(page.getByLabel("Color theme")).toHaveValue("dark");
  await page.getByLabel("Color theme").selectOption("system");
  await page.emulateMedia({ colorScheme: "light" });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe("light");
  await page.emulateMedia({ colorScheme: "dark" });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe("dark");
});

test("all project routes render evidence, source links and responsive architecture", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const project of projects) {
    const response = await page.goto(`/projects/${project.slug}`);
    expect(response?.status(), `route failed for project ${project.slug}`).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(project.name);
    await expect(page.getByRole("heading", { name: "Current status", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Architecture", exact: true })).toBeVisible();
    if (project.githubUrl) {
      await expect(page.getByRole("link", { name: "View Source", exact: true })).toHaveAttribute("href", project.githubUrl);
    } else {
      await expect(page.getByRole("link", { name: "View Source", exact: true })).toHaveCount(0);
      await expect(page.getByText(/source release is pending/i)).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator("img").evaluateAll(images => images.forEach(image => { if (image instanceof HTMLImageElement) image.loading = "eager"; }));
    await expect.poll(() => page.locator("img").evaluateAll(images => images.every(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))).toBe(true);
    await page.locator("footer").scrollIntoViewIfNeeded();
    if (project.slug === "cuty") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `test-results/cuty-${width}-light.png`, fullPage: true });
    }
    }
  }
  expect(errors).toEqual([]);
});

test("Remote PC concept art is labeled and project grid centers partial rows at each breakpoint", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const remotePc = projects.find(project => project.slug === "remote-pc");
  expect(remotePc?.images[0]?.kind).toBe("illustration");
  expect(remotePc?.images[0]?.caption).toMatch(/concept illustration.*not a photograph.*physical validation/i);

  for (const viewport of [
    { width: 1440, height: 1100, columns: 3 },
    { width: 900, height: 1100, columns: 2 },
    { width: 768, height: 1100, columns: 2 },
    { width: 375, height: 1100, columns: 1 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");
    const card = page.locator(".small-project").filter({ has: page.getByRole("heading", { name: "Remote PC" }) });
    await card.scrollIntoViewIfNeeded();
    const conceptImage = card.locator("img");
    await expect(conceptImage).toBeVisible();
    await expect.poll(() => conceptImage.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(card.locator(".small-project-caption")).toContainText("not a photograph of the prototype");
    const grid = page.locator(".projects-grid");
    const layout = await grid.evaluate(element => {
      const children = [...element.children] as HTMLElement[];
      return {
        cardWidthRatio: (children[0].getBoundingClientRect().width / element.getBoundingClientRect().width),
        allCardWidthsMatch: children.every(card => Math.abs(card.getBoundingClientRect().width - children[0].getBoundingClientRect().width) < 1),
        count: children.length,
        gridBackground: getComputedStyle(element).backgroundColor,
        remainderThree: Number(element.getAttribute("data-remainder-three")),
        remainderTwo: Number(element.getAttribute("data-remainder-two")),
        lastStart: getComputedStyle(children.at(-1)!).gridColumnStart,
        penultimateStart: getComputedStyle(children.at(-2)!).gridColumnStart,
      };
    });
    expect(layout.cardWidthRatio, JSON.stringify({ viewport, layout })).toBeGreaterThan(1 / viewport.columns - 0.03);
    expect(layout.cardWidthRatio).toBeLessThan(1 / viewport.columns + 0.03);
    expect(layout.allCardWidthsMatch).toBe(true);
    expect(layout.gridBackground).toBe("rgba(0, 0, 0, 0)");
    const coverRatios = await page.locator(".small-project-media img").evaluateAll(images => images.map(image => {
      const bounds = image.getBoundingClientRect();
      return bounds.width / bounds.height;
    }));
    for (const ratio of coverRatios) expect(ratio).toBeGreaterThan(1.74);
    for (const ratio of coverRatios) expect(ratio).toBeLessThan(1.81);
    if (viewport.width >= 1024 && layout.remainderThree === 1) expect(layout.lastStart).toBe("3");
    if (viewport.width >= 1024 && layout.remainderThree === 2) {
      expect(layout.penultimateStart).toBe("2");
      expect(layout.lastStart).toBe("4");
    }
    if (viewport.width >= 768 && viewport.width < 1024 && layout.remainderTwo === 1) expect(layout.lastStart).toBe("2");
    if (viewport.columns === 1) expect(layout.lastStart).toBe("1");
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.locator(".site-header").evaluate(element => { (element as HTMLElement).style.visibility = "hidden"; });
    await page.locator(".more-projects").screenshot({ path: `test-results/remote-pc-projects-${viewport.width}.png` });
  }

  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto("/projects/remote-pc");
  const detailImage = page.getByRole("img", { name: /Original conceptual illustration/ });
  await detailImage.scrollIntoViewIfNeeded();
  await expect(detailImage).toBeVisible();
  await expect.poll(() => detailImage.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByText(/not a photograph of the prototype or evidence of physical validation/i)).toBeVisible();
  await page.locator(".site-header").evaluate(element => { (element as HTMLElement).style.visibility = "hidden"; });
  await page.locator(".detail-image").screenshot({ path: "test-results/remote-pc-detail-1440.png" });
});

test("keyboard users can skip the navigation", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content", exact: true });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("unverified contact details and CV stay hidden; unknown projects return 404", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Resume", exact: true })).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  const response = await page.goto("/projects/missing-project");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("This route doesn’t connect");
});
