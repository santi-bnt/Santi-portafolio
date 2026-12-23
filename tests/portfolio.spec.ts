import { expect, test } from "@playwright/test";
import { projects } from "../data/projects";

test("hero discipline separators render as middle dots", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero .eyebrow")).toContainText("Robotics · Embedded · Software");
  await expect(page.locator(".hero-meta-line")).toContainText("· Expected graduation:");
});

test("startup intro plays again after refreshing the homepage", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const intro = page.locator(".startup-intro");
  await expect(intro).toHaveAttribute("data-state", "playing");
  await expect(intro).toBeVisible();
  await page.reload();
  await expect(intro).toHaveAttribute("data-state", "playing");
  await expect(intro).toBeVisible();
});

test("DC motor detail uses one local player with a Drive alternative after Overview", async ({ page }) => {
  await page.goto("/projects/dc-motor-control");
  await expect(page.getByRole("heading", { name: "Video Demonstrations" })).toBeVisible();
  const video = page.locator(".project-video-card");
  await expect(video).toHaveCount(1);
  await expect(video).toContainText("DC Motor Control with Meta Quest");
  await expect(video.locator("video")).toHaveAttribute("preload", "none");
  await expect(video.locator("video source")).toHaveAttribute("src", "/videos/dc-motor.mp4");
  await expect(video.locator("video")).toHaveAttribute("poster", "/images/dc-motor-video.jpg");
  await expect(video.getByRole("link", { name: "Google Drive alternative" })).toHaveAttribute("href", "https://drive.google.com/file/d/12N1Gltyewns34_CadHbi_T2PODK1XmWu/view?usp=sharing");
  expect(await page.locator("#overview").evaluate(element => element.parentElement?.nextElementSibling?.getAttribute("aria-labelledby"))).toBe("demonstrations");
  await expect(video.locator(".eyebrow")).toHaveCount(0);
});

test("video demonstrations follow Overview and use clean UTF-8 icons on mobile and desktop", async ({ page }) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ["dc-motor-control", "tic-cat-toe"]) {
      await page.goto(`/projects/${slug}`);
      expect(await page.locator("#overview").evaluate(element => element.parentElement?.nextElementSibling?.getAttribute("aria-labelledby"))).toBe("demonstrations");
      expect(await page.locator("main").innerText()).not.toMatch(/ÃƒÆ’|Ãƒâ€š|ÃƒÂ¢(?:Ã¢â‚¬Â |Ã¢â‚¬â€œ|Ã¢â€šÂ¬)/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator("#demonstrations")).toBeVisible();
    }
  }
});

test("Tic-Cat-Toe detail shows both real team video demonstrations", async ({ page }) => {
  await page.goto("/projects/tic-cat-toe");
  await expect(page.getByRole("heading", { name: "Video Demonstrations" })).toBeVisible();
  await expect(page.locator(".team-project-label")).toHaveText("Team Project");
  await expect(page.getByRole("heading", { name: "Technical Implementation" })).toBeVisible();
  await expect(page.locator("#built").locator("..")).toContainText("ESP32-S3 coordinates the Quest game, BLE state, LDR cell detection, and Y-axis position control");
  await expect(page.locator("#built").locator("..")).toContainText("separate ESP32 controls the X axis");
  await expect(page.locator("#built").locator("..")).toContainText("Both axes use encoder-based PID position control");
  await expect(page.locator("#built").locator("..")).toContainText("automatic homing");
  await expect(page.locator("main")).not.toContainText(/individual contribution boundaries|complete physical validation|older non-homing firmware|third-row coordinate/i);
  await expect(page.locator(".detail-image figcaption")).toContainText("Concept illustration");
  await expect(page.getByRole("heading", { name: "Repository & Documentation" })).toBeVisible();
  const videos = page.locator(".project-video-card");
  await expect(videos).toHaveCount(2);
  await expect(videos.nth(0)).toContainText("Initial Hardware Integration Test");
  await expect(videos.nth(0).locator("a")).toHaveAttribute("href", "https://drive.google.com/file/d/1nqwA9axBqRkADD1vAZuHD0s31LBe4D8G/view?usp=sharing");
  await expect(videos.nth(1)).toContainText("Mixed Reality Gameplay Demonstration");
  await expect(videos.nth(1).locator("a")).toHaveAttribute("href", "https://drive.google.com/file/d/1JBA71WN50Dz40CQce6cUPVEovs9jez5n/view?usp=sharing");
  for (const image of await videos.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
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
  await expect(page.locator(".small-project")).toHaveCount(projects.filter(project => project.categories.includes("Hardware")).length);
  await expect(page.locator("#project-results")).not.toContainText("Internship Radar");
  await page.getByRole("button", { name: /^All/ }).click();
  await expect(page.locator(".small-project")).toHaveCount(projects.length);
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
    await expect.poll(() => card.locator("img").evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(card.locator(".small-project-media-label")).toHaveText("CAD render");
    await expect(card).not.toContainText(/PID|closed.loop|angular feedback|physical validation|experimental|pending/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await card.screenshot({ path: `test-results/tuki-card-${width}.png` });
    for (const filter of ["Robotics", "Embedded"]) {
      await page.getByRole("button", { name: filter, exact: true }).click();
      await expect(card).toBeVisible();
    }
    await page.getByRole("button", { name: "Software", exact: true }).click();
    await expect(card).toHaveCount(0);
    await page.getByRole("button", { name: /^All/ }).click();
    await card.locator(".small-project-heading h3 a").click();
    await expect(page).toHaveURL(/\/projects\/tuki$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("TUKI.");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveAttribute("href", "https://tuki-arm.vercel.app/");
    await expect(page.locator(".detail-image")).toHaveCount(2);
    await expect(page.locator(".detail-image").first().locator("img")).toHaveAttribute("src", /tuki-v2n-v4-r1/);
    await expect(page.getByRole("heading", { name: "Technical Implementation" })).toBeVisible();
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

test("project pages use concise editorial sections and avoid audit phrasing", async ({ page }) => {
  const auditLanguage = /individual contribution boundaries|complete physical validation is not asserted|the repository contains|the repository documents|evidence & boundaries|not evidence of completed implementation|not evidence of physical validation|this portfolio does not|the repository does not record/i;
  for (const project of projects) {
    await page.goto(`/projects/${project.slug}`);
    const body = await page.locator("main").innerText();
    expect(body, project.slug).not.toMatch(auditLanguage);
    await expect(page.getByRole("heading", { name: "Project Overview" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "System Architecture" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technologies" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Repository & Documentation" })).toHaveCount(project.sources.length ? 1 : 0);
  }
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
    await card.locator(".small-project-heading h3 a").click();
    await expect(page).toHaveURL(/\/projects\/satzivo$/);
    await expect(page.locator("h1")).toContainText("satzivo");
    await expect(page.locator("main")).toContainText("user-scoped database policies");
    await expect(page.locator(".detail-image img")).toHaveCount(1);
    await expect(page.locator(".detail-image img").first()).toHaveAttribute("src", /satzivo-dashboard-redacted/);
    await expect(page.locator(".project-video-copy strong", { hasText: "Goethe A2 Exam Practice Walkthrough" })).toBeVisible();
    await expect(page.locator(".project-video-player source")).toHaveAttribute("src", "/videos/satzivo-demo.mp4");
    await expect(page.locator(".project-video-alternative")).toHaveAttribute("href", "https://drive.google.com/file/d/1AOjbEf_U9s-lnWiXif5zwVtcDVHIORFz/view?usp=sharing");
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
    await expect(card.getByRole("link", { name: "Website" })).toHaveAttribute("href", "https://cuty.mx");
    await expect(card.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/santi-bnt/C.U.T.Y");
  await expect(card.locator("img").first()).toHaveAttribute("alt", /CAD render of the complete white C\.U\.T\.Y\./);
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => card.locator("img").first().evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(card).not.toContainText("Future UART");
    await card.locator(".small-project-heading h3 a").click();
    await expect(page).toHaveURL(/\/projects\/cuty$/);
    await expect(page.getByRole("heading", { name: "C.U.T.Y", exact: false })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technical Implementation" })).toBeVisible();
    await expect(page.locator(".team-project-label")).toHaveText("Team Project");
    await expect(page.locator("#built").locator("..")).toContainText("Team-developed STM32F401 C firmware uses FreeRTOS/CMSIS-RTOS2");
    await expect(page.locator("#built").locator("..")).toContainText("profile-gated PWM for HEAD_PAN, LEFT_ARM, and RIGHT_ARM");
    await expect(page.locator("main")).not.toContainText(/individual subsystem ownership|does not record all 19 validation stages/i);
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
    await expect(page.getByRole("heading", { name: "Project Overview", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "System Architecture", exact: true })).toBeVisible();
    if (project.githubUrl) {
      await expect(page.getByRole("link", { name: "View Source", exact: true })).toHaveAttribute("href", project.githubUrl);
    } else {
      await expect(page.getByRole("link", { name: "View Source", exact: true })).toHaveCount(0);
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
  expect(remotePc?.images[0]?.caption).toBe("Concept illustration.");

  for (const viewport of [
    { width: 1440, height: 1100, columns: 3 },
    { width: 900, height: 1100, columns: 2 },
    { width: 768, height: 1100, columns: 2 },
    { width: 375, height: 1100, columns: 1 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");
    const card = page.locator(".small-project").filter({ has: page.getByRole("heading", { name: "Remote PC" }) });
    if (viewport.width >= 1024) await expect(card).toHaveCSS("flex-direction", "row");
    else await expect(card).toHaveCSS("flex-direction", "column");
    await card.scrollIntoViewIfNeeded();
    const conceptImage = card.locator("img");
    await expect(conceptImage).toBeVisible();
    await expect.poll(() => conceptImage.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(card.locator(".small-project-media-label")).toHaveText("Concept illustration");
    const grid = page.locator(".projects-grid");
    const columns = await grid.evaluate(element => getComputedStyle(element).gridTemplateColumns.split(" ").length);
    const expectedColumns = viewport.width >= 1024 ? 3 : viewport.width >= 768 ? 2 : 1;
    expect(columns).toBe(expectedColumns);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const coverRatios = await page.locator(".small-project-media img").evaluateAll(images => images.map(image => {
      const bounds = image.getBoundingClientRect();
      return bounds.width / bounds.height;
    }));
    for (const ratio of coverRatios) expect(ratio).toBeGreaterThan(0.5);
    for (const ratio of coverRatios) expect(ratio).toBeLessThan(2.2);
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.locator(".site-header").evaluate(element => { (element as HTMLElement).style.visibility = "hidden"; });
    await page.locator(".projects-grid").screenshot({ path: `test-results/remote-pc-projects-${viewport.width}.png` });
  }

  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto("/projects/remote-pc");
  const detailImage = page.getByRole("img", { name: /conceptual illustration of a laptop/i });
  await detailImage.scrollIntoViewIfNeeded();
  await expect(detailImage).toBeVisible();
  await expect.poll(() => detailImage.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".detail-image figcaption")).toContainText("Concept illustration");
  await expect(page.locator(".detail-image figcaption a")).toHaveAttribute("href", /ARCHITECTURE\.md$/);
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
  await expect(page.getByRole("heading", { level: 1 })).toContainText("This route");
});
