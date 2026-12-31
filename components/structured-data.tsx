import { profile } from '@/content/profile';
import { documents, languages } from '@/content/qualifications';
import { siteUrl } from '@/content/site';

const credentials = documents
  .filter((document) => document.id !== 'letter')
  .map((document) => ({
    '@type': 'EducationalOccupationalCredential',
    name: document.title,
    credentialCategory: 'certificate',
    dateCreated: document.isoDate,
    recognizedBy: { '@type': 'Organization', name: document.issuer },
    ...(document.check?.url.includes('/verify/') ? { url: document.check.url } : {}),
  }));

const data = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl,
  inLanguage: 'en-GB',
  mainEntity: {
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    description: profile.description,
    email: `mailto:${profile.email}`,
    url: siteUrl,
    sameAs: [profile.linkedIn],
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.city,
      addressCountry: 'PL',
    },
    knowsLanguage: languages.map((language) => language.name),
    knowsAbout: ['English language teaching', 'Primary education', 'Early years education'],
    hasCredential: credentials,
  },
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
    />
  );
}
