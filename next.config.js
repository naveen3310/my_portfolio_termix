/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // ── Security Headers ──────────────────────────────────────
  // These protect against XSS, clickjacking, sniffing attacks
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent your site being embedded in iframes (clickjacking)
          { key: 'X-Frame-Options', value: 'DENY' },
          // Stop browser from guessing content types
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Don't send referrer to external sites
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Force HTTPS for 1 year
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          // Restrict browser features
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },

  // ── Image domains (for devicon CDN) ──────────────────────
  images: {
    domains: ['cdn.jsdelivr.net', 'cdn.simpleicons.org', 'upload.wikimedia.org'],
  },
};

module.exports = nextConfig;
