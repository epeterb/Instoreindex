/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // These hubs only list database pages, and none are published right now.
  // Temporary redirects, so remove a line here to bring that hub back
  // (and add it to app/sitemap.ts).
  async redirects() {
    return ['guides', 'glossary', 'digital-signage', 'retail-media-networks'].map((slug) => ({
      source: `/${slug}/`,
      destination: '/providers/',
      permanent: false,
    }));
  },
};

export default nextConfig;
