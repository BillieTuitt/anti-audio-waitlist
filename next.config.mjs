/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site doesn't use next/image. This turns the built-in image optimiser off, which has open
  // security advisories on Next 14.
  images: { unoptimized: true },
};

export default nextConfig;
