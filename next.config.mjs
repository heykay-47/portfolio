import { withContentCollections } from "@content-collections/next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Served as static assets from a Cloudflare Worker; response headers live in public/_headers.
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: import.meta.dirname,
  },
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
