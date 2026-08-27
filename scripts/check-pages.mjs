#!/usr/bin/env node

import { access, lstat, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const repositoryRoot = path.resolve(process.cwd());
const outputRoot = path.join(repositoryRoot, 'out');
const siteOrigin = 'https://mahmoud-keweisy.github.io';
const pagesArtifactLimit = 10 * 1024 ** 3;
const repositoryFileLimit = 100 * 1024 ** 2;
const failures = [];
const artifactFiles = [];
const checkedReferences = new Set();

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

function outputPath(relativePath) {
  const target = path.resolve(outputRoot, relativePath);
  const relativeTarget = path.relative(outputRoot, target);

  if (
    relativeTarget.length === 0 ||
    relativeTarget.startsWith('..') ||
    path.isAbsolute(relativeTarget)
  ) {
    throw new Error(`Unsafe Pages artifact path: ${relativePath}`);
  }

  return target;
}

async function requireFile(relativePath) {
  const target = outputPath(relativePath);
  if (!(await exists(target))) failures.push(`Missing out/${relativePath}`);
  return target;
}

async function collectArtifact(currentDirectory = outputRoot) {
  for (const entry of await readdir(currentDirectory, { withFileTypes: true })) {
    const absolutePath = path.join(currentDirectory, entry.name);
    const relativePath = path.relative(outputRoot, absolutePath);
    const metadata = await lstat(absolutePath);

    if (metadata.isSymbolicLink()) {
      failures.push(`Pages artifact contains a symbolic link: out/${relativePath}`);
      continue;
    }

    if (metadata.isDirectory()) {
      await collectArtifact(absolutePath);
      continue;
    }

    if (!metadata.isFile()) continue;

    artifactFiles.push({ absolutePath, relativePath, metadata });
    if (metadata.nlink > 1) {
      failures.push(`Pages artifact contains a hard link: out/${relativePath}`);
    }
    if (metadata.size >= repositoryFileLimit) {
      failures.push(`out/${relativePath} exceeds GitHub's 100 MB repository file limit`);
    }
  }
}

async function resolveArtifactUrl(rawUrl, sourcePath) {
  const normalisedUrl = rawUrl.replaceAll('&amp;', '&').trim();
  if (
    normalisedUrl.length === 0 ||
    normalisedUrl.startsWith('#') ||
    normalisedUrl.startsWith('data:') ||
    normalisedUrl.startsWith('mailto:') ||
    normalisedUrl.startsWith('tel:') ||
    normalisedUrl.startsWith('blob:')
  ) {
    return;
  }

  const sourceUrl = new URL(`/${sourcePath}`, `${siteOrigin}/`);
  const resolvedUrl = new URL(normalisedUrl, sourceUrl);
  if (resolvedUrl.origin !== siteOrigin) return;

  const decodedPath = decodeURIComponent(resolvedUrl.pathname);
  const relativePath = decodedPath.replace(/^\/+/, '');
  const candidates =
    relativePath.length === 0
      ? ['index.html']
      : [relativePath, path.join(relativePath, 'index.html'), `${relativePath}.html`];

  const found = await Promise.all(candidates.map((candidate) => exists(outputPath(candidate))));
  if (!found.some(Boolean)) {
    failures.push(`${sourcePath} references missing Pages asset ${resolvedUrl.pathname}`);
  } else {
    checkedReferences.add(`${sourcePath}:${resolvedUrl.pathname}`);
  }
}

async function validateHtml(relativePath) {
  const source = await readFile(outputPath(relativePath), 'utf8');
  const attributePattern = /\b(?:content|href|poster|src)="([^"]+)"/g;

  for (const match of source.matchAll(attributePattern)) {
    const value = match[1];
    if (value.startsWith('/') || value.startsWith(siteOrigin)) {
      await resolveArtifactUrl(value, relativePath);
    }
  }

  if (/localhost|127\.0\.0\.1|0\.0\.0\.0/.test(source)) {
    failures.push(`${relativePath} contains a local-only URL`);
  }

  return source;
}

await requireFile('.nojekyll');
for (const requiredPath of [
  'index.html',
  '404.html',
  '404/index.html',
  'robots.txt',
  'sitemap.xml',
  'icon.png',
  'apple-icon.png',
  'opengraph-image.png',
  'twitter-image.png',
  'media/damon-keweisy-introduction.mp4',
  'media/damon-keweisy-introduction-poster.jpg',
  'media/damon-keweisy-introduction.en-GB.vtt',
  'pdfjs/pdf.worker.mjs',
  'certificates/coursera-foundational-principles.pdf',
  'certificates/coursera-second-language-acquisition.pdf',
  'certificates/world-tesol-academy-120-hour-tesol-tefl.pdf',
  'certificates/world-tesol-academy-recommendation.pdf',
]) {
  await requireFile(requiredPath);
}

await collectArtifact();
const artifactBytes = artifactFiles.reduce((total, file) => total + file.metadata.size, 0);
if (artifactBytes >= pagesArtifactLimit) {
  failures.push("The generated site exceeds GitHub Pages' 10 GB artifact limit");
}

const indexHtml = await validateHtml('index.html');
await validateHtml('404.html');
await validateHtml('404/index.html');

for (const file of artifactFiles.filter(({ relativePath }) => relativePath.endsWith('.css'))) {
  const css = await readFile(file.absolutePath, 'utf8');
  const urlPattern = /url\(\s*["']?([^"')]+)["']?\s*\)/g;
  for (const match of css.matchAll(urlPattern)) {
    await resolveArtifactUrl(match[1], file.relativePath);
  }
}

const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
for (const imagePath of [
  'icon.png',
  'apple-icon.png',
  'opengraph-image.png',
  'twitter-image.png',
]) {
  const contents = await readFile(outputPath(imagePath));
  if (!contents.subarray(0, pngSignature.length).equals(pngSignature)) {
    failures.push(`out/${imagePath} does not contain valid PNG bytes`);
  }
}

for (const forbiddenPath of ['icon', 'apple-icon', 'opengraph-image', 'twitter-image']) {
  if (await exists(outputPath(forbiddenPath))) {
    failures.push(`Extensionless metadata asset out/${forbiddenPath} is unsafe on GitHub Pages`);
  }
}

if (!indexHtml.includes(`<link rel="canonical" href="${siteOrigin}/"`)) {
  failures.push('index.html is missing the production canonical URL');
}
if (!indexHtml.includes(`${siteOrigin}/opengraph-image.png?`)) {
  failures.push('index.html is missing the extension-bearing Open Graph image URL');
}
if (!indexHtml.includes(`${siteOrigin}/twitter-image.png?`)) {
  failures.push('index.html is missing the extension-bearing Twitter image URL');
}
if (!indexHtml.includes('href="/icon.png?') || !indexHtml.includes('href="/apple-icon.png?')) {
  failures.push('index.html is missing extension-bearing icon URLs');
}

const [robots, sitemap, nextConfig, deploymentWorkflow] = await Promise.all([
  readFile(outputPath('robots.txt'), 'utf8'),
  readFile(outputPath('sitemap.xml'), 'utf8'),
  readFile(path.join(repositoryRoot, 'next.config.ts'), 'utf8'),
  readFile(path.join(repositoryRoot, '.github', 'workflows', 'deploy.yml'), 'utf8'),
]);

if (!robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`)) {
  failures.push('robots.txt does not advertise the production sitemap');
}
if (!sitemap.includes(`<loc>${siteOrigin}/</loc>`)) {
  failures.push('sitemap.xml does not contain the production home URL');
}
for (const expectedConfig of ["output: 'export'", 'trailingSlash: true', 'unoptimized: true']) {
  if (!nextConfig.includes(expectedConfig)) {
    failures.push(`next.config.ts is missing ${expectedConfig}`);
  }
}
for (const expectedWorkflow of [
  'pages: write',
  'id-token: write',
  'actions/configure-pages@',
  'actions/upload-pages-artifact@',
  'actions/deploy-pages@',
  'path: ./out',
]) {
  if (!deploymentWorkflow.includes(expectedWorkflow)) {
    failures.push(`deploy.yml is missing ${expectedWorkflow}`);
  }
}

if (failures.length > 0) {
  console.error('GitHub Pages artifact checks failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `Verified GitHub Pages output: ${artifactFiles.length} files, ${(artifactBytes / 1024 ** 2).toFixed(1)} MB, ${checkedReferences.size} internal references, root routing, .nojekyll, canonical metadata and extension-bearing social assets.`
  );
}
