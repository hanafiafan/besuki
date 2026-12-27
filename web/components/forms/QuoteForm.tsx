"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import PackMockup, { packs as mockupPacks, type Pack } from "@/components/ui/PackMockup";
import { site, waLink } from "@/lib/data";
import { field, submit } from "@/components/forms/field";

const products = ["Abon sapi", "Abon ayam", "Abon sapi dan abon ayam"];
const packs = ["Pouch", "Toples", "Sachet", "Curah PP 1 kg", "Belum tahu"];
type Initial = { merek?: string; produk?: string; kemasan?: string };

// Mengisi formulir dari pilihan di "Coba merek Anda" (alamat ?merek=…&produk=…&kemasan=…).
export function QuoteFormFromLink() {
  const q = useSearchParams();
  return <QuoteForm initial={{ merek: q.get("merek") ?? "", produk: q.get("produk") ?? "", kemasan: q.get("kemasan") ?? "" }} />;
}

export default function QuoteForm({ initial = {} }: { initial?: Initial }) {
  const [state, setState] = useState<{ status: "idle" | "sending" | "ok" | "error"; message?: string; waUrl?: string }>({ status: "idle" });
  const [merek, setMerek] = useState((initial.merek ?? "").slice(0, 120));
  const [produk, setProduk] = useState(products.includes(initial.produk ?? "") ? initial.produk! : products[0]);
  const [kemasan, setKemasan] = useState(packs.includes(initial.kemasan ?? "") ? initial.kemasan! : packs[0]);
  const shown = mockupPacks.find((p) => p === kemasan);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState({ status: "sending" });
    const pesan = [`Permintaan penawaran maklon`, `Merek/usaha: ${f.merek || "-"}`, `Produk: ${f.produk}`, `Perkiraan jumlah: ${f.jumlah || "-"}`, `Kemasan: ${f.kemasan}`, `Catatan: ${f.catatan || "-"}`].join("\n");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama: f.nama, kontak: f.kontak, subjek: "Maklon", pesan, website: f.website }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 503 || data.mode === "whatsapp") {
        const waText = [`Halo Besuki, saya ingin meminta penawaran maklon:`, `Nama: ${f.nama}`, `Kontak: ${f.kontak}`, pesan].join("\n");
        return setState({
          status: "ok",
          message: "Ringkasan penawaran Anda sudah siap dikirim langsung ke WhatsApp tim B2B Besuki:",
          waUrl: waLink(waText),
        });
      }
      if (!res.ok) return setState({ status: "error", message: data.message ?? "Permintaan belum terkirim. Coba lagi sebentar." });
      form.reset();
      setMerek(""); setProduk(products[0]); setKemasan(packs[0]);
      setState({ status: "ok", message: "Permintaan terkirim. Kami akan membalas dengan penawaran." });
    } catch {
      setState({ status: "error", message: "Tidak bisa menghubungi server. Periksa koneksi Anda, lalu coba lagi." });
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-14">
      <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div><label htmlFor="q-nama" className="mb-2 block font-bold">Nama</label><input id="q-nama" name="nama" required minLength={2} maxLength={80} autoComplete="name" className={field} /></div>
        <div><label htmlFor="q-kontak" className="mb-2 block font-bold">Email atau WhatsApp</label><input id="q-kontak" name="kontak" required minLength={5} maxLength={120} className={field} /></div>
        <div><label htmlFor="q-merek" className="mb-2 block font-bold">Nama merek atau usaha</label><input id="q-merek" name="merek" value={merek} onChange={(e) => setMerek(e.target.value)} maxLength={120} autoComplete="organization" className={field} /></div>
        <div><label htmlFor="q-produk" className="mb-2 block font-bold">Produk</label><select id="q-produk" name="produk" value={produk} onChange={(e) => setProduk(e.target.value)} className={field}>{products.map((p) => <option key={p}>{p}</option>)}</select></div>
        <div><label htmlFor="q-jumlah" className="mb-2 block font-bold">Perkiraan jumlah</label><input id="q-jumlah" name="jumlah" maxLength={80} placeholder="Contoh: 500 pouch" className={field} /></div>
        <div><label htmlFor="q-kemasan" className="mb-2 block font-bold">Kemasan</label><select id="q-kemasan" name="kemasan" value={kemasan} onChange={(e) => setKemasan(e.target.value)} className={field}>{packs.map((p) => <option key={p}>{p}</option>)}</select></div>
        <div className="sm:col-span-2"><label htmlFor="q-catatan" className="mb-2 block font-bold">Catatan</label><textarea id="q-catatan" name="catatan" rows={4} maxLength={1500} className={field} /></div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={state.status === "sending"} className={submit}>
            {state.status === "sending" ? "Mengirim..." : "Kirim permintaan"}
          </button>
          <div role="status" aria-live="polite" className={`mt-4 min-h-6 font-semibold ${state.status === "error" ? "text-brick" : "text-cobalt"}`}>
            {state.message && <p>{state.message}</p>}
            {state.waUrl && (
              <a
                href={state.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-navy-deep shadow-sm transition-colors hover:bg-navy hover:text-white"
              >
                Kirim Penawaran via WhatsApp {site.phoneDisplay}
              </a>
            )}
          </div>
        </div>
      </form>

      <figure className="max-lg:order-first max-lg:mx-auto max-lg:w-full max-lg:max-w-md lg:sticky lg:top-28">
        <PackMockup brand={merek.slice(0, 24)} product={produk === products[2] ? "Abon" : produk} pack={(shown ?? "Pouch") as Pack} className="rounded-[2rem]" />
        <figcaption className="mt-3 text-sm text-muted">
          {shown ? "Nama merek yang Anda ketik muncul di sini. Gambaran saja, desainnya dibahas bersama." : `Contoh memakai pouch. Pilihan Anda: ${kemasan.toLowerCase()}.`}
        </figcaption>
      </figure>
    </div>
  );
}
