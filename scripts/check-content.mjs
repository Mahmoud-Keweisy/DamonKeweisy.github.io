#!/usr/bin/env node

import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const repositoryRoot = path.resolve(process.cwd());
const sourceRoots = ['app', 'components', 'content'];
const sourceExtensions = new Set(['.ts', '.tsx', '.json']);
const failures = [];

async function walk(relativePath) {
  const absolutePath = path.join(repositoryRoot, relativePath);
  const metadata = await stat(absolutePath);

  if (metadata.isFile()) return [relativePath];

  const entries = await readdir(absolutePath, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => walk(path.join(relativePath, entry.name)))
  );
  return nested.flat();
}

const sourceFiles = (await Promise.all(sourceRoots.map((root) => walk(root))))
  .flat()
  .filter((file) => sourceExtensions.has(path.extname(file)));

const sourceText = new Map(
  await Promise.all(
    sourceFiles.map(async (file) => [file, await readFile(path.join(repositoryRoot, file), 'utf8')])
  )
);

const legacyPublicName = /\bMahmoud\s+Keweisy\b/i;
for (const [file, contents] of sourceText) {
  if (legacyPublicName.test(contents)) {
    failures.push(`${file}: contains the prohibited legacy public name`);
  }
}

const allAuthoredText = [...sourceText.values()].join('\n');
const requiredSignals = [
  ['Damon Keweisy', /Damon Keweisy/],
  ['English Teacher', /English Teacher/],
  ['British English', /British English/],
  ['RP Pronunciation', /RP Pronunciation/],
  ['Warsaw, Poland', /Warsaw, Poland/],
  ['public document language en-GB', /lang="en-GB"/],
  ['email address', /DamonKeweisy@gmail\.com/],
  ['telephone number', /\+48 729 403 156/],
  ['sample lesson disclosure', /Sample framework/],
  ['references statement', /Professional references are available upon request\./],
];

for (const [label, pattern] of requiredSignals) {
  if (!pattern.test(allAuthoredText)) failures.push(`Missing required ${label}`);
}

const distinctiveAmericanSpellings = [
  /\bbehavior(?:al)?\b/i,
  /\bcentered\b/i,
  /\bpersonalized\b/i,
  /\bspecializ(?:e|ed|es|ing)\b/i,
  /\borganize(?:d|s|r|rs|ing)?\b/i,
  /\bprograms?\b/i,
  /\blicense\b/i,
];

for (const [file, contents] of sourceText) {
  if (!file.startsWith('content/')) continue;

  for (const pattern of distinctiveAmericanSpellings) {
    const match = contents.match(pattern);
    if (match) failures.push(`${file}: possible US-English spelling “${match[0]}”`);
  }
}

const exportedHome = path.join(repositoryRoot, 'out', 'index.html');
try {
  const html = await readFile(exportedHome, 'utf8');
  const visibleText = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#x20;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#x27;|&apos;/gi, '’')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ');

  if (legacyPublicName.test(visibleText)) {
    failures.push(
      'out/index.html: exported visible text contains the prohibited legacy public name'
    );
  }

  for (const pattern of distinctiveAmericanSpellings) {
    const match = visibleText.match(pattern);
    if (match) failures.push(`out/index.html: possible US-English spelling “${match[0]}”`);
  }
} catch (error) {
  if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error;
}

if (failures.length > 0) {
  console.error('Content integrity checks failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `Content integrity checks passed across ${sourceFiles.length} authored files${await stat(
      exportedHome
    ).then(
      () => ' and the exported home page',
      () => ''
    )}.`
  );
}
