import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: Boolean(process.env.CMS_API_URL?.includes("localhost") || process.env.CMS_API_URL?.includes("127.0.0.1")),
    remotePatterns: [
      { protocol: "https", hostname: "prod-cms.besukijaya.co.id" },
      { protocol: "http", hostname: "localhost", port: "3100" },
      { protocol: "http", hostname: "localhost", port: "3101" },
      { protocol: "http", hostname: "127.0.0.1", port: "3100" },
      { protocol: "http", hostname: "127.0.0.1", port: "3101" },
    ],
  },
  async redirects() {
    return [
      // Dendeng tidak lagi diproduksi.
      { source: "/produk/dendeng", destination: "/produk", permanent: true },
      // Alamat artikel lama tidak cocok dengan judulnya.
      { source: "/berita/kontrol-mutu-4-tahap-abon", destination: "/berita/standar-ccp-uji-kadar-air", permanent: true },
      { source: "/berita/temu-mitra-ritel-distribusi-jateng", destination: "/berita/sertifikasi-halal-izin-edar", permanent: true },
      { source: "/berita/pelatihan-k3l-higienitas-pangan", destination: "/berita/penerapan-cppob-higienitas-pangan", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://prod-cms.besukijaya.co.id http://localhost:3100 http://localhost:3101",
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
