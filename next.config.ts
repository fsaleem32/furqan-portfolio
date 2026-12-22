import type { NextConfig } from "next";

// Static export: `npm run build` writes plain files to /out, so the site runs
// on any host (cPanel, Netlify, GitHub Pages) as well as Vercel.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
