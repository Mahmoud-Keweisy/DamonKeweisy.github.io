#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, '..');
const manifestPath = path.join(repositoryRoot, 'content', 'certificate-provenance.json');
const certificateDirectory = path.join(repositoryRoot, 'public', 'certificates');
const errors = [];
const warnings = [];

function fail(message) {
  errors.push(message);
}

function assertHttpsUrl(value, label) {
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:') {
      fail(`${label} must use HTTPS: ${value}`);
    }
  } catch {
    fail(`${label} is not a valid URL: ${value}`);
  }
}

async function pageCountWithPdfjs(bytes) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(bytes),
    disableFontFace: true,
    isEvalSupported: false,
    useSystemFonts: false,
    verbosity: 0,
  });
  const document = await loadingTask.promise;
  const count = document.numPages;
  await document.destroy();
  return count;
}

function pageCountWithPdfinfo(filePath) {
  const result = spawnSync('pdfinfo', [filePath], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  if (result.error || result.status !== 0) {
    return null;
  }

  const match = /^Pages:\s+(\d+)$/m.exec(result.stdout);
  return match ? Number.parseInt(match[1], 10) : null;
}

async function getPageCount(bytes, filePath) {
  try {
    return { count: await pageCountWithPdfjs(bytes), method: 'pdfjs-dist' };
  } catch (pdfjsError) {
    const count = pageCountWithPdfinfo(filePath);
    if (count !== null) {
      return { count, method: 'pdfinfo' };
    }

    warnings.push(
      `Skipped page-count verification for ${path.relative(repositoryRoot, filePath)}: ` +
        `pdfjs-dist was unavailable or failed (${pdfjsError instanceof Error ? pdfjsError.message : String(pdfjsError)}), ` +
        'and pdfinfo was not available.'
    );
    return null;
  }
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const credentials = Array.isArray(manifest.credentials) ? manifest.credentials : [];
const documents = Array.isArray(manifest.documents) ? manifest.documents : [];

if (manifest.credentialCount !== credentials.length) {
  fail(
    `credentialCount is ${manifest.credentialCount}; found ${credentials.length} credential records.`
  );
}
if (manifest.documentCount !== documents.length) {
  fail(`documentCount is ${manifest.documentCount}; found ${documents.length} document records.`);
}

const credentialIds = new Set();
const documentIds = new Set();
const documentsById = new Map();
const expectedPublicFileNames = new Set();

for (const credential of credentials) {
  if (credentialIds.has(credential.id)) {
    fail(`Duplicate credential id: ${credential.id}`);
  }
  credentialIds.add(credential.id);
  assertHttpsUrl(credential.verification?.url, `Credential ${credential.id} verification URL`);
}

for (const document of documents) {
  if (documentIds.has(document.id)) {
    fail(`Duplicate document id: ${document.id}`);
  }
  documentIds.add(document.id);
  documentsById.set(document.id, document);

  const file = document.file ?? {};
  const expectedRepositoryPath = `public${file.publicPath}`;
  const expectedPublicPath = `/certificates/${file.publicFileName}`;
  const mappedFileName = manifest.sourceNameMapping?.[file.originalSourceName];

  if (!/^\/[a-z0-9/-]+\.pdf$/.test(file.publicPath ?? '')) {
    fail(`Document ${document.id} has a non-normalized public path: ${file.publicPath}`);
  }
  if (file.publicPath !== expectedPublicPath) {
    fail(`Document ${document.id} publicPath does not match publicFileName.`);
  }
  if (file.repositoryPath !== expectedRepositoryPath) {
    fail(`Document ${document.id} repositoryPath does not map to publicPath.`);
  }
  if (mappedFileName !== file.publicFileName) {
    fail(`Document ${document.id} does not match sourceNameMapping.`);
  }
  if (expectedPublicFileNames.has(file.publicFileName)) {
    fail(`Duplicate public certificate filename: ${file.publicFileName}`);
  }
  expectedPublicFileNames.add(file.publicFileName);

  for (const verification of document.verificationUrls ?? []) {
    assertHttpsUrl(verification.url, `Document ${document.id} verification URL`);
    if (verification.effectiveUrl) {
      assertHttpsUrl(
        verification.effectiveUrl,
        `Document ${document.id} effective verification URL`
      );
    }
  }

  for (const annotation of document.annotations ?? []) {
    if (annotation.action?.type === 'URI') {
      assertHttpsUrl(annotation.action.url, `Document ${document.id} annotation URL`);
      const isDeclared = (document.verificationUrls ?? []).some(
        (verification) => verification.url === annotation.action.url
      );
      if (!isDeclared) {
        fail(`Document ${document.id} annotation URL is missing from verificationUrls.`);
      }
    }
  }
}

for (const credential of credentials) {
  const primary = documentsById.get(credential.primaryDocumentId);
  if (!primary) {
    fail(
      `Credential ${credential.id} references missing primary document ${credential.primaryDocumentId}.`
    );
  } else if (primary.role !== 'primary' || primary.credentialId !== credential.id) {
    fail(`Credential ${credential.id} has an invalid primary-document relationship.`);
  }

  for (const supportingId of credential.supportingDocumentIds ?? []) {
    const supporting = documentsById.get(supportingId);
    if (!supporting) {
      fail(`Credential ${credential.id} references missing supporting document ${supportingId}.`);
    } else if (supporting.role !== 'supporting' || supporting.credentialId !== credential.id) {
      fail(
        `Credential ${credential.id} has an invalid supporting-document relationship for ${supportingId}.`
      );
    }
  }
}

for (const document of documents) {
  if (!credentialIds.has(document.credentialId)) {
    fail(`Document ${document.id} references missing credential ${document.credentialId}.`);
  }

  const absolutePath = path.resolve(repositoryRoot, document.file.repositoryPath);
  const expectedRoot = `${path.resolve(certificateDirectory)}${path.sep}`;
  if (!absolutePath.startsWith(expectedRoot)) {
    fail(`Document ${document.id} resolves outside public/certificates.`);
    continue;
  }

  let bytes;
  try {
    const fileStats = await stat(absolutePath);
    if (!fileStats.isFile()) {
      fail(`Certificate asset is not a regular file: ${document.file.repositoryPath}`);
      continue;
    }
    bytes = await readFile(absolutePath);
  } catch (error) {
    fail(
      `Missing certificate asset ${document.file.repositoryPath}: ${error instanceof Error ? error.message : String(error)}`
    );
    continue;
  }

  if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') {
    fail(`Certificate asset does not have a PDF header: ${document.file.repositoryPath}`);
  }

  if (bytes.byteLength !== document.file.bytes) {
    fail(
      `${document.file.repositoryPath} has ${bytes.byteLength} bytes; expected ${document.file.bytes}.`
    );
  }

  const actualSha256 = createHash('sha256').update(bytes).digest('hex');
  if (actualSha256 !== document.file.sha256) {
    fail(`${document.file.repositoryPath} SHA-256 mismatch: ${actualSha256}`);
  }

  const pageCount = await getPageCount(bytes, absolutePath);
  if (pageCount && pageCount.count !== document.pdf.pageCount) {
    fail(
      `${document.file.repositoryPath} has ${pageCount.count} pages via ${pageCount.method}; ` +
        `expected ${document.pdf.pageCount}.`
    );
  }
}

try {
  const directoryEntries = await readdir(certificateDirectory, { withFileTypes: true });
  const actualPdfNames = directoryEntries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
    .map((entry) => entry.name)
    .sort();
  const expectedPdfNames = [...expectedPublicFileNames].sort();

  if (JSON.stringify(actualPdfNames) !== JSON.stringify(expectedPdfNames)) {
    fail(
      `public/certificates inventory mismatch. Expected ${expectedPdfNames.join(', ')}; ` +
        `found ${actualPdfNames.join(', ')}.`
    );
  }
} catch (error) {
  fail(
    `Could not inspect public/certificates: ${error instanceof Error ? error.message : String(error)}`
  );
}

for (const warning of warnings) {
  console.warn(`Warning: ${warning}`);
}

if (errors.length > 0) {
  for (const error of errors) {
    console.error(`Error: ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    `Verified ${documents.length} certificate PDFs, ${credentials.length} credential groups, ` +
      'SHA-256 integrity, URL mappings, and available page counts.'
  );
}
