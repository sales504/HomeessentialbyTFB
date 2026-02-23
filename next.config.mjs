/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd33609liqwio9r.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'jnjxnugtpxgqvfnizhyi.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'd33609liqwio9r.cloudfront.net',
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    qualities: [75, 90],
  },
};

export default nextConfig;
