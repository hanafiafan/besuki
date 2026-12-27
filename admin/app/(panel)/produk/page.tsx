"use client";

import { useEffect, useState } from "react";
import { BesukiPageHeader, StepBadge } from "@/components/BesukiVisuals";
import { MediaPickerModal } from "@/components/MediaPickerModal";
import { Toast } from "@/components/Toast";
import { resolvePreviewImage, slugify } from "@/lib/revalidate";
import type { BrandLineRecord, ProductFact, ProductRecord } from "@/lib/types";

export default function ProductsPage() {
  const [tab, setTab] = useState<"produk" | "merek">("produk");
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [brands, setBrands] = useState<BrandLineRecord[]>([]);
  const [editing, setEditing] = useState<{
    id?: number;
    name: string;
    slug: string;
    group_label: string;
    img: string;
    summary: string;
    descText: string;
    facts: ProductFact[];
    published: boolean;
  } | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [newBrand, setNewBrand] = useState({ name: "", meat: "Abon sapi", variants: "", product_slug: "abon-sapi" });
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  async function reloadAll() {
    const [pRes, bRes] = await Promise.all([fetch("/api/products"), fetch("/api/brands")]);
    const pData = await pRes.json();
    const bData = await bRes.json();
    setProducts(pData.items ?? []);
    setBrands(bData.items ?? []);
  }

  useEffect(() => {
    let active = true;
    Promise.all([fetch("/api/products").then((r) => r.json()), fetch("/api/brands").then((r) => r.json())])
      .then(([pData, bData]) => {
        if (!active) return;
        setProducts(pData.items ?? []);
        setBrands(bData.items ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const payload = {
      name: editing.name,
      slug: editing.slug || slugify(editing.name),
      group_label: editing.group_label,
      img: editing.img,
      summary: editing.summary,
      description: editing.descText.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
      facts: editing.facts.filter((f) => f.label.trim() && f.value.trim()),
      published: editing.published,
    };
    const res = await fetch(editing.id ? `/api/products/${editing.id}` : "/api/products", {
      method: editing.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setToast({ msg: data.message || "Gagal menyimpan produk.", tone: "error" });
      return;
    }
    await reloadAll();
    setEditing(null);
    setToast({ msg: "Perubahan produk berhasil disimpan!" });
  }

  async function addBrand(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/brands", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBrand),
    });
    if (!res.ok) {
      setToast({ msg: "Nama merek wajib diisi.", tone: "error" });
      return;
    }
    setNewBrand({ name: "", meat: "Abon sapi", variants: "", product_slug: "abon-sapi" });
    await reloadAll();
    setToast({ msg: "Merek baru ditambahkan ke daftar!" });
  }

  async function toggleBrand(b: BrandLineRecord) {
    await fetch(`/api/brands/${b.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !b.active }),
    });
    await reloadAll();
    setToast({ msg: !b.active ? `Merek ${b.name} ditampilkan di website.` : `Merek ${b.name} disembunyikan.` });
  }

  async function deleteBrand(b: BrandLineRecord) {
    if (!confirm(`Yakin ingin menghapus merek "${b.name}"?`)) return;
    await fetch(`/api/brands/${b.id}`, { method: "DELETE" });
    await reloadAll();
    setToast({ msg: "Merek dihapus." });
  }

  return (
    <div className="space-y-6">
      <BesukiPageHeader
        badge="Katalog Dapur Besuki"
        title="Produk & merek kami"
        subtitle="Ubah foto produk, komposisi, izin BPOM, serta daftar merek abon yang diproduksi oleh dapur Besuki."
        tone="cobalt"
        webPath="/produk"
      />

      {/* Pilihan Tab Besar & Jelas */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            setTab("produk");
            setEditing(null);
          }}
          className={`rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-wider transition cursor-pointer ${
            tab === "produk" ? "bg-navy text-white shadow-md" : "border-2 border-navy/15 bg-white text-navy hover:bg-mist"
          }`}
        >
          1. Produk Utama ({products.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("merek");
            setEditing(null);
          }}
          className={`rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-wider transition cursor-pointer ${
            tab === "merek" ? "bg-navy text-white shadow-md" : "border-2 border-navy/15 bg-white text-navy hover:bg-mist"
          }`}
        >
          2. Daftar Merek Dapur ({brands.length})
        </button>
      </div>

      {tab === "produk" &&
        (editing ? (
          <form onSubmit={saveProduct} className="card-label p-6 sm:p-9 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-navy/15 pb-4">
              <h2 className="display text-3xl text-navy">{editing.id ? `Ubah ${editing.name}` : "Tambah produk baru"}</h2>
              <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
                ← Kembali ke Katalog
              </button>
            </div>

            <div className="space-y-4">
              <StepBadge num={1} title="Nama & label produk" />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Nama Produk</label>
                  <input
                    required
                    value={editing.name}
                    onChange={(e) =>
                      setEditing((p) =>
                        p ? { ...p, name: e.target.value, slug: p.id ? p.slug : slugify(e.target.value) } : null
                      )
                    }
                    placeholder="Contoh: Abon Sapi"
                    className="input-base"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-extrabold text-navy">Label Izin Singkat</label>
                  <input
                    value={editing.group_label}
                    onChange={(e) => setEditing((p) => (p ? { ...p, group_label: e.target.value } : null))}
                    placeholder="Contoh: Abon · BPOM RI MD"
                    className="input-base"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t-2 border-navy/10 pt-6">
              <StepBadge num={2} title="Foto produk" hint="Gunakan foto produk asli yang terang dan jelas." />
              <div className="flex flex-col gap-4 rounded-2xl border-2 border-navy/15 bg-cream/60 p-4 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resolvePreviewImage(editing.img)} alt="" className="h-36 w-full rounded-2xl object-cover bg-mist sm:w-52" />
                <div className="space-y-2">
                  <p className="font-extrabold text-navy">Ganti foto produk ini</p>
                  <p className="text-sm text-muted">Ambil foto baru dari komputer/HP atau pilih dari koleksi yang sudah diunggah.</p>
                  <button type="button" onClick={() => setPickerOpen(true)} className="btn-primary">
                    Pilih / Unggah Foto Produk
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t-2 border-navy/10 pt-6">
              <StepBadge num={3} title="Penjelasan produk" />
              <div>
                <label className="mb-1.5 block text-sm font-extrabold text-navy">Penjelasan Singkat di Kartu Produk</label>
                <textarea
                  required
                  rows={2}
                  value={editing.summary}
                  onChange={(e) => setEditing((p) => (p ? { ...p, summary: e.target.value } : null))}
                  className="input-base"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-extrabold text-navy">
                  Cerita Lengkap &amp; Cara Pengolahan (pisahkan paragraf dengan Enter 2 kali)
                </label>
                <textarea
                  rows={5}
                  value={editing.descText}
                  onChange={(e) => setEditing((p) => (p ? { ...p, descText: e.target.value } : null))}
                  className="input-base leading-relaxed"
                />
              </div>
            </div>

            <div className="space-y-4 border-t-2 border-navy/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <StepBadge num={4} title="Tabel informasi kemasan, komposisi & izin" />
                <button
                  type="button"
                  onClick={() => setEditing((p) => (p ? { ...p, facts: [...p.facts, { label: "", value: "" }] } : null))}
                  className="btn-secondary text-xs"
                >
                  + Tambah Baris Info
                </button>
              </div>
              <div className="space-y-3">
                {editing.facts.map((f, idx) => (
                  <div key={idx} className="grid gap-2.5 rounded-2xl bg-cream/60 p-3 sm:grid-cols-[13rem_1fr_auto]">
                    <input
                      value={f.label}
                      placeholder="Judul (mis. Komposisi)"
                      onChange={(e) =>
                        setEditing((p) =>
                          p ? { ...p, facts: p.facts.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)) } : null
                        )
                      }
                      className="input-base py-2.5 text-sm font-bold"
                    />
                    <input
                      value={f.value}
                      placeholder="Isi keterangan..."
                      onChange={(e) =>
                        setEditing((p) =>
                          p ? { ...p, facts: p.facts.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x)) } : null
                        )
                      }
                      className="input-base py-2.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setEditing((p) => (p ? { ...p, facts: p.facts.filter((_, i) => i !== idx) } : null))}
                      className="btn-danger py-2 px-3.5 text-xs"
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-navy/15 pt-5">
              <label className="flex items-center gap-2.5 text-base font-extrabold text-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing((p) => (p ? { ...p, published: e.target.checked } : null))}
                  className="size-5 accent-cobalt"
                />
                Tampilkan produk ini di website
              </label>
              <button type="submit" className="btn-primary text-base px-8 py-4">
                Simpan Perubahan Produk
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-5">
            {/* Kartu Produk Bergaya Tepi Gerigi Sachet (.serrated-top) Persis Halaman Produk Web Utama */}
            <div className="grid gap-6 md:grid-cols-2">
              {products.map((p, idx) => {
                const isFirst = idx % 2 === 0;
                return (
                  <article key={p.id} className="overflow-hidden rounded-[2.25rem] border-2 border-navy/15 bg-white shadow-md flex flex-col">
                    <div className="relative h-64 overflow-hidden bg-mist">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={resolvePreviewImage(p.img)} alt={p.name} className="size-full object-cover" />
                      <span
                        className={`absolute right-4 top-4 rounded-full px-3.5 py-1 text-xs font-extrabold ${
                          p.published ? "bg-pine text-white" : "bg-amber text-navy-deep"
                        }`}
                      >
                        {p.published ? "Tampil di Website" : "Disembunyikan"}
                      </span>
                    </div>
                    <div className={`serrated-top -mt-5 flex flex-1 flex-col justify-between p-7 pt-10 ${isFirst ? "bg-cobalt text-white" : "bg-amber text-navy-deep"}`}>
                      <div>
                        <p className={`text-xs font-extrabold uppercase tracking-wider ${isFirst ? "text-amber-soft" : "text-navy"}`}>
                          {p.group_label}
                        </p>
                        <h2 className="display mt-1 text-4xl sm:text-5xl">{p.name}</h2>
                        <p className={`mt-3 text-base leading-relaxed ${isFirst ? "text-white/90" : "text-navy-deep/85"}`}>
                          {p.summary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-current/20 pt-4">
                        <span className="text-xs font-bold opacity-85">{p.facts.length} baris informasi produk</span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              id: p.id,
                              name: p.name,
                              slug: p.slug,
                              group_label: p.group_label,
                              img: p.img,
                              summary: p.summary,
                              descText: p.description.join("\n\n"),
                              facts: p.facts,
                              published: p.published,
                            })
                          }
                          className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
                            isFirst ? "bg-white text-cobalt hover:bg-amber hover:text-navy-deep" : "bg-navy-deep text-white hover:bg-cobalt"
                          }`}
                        >
                          Ubah Isi Produk →
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    name: "",
                    slug: "",
                    group_label: "Abon · BPOM RI MD",
                    img: "/img/generated/product-abon-sapi.jpg",
                    summary: "",
                    descText: "",
                    facts: [{ label: "Komposisi", value: "" }],
                    published: true,
                  })
                }
                className="btn-secondary"
              >
                + Tambah Jenis Produk Lain
              </button>
            </div>
          </div>
        ))}

      {tab === "merek" && (
        <div className="space-y-6">
          <form onSubmit={addBrand} className="card-besuki p-6 space-y-4">
            <h2 className="display text-2xl text-navy">Tambah merek dari dapur Besuki</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr_auto] lg:items-end">
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Nama Merek</label>
                <input
                  required
                  value={newBrand.name}
                  onChange={(e) => setNewBrand((b) => ({ ...b, name: e.target.value }))}
                  placeholder="Contoh: Super 99"
                  className="input-base py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Jenis Produk</label>
                <select
                  value={newBrand.product_slug}
                  onChange={(e) => {
                    const slug = e.target.value;
                    const found = products.find((p) => p.slug === slug);
                    setNewBrand((b) => ({ ...b, product_slug: slug, meat: found?.name || "Abon sapi" }));
                  }}
                  className="input-base py-2.5 text-sm"
                >
                  {products.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Pilihan Rasa (opsional)</label>
                <input
                  value={newBrand.variants}
                  onChange={(e) => setNewBrand((b) => ({ ...b, variants: e.target.value }))}
                  placeholder="Contoh: Manis, Pedas"
                  className="input-base py-2.5 text-sm"
                />
              </div>
              <button type="submit" className="btn-primary">
                + Tambah Merek
              </button>
            </div>
          </form>

          <div className="card-label overflow-hidden">
            <ul className="divide-y-2 divide-navy/10">
              {brands.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="display text-2xl text-navy">{b.name}</h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                          b.active ? "bg-pine-soft text-pine" : "bg-amber-soft text-navy-deep"
                        }`}
                      >
                        {b.active ? "Tampil" : "Disembunyikan"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">
                      {b.meat}
                      {b.variants ? ` · Rasa: ${b.variants}` : ""}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => toggleBrand(b)} className="btn-secondary py-2 px-4 text-xs">
                      {b.active ? "Sembunyikan" : "Tampilkan"}
                    </button>
                    <button type="button" onClick={() => deleteBrand(b)} className="btn-danger py-2 px-4 text-xs">
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => setEditing((p) => (p ? { ...p, img: url } : null))}
      />
      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
