#!/usr/bin/env node

import { cp, mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, '..');
const publicRoot = path.join(repositoryRoot, 'public');
const destination = path.join(publicRoot, 'pdfjs');
const stagingDestination = path.join(publicRoot, `.pdfjs-stage-${process.pid}`);
const require = createRequire(import.meta.url);

function assertManagedPublicPath(candidate) {
  const managedRoot = `${path.resolve(publicRoot)}${path.sep}`;
  if (!path.resolve(candidate).startsWith(managedRoot)) {
    throw new Error(`Refusing to manage a path outside public/: ${candidate}`);
  }
}

async function exists(candidate) {
  try {
    return (await stat(candidate)).isFile() || (await stat(candidate)).isDirectory();
  } catch {
    return false;
  }
}

async function findPdfjsRoot() {
  const directPackageJson = path.join(repositoryRoot, 'node_modules', 'pdfjs-dist', 'package.json');
  if (await exists(directPackageJson)) {
    return path.dirname(directPackageJson);
  }

  try {
    return path.dirname(require.resolve('pdfjs-dist/package.json', { paths: [repositoryRoot] }));
  } catch {
    throw new Error(
      'pdfjs-dist is not installed. Install the project dependency before running scripts/sync-pdf-assets.mjs.'
    );
  }
}

async function firstExistingFile(root, candidates) {
  for (const relativePath of candidates) {
    const candidate = path.join(root, relativePath);
    try {
      if ((await stat(candidate)).isFile()) {
        return candidate;
      }
    } catch {
      // Try the next layout supported by another pdfjs-dist major version.
    }
  }
  return null;
}

assertManagedPublicPath(destination);
assertManagedPublicPath(stagingDestination);

const pdfjsRoot = await findPdfjsRoot();
const packageJson = JSON.parse(await readFile(path.join(pdfjsRoot, 'package.json'), 'utf8'));
const standardFontsSource = path.join(pdfjsRoot, 'standard_fonts');
const workerSource = await firstExistingFile(pdfjsRoot, [
  'build/pdf.worker.min.mjs',
  'build/pdf.worker.mjs',
  'legacy/build/pdf.worker.min.mjs',
  'legacy/build/pdf.worker.mjs',
  'build/pdf.worker.min.js',
  'build/pdf.worker.js',
  'legacy/build/pdf.worker.min.js',
  'legacy/build/pdf.worker.js',
]);

if (!workerSource) {
  throw new Error(`Could not find a pdfjs-dist worker under ${pdfjsRoot}.`);
}
if (!(await exists(standardFontsSource))) {
  throw new Error(`Could not find pdfjs-dist standard_fonts under ${pdfjsRoot}.`);
}

const workerExtension = path.extname(workerSource);
const workerFileName = `pdf.worker${workerExtension}`;
const workerPublicPath = `/pdfjs/${workerFileName}`;

await rm(stagingDestination, { recursive: true, force: true });
await mkdir(path.join(stagingDestination, 'standard_fonts'), { recursive: true });

try {
  await cp(workerSource, path.join(stagingDestination, workerFileName));
  await cp(standardFontsSource, path.join(stagingDestination, 'standard_fonts'), {
    recursive: true,
  });
  await writeFile(
    path.join(stagingDestination, 'asset-manifest.json'),
    `${JSON.stringify(
      {
        pdfjsVersion: packageJson.version,
        worker: workerPublicPath,
        standardFonts: '/pdfjs/standard_fonts/',
      },
      null,
      2
    )}\n`
  );

  await rm(destination, { recursive: true, force: true });
  await rename(stagingDestination, destination);
} catch (error) {
  await rm(stagingDestination, { recursive: true, force: true });
  throw error;
}

console.log(
  `Synced pdfjs-dist ${packageJson.version}: ${workerPublicPath} and /pdfjs/standard_fonts/.`
);
