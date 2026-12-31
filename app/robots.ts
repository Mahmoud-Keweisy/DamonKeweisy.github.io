import type { MetadataRoute } from 'next';
import { released, siteUrl } from '@/content/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return released
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } };
}
