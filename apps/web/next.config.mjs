/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Only the Docker image asks for the self-contained server; Vercel builds as before.
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  async redirects() {
    // The 2D lab lived at /laboratoriya; old links and bookmarks open the 3D page of the same topic.
    return [
      { source: '/laboratoriya', destination: '/lab3d/index.html', permanent: false },
      { source: '/laboratoriya/:path*', destination: '/lab3d/:path*', permanent: false },
      { source: '/lab3d', destination: '/lab3d/index.html', permanent: false },
      // Their pages only call redirect(), which Next answers without a Location header:
      // visitors would load the whole app first and only then be sent on.
      { source: '/', destination: '/lab3d/index.html', permanent: false },
      { source: '/bolimlar', destination: '/lab3d/index.html', permanent: false },
      { source: '/qidiruv', destination: '/lab3d/index.html', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
        ],
      },
      {
        // The app itself must not be framed; simulations are framed the other way round
        // (this site frames the API), which SAMEORIGIN does not affect.
        source: '/((?!lab3d/).*)',
        headers: [{ key: 'X-Frame-Options', value: 'SAMEORIGIN' }],
      },
      {
        // Telegram Web shows the Mini App in an iframe; X-Frame-Options cannot name an allowed site.
        source: '/lab3d/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self' https://web.telegram.org" },
        ],
      },
      {
        // Admin pages must never be cached by a shared proxy or indexed.
        source: '/admin/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
    ];
  },
};

export default nextConfig;
