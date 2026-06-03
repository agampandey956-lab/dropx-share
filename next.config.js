/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Improve build performance
  swcMinify: true,
  // Enable production logging
  compress: true,
  // Optimize for Vercel deployment
  poweredByHeader: false,
  generateEtags: false,
};

module.exports = nextConfig;
