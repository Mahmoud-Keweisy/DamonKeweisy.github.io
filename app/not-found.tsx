import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="site-shell not-found">
      <p className="not-found__code">404 · Page not found</p>
      <h1>This page is not in the lesson plan.</h1>
      <p>
        The address may have changed, or the page may no longer exist. Damon’s full teaching
        portfolio is available from the home page.
      </p>
      <div>
        <Link className="action-link action-link--solid" href="/">
          Return Home
        </Link>
      </div>
    </main>
  );
}
