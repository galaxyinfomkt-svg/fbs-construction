/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },
  // 17/12/2026: Gallery, Portfolio and Projects merged into one "Our Work"
  // section at /projects (one page per job). Old URLs keep their ranking via 301.
  async redirects() {
    const moved = (source, destination) => ({ source, destination, statusCode: 301 });
    return [
      moved('/gallery', '/projects'),
      moved('/portfolio', '/projects'),
      // Same house and same addition as the second-story page; merged into it.
      moved('/portfolio/groton-home-renovation', '/projects/second-story-addition-over-garage'),
      moved('/projects/groton-home-renovation', '/projects/second-story-addition-over-garage'),
      moved('/portfolio/:slug', '/projects/:slug'),
    ];
  },
  async headers() {
    return [
      {
        source: '/:all*(webp|avif|png|jpg|jpeg|svg|ico|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
