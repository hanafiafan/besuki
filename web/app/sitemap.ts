import type { MetadataRoute } from "next";
import { articles, productList, tagSlug } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id";
const tags = Array.from(new Set(articles.map((a) => tagSlug(a.tag))));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/tentang", "/tentang/proses-produksi", "/tentang/fasilitas", "/tentang/lokasi",
    "/produk", "/produk/kemasan", ...productList.map((p) => `/produk/${p.slug}`),
    "/maklon", "/maklon/alur-kerja", "/maklon/syarat", "/maklon/penawaran", "/mitra-distribusi",
    "/berita", ...tags.map((t) => `/berita/kategori/${t}`), ...articles.map((a) => `/berita/${a.slug}`),
    "/galeri", "/hubungi-kami", "/faq", "/karier",
  ].map((path) => ({ url: `${base}${path}` }));
}
