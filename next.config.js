/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // app directory is used in this repo
  experimental: {
    appDir: true,
  },
};

export default nextConfig;
