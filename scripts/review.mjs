// Packs the export into one HTML file that opens from disk, for private review by email or phone.
// Usage: npm run review -- "/path/outside/the/repository"
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const { basePath } = createRequire(import.meta.url)('../content/site.ts');
const folder = path.resolve(process.argv[2] ?? '');
assert(process.argv[2], 'Give a folder outside the repository.');
assert(
  path.relative(process.cwd(), folder).startsWith('..'),
  'The review copy must stay outside the repository.'
);

const types = {
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml',
};
const read = (reference) =>
  readFile(path.join('out', decodeURI(reference.slice(basePath.length).split(/[?#]/)[0])));
const inline = async (reference) => {
  const type = types[path.extname(reference.split('?')[0])];
  assert(type, `No type for ${reference}`);
  return `data:${type};base64,${(await read(reference)).toString('base64')}`;
};
const replace = async (source, pattern, make) => {
  const parts = [...source.matchAll(pattern)];
  const made = await Promise.all(parts.map(make));
  let position = 0;
  const pieces = parts.map((part, index) => {
    const piece = source.slice(position, part.index) + made[index];
    position = part.index + part[0].length;
    return piece;
  });
  return pieces.join('') + source.slice(position);
};

let html = await readFile('out/index.html', 'utf8');
html = html
  .replace(/ data-href="[^"]*"/g, '')
  .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '')
  .replace(/<link rel="(?:preload|canonical|apple-touch-icon)"[^>]*>/g, '')
  .replace(/<meta (?:property="og:|name="twitter:)[^>]*>/g, '');
// One size of each picture is enough here, and the gallery and viewer can share it.
const pictures = new Map();
html = await replace(html, /<source type="image\/avif" srcSet="([^"]+)"[^>]*>/gi, async (match) => {
  const largest = match[1].split(', ').at(-1).split(' ')[0];
  pictures.set(largest, await inline(largest));
  return '';
});
html = await replace(html, /src="([^"]*\/previews\/([\w-]+)\.webp)"/g, async (match) => {
  const largest = [...pictures.keys()].find((key) => key.includes(`/${match[2]}-`));
  return `src="${pictures.get(largest)}"`;
});
// Previews on a phone run no scripts, and there the still stands in for the film.
html = html.replace(
  /<noscript><video[^>]*poster="([^"]+)"[\s\S]*?<\/noscript>/,
  '<noscript><img alt="" src="$1"></noscript>'
);
html = await replace(
  html,
  /src="([^"]*\/(?:media|logos)\/[\w-]+\.(?:jpg|webp))"/g,
  async (match) => {
    return `src="${await inline(match[1])}"`;
  }
);
html = await replace(html, /url\((["']?)(\/[^"')]+)\1\)/g, async (match) => {
  return `url(${await inline(match[2])})`;
});
html = await replace(html, /<link rel="icon" href="([^"]+)"[^>]*>/g, async (match) => {
  return `<link rel="icon" href="${await inline(match[1])}">`;
});
// The film travels inside the file too. Safari only plays it from a blob, so the script makes one.
let film = '';
html = html.replace(/<track [^>]*>/g, '');
html = await replace(html, /<source src="([^"]+\.mp4)"[^>]*>/g, async (match) => {
  film = (await read(match[1])).toString('base64');
  return '<source type="video/mp4">';
});
// Browsers do not open embedded PDFs in a tab, so here the links save the original instead.
// Each original is stored once and shared by every link to it.
const originals = {};
html = await replace(html, /href="([^"]+\/certificates\/([\w-]+\.pdf))"/g, async (match) => {
  originals[match[2]] ??= await inline(match[1]);
  return `href="#" download="${match[2]}"`;
});
const share = `const originals = ${JSON.stringify(originals)};
for (const link of document.querySelectorAll('a[download]')) link.href = originals[link.download];
const film = Uint8Array.from(atob('${film}'), (character) => character.charCodeAt(0));
const source = document.querySelector('video source');
if (source) {
  source.src = URL.createObjectURL(new Blob([film], { type: 'video/mp4' }));
  source.parentElement.load();
}`;
html = html.replace('</body>', () => `<script>${share}</script></body>`);
html = await replace(html, /<script src="([^"]+)"[^>]*><\/script>/g, async (match) => {
  const code = (await read(match[1])).toString().replaceAll('</script', '<\\/script');
  return `<script type="module">${code}</script>`;
});
html = html.replace(/data-pdfjs="[^"]*"/, 'data-pdfjs=""');
assert(!html.includes(`"${basePath}`), 'A site address was left in the review copy');

await mkdir(folder, { recursive: true });
const target = path.join(folder, 'Mahmoud Keweisy, private review.html');
await writeFile(target, html);
console.log(`${target} (${(Buffer.byteLength(html) / 1048576).toFixed(1)} MB)`);
