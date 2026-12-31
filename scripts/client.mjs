// Bundles the browser script and copies the parts of PDF.js the viewer needs.
// Both land in public/ as build output and are not committed.
import { cp, mkdir, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';

await build({
  entryPoints: ['client/site.ts'],
  outfile: 'public/site.js',
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['chrome111', 'firefox115', 'safari16.4'],
  legalComments: 'none',
});

const source = dirname(createRequire(import.meta.url).resolve('pdfjs-dist/package.json'));
const target = 'public/pdfjs';
await rm(target, { recursive: true, force: true });
await mkdir(join(target, 'standard_fonts'), { recursive: true });
// The legacy build keeps older Safari and Firefox releases working.
const files = {
  'legacy/build/pdf.min.mjs': 'pdf.min.mjs',
  'legacy/build/pdf.worker.min.mjs': 'pdf.worker.min.mjs',
  LICENSE: 'LICENSE.txt',
  // The TESOL certificate names Times Bold and Helvetica Bold without embedding them.
  'standard_fonts/FoxitSerifBold.pfb': 'standard_fonts/FoxitSerifBold.pfb',
  'standard_fonts/LiberationSans-Bold.ttf': 'standard_fonts/LiberationSans-Bold.ttf',
  'standard_fonts/LICENSE_FOXIT': 'standard_fonts/LICENSE_FOXIT.txt',
  'standard_fonts/LICENSE_LIBERATION': 'standard_fonts/LICENSE_LIBERATION.txt',
};
await Promise.all(
  Object.entries(files).map(([from, to]) => cp(join(source, from), join(target, to)))
);
