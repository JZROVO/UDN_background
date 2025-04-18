/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/backstage/:path*',
        destination: 'http://10.140.0.108:8120/:path*',
      },
    ]
  },
};

export default nextConfig;
