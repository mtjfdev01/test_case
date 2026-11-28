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
    return [
      {
        source: '/category/art_card_box',
        destination: '/category/art_card_boxes',
        permanent: true,
      },
      {
        source: '/category/labels_tags',
        destination: '/category/labels_and_tags',
        permanent: true,
      },
      {
        source: '/category/gift_boxes',
        destination: '/category/rigid_boxes',
        permanent: true,
      },
      {
        source: '/case-studies',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
