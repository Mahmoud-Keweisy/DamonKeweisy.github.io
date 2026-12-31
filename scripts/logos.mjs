// Prepares the employers' own logos for the timeline. Colours and shapes are left as published.
// Usage: npm run logos -- /folder/with/the/downloads (sources are listed in docs/design/REFERENCE_USAGE.md)
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const folder = process.argv[2];
if (!folder) throw new Error('Give the folder that holds the downloaded logos.');
await mkdir('public/logos', { recursive: true });

const logos = {
  'active-school': 'active.png',
  'mini-misie': 'misie.png',
  'little-academy': 'little1.webp',
  'web-tatweer': 'tatweer.png',
};
for (const [name, file] of Object.entries(logos)) {
  const { width, height, size } = await sharp(path.join(folder, file))
    .trim()
    .webp({ quality: 90, alphaQuality: 90, effort: 6 })
    .toFile(`public/logos/${name}.webp`);
  console.log(name, `${width}x${height}`, size, 'bytes');
}
