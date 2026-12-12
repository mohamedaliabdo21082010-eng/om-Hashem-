/**
 * Next.js configuration for local development and GitHub Pages.
 *
 * GitHub Pages project sites live below /<repository-name>. Set
 * NEXT_PUBLIC_BASE_PATH to that prefix during the static build.
 * Do not set assetPrefix here: Next.js already prefixes its generated
 * assets with basePath, and combining both can produce doubled paths.
 */
const isExport = process.env.STATIC_EXPORT === '1';
const requestedBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || '';
const basePath = requestedBasePath === '/'
  ? ''
  : requestedBasePath.replace(/\/+$/, '');

if (isExport && basePath && !basePath.startsWith('/')) {
  throw new Error(
    `NEXT_PUBLIC_BASE_PATH must start with "/" (received: "${requestedBasePath}")`,
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  images: { unoptimized: isExport },
  ...(isExport ? { output: 'export', basePath } : {}),
  // Headers require a server and therefore are intentionally omitted from
  // the static GitHub Pages export.
  ...(!isExport && {
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          ],
        },
      ];
    },
  }),
};

export default nextConfig;
