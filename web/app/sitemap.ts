import type { MetadataRoute } from "next";
import { productList } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id";

// Artikel dan kategori berita sengaja tidak dimasukkan sampai isinya asli.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/tentang", "/tentang/proses-produksi", "/tentang/fasilitas", "/tentang/lokasi",
    "/produk", "/produk/kemasan", ...productList.map((p) => `/produk/${p.slug}`),
    "/maklon", "/maklon/alur-kerja", "/maklon/syarat", "/maklon/penawaran", "/mitra-distribusi",
    "/berita", "/galeri", "/hubungi-kami", "/faq", "/karier",
  ].map((path) => ({ url: `${base}${path}` }));
}
