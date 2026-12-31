// The introduction film stays out of the site until it is approved, and then only the exact files.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const { film } = createRequire(import.meta.url)('../content/film.ts');
const media = /\.(mp4|mov|webm|m4a|mp3|vtt)$/i;

for (const root of ['public', 'out'].filter((name) => existsSync(name))) {
  const found = (await readdir(root, { recursive: true })).filter((name) => media.test(name));
  if (!film.approved) {
    assert.deepEqual(found, [], `Film files present in ${root} without approval`);
    continue;
  }
  for (const part of ['video', 'captions']) {
    const bytes = await readFile(join(root, film[part]));
    const hash = createHash('sha256').update(bytes).digest('hex');
    assert.equal(hash, film.sha256[part], `${root}${film[part]} is not the approved file`);
  }
}
console.log(film.approved ? 'Film files match the approved originals.' : 'No film in the site.');
