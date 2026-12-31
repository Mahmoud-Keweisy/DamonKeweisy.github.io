// Turns the Next.js export into plain documents. The page has no client components, so the
// framework runtime and its hydration data would only be downloaded and never used.
import assert from 'node:assert/strict';
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'out';
// Sent as a meta tag because GitHub Pages cannot set response headers.
const policy = [
  "default-src 'none'",
  "script-src 'self'",
  "worker-src 'self' blob:",
  "connect-src 'self'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

// GitHub Pages serves 404.html itself; Next.js also writes a second copy of that page.
for (const copy of ['_not-found', '_not-found.html', '_not-found.txt'])
  await rm(join(root, copy), { recursive: true, force: true });

const entries = await readdir(root, { recursive: true });
let pages = 0;
for (const name of entries.filter((entry) => entry.endsWith('.html'))) {
  const path = join(root, name);
  const source = await readFile(path, 'utf8');
  const html = source
    .replace(
      /<script\b(?![^>]*application\/ld\+json)(?![^>]*\/site\.js)[^>]*>[\s\S]*?<\/script>/g,
      ''
    )
    .replace(/<link\b[^>]*\bas="script"[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(
      /<meta charSet="utf-8"\/>/i,
      `<meta charset="utf-8"/><meta http-equiv="Content-Security-Policy" content="${policy}"/>`
    );
  assert(html.includes('Content-Security-Policy'), `No policy added to ${name}`);
  assert(!/_next\/static\/chunks\/[^"']+\.js|__next_f/.test(html), `Runtime left in ${name}`);
  await writeFile(path, html);
  pages++;
}
for (const name of entries) {
  const runtime = /^_next\/static\/(?!media)/.test(name) && name.endsWith('.js');
  const payload = name.endsWith('.txt') && /(^|\/)(index|404|__next[^/]*)\.txt$/.test(name);
  // The icons and social image are served from the root; these are unreferenced duplicates.
  const duplicate = /^_next\/static\/media\/(icon|apple-icon|opengraph-image)\./.test(name);
  if (runtime || payload || duplicate) await rm(join(root, name));
}
console.log(`Finalised ${pages} pages without the framework runtime.`);
