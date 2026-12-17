import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS/JS site to /out
// that any free static host (Netlify, Cloudflare Pages, GitHub Pages) can serve.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // We generate our own AVIF/WebP sizes at build time (see scripts/),
    // so Next's on-demand image server isn't needed.
    unoptimized: true,
  },
};

export default nextConfig;
