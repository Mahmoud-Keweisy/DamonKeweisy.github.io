// Renders the gallery previews from the issuer PDFs. The PDFs are only read, never rewritten.
// Previews are derivatives for display and carry no evidential weight. Run: npm run previews
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const { documents } = require('../content/qualifications.ts');
const pdfjs = dirname(require.resolve('pdfjs-dist/package.json'));
const output = 'public/previews';
await mkdir(output, { recursive: true });

const server = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (path === '/') return response.setHeader('Content-Type', 'text/html').end('<canvas>');
  const file = path.startsWith('/pdfjs/') ? join(pdfjs, path.slice(7)) : join('public', path);
  response.setHeader('Content-Type', path.endsWith('.mjs') ? 'text/javascript' : 'application/pdf');
  response.end(await readFile(file));
}).listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const browser = await chromium.launch();

try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  for (const { id, file, page: size } of documents) {
    const widths = size[0] > size[1] ? [480, 640, 960, 1440] : [360, 720, 1080];
    const png = await page.evaluate(
      async ({ file, width }) => {
        const library = await import('/pdfjs/build/pdf.min.mjs');
        library.GlobalWorkerOptions.workerSrc = '/pdfjs/build/pdf.worker.min.mjs';
        const pdf = await library.getDocument({
          url: file,
          standardFontDataUrl: '/pdfjs/standard_fonts/',
          wasmUrl: '/pdfjs/wasm/',
          useSystemFonts: false,
        }).promise;
        const sheet = await pdf.getPage(1);
        const viewport = sheet.getViewport({
          scale: width / sheet.getViewport({ scale: 1 }).width,
        });
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        await sheet.render({ canvas, viewport }).promise;
        return canvas.toDataURL('image/png').split(',')[1];
      },
      { file, width: widths.at(-1) * 2 }
    );
    const source = sharp(Buffer.from(png, 'base64')).flatten({ background: '#fff' });
    await Promise.all([
      ...widths.map((width) =>
        source
          .clone()
          .resize({ width })
          .avif({ quality: 58, effort: 6 })
          .toFile(`${output}/${id}-${width}.avif`)
      ),
      source
        .clone()
        .resize({ width: widths.at(-2) })
        .webp({ quality: 80, effort: 6 })
        .toFile(`${output}/${id}.webp`),
    ]);
    console.log(id, widths.join(', '));
  }
} finally {
  await browser.close();
  server.close();
}
