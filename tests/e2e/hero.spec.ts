import { expect, test } from "@playwright/test";

test("shows the point field, honors reduced motion and allows manual playback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Arjun Varma");
  await expect(page.getByRole("searchbox", { name: "Search projects" })).toBeAttached();
  const field = page.getByRole("group", { name: "Point cloud" });
  const canvas = page.locator(".point-field canvas");
  const snapshot = () => canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
  await expect(field.getByRole("button", { name: "Play animation" })).toBeVisible();
  await expect.poll(() => canvas.evaluate((el: HTMLCanvasElement) =>
    el.width === Math.round(el.clientWidth * Math.min(devicePixelRatio, 2))
  )).toBe(true);
  const terrain = await snapshot();
  expect(terrain.length).toBeGreaterThan(5000);
  for (const name of ["Wave", "Torus", "Terrain"]) {
    const button = field.getByRole("button", { name });
    await button.focus();
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(field.locator('[aria-pressed="true"]')).toHaveCount(1);
    await expect.poll(async () => (await snapshot()) === terrain).toBe(name === "Terrain");
  }
  await field.getByRole("button", { name: "Play animation" }).click();
  await expect.poll(async () => (await snapshot()) !== terrain).toBe(true);
  await field.getByRole("button", { name: "Pause animation" }).click();
  await expect(field.getByRole("button", { name: "Play animation" })).toBeVisible();
  await page.getByRole("link", { name: "View work" }).click();
  await expect(page.locator("#work-title")).toBeInViewport();
});

test("keeps the introduction and its controls within the screen", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => {
      const hero = document.querySelector(".hero")!.getBoundingClientRect();
      const controls = document.querySelectorAll("header a, header button, .hero a, .hero button, h1");
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        clipped: Array.from(controls).filter((el) => {
          const bounds = el.getBoundingClientRect();
          return bounds.width && (bounds.left < 0 || bounds.right > innerWidth || bounds.bottom > hero.bottom);
        }).map((el) => el.outerHTML),
      };
    });
    expect(result.overflow).toBeLessThanOrEqual(1);
    expect(result.clipped).toEqual([]);
  }
});
