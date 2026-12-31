// The published PDFs must be the issuers' own files, byte for byte.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const issued = JSON.parse(await readFile('scripts/issued.json', 'utf8'));
const roots = ['public/certificates', ...process.argv.slice(2)];
for (const root of roots) {
  assert.deepEqual((await readdir(root)).sort(), Object.keys(issued).sort(), `Files in ${root}`);
  for (const [name, expected] of Object.entries(issued)) {
    const bytes = await readFile(join(root, name));
    const hash = createHash('sha256').update(bytes).digest('hex');
    assert.equal(hash, expected.sha256, `${root}/${name} differs from the issued file`);
    const task = getDocument({ data: new Uint8Array(bytes), verbosity: 0 });
    const pdf = await task.promise;
    assert.equal(pdf.numPages, 1, `${name} should have one page`);
    const { width, height } = (await pdf.getPage(1)).getViewport({ scale: 1 });
    assert.deepEqual([Math.round(width), Math.round(height)], expected.page, `${name} page size`);
    await task.destroy();
  }
}
const content = await readFile('content/qualifications.ts', 'utf8');
for (const [name, { page }] of Object.entries(issued)) {
  assert(content.includes(`/certificates/${name}`), `${name} is not described in the content`);
  assert(content.includes(`page: [${page.join(', ')}]`), `${name} proportions differ`);
}
console.log(`Four certificates match the issued files in ${roots.join(' and ')}.`);
