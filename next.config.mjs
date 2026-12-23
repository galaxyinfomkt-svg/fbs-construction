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
      moved('/portfolio/:slug', '/projects/:slug'),
      // Town x service pages joined into the town page (22/12/2026). Towns with no kept page:
      moved('/service-areas/:city((?!(?:acton|berlin|brookline|dedham|leicester|millis|milton|newton|norfolk|princeton|stoneham|walpole|watertown|wellesley|westborough)(?:/|$))[^/]+)/:service', '/service-areas/:city'),
      moved('/service-areas/acton/:service((?!(?:home-additions)(?:/|$))[^/]+)', '/service-areas/acton'),
      moved('/service-areas/berlin/:service((?!(?:sunrooms)(?:/|$))[^/]+)', '/service-areas/berlin'),
      moved('/service-areas/brookline/:service((?!(?:sunrooms)(?:/|$))[^/]+)', '/service-areas/brookline'),
      moved('/service-areas/dedham/:service((?!(?:sunrooms)(?:/|$))[^/]+)', '/service-areas/dedham'),
      moved('/service-areas/leicester/:service((?!(?:kitchen-remodeling)(?:/|$))[^/]+)', '/service-areas/leicester'),
      moved('/service-areas/millis/:service((?!(?:siding-installation)(?:/|$))[^/]+)', '/service-areas/millis'),
      moved('/service-areas/milton/:service((?!(?:siding-installation)(?:/|$))[^/]+)', '/service-areas/milton'),
      moved('/service-areas/newton/:service((?!(?:home-additions)(?:/|$))[^/]+)', '/service-areas/newton'),
      moved('/service-areas/norfolk/:service((?!(?:home-additions)(?:/|$))[^/]+)', '/service-areas/norfolk'),
      moved('/service-areas/princeton/:service((?!(?:sunrooms)(?:/|$))[^/]+)', '/service-areas/princeton'),
      moved('/service-areas/stoneham/:service((?!(?:basement-finishing)(?:/|$))[^/]+)', '/service-areas/stoneham'),
      moved('/service-areas/walpole/:service((?!(?:sunrooms)(?:/|$))[^/]+)', '/service-areas/walpole'),
      moved('/service-areas/watertown/:service((?!(?:custom-deck-construction)(?:/|$))[^/]+)', '/service-areas/watertown'),
      moved('/service-areas/wellesley/:service((?!(?:sunrooms)(?:/|$))[^/]+)', '/service-areas/wellesley'),
      moved('/service-areas/westborough/:service((?!(?:home-additions|screen-porches)(?:/|$))[^/]+)', '/service-areas/westborough'),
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
