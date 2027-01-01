/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages serves static files only, so build to ./out.
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
