import type { NextConfig } from 'next';
import { basePath } from './content/site';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  devIndicators: false,
  images: { unoptimized: true },
  experimental: { inlineCss: true },
};

export default nextConfig;
