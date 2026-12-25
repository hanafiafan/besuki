import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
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
