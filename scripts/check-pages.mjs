// Checks the finished export: links, metadata, privacy, indexing state and size budgets.
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { findPrivate } from './private.mjs';

const require = createRequire(import.meta.url);
const { basePath, released, siteUrl } = require('../content/site.ts');
const { film } = require('../content/film.ts');
const root = 'out';
const entries = await readdir(root, { recursive: true });
const files = [];
for (const name of entries) if ((await stat(join(root, name))).isFile()) files.push(name);
const read = (name) => readFile(join(root, name), 'utf8');

// Only expected kinds of file, and nothing private.
const allowed = [
  /^(index|404)\.html$/,
  /^(\.nojekyll|robots\.txt|sitemap\.xml|site\.js)$/,
  /^(icon|apple-icon|opengraph-image)[\w.-]*$/,
  /^_next\/static\/(chunks\/[\w.~-]+\.css|media\/[\w.~-]+\.(woff2|webp|avif))$/,
  /^certificates\/[\w-]+\.pdf$/,
  /^previews\/[\w-]+\.(avif|webp)$/,
  /^licences\/[\w-]+\.txt$/,
  /^pdfjs\/(pdf(\.worker)?\.min\.mjs|LICENSE\.txt|standard_fonts\/[\w-]+\.(pfb|ttf|txt))$/,
  /^logos\/[\w-]+\.webp$/,
  ...(film.approved ? [/^media\/introduction[\w.-]*\.(mp4|avif|jpg|vtt)$/] : []),
];
for (const name of files)
  assert(
    allowed.some((pattern) => pattern.test(name)),
    `Unexpected file: ${name}`
  );
for (const name of files.filter((entry) => /\.(html|css|js|txt|xml)$/.test(entry))) {
  const source = await read(name);
  assert.deepEqual(findPrivate(source), [], `Private data in ${name}`);
  const withoutAddress = source.replaceAll(basePath, '');
  if (!film.approved) assert(!/\bdamon\b/i.test(withoutAddress), `Former name in ${name}`);
}

// Every internal reference resolves; every external one uses HTTPS.
const html = await read('index.html');
const missing = await read('404.html');
const exists = new Set(files);
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
for (const [page, source] of Object.entries({ 'index.html': html, '404.html': missing })) {
  const references = [
    ...[...source.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)].map((match) => match[1]),
    ...[...source.matchAll(/\bsrcSet="([^"]+)"/gi)].flatMap((match) =>
      match[1].split(', ').map((entry) => entry.split(' ')[0])
    ),
    ...[...source.matchAll(/url\((?!data:)['"]?([^'")]+)/g)].map((match) => match[1]),
  ];
  for (const reference of references) {
    if (/^(mailto:|tel:|data:|https:\/\/)/.test(reference)) continue;
    if (reference.startsWith('#')) {
      if (page === 'index.html') assert(ids.has(reference.slice(1)), `Broken anchor ${reference}`);
      continue;
    }
    assert(reference.startsWith(`${basePath}/`), `${page}: ${reference} ignores the base path`);
    const path = reference.slice(basePath.length + 1).split(/[?#]/)[0] || 'index.html';
    assert(exists.has(path), `${page}: ${reference} does not exist`);
  }
}

// Metadata.
const meta = (name) =>
  new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`).exec(html)?.[1];
assert(html.includes('<html lang="en-GB"'), 'Document language');
assert.equal((html.match(/<h1\b/g) ?? []).length, 1, 'One main heading');
assert(html.includes(`<link rel="canonical" href="${siteUrl}"`), 'Canonical address');
assert.equal(meta('og:url'), siteUrl);
assert(meta('og:image')?.startsWith(`${siteUrl}opengraph-image`), 'Social image address');
assert.match(meta('robots') ?? '', released ? /^index/ : /^noindex/, 'Robots directive');
assert.match(await read('robots.txt'), released ? /Allow: \// : /Disallow: \//);
assert((await read('sitemap.xml')).includes(`<loc>${siteUrl}</loc>`), 'Sitemap address');
assert(/content="noindex/.test(missing), 'The missing page must not be indexed');
const data = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1]);
assert.equal(data.mainEntity.name, 'Mahmoud Keweisy');
assert(!('telephone' in data.mainEntity) && !('alumniOf' in data.mainEntity));

// Budgets, compressed as GitHub Pages sends them.
const size = async (name) => gzipSync(await readFile(join(root, name))).length;
const fonts = files.filter((name) => name.endsWith('.woff2'));
const budgets = {
  'index.html': [await size('index.html'), 20_000],
  'site.js': [await size('site.js'), 6_000],
  fonts: [(await Promise.all(fonts.map(size))).reduce((a, b) => a + b, 0), 48_000],
};
for (const [name, [actual, limit]] of Object.entries(budgets))
  assert(actual <= limit, `${name} is ${actual} bytes, over its ${limit} budget`);

console.log(
  `Export checked: ${files.length} files, ${released ? 'open to' : 'closed to'} search engines.`
);
console.table(
  Object.fromEntries(Object.entries(budgets).map(([k, [a, b]]) => [k, { bytes: a, budget: b }]))
);
