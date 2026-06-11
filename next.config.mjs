/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the site can be deployed to Hostinger (or any static host)
  // without a Node server. The portal/admin demo pages run fully client-side
  // on local/mock data, so no backend is required for this first version.
  output: "export",

  // Required for `output: export` since there is no Next.js image optimizer
  // at runtime. The logo is an inline SVG component, so this has no downside.
  images: {
    unoptimized: true,
  },

  // Emits /portal/index.html, /admin/index.html etc. so Apache-style static
  // hosts (Hostinger) resolve clean URLs without extra rewrite rules.
  trailingSlash: true,

  reactStrictMode: true,
};

export default nextConfig;
