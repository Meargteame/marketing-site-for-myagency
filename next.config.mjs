/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // hide the Next.js dev badge (it sat over the hero text); has no effect on the live site
  devIndicators: false,
};

export default nextConfig;
