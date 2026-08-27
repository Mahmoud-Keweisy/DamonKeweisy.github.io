import type { Metadata, Viewport } from 'next';
import { Manrope, Newsreader } from 'next/font/google';
import type { ReactNode } from 'react';
import { certificates } from '@/content/certificates';
import { education, languages } from '@/content/qualifications';
import { profile } from '@/content/profile';
import './globals.css';

const canonicalUrl = 'https://mahmoud-keweisy.github.io/';
const focusLine = profile.professionalFocus.replaceAll(' | ', ' · ');
const publicTitle = `${profile.name} — ${profile.role} in ${profile.location.city}`;
const socialDescription = `${focusLine} · ${profile.location.label}`;

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['normal', 'italic'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#090a09',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title: {
    default: publicTitle,
    template: `%s · ${profile.name}`,
  },
  description: profile.seoDescription,
  applicationName: `${profile.name} — ${profile.role}`,
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: canonicalUrl },
  keywords: [
    profile.name,
    'English teacher Warsaw',
    'British English teacher',
    'RP pronunciation',
    'young learner English',
    'TESOL teacher Warsaw',
  ],
  openGraph: {
    type: 'profile',
    locale: 'en_GB',
    url: canonicalUrl,
    title: `${profile.name} — ${profile.role}`,
    description: socialDescription,
    siteName: profile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — ${profile.role}`,
    description: socialDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'education',
};

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: canonicalUrl,
  jobTitle: profile.role,
  description: profile.introduction,
  email: `mailto:${profile.contact.email}`,
  telephone: profile.contact.phone,
  sameAs: [profile.contact.linkedIn.url],
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.location.city,
    addressCountry: 'PL',
  },
  knowsLanguage: languages.map((language) => ({
    '@type': 'Language',
    name: language.language,
  })),
  alumniOf: education.map((record) => ({
    '@type': 'EducationalOrganization',
    name: record.institution,
  })),
  hasCredential: certificates.map((certificate) => ({
    '@type': 'EducationalOccupationalCredential',
    name: certificate.title,
    credentialCategory: 'TESOL certificate',
    recognizedBy: {
      '@type': 'Organization',
      name: certificate.issuer,
    },
    url: certificate.verification.url,
  })),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${newsreader.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personStructuredData).replaceAll('<', '\\u003c'),
          }}
        />
      </body>
    </html>
  );
}
