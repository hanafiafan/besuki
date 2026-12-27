import { NextResponse } from "next/server";
import { site, subjects } from "@/lib/data";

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

// Meneruskan pesan formulir ke webhook (mis. API internal) atau email (Resend).
// Bila keduanya belum diatur, respons mengembalikan mode "whatsapp" agar pengunjung langsung diarahkan ke WhatsApp tanpa galat 503.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ message: "Data tidak terbaca." }, { status: 400 });
  if (b.website) return NextResponse.json({ mode: "saved", message: "Pesan terkirim. Kami akan membalas secepatnya." }); // bot: pura-pura berhasil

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

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "lokal";
  if (tooMany(ip)) {
    return NextResponse.json({ message: "Terlalu banyak kiriman dalam waktu singkat. Coba lagi 10 menit lagi, atau hubungi kami lewat WhatsApp." }, { status: 429 });
  }

  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (webhookUrl) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json", Accept: "application/json" };
      if (process.env.INQUIRY_WEBHOOK_SECRET) {
        headers["X-Webhook-Secret"] = process.env.INQUIRY_WEBHOOK_SECRET;
      }
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({ nama, kontak, subjek, pesan, source: "besuki-web", submittedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(String(res.status));
      return NextResponse.json({ mode: "saved", message: "Pesan terkirim. Kami akan membalas secepatnya." });
    } catch {
      return NextResponse.json({ message: "Pesan belum terkirim. Coba lagi sebentar, atau hubungi kami lewat WhatsApp." }, { status: 502 });
    }
  }

  if (resendApiKey) {
    try {
      const to = process.env.INQUIRY_TO_EMAIL?.trim() || site.email;
      const from = process.env.INQUIRY_FROM_EMAIL?.trim() || "Website Besuki <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject: `[Besuki Web] ${subjek} — ${nama}`,
          text: [`Nama: ${nama}`, `Kontak: ${kontak}`, `Topik: ${subjek}`, "", pesan].join("\n"),
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(String(res.status));
      return NextResponse.json({ mode: "saved", message: "Pesan terkirim. Kami akan membalas secepatnya." });
    } catch {
      return NextResponse.json({ message: "Pesan belum terkirim. Coba lagi sebentar, atau hubungi kami lewat WhatsApp." }, { status: 502 });
    }
  }

  return NextResponse.json({
    mode: "whatsapp",
    message: "Pesan Anda sudah tervalidasi dan siap dikirim langsung ke WhatsApp tim Besuki:",
  });
}
