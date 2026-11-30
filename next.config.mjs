/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compress: true,
  poweredByHeader: false,
  async redirects() {
    // Single SEO URL pattern: hyphenated category slugs only.
    // Underscore / legacy paths 301 to the canonical hyphen form.
    return [
      { source: '/category/art_card_boxes', destination: '/category/art-card-boxes', permanent: true },
      { source: '/category/art_card_box', destination: '/category/art-card-boxes', permanent: true },
      { source: '/category/art_card', destination: '/category/art-card-boxes', permanent: true },
      { source: '/category/custom-folding-cartons', destination: '/category/art-card-boxes', permanent: true },
      { source: '/category/folding-cartons', destination: '/category/art-card-boxes', permanent: true },

      { source: '/category/corrugated_boxes', destination: '/category/corrugated-boxes', permanent: true },
      { source: '/category/custom-shipping-boxes', destination: '/category/corrugated-boxes', permanent: true },
      { source: '/category/custom-corrugated-mailer-boxes', destination: '/category/corrugated-boxes', permanent: true },

      { source: '/category/custom_pouches', destination: '/category/custom-pouches', permanent: true },
      { source: '/category/custom-stand-up-pouches', destination: '/category/custom-pouches', permanent: true },
      { source: '/category/stand-up-pouches', destination: '/category/custom-pouches', permanent: true },

      { source: '/category/carry_bags', destination: '/category/carry-bags', permanent: true },
      { source: '/category/custom-paper-bags', destination: '/category/carry-bags', permanent: true },
      { source: '/category/custom-paper-bags-with-logo', destination: '/category/carry-bags', permanent: true },

      { source: '/category/kraft_boxes', destination: '/category/kraft-boxes', permanent: true },
      { source: '/category/custom-kraft-boxes', destination: '/category/kraft-boxes', permanent: true },

      { source: '/category/labels_and_tags', destination: '/category/labels-and-tags', permanent: true },
      { source: '/category/labels_tags', destination: '/category/labels-and-tags', permanent: true },
      { source: '/category/labels-tags', destination: '/category/labels-and-tags', permanent: true },

      { source: '/category/rigid_boxes', destination: '/category/rigid-boxes', permanent: true },
      { source: '/category/gift_boxes', destination: '/category/rigid-boxes', permanent: true },
      { source: '/category/gift-boxes', destination: '/category/rigid-boxes', permanent: true },
      { source: '/category/custom-rigid-boxes', destination: '/category/rigid-boxes', permanent: true },

      { source: '/category/christmas_packaging', destination: '/category/christmas-packaging', permanent: true },

      { source: '/case-studies', destination: '/', permanent: true },
      { source: '/case-studies/:path*', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
