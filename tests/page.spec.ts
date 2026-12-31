import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { profile } from '../content/profile';
import { released, siteUrl } from '../content/site';

const widths = [
  320, 360, 375, 390, 393, 430, 600, 768, 820, 1024, 1180, 1280, 1440, 1728, 1920,
] as const;
const landscape = [
  [667, 375],
  [844, 390],
  [932, 430],
  [1180, 820],
] as const;

const overflow = (page: Page) =>
  page.evaluate(() => {
    const limit = document.documentElement.clientWidth;
    const inScroller = (element: Element) =>
      element.closest('.notebook, .viewer, .daylight, .pool');
    return {
      page: document.documentElement.scrollWidth - limit,
      parts: [...document.querySelectorAll('main *, footer *')]
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return box.width > 0 && box.right > limit + 1 && !inScroller(element);
        })
        .map((element) => `${element.tagName}.${element.className}`),
    };
  });

test('states who he is, what he teaches and where, in British English', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mahmoud Keweisy');
  await expect(page.getByText('English Teacher, Primary and Early Years')).toBeVisible();
  await expect(page.getByText('In progress, expected June 2027')).toBeVisible();
  await expect(
    page.getByText('They are not records of specific lessons previously taught.')
  ).toBeVisible();
  await expect(page.locator('body')).not.toContainText(/preply|german/i);
});

test('has complete, consistent metadata', async ({ page, request }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('Mahmoud Keweisy, English teacher in Warsaw');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', siteUrl);
  await expect(page.locator('meta[name=robots]')).toHaveAttribute(
    'content',
    released ? /^index/ : /^noindex/
  );
  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  const local = image?.replace(siteUrl, './') ?? '';
  expect((await request.get(local)).headers()['content-type']).toBe('image/jpeg');
  expect(await (await request.get('sitemap.xml')).text()).toContain(siteUrl);
});

test('sends nothing to other hosts and loads no PDF or film at first', async ({ page }) => {
  const requests: string[] = [];
  const problems: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  await page.goto('./', { waitUntil: 'networkidle' });
  const { origin } = new URL(page.url());
  const outside = (url: string) => !url.startsWith(origin) && !url.startsWith('data:');
  expect(requests.filter(outside)).toEqual([]);
  expect(requests.filter((url) => /\.(pdf|mjs|mp4|vtt)$/.test(url))).toEqual([]);
  expect(problems).toEqual([]);
});

test('navigation reaches every section without hiding its heading', async ({ page }) => {
  await page.goto('./');
  for (const name of ['Experience', 'Qualifications', 'Teaching', 'Education', 'Contact']) {
    await page.getByRole('navigation').getByRole('link', { name }).click();
    await expect(page).toHaveURL(new RegExp(`#${name.toLowerCase()}$`));
    await expect
      .poll(() =>
        page.evaluate((id) => {
          const section = document.getElementById(id);
          const bar = document.querySelector('.cornice');
          if (!section || !bar) return false;
          const { top } = section.getBoundingClientRect();
          const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
          return atEnd || Math.abs(top - bar.getBoundingClientRect().bottom) < 12;
        }, name.toLowerCase())
      )
      .toBe(true);
  }
});

test('the phone menu opens, closes with Escape and closes after a choice', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const menu = page.getByRole('navigation');
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: 'Menu' }).click();
  await menu.getByRole('link', { name: 'Contact' }).click();
  await expect(menu).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Contact' })).toBeInViewport();
});

test('contact links use the approved addresses', async ({ page }) => {
  await page.goto('./');
  const contact = page.locator('#contact');
  await expect(contact.getByRole('link', { name: 'Mahmoudkeweisy@gmail.com' })).toHaveAttribute(
    'href',
    'mailto:Mahmoudkeweisy@gmail.com'
  );
  await expect(contact.getByRole('link', { name: 'Mahmoud on LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/mahmoudkeweisy/'
  );
  await expect(contact.getByRole('link', { name: profile.phone })).toHaveAttribute(
    'href',
    `tel:${profile.phone.replaceAll(' ', '')}`
  );
  await expect(page.locator('form')).toHaveCount(0);
});

test('fits every width without sideways overflow', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('./');
  const sizes = [...widths.map((width) => [width, 900] as const), ...landscape];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    expect(await overflow(page), `${width} by ${height}`).toEqual({ page: 0, parts: [] });
  }
});

test('survives doubled text and generous spacing at 320 pixels', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 900 });
  await page.goto('./');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });
  expect((await overflow(page)).page).toBe(0);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.addStyleTag({
    content: `html { font-size: 100% !important }
      * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important }
      p { margin-bottom: 2em !important }`,
  });
  expect((await overflow(page)).page).toBe(0);
});

for (const [name, width] of [
  ['desktop', 1440],
  ['phone', 390],
] as const)
  test(`has no detectable accessibility faults on a ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)])).toEqual([]);
  });

test('gives pointer targets at least 24 pixels', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const small = await page.locator('a:visible, button:visible').evaluateAll((elements) =>
    elements
      .filter((element) => !element.closest('p, dd') || element.closest('.hero-actions, .colophon'))
      .map((element) => ({ text: element.textContent, box: element.getBoundingClientRect() }))
      .filter(({ box }) => box.height < 24 || box.width < 24)
      .map(({ text }) => text)
  );
  expect(small).toEqual([]);
});

test('works without scripts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.locator('[data-document]')).toHaveCount(4);
  for (const frame of await page.locator('[data-document]').all())
    await expect(frame).toHaveAttribute('href', /\/certificates\/.+\.pdf$/);
  await expect(page.locator('#viewer')).toBeHidden();
  await expect(page.locator('[data-print]')).toBeHidden();
  await expect(page.locator('video[controls]')).toBeVisible();
  await expect(page.locator('[data-play]')).toBeHidden();
  await context.close();
});

test('holds still for people who prefer reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const moving = () =>
    page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  expect(await moving()).toBe(0);
  await page.locator('[data-wall]').scrollIntoViewIfNeeded();
  await page.locator('[data-wall]').hover();
  expect(await moving()).toBe(0);
  await expect(page.locator('[data-wall]')).not.toHaveAttribute('style', /--px/);
});

test('prints a one-page profile without the certificate wall', async ({ page, browserName }) => {
  await page.goto('./');
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.gallery-field')).toBeHidden();
  await expect(page.locator('.cornice')).toBeHidden();
  await expect(page.getByText('B.Eng. Computer Science Engineering')).toBeVisible();
  if (browserName !== 'chromium') return;
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const data = new Uint8Array(await page.pdf({ preferCSSPageSize: true }));
  expect((await getDocument({ data, verbosity: 0 }).promise).numPages).toBe(1);
});

test('an unknown address leads back to the profile', async ({ page }) => {
  const response = await page.goto('nothing/here/');
  expect(response?.status()).toBe(404);
  await page.getByRole('link', { name: /Go to Mahmoud Keweisy/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mahmoud Keweisy');
});
