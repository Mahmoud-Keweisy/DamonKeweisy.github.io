#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const repositoryRoot = path.resolve(process.cwd());
const manifestPath = path.join(repositoryRoot, 'content', 'media-provenance.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const failures = [];

function assetPath(publicPath) {
  if (!publicPath.startsWith('/media/') || publicPath.includes('..')) {
    throw new Error(`Unsafe public media path: ${publicPath}`);
  }
  return path.join(repositoryRoot, 'public', publicPath.slice(1));
}

async function verifyAsset(label, record) {
  const absolutePath = assetPath(record.publicPath);
  const [contents, metadata] = await Promise.all([readFile(absolutePath), stat(absolutePath)]);
  const sha256 = createHash('sha256').update(contents).digest('hex');

  if (metadata.size !== record.bytes) {
    failures.push(`${label}: expected ${record.bytes} bytes, found ${metadata.size}`);
  }
  if (sha256 !== record.sha256) {
    failures.push(`${label}: SHA-256 does not match the approved asset`);
  }

  return contents;
}

const [video, , captions] = await Promise.all([
  verifyAsset('Introduction video', manifest.video),
  verifyAsset('Introduction poster', manifest.poster),
  verifyAsset('Introduction captions', manifest.captions),
]);

const moovOffset = video.indexOf(Buffer.from('moov'));
const mediaOffset = video.indexOf(Buffer.from('mdat'));
if (moovOffset < 0 || mediaOffset < 0 || moovOffset > mediaOffset) {
  failures.push('Introduction video: MP4 fast-start metadata is not before the media payload');
}

const captionsText = captions.toString('utf8');
if (!captionsText.startsWith('WEBVTT\n')) {
  failures.push('Introduction captions: missing WEBVTT header');
}

const cuePattern = /(?<start>\d{2}:\d{2}:\d{2}\.\d{3}) --> (?<end>\d{2}:\d{2}:\d{2}\.\d{3})/g;
const cues = [...captionsText.matchAll(cuePattern)];
if (cues.length !== manifest.captions.cueCount) {
  failures.push(
    `Introduction captions: expected ${manifest.captions.cueCount} cues, found ${cues.length}`
  );
}

function timestampToSeconds(timestamp) {
  const [hours, minutes, seconds] = timestamp.split(':');
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

let previousEnd = 0;
for (const cue of cues) {
  const start = timestampToSeconds(cue.groups.start);
  const end = timestampToSeconds(cue.groups.end);
  if (start < previousEnd || end <= start) {
    failures.push(`Introduction captions: invalid cue timing at ${cue[0]}`);
  }
  if (end > manifest.video.durationSeconds + 0.1) {
    failures.push(`Introduction captions: cue exceeds the approved video duration at ${cue[0]}`);
  }
  previousEnd = end;
}

const [mediaSource, componentSource] = await Promise.all([
  readFile(path.join(repositoryRoot, 'content', 'media.ts'), 'utf8'),
  readFile(path.join(repositoryRoot, 'components', 'introduction-stage.tsx'), 'utf8'),
]);

for (const publicPath of [
  manifest.video.publicPath,
  manifest.poster.publicPath,
  manifest.captions.publicPath,
]) {
  if (!mediaSource.includes(publicPath)) {
    failures.push(`content/media.ts: missing ${publicPath}`);
  }
}

if (!mediaSource.includes('hasOpenCaptions: true')) {
  failures.push('content/media.ts: supplied open captions are not declared');
}
if (!mediaSource.includes("heading: 'Teacher introduction transcript'")) {
  failures.push('content/media.ts: accessible transcript is missing');
}
if (!componentSource.includes('media.hasOpenCaptions ? null : (')) {
  failures.push('Introduction component: separate captions may duplicate supplied open captions');
}

if (failures.length > 0) {
  console.error('Introduction-media checks failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `Verified the ${manifest.video.durationSeconds.toFixed(1)}-second introduction, deliberate poster, ${cues.length} caption cues, transcript contract and fast-start delivery.`
  );
}
