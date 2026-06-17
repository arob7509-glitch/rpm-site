/** @type {import('next').NextConfig} */
const nextConfig = {
  // Netlify handles the build; no static export needed with @netlify/plugin-nextjs
  images: {
    remotePatterns: [
      // Sanity CDN
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      // Current site (for migration period)
      { protocol: 'https', hostname: 'www.robertsonpromedia.com' },
      // Vimeo thumbnails
      { protocol: 'https', hostname: 'i.vimeocdn.com' },
      { protocol: 'https', hostname: 'vumbnail.com' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
  // Redirect /contact → /start-a-project (SEO preservation)
  async redirects() {
    return [
      {
        source: '/contact',
        destination: '/start-a-project',
        permanent: true,
      },
      {
        source: '/gear-list',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
