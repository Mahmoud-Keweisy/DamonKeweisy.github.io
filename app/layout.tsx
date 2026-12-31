import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { profile } from '@/content/profile';
import { asset, origin, released, siteUrl } from '@/content/site';
import '@/styles/index.css';

const display = localFont({
  src: '../assets/fonts/baskervville.woff2',
  weight: '400 500',
  variable: '--font-display',
  adjustFontFallback: 'Times New Roman',
});
const text = localFont({
  src: '../assets/fonts/commissioner.woff2',
  weight: '400 600',
  variable: '--font-text',
});

const title = `${profile.name}, English teacher in ${profile.city}`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1b2a22',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description: profile.description,
  authors: [{ name: profile.name }],
  alternates: { canonical: siteUrl },
  robots: released ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
  openGraph: {
    type: 'profile',
    firstName: profile.givenName,
    lastName: profile.familyName,
    title,
    description: profile.description,
    url: siteUrl,
    siteName: profile.name,
    locale: 'en_GB',
  },
  twitter: { card: 'summary_large_image', title, description: profile.description },
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
        <script src={asset('/site.js')} defer />
      </body>
    </html>
  );
}
