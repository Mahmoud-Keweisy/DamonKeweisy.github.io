import { expect, test, type Page } from '@playwright/test';
import { film } from '../content/film';

const said = (page: Page) =>
  page
    .locator('[data-current] [data-said]')
    .evaluateAll((words) => words.map((w) => w.textContent));
const seek = (page: Page, second: number) =>
  page.getByRole('slider', { name: 'Position' }).evaluate((input, value) => {
    (input as HTMLInputElement).value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, second);

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  const plays = await page
    .locator('video')
    .evaluate((video: HTMLVideoElement) => video.canPlayType('video/mp4; codecs="avc1.42E01E"'));
  test.skip(!plays, 'This browser build has no H.264 decoder');
  await page.locator('[data-film]').scrollIntoViewIfNeeded();
});

test('waits for a press, then lights his words as he says them', async ({ page }) => {
  const video = page.locator('video');
  await expect(video).toHaveJSProperty('paused', true);
  await expect(video).not.toHaveAttribute('autoplay');
  const height = await page.locator('[data-film]').evaluate((film) => film.clientHeight);

  await page.getByRole('button', { name: 'Play the introduction' }).click();
  await expect.poll(async () => (await said(page)).slice(0, 3)).toEqual(['Good', 'teaching', 'is']);
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(video).toHaveJSProperty('paused', true);

  // In the middle of the fifth line every word that has started is lit, and no other.
  const line = film.lines[4];
  await seek(page, 37);
  await expect
    .poll(async () => (await said(page)).length)
    .toBe(line.starts.filter((start) => start <= 37.15).length);
  await expect(page.locator('[data-current]')).toHaveText(line.text);
  expect(await page.locator('[data-film]').evaluate((element) => element.clientHeight)).toBe(
    height
  );
});

test('stops when it is scrolled away', async ({ page }) => {
  await page.getByRole('button', { name: 'Play the introduction' }).click();
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('video')).toHaveJSProperty('paused', true);
});

test('says so when the film cannot be loaded', async ({ page }) => {
  await page.route('**/introduction.mp4', (route) => route.abort());
  await page.getByRole('button', { name: 'Play the introduction' }).click();
  await expect(page.locator('[data-film-status]')).toContainText('could not be played');
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  await page.locator('summary', { hasText: 'Read what he says' }).click();
  await expect(page.locator('details')).toContainText(film.lines[8].text);

  await page.unroute('**/introduction.mp4');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect.poll(async () => (await said(page)).slice(0, 2)).toEqual(['Good', 'teaching']);
  await expect(page.locator('[data-film-status]')).toBeEmpty();
});
