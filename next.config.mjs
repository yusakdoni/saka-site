/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      ...["gcn-corporate-website", "gcn-management-system-erp", "dbi-erp-mis"].map(slug => ({ source: "/portfolio/" + slug, destination: "/portfolio", permanent: false })),
      ...["erp", "ai-automation", "system-integration", "it-consulting", "managed-it"].map(slug => ({ source: "/services/" + slug, destination: "/services", permanent: false })),
      { source: "/layanan", destination: "/services", permanent: true },
      { source: "/layanan/:slug*", destination: "/services/:slug*", permanent: true },
      { source: "/tentang-kami", destination: "/about", permanent: true },
      { source: "/kontak", destination: "/contact", permanent: true },
      { source: "/kebijakan-privasi", destination: "/privacy", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
