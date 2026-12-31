import { expect, test } from '@playwright/test';
import { teachingPosts } from '../content/experience';

test('lights the picture lamps when the certificates come into view', async ({ page }) => {
  await page.goto('./');
  const wall = page.locator('[data-wall]');
  const pool = page.locator('.pool').first();
  await expect(wall).toHaveAttribute('data-unlit', '');
  await expect(pool).toHaveCSS('opacity', '0');
  await wall.scrollIntoViewIfNeeded();
  await page.locator('[data-document=tesol]').scrollIntoViewIfNeeded();
  await expect(wall).not.toHaveAttribute('data-unlit');
  await expect(pool).toHaveCSS('opacity', '1');
});

test('keeps the lamps on and the frames still when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('[data-wall]')).not.toHaveAttribute('data-unlit');
  const frame = page.locator('[data-document=tesol]');
  await frame.hover();
  await expect(frame.locator('.box')).toHaveCSS('transform', 'none');
});

test('gives every school the months he taught there', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const months = page.locator('.planner-month');
  await expect(months).toHaveCount(12);
  const edges = await months.evaluateAll((all) => all.map((m) => m.getBoundingClientRect().left));
  const month = (edges[1] ?? 0) - (edges[0] ?? 0);
  for (const post of teachingPosts) {
    const panel = page.locator('.post', {
      has: page.getByRole('heading', { name: post.employer }),
    });
    const box = await panel.boundingBox();
    const span = post.span ? post.span.to - post.span.from : 12;
    expect(box?.x).toBeCloseTo(edges[0] ?? 0, 0);
    expect(Math.round((box?.width ?? 0) / month), post.employer).toBe(Math.min(12, span));
    await expect(panel).toContainText(post.period);
  }
});

test('shows each school its own logo', async ({ page }) => {
  await page.goto('./');
  await page.locator('#experience').scrollIntoViewIfNeeded();
  const logos = page.locator('#experience img');
  await expect(logos).toHaveCount(4);
  for (const logo of await logos.all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect
      .poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
});

test('keeps the logos clear of the duties when text is doubled', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });
  for (const post of await page.locator('.post').all()) {
    const plate = await post.locator('.plate').boundingBox();
    const duties = await post.locator('.post-duties').boundingBox();
    if (!plate || !duties) throw new Error('A panel is missing its logo or its duties.');
    const beside = plate.x + plate.width <= duties.x;
    const above = plate.y + plate.height <= duties.y;
    expect(beside || above).toBe(true);
  }
});
