import { rm } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDirectory, '..');
const generatedDirectories = process.argv.includes('--types')
  ? ['.next/types', '.next/dev/types']
  : ['.next', 'out'];

for (const directory of generatedDirectories) {
  const target = resolve(projectRoot, directory);
  const projectRelativeTarget = relative(projectRoot, target);

  if (
    projectRelativeTarget.length === 0 ||
    projectRelativeTarget.startsWith('..') ||
    isAbsolute(projectRelativeTarget)
  ) {
    throw new Error(`Refusing to clean unexpected path: ${target}`);
  }

  await rm(target, { force: true, recursive: true });
}
