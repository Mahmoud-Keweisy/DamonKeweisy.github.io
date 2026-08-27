import { expect, test } from '@playwright/test';

const representativeViewports = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 1366 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
] as const;

test('loads the authoritative teacher portfolio and working contact routes', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Damon Keweisy — English Teacher/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
  await expect(page.getByRole('heading', { level: 1, name: 'Damon Keweisy' })).toBeVisible();
  await expect(
    page.getByText('British English · RP Pronunciation · Communication').first()
  ).toBeVisible();
  await expect(page.locator('body')).not.toContainText(/Mahmoud\s+Keweisy/i);

  await expect(page.getByRole('link', { name: 'DamonKeweisy@gmail.com' })).toHaveAttribute(
    'href',
    'mailto:DamonKeweisy@gmail.com'
  );
  await expect(page.getByRole('link', { name: '+48 729 403 156' })).toHaveAttribute(
    'href',
    'tel:+48729403156'
  );
  await expect(
    page.getByRole('link', { name: 'LinkedIn (opens in a new tab)', exact: true }).last()
  ).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\//);
  await expect(page.getByText('Professional references are available upon request.')).toBeVisible();
});

test('navigation anchors and compact mobile navigation work', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Experience', exact: true }).first().click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.getByRole('heading', { name: 'Teaching in Warsaw.' })).toBeInViewport();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menuButton = page.locator('button[aria-controls="mobile-navigation"]');
  await expect(menuButton).toHaveAccessibleName('Menu');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await expect(menuButton).toHaveAccessibleName('Close');
  await page.keyboard.press('Escape');
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expect(menuButton).toBeFocused();

  await menuButton.click();
  await page.getByRole('link', { name: 'Certificates', exact: true }).last().click();
  await expect(page).toHaveURL(/#certificates$/);
  await expect
    .poll(() =>
      page
        .locator('#mobile-navigation')
        .evaluate((navigation) => !navigation.contains(document.activeElement))
    )
    .toBe(true);
});

test('all four original PDF documents render and verification annotations remain interactive', async ({
  page,
  request,
}) => {
  await page.goto('/#certificates');
  const records = page.locator('.certificate-record');
  await expect(records).toHaveCount(4);

  for (let index = 0; index < 4; index += 1) {
    const record = records.nth(index);
    await record.scrollIntoViewIfNeeded();
    const shell = record.locator('.certificate-document-shell');
    await expect(shell).toHaveAttribute('data-render-state', 'ready', { timeout: 30_000 });
    const canvas = record.locator('[data-certificate-canvas]');
    await expect(canvas).toBeVisible();
    expect(
      await canvas.evaluate((element) => (element as HTMLCanvasElement).width)
    ).toBeGreaterThan(100);
  }

  const firstCanvas = records.first().locator('[data-certificate-canvas]');
  const initialCanvasWidth = await firstCanvas.evaluate(
    (element) => (element as HTMLCanvasElement).width
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await expect
    .poll(() => firstCanvas.evaluate((element) => (element as HTMLCanvasElement).width))
    .not.toBe(initialCanvasWidth);
  await expect(records.first().locator('.certificate-document-shell')).toHaveAttribute(
    'data-render-state',
    'ready',
    { timeout: 30_000 }
  );

  const [canvasBox, shellBox] = await Promise.all([
    firstCanvas.boundingBox(),
    records.first().locator('.certificate-document-shell').boundingBox(),
  ]);
  expect(canvasBox).not.toBeNull();
  expect(shellBox).not.toBeNull();
  expect(Math.abs((canvasBox?.width ?? 0) - (shellBox?.width ?? 0))).toBeLessThanOrEqual(2);
  const mobileViewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
  expect(shellBox?.width ?? Number.POSITIVE_INFINITY).toBeLessThan(mobileViewportWidth);
  expect((shellBox?.x ?? 0) + (shellBox?.width ?? 0)).toBeLessThanOrEqual(mobileViewportWidth);

  const annotationLinks = page.locator('.pdf-annotation');
  await expect(annotationLinks).toHaveCount(2);
  await expect(annotationLinks.first()).toHaveAttribute(
    'href',
    'https://coursera.org/verify/W8KNQX3EN9MX'
  );
  await annotationLinks.first().focus();
  await expect(annotationLinks.first()).toBeFocused();

  const pdfLinks = page.getByRole('link', { name: 'Open PDF (opens in a new tab)' });
  await expect(pdfLinks).toHaveCount(4);
  for (const link of await pdfLinks.all()) {
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^\/certificates\/.+\.pdf$/);
    const response = await request.get(href ?? '');
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('application/pdf');
  }
});

test('the published introduction has accessible media, transcript and ending controls', async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#introduction');
  const stage = page.locator('.introduction-stage');
  await expect(stage).toBeVisible();

  await expect(stage).toHaveAttribute('data-video-available', 'true');
  const video = page.getByLabel('Damon Keweisy teacher introduction');
  await expect(video).toHaveAttribute('controls', '');
  await expect(video).toHaveAttribute('poster', '/media/damon-keweisy-introduction-poster.jpg');
  await expect(video.locator('source')).toHaveAttribute(
    'src',
    '/media/damon-keweisy-introduction.mp4'
  );
  // The source film has burned-in English captions. A second HTML track would
  // overlap them, so the verified VTT is maintained as a companion asset and
  // the adjacent transcript supplies the selectable text alternative.
  await expect(video.locator('track')).toHaveCount(0);
  await expect(page.getByText('Read transcript')).toBeVisible();

  for (const asset of [
    '/media/damon-keweisy-introduction.mp4',
    '/media/damon-keweisy-introduction-poster.jpg',
    '/media/damon-keweisy-introduction.en-GB.vtt',
  ]) {
    const response = await request.get(asset);
    expect(response.ok(), asset).toBeTruthy();
  }

  await expect
    .poll(() => video.evaluate((element) => (element as HTMLVideoElement).duration))
    .toBeGreaterThan(78);

  const [videoBox, mediaBox, videoFit] = await Promise.all([
    video.boundingBox(),
    stage.locator('.introduction-media').boundingBox(),
    video.evaluate((element) => getComputedStyle(element).objectFit),
  ]);
  expect(videoBox).not.toBeNull();
  expect(mediaBox).not.toBeNull();
  expect(videoFit).toBe('contain');
  expect(videoBox?.width ?? 0).toBeCloseTo(mediaBox?.width ?? 0, 0);
  expect(videoBox?.height ?? 0).toBeCloseTo(mediaBox?.height ?? 0, 0);

  await video.focus();
  await expect(video).toBeFocused();
  await video.dispatchEvent('ended');
  await expect(stage).toHaveAttribute('data-ended', 'true');
  const endCard = stage.locator('.introduction-end-card');
  await expect(endCard).toHaveAttribute('aria-hidden', 'false');
  await expect(endCard).toBeFocused();
  await expect(endCard.getByRole('link', { name: 'DamonKeweisy@gmail.com' })).toBeVisible();
  await expect(endCard.getByRole('link', { name: '+48 729 403 156' })).toBeVisible();
  await expect(endCard.getByRole('link', { name: 'Get in Touch' })).toBeVisible();
  await expect(endCard.getByRole('link', { name: /LinkedIn/ })).toBeVisible();
  const endCardHeight = await endCard.evaluate((element) => ({
    client: element.clientHeight,
    scroll: element.scrollHeight,
  }));
  expect(endCardHeight.scroll).toBeLessThanOrEqual(endCardHeight.client);

  const replay = endCard.locator('button.action-button');
  await expect(replay).toHaveAccessibleName('Replay Introduction');
  await expect(replay).toBeVisible();
  await replay.click();
  await expect(stage).toHaveAttribute('data-ended', 'false');
  await expect(endCard).toHaveAttribute('aria-hidden', 'true');
  await expect(replay).toHaveAttribute('tabindex', '-1');
  await expect(video).toBeFocused();
});

test('keyboard focus and reduced-motion behaviour remain usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  if (!(await skipLink.evaluate((element) => element === document.activeElement))) {
    await skipLink.focus();
  }
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator('#main-content')).toBeFocused();
  expect(
    await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior)
  ).toBe('auto');
});

test('has no horizontal overflow at all required representative viewports', async ({ page }) => {
  await page.goto('/');

  for (const viewport of representativeViewports) {
    await page.setViewportSize(viewport);
    await page.waitForTimeout(50);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document, `${viewport.width}×${viewport.height}`).toBeLessThanOrEqual(
      dimensions.viewport + 1
    );
  }
});

test('the UK-English 404 experience returns a clear home route', async ({ page }) => {
  const response = await page.goto('/missing-portfolio-page/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('lesson plan');
  await expect(page.getByRole('link', { name: 'Return Home' })).toHaveAttribute('href', '/');
});
