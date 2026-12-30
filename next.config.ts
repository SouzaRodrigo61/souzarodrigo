import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return [
      {
        source: "/pt",
        destination: "/",
        permanent: true,
      },
      {
        source: "/projects/bob",
        destination: "/projects/plumb",
        permanent: true,
      },
      {
        source: "/projects/bob-gpu-procedural-fork",
        destination: "/projects/plumb",
        permanent: true,
      },
      {
        source: "/en/projects/bob",
        destination: "/en/projects/plumb",
        permanent: true,
      },
      {
        source: "/en/projects/bob-gpu-procedural-fork",
        destination: "/en/projects/plumb",
        permanent: true,
      },
      {
        source: "/projects/loterias-caixa",
        destination: "/projects/loterias-caixa-ios",
        permanent: true,
      },
      {
        source: "/en/projects/loterias-caixa",
        destination: "/en/projects/loterias-caixa-ios",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/images/bob/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/data/markdown/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
