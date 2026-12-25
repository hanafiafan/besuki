import { NextResponse } from "next/server";
import { subjects } from "@/lib/data";

// Memvalidasi pesan formulir secara mandiri di Next.js.
// Jika INQUIRY_WEBHOOK_URL diatur, pesan diteruskan ke webhook tersebut; jika tidak,
// mengembalikan mode "whatsapp" (HTTP 200) agar pengunjung langsung mengirim via WhatsApp resmi tanpa error 503.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ message: "Data tidak terbaca." }, { status: 400 });
  if (b.website) return NextResponse.json({ mode: "sent", message: "Pesan terkirim. Kami akan membalas secepatnya." });

  const nama = String(b.nama ?? "").trim();
  const kontak = String(b.kontak ?? "").trim();
  const pesan = String(b.pesan ?? "").trim();
  const subjek = String(b.subjek ?? "");
  if (nama.length < 2 || kontak.length < 5 || pesan.length < 10 || !subjects.includes(subjek)) {
    return NextResponse.json({ message: "Lengkapi nama, kontak, topik, dan pesan (minimal 10 huruf)." }, { status: 422 });
  }

  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({
      mode: "whatsapp",
      message: "Pesan Anda sudah siap dikirim langsung ke WhatsApp tim Besuki:",
    });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ nama, kontak, subjek, pesan }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ mode: "sent", message: "Pesan terkirim. Kami akan membalas secepatnya." });
  } catch {
    return NextResponse.json({
      mode: "whatsapp",
      message: "Pesan Anda sudah siap dikirim langsung ke WhatsApp tim Besuki:",
    });
  }
}
