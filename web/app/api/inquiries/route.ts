import { NextResponse } from "next/server";
import { subjects } from "@/lib/data";

// Pagar sederhana terhadap kiriman beruntun. Hitungannya per instance server, jadi ini mengurangi, bukan mencegah total.
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

// Meneruskan pesan ke API Laravel (CMS). Tanpa LARAVEL_API_URL, pesan tidak disimpan dan pengguna diberi tahu.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ message: "Data tidak terbaca." }, { status: 400 });
  if (b.website) return NextResponse.json({ message: "Pesan terkirim. Kami akan membalas secepatnya." }); // bot: pura-pura berhasil

  const nama = String(b.nama ?? "").trim();
  const kontak = String(b.kontak ?? "").trim();
  const pesan = String(b.pesan ?? "").trim();
  const subjek = String(b.subjek ?? "");
  if (nama.length < 2 || kontak.length < 5 || pesan.length < 10 || !subjects.includes(subjek)) {
    return NextResponse.json({ message: "Lengkapi nama, kontak, topik, dan pesan (minimal 10 huruf)." }, { status: 422 });
  }

  // Batas yang sama dengan formulir; tanpa ini, kiriman langsung ke API bisa berukuran berapa saja.
  if (nama.length > 80 || kontak.length > 120 || pesan.length > 2500) {
    return NextResponse.json({ message: "Pesan terlalu panjang. Persingkat, lalu kirim lagi." }, { status: 422 });
  }

  const base = process.env.LARAVEL_API_URL;
  if (!base) {
    return NextResponse.json({ message: "Formulir belum tersambung ke server. Silakan hubungi kami lewat WhatsApp 0851-2466-9498 atau email besukijayahanuris@gmail.com." }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "lokal";
  if (tooMany(ip)) {
    return NextResponse.json({ message: "Terlalu banyak kiriman dalam waktu singkat. Coba lagi 10 menit lagi, atau hubungi kami lewat WhatsApp." }, { status: 429 });
  }
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/v1/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ nama, kontak, subjek, pesan }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ message: "Pesan terkirim. Kami akan membalas secepatnya." });
  } catch {
    return NextResponse.json({ message: "Pesan belum terkirim. Coba lagi sebentar." }, { status: 502 });
  }
}
