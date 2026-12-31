import type { Metadata } from 'next';
import { Daylight } from '@/components/daylight';
import { profile } from '@/content/profile';
import { basePath } from '@/content/site';

export const metadata: Metadata = {
  title: `Page not found, ${profile.name}`,
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="missing wall">
      <Daylight />
      <div className="panel">
        <h1>This page is not here</h1>
        <p>The address may have changed, or the link may be incomplete.</p>
        <p>
          <a className="button" href={`${basePath}/`}>
            Go to {profile.name}’s profile
          </a>
        </p>
      </div>
    </main>
  );
}
