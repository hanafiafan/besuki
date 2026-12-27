"use client";

import { useState } from "react";
import { site, subjects, waLink } from "@/lib/data";
import { field, submit } from "@/components/forms/field";

type State = { status: "idle" | "sending" | "ok" | "error"; message?: string; waUrl?: string };

export default function ContactForm({ defaultSubject = "", note = "", hint }: { defaultSubject?: string; note?: string; hint?: string }) {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 503 || data.mode === "whatsapp") {
        const waText = [
          `Halo Besuki (${payload.subjek || "Pertanyaan"}),`,
          `Nama: ${payload.nama}`,
          `Kontak: ${payload.kontak}`,
          `Pesan:\n${payload.pesan}`,
        ].join("\n");
        return setState({
          status: "ok",
          message: "Pesan Anda sudah siap dikirim langsung ke WhatsApp tim Besuki:",
          waUrl: waLink(waText),
        });
      }
      if (!res.ok) return setState({ status: "error", message: data.message ?? "Pesan belum terkirim. Coba lagi sebentar." });
      form.reset();
      setState({ status: "ok", message: data.message ?? "Pesan terkirim. Kami akan membalas secepatnya." });
    } catch {
      setState({ status: "error", message: "Tidak bisa menghubungi server. Periksa koneksi Anda, lalu coba lagi." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Jebakan untuk bot: pengunjung asli tidak melihat dan tidak mengisinya. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <label htmlFor="nama" className="mb-2 block font-bold">Nama</label>
        <input id="nama" name="nama" required minLength={2} maxLength={80} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="kontak" className="mb-2 block font-bold">Email atau nomor WhatsApp</label>
        <input id="kontak" name="kontak" required minLength={5} maxLength={120} autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="subjek" className="mb-2 block font-bold">Topik</label>
        <select id="subjek" name="subjek" defaultValue={defaultSubject || subjects[0]} className={field}>
          {subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="pesan" className="mb-2 block font-bold">Pesan</label>
        <textarea id="pesan" name="pesan" required minLength={10} maxLength={2000} rows={6} defaultValue={note} placeholder={hint} className={field} />
      </div>
      <button
        type="submit"
        disabled={state.status === "sending"}
        className={submit}
      >
        {state.status === "sending" ? "Mengirim..." : "Kirim pesan"}
      </button>
      <div role="status" aria-live="polite" className={`min-h-6 font-semibold ${state.status === "error" ? "text-brick" : "text-cobalt"}`}>
        {state.message && <p>{state.message}</p>}
        {state.waUrl && (
          <a
            href={state.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-navy-deep shadow-sm transition-colors hover:bg-navy hover:text-white"
          >
            Kirim via WhatsApp {site.phoneDisplay}
          </a>
        )}
      </div>
    </form>
  );
}
