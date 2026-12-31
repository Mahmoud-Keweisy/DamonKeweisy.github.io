// Draws the icons and the social image from the site itself. Run after a build.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

// The M of the display face, on green paint with daylight falling across it.
const letter =
  'M3.5 25.7V24.91L4.12 24.86Q5.13 24.75 5.6 24.53Q6.07 24.32 6.22 23.73Q6.37 23.15 6.37 22.01V9.99Q6.37 8.82 6.24 8.25Q6.1 7.68 5.63 7.45Q5.15 7.22 4.18 7.14L3.64 7.09V6.3L7.75 6.38H9.62L16.31 22.39L15.28 22.88L22.65 6.38H24.55L28.5 6.3V7.09L27.96 7.14Q26.98 7.22 26.51 7.45Q26.04 7.68 25.89 8.25Q25.74 8.82 25.74 9.99V22.01Q25.74 23.18 25.89 23.75Q26.04 24.32 26.51 24.53Q26.98 24.75 27.96 24.86L28.5 24.91V25.7L24.38 25.62L20.24 25.7V24.91L20.78 24.86Q21.78 24.75 22.24 24.53Q22.7 24.32 22.84 23.75Q22.97 23.18 22.97 22.01V7.09L23.49 7.14L15.2 25.62H14.55L6.97 7.22L7.45 7.17V22.58Q7.45 23.45 7.63 23.91Q7.81 24.37 8.31 24.57Q8.81 24.78 9.73 24.86L10.33 24.91V25.7L6.86 25.62Z';
const mark = (margin = 0) => {
  const side = 32 + margin * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-margin} ${-margin} ${side} ${side}"><path fill="#1b3327" d="M${-margin} ${-margin}h${side}v${side}h${-side}z"/><path fill="#46664f" d="M${-margin} 6 ${32 + margin} 15V${27 + margin / 2}L${-margin} 18z"/><path fill="#f7efdf" d="${letter}"/></svg>`;
};
await writeFile('app/icon.svg', `${mark()}\n`);
await sharp(Buffer.from(mark(4)), { density: 400 })
  .resize(180, 180)
  .png({ compressionLevel: 9, palette: true })
  .toFile('app/apple-icon.png');

const { basePath } = createRequire(import.meta.url)('../content/site.ts');
const port = 4187;
const server = spawn(process.execPath, ['scripts/serve.mjs', String(port)], { stdio: 'pipe' });
await once(server.stdout, 'data');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`http://127.0.0.1:${port}${basePath}/`, { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content: `
      .cornice, .hero-actions { display: none !important }
      .hero { height: 630px; min-height: 0 !important }
      .hero-field { align-content: end; padding-block-end: 2.5rem !important }`,
  });
  const image = await page.screenshot();
  await sharp(image).jpeg({ quality: 86, mozjpeg: true }).toFile('app/opengraph-image.jpg');
} finally {
  await browser.close();
  server.kill();
}
await writeFile(
  'app/opengraph-image.alt.txt',
  'Mahmoud Keweisy, English Teacher, Primary and Early Years, set on green panelling in window light'
);
console.log('Icons and social image drawn.');
