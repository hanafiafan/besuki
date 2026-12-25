"use client";

import { useState } from "react";
import { site, waLink } from "@/lib/data";
import { field, submit } from "@/components/forms/field";

const products = ["Abon sapi", "Abon ayam", "Abon sapi dan abon ayam"];
const packs = ["Pouch", "Toples", "Sachet", "Curah PP 1 kg", "Belum tahu"];

export default function QuoteForm() {
  const [state, setState] = useState<{ status: "idle" | "sending" | "ok" | "error"; message?: string; waUrl?: string }>({ status: "idle" });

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
      if (res.status === 503) {
        const waText = [`Halo Besuki, saya ingin meminta penawaran maklon:`, `Nama: ${f.nama}`, `Kontak: ${f.kontak}`, pesan].join("\n");
        return setState({
          status: "ok",
          message: "Ringkasan penawaran Anda sudah siap dikirim langsung ke WhatsApp tim B2B Besuki:",
          waUrl: waLink(waText),
        });
      }
      if (!res.ok) return setState({ status: "error", message: data.message ?? "Permintaan belum terkirim. Coba lagi sebentar." });
      form.reset();
      setState({ status: "ok", message: "Permintaan terkirim. Kami akan membalas dengan penawaran." });
    } catch {
      setState({ status: "error", message: "Tidak bisa menghubungi server. Periksa koneksi Anda, lalu coba lagi." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div><label htmlFor="q-nama" className="mb-2 block font-bold">Nama</label><input id="q-nama" name="nama" required minLength={2} maxLength={80} autoComplete="name" className={field} /></div>
      <div><label htmlFor="q-kontak" className="mb-2 block font-bold">Email atau WhatsApp</label><input id="q-kontak" name="kontak" required minLength={5} maxLength={120} className={field} /></div>
      <div><label htmlFor="q-merek" className="mb-2 block font-bold">Nama merek atau usaha</label><input id="q-merek" name="merek" maxLength={120} autoComplete="organization" className={field} /></div>
      <div><label htmlFor="q-produk" className="mb-2 block font-bold">Produk</label><select id="q-produk" name="produk" className={field}>{products.map((p) => <option key={p}>{p}</option>)}</select></div>
      <div><label htmlFor="q-jumlah" className="mb-2 block font-bold">Perkiraan jumlah</label><input id="q-jumlah" name="jumlah" maxLength={80} placeholder="Contoh: 500 pouch" className={field} /></div>
      <div><label htmlFor="q-kemasan" className="mb-2 block font-bold">Kemasan</label><select id="q-kemasan" name="kemasan" className={field}>{packs.map((p) => <option key={p}>{p}</option>)}</select></div>
      <div className="md:col-span-2"><label htmlFor="q-catatan" className="mb-2 block font-bold">Catatan</label><textarea id="q-catatan" name="catatan" rows={4} maxLength={1500} className={field} /></div>
      <div className="md:col-span-2">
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
  );
}
