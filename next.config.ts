import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
// next.config.js (CommonJS)
const nextConfig = { output: 'export', images: { unoptimized: true } };
module.exports = nextConfig;

// next.config.mjs
const nextConfig = { output: 'export', images: { unoptimized: true } };
export default nextConfig;