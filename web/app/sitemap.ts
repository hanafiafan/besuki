import type { MetadataRoute } from "next";
import { productList } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id";

// Artikel dan kategori berita sengaja tidak dimasukkan sampai isinya dikonfirmasi asli oleh perusahaan.
export default function sitemap(): MetadataRoute.Sitemap {
  const highPriority = new Set(["", "/maklon", "/maklon/penawaran", "/produk", ...productList.map((p) => `/produk/${p.slug}`)]);
  const paths = [
    "",
    "/tentang",
    "/tentang/proses-produksi",
    "/tentang/fasilitas",
    "/tentang/lokasi",
    "/produk",
    "/produk/kemasan",
    ...productList.map((p) => `/produk/${p.slug}`),
    "/maklon",
    "/maklon/alur-kerja",
    "/maklon/syarat",
    "/maklon/penawaran",
    "/mitra-distribusi",
    "/berita",
    "/galeri",
    "/hubungi-kami",
    "/faq",
    "/karier",
  ];

  const now = new Date();
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : highPriority.has(path) ? 0.9 : 0.75,
  }));
}
