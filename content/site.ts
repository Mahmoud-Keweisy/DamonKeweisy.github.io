/**
 * The project address on GitHub Pages. The deployment workflow passes the origin
 * and base path reported by Pages, so a renamed repository or a custom domain
 * needs no code change.
 */
export const origin = process.env.SITE_ORIGIN ?? 'https://mahmoud-keweisy.github.io';
export const basePath = process.env.SITE_BASE_PATH ?? '/DamonKeweisy.github.io';
export const siteUrl = `${origin}${basePath}/`;

/** Search engines are only invited in once the owner has approved the release. */
export const released = process.env.SITE_RELEASE === 'approved';

export const asset = (path: `/${string}`) => `${basePath}${path}`;
