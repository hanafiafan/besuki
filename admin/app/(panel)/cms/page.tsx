"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowCircle, BesukiPageHeader } from "@/components/BesukiVisuals";
import { Toast } from "@/components/Toast";

type PageEntry = {
  path: string;
  title: string;
  group: string;
  desc: string;
  isCustom: boolean;
  status: string;
  editCount: number;
  hasDraftDiff: boolean;
  updatedAt: string;
};

export default function CmsPagesHub() {
  const router = useRouter();
  const [builtinPages, setBuiltinPages] = useState<PageEntry[]>([]);
  const [customPages, setCustomPages] = useState<PageEntry[]>([]);
  const [activeGroup, setActiveGroup] = useState("Semua");
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  const webBase = (process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3001").replace(/\/$/, "");

  async function reload() {
    const res = await fetch("/api/pages");
    const data = await res.json();
    setBuiltinPages(data.builtinPages ?? []);
    setCustomPages(data.customPages ?? []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/pages")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setBuiltinPages(data.builtinPages ?? []);
        setCustomPages(data.customPages ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function createCustomPage(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setCreating(true);
    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle.trim() }),
    });
    const data = await res.json().catch(() => ({}));
    setCreating(false);
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal membuat halaman baru.", tone: "error" });
      return;
    }
    setNewTitle("");
    router.push(`/editor?path=${encodeURIComponent(data.path)}`);
  }

  async function deleteCustomPage(p: PageEntry) {
    if (!confirm(`Yakin ingin menghapus halaman "${p.title}" (${p.path})?`)) return;
    const res = await fetch(`/api/pages?path=${encodeURIComponent(p.path)}`, { method: "DELETE" });
    if (res.ok) {
      await reload();
      setToast({ msg: "Halaman berhasil dihapus." });
    }
  }

  const groups = ["Semua", "Utama", "Tentang", "Produk", "Maklon", "Media & Kontak"];
  const filteredBuiltin =
    activeGroup === "Semua" ? builtinPages : builtinPages.filter((p) => p.group === activeGroup);

  return (
    <div className="space-y-8">
      <BesukiPageHeader
        badge="CMS · Kelola Seluruh Halaman Website"
        title="Daftar halaman & Visual Editor"
        subtitle="Pilih halaman mana pun di bawah lalu klik 'Edit Visual' untuk mengubah teks, tombol, foto, warna, atau menambah seksi baru langsung seperti Elementor."
        tone="cobalt"
        webPath="/"
        action={
          <Link href="/editor?path=/" className="btn-amber">
            ✎ Buka Editor Beranda →
          </Link>
        }
      />

      {/* Buat Halaman Baru dari Nol (Tanpa Koding!) */}
      <form onSubmit={createCustomPage} className="card-label p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-bold text-cobalt">Halaman baru</p>
            <h2 className="display mt-1 text-xl text-navy sm:text-2xl">Tambah halaman promosi atau informasi</h2>
            <p className="mt-1 text-sm text-muted">
              Halaman baru otomatis dibuat dengan blok pembuka dan kartu keunggulan yang bisa langsung diubah di Visual Editor.
            </p>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Judul halaman baru</label>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Contoh: Promo Paket Hampers Lebaran"
              className="input-base text-sm"
            />
          </div>
          <button type="submit" disabled={creating || !newTitle.trim()} className="btn-primary py-2.5">
            {creating ? "Membuat..." : "Buat & buka editor"}
          </button>
        </div>
      </form>

      {/* Pintasan Konten Terstruktur CMS */}
      <section className="grid gap-3.5 sm:grid-cols-3">
        <Link href="/produk" className="group card-besuki flex items-center justify-between p-4.5 transition hover:border-cobalt">
          <div>
            <p className="text-xs font-semibold text-cobalt">Katalog</p>
            <h3 className="mt-0.5 text-base font-extrabold text-navy">Produk &amp; merek</h3>
            <p className="text-xs text-muted">Komposisi, izin &amp; 6 lini merek</p>
          </div>
          <ArrowCircle tone="cobalt" />
        </Link>
        <Link href="/berita" className="group card-besuki flex items-center justify-between p-4.5 transition hover:border-cobalt">
          <div>
            <p className="text-xs font-semibold text-brown">Artikel</p>
            <h3 className="mt-0.5 text-base font-extrabold text-navy">Berita &amp; kegiatan</h3>
            <p className="text-xs text-muted">Tulis &amp; terbitkan kabar terbaru</p>
          </div>
          <ArrowCircle tone="amber" />
        </Link>
        <Link href="/galeri" className="group card-besuki flex items-center justify-between p-4.5 transition hover:border-cobalt">
          <div>
            <p className="text-xs font-semibold text-pine">Pustaka media</p>
            <h3 className="mt-0.5 text-base font-extrabold text-navy">Foto galeri</h3>
            <p className="text-xs text-muted">Unggah &amp; ganti foto asli pabrik</p>
          </div>
          <ArrowCircle tone="navy" />
        </Link>
      </section>

      {/* Daftar Halaman Buatan Baru (Bila Ada) */}
      {customPages.length > 0 && (
        <section className="space-y-4">
          <h2 className="display text-3xl text-navy">Halaman tambahan buatan Anda ({customPages.length})</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {customPages.map((p) => (
              <article key={p.path} className="card-label flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-amber px-3 py-0.5 text-xs font-extrabold text-navy-deep">Halaman Baru</span>
                    <span className="font-mono text-xs font-bold text-cobalt">{p.path}</span>
                  </div>
                  <h3 className="display mt-3 text-2xl text-navy">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted">{p.editCount} blok / perubahan tersimpan</p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t-2 border-navy/10 pt-4">
                  <Link href={`/editor?path=${encodeURIComponent(p.path)}`} className="btn-primary py-2 px-4 text-xs">
                    ✎ Edit Visual
                  </Link>
                  <div className="flex gap-2">
                    <a href={`${webBase}${p.path}`} target="_blank" rel="noopener noreferrer" className="btn-secondary py-2 px-3.5 text-xs">
                      Lihat ↗
                    </a>
                    <button type="button" onClick={() => deleteCustomPage(p)} className="btn-danger py-2 px-3 text-xs">
                      Hapus
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Daftar 18 Halaman Utama Website Besuki */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="display text-xl text-navy">Halaman utama website ({filteredBuiltin.length})</h2>
          <div className="flex flex-wrap gap-1.5">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setActiveGroup(g)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  activeGroup === g ? "bg-navy text-white" : "border border-line-strong bg-white text-navy hover:border-cobalt"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredBuiltin.map((p) => (
            <article key={p.path} className="card-besuki flex flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-mist px-2.5 py-0.5 text-[11px] font-bold text-cobalt">{p.group}</span>
                  {p.hasDraftDiff ? (
                    <span className="rounded-full bg-amber px-2.5 py-0.5 text-[11px] font-bold text-navy-deep">Draf belum terbit</span>
                  ) : p.editCount > 0 ? (
                    <span className="rounded-full bg-pine-soft px-2.5 py-0.5 text-[11px] font-bold text-pine">{p.editCount} penyesuaian</span>
                  ) : (
                    <span className="font-mono text-[11px] text-muted">{p.path}</span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-extrabold text-navy">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.desc}</p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3.5">
                <Link href={`/editor?path=${encodeURIComponent(p.path)}`} className="btn-primary py-1.5 px-3.5 text-xs">
                  Edit visual
                </Link>
                <a href={`${webBase}${p.path}`} target="_blank" rel="noopener noreferrer" className="btn-secondary py-1.5 px-3 text-xs">
                  Buka ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
