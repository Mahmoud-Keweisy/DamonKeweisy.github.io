// Shared by the source and export checks. Patterns describe private data without quoting it.
import { createRequire } from 'node:module';

const rules = [
  ['phone number', /(?:\+|\b00)48[\s().-]*\d{3}[\s.-]*\d{3}[\s.-]*\d{3}\b|tel:\+?\d/i],
  ['access token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|sk-[A-Za-z0-9_-]{24,})\b/],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['local path', /\/Users\/[a-z]/i],
];

// The one number Mahmoud publishes, written with or without spaces.
const { profile } = createRequire(import.meta.url)('../content/profile.ts');
const published = [profile.phone, `tel:${profile.phone.replaceAll(' ', '')}`];

export const findPrivate = (source) => {
  const rest = published.reduce((text, number) => text.replaceAll(number, ''), source);
  return rules.filter(([, pattern]) => pattern.test(rest)).map(([reason]) => reason);
};
