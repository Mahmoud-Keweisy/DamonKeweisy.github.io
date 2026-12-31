// Text rules for the source: British English, no private material and no retired identity.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { findPrivate } from './private.mjs';

const listed = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], {
  encoding: 'utf8',
});
const text = /\.(tsx?|mjs|css|md|ya?ml|json|txt|html|svg)$/;
const files = listed.split('\0').filter((name) => text.test(name));
const problems = [];
const american =
  /\b(color(?!-)|colors|center(?!ed-)|organize[ds]?|recognize[ds]?|specialize[ds]?|behavior|favorite|program(?:me)?r)\b/i;

for (const name of files) {
  if (/^(package-lock\.json|vendor\/|public\/licences\/)/.test(name)) continue;
  const source = await readFile(name, 'utf8').catch(() => '');
  for (const reason of findPrivate(source)) problems.push(`${name}: ${reason}`);
  if (!/^(content|components|app)\//.test(name)) continue;
  for (const [index, line] of source.split('\n').entries()) {
    const words = line.replace(/className=\S+|style=\S+/g, '');
    if (name.startsWith('content/') && american.test(words))
      problems.push(`${name}:${index + 1}: American spelling`);
    if (/[\u2014]/.test(line)) problems.push(`${name}:${index + 1}: em dash`);
    if (/lorem ipsum|TODO|FIXME/i.test(line)) problems.push(`${name}:${index + 1}: placeholder`);
  }
}

const tracked = listed.split('\0');
for (const name of tracked)
  if (/drive-download|\.docx?$|(^|\/)(cv|resume)[^/]*\.pdf$|instinct/i.test(name))
    problems.push(`${name}: private material must stay outside the repository`);

assert.equal(problems.length, 0, problems.join('\n'));
console.log(`Content checked in ${files.length} files.`);
