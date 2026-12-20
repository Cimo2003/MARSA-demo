import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Only TypeScript files are routes. Leftover .js pages from the old generated
  // version of the demo are ignored, so they can't shadow the new ones.
  pageExtensions: ['tsx', 'ts'],
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'] },
    },
  },
};

export default nextConfig;
