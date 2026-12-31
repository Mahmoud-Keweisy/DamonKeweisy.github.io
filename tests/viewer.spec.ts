import { createHash } from 'node:crypto';
import { basename } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { documents } from '../content/qualifications';
import issuedFiles from '../scripts/issued.json';

const issued = new Map(Object.entries(issuedFiles));

const frame = (page: Page, id: string) => page.locator(`[data-document=${id}]`);
const viewer = (page: Page) => page.getByRole('dialog');
const drawn = (page: Page, id: string) => page.locator(`[data-sheet=${id}] canvas[data-ready]`);
const sheetWidth = (page: Page, id: string) =>
  page.locator(`[data-sheet=${id}]`).evaluate((element) => element.clientWidth);

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
});

test('draws each original with its facts and links', async ({ page }) => {
  for (const document of documents) {
    await frame(page, document.id).click();
    const dialog = viewer(page);
    await expect(dialog).toHaveAccessibleName(document.title);
    await expect(drawn(page, document.id)).toBeVisible();
    await expect(dialog.getByRole('status')).toHaveText('Showing the original document');
    await expect(
      page.locator(`[data-details=${document.id}]`).getByText(document.status)
    ).toBeVisible();
    await expect(dialog.getByRole('link', { name: /original PDF/ })).toHaveAttribute(
      'href',
      new RegExp(`${document.file}$`)
    );
    if (document.check)
      await expect(dialog.getByRole('link', { name: document.check.label })).toHaveAttribute(
        'href',
        document.check.url
      );
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(frame(page, document.id)).toBeFocused();
  }
});

test('serves the issued files unchanged', async ({ request }) => {
  for (const { file } of documents) {
    const response = await request.get(`.${file}`);
    expect(response.headers()['content-type']).toBe('application/pdf');
    const hash = createHash('sha256')
      .update(await response.body())
      .digest('hex');
    expect(hash).toBe(issued.get(basename(file))?.sha256);
  }
});

test('opens and is fully usable with the keyboard', async ({ page }) => {
  await frame(page, 'tesol').focus();
  await page.keyboard.press('Enter');
  await expect(viewer(page).getByRole('button', { name: 'Close' })).toBeFocused();
  const fitted = await sheetWidth(page, 'tesol');
  await page.keyboard.press('+');
  await expect.poll(() => sheetWidth(page, 'tesol')).toBeGreaterThan(fitted * 1.4);
  await page.keyboard.press('0');
  await expect.poll(() => sheetWidth(page, 'tesol')).toBe(fitted);
  await page.keyboard.press('ArrowRight');
  await expect(viewer(page)).toHaveAccessibleName('Letter of recommendation');
  await page.keyboard.press('ArrowLeft');
  await expect(viewer(page)).toHaveAccessibleName('120-Hour TESOL/TEFL Certificate');
  for (let press = 0; press < 14; press++) {
    await page.keyboard.press('Tab');
    const inside = await page.evaluate(
      () =>
        document.activeElement === document.body ||
        Boolean(document.activeElement?.closest('dialog'))
    );
    expect(inside, 'Focus stays inside the viewer').toBe(true);
  }
});

test('zooms and drags with a mouse', async ({ page }) => {
  await frame(page, 'principles').click();
  await expect(drawn(page, 'principles')).toBeVisible();
  const zoomOut = viewer(page).getByRole('button', { name: 'Zoom out' });
  await expect(zoomOut).toBeDisabled();
  const stage = page.locator('[data-stage]');
  const box = (await stage.boundingBox())!;
  await page.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2);
  await expect(zoomOut).toBeEnabled();
  const before = await stage.evaluate((element) => element.scrollLeft);
  expect(before).toBeGreaterThan(0);
  await page.mouse.move(box.x + 400, box.y + 300);
  await page.mouse.down();
  await page.mouse.move(box.x + 300, box.y + 260, { steps: 5 });
  await page.mouse.up();
  expect(await stage.evaluate((element) => element.scrollLeft)).toBeCloseTo(before + 100, -1);
  await viewer(page).getByRole('button', { name: 'Fit' }).click();
  await expect(zoomOut).toBeDisabled();
});

test('falls back to the preview when the original cannot be drawn', async ({ page }) => {
  await page.route('**/pdfjs/**', (route) => route.abort());
  await frame(page, 'letter').click();
  await expect(viewer(page).getByRole('status')).toHaveText(
    'Showing a preview. The PDF link opens the original.'
  );
  await expect(page.locator('[data-sheet=letter] img')).toBeVisible();
});

test('leaves modified clicks to the browser', async ({ page }) => {
  await frame(page, 'tesol').click({ modifiers: ['ControlOrMeta'] });
  await expect(viewer(page)).toBeHidden();
});

test('has no detectable accessibility faults while open', async ({ page }) => {
  await frame(page, 'acquisition').click();
  await expect(drawn(page, 'acquisition')).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('#viewer').analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)])).toEqual([]);
});

test.describe('on a touch screen', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('opens by tap and enlarges with a pinch', async ({ page, browserName }) => {
    await frame(page, 'tesol').tap();
    await expect(drawn(page, 'tesol')).toBeVisible();
    const fitted = await sheetWidth(page, 'tesol');
    test.skip(browserName !== 'chromium', 'Only Chromium can synthesise a two-finger gesture');
    const session = await page.context().newCDPSession(page);
    const send = (type: 'touchStart' | 'touchMove' | 'touchEnd', spread: number) =>
      session.send('Input.dispatchTouchEvent', {
        type,
        touchPoints:
          type === 'touchEnd'
            ? []
            : [
                { x: 195 - spread, y: 250, id: 0 },
                { x: 195 + spread, y: 250, id: 1 },
              ],
      });
    await send('touchStart', 40);
    for (const spread of [55, 70, 85, 100]) await send('touchMove', spread);
    await send('touchEnd', 100);
    expect(await sheetWidth(page, 'tesol')).toBeGreaterThan(fitted * 2);
  });
});
