"use client";

import { site, waLink } from "@/lib/data";

// Tombol konsultasi WhatsApp B2B mengambang yang ringkas, melebar halus saat di-hover.
export default function FloatingWhatsApp() {
  const href = waLink("Halo Besuki, saya ingin berkonsultasi mengenai produk / layanan maklon.");
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat WhatsApp resmi Besuki ${site.phoneDisplay}`}
      className="group fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-full border border-white/20 bg-navy-deep p-2.5 text-white shadow-[0_18px_36px_-12px_rgb(10_18_48/0.65)] transition-all duration-300 hover:-translate-y-1 hover:bg-cobalt xl:bottom-5 xl:right-5 xl:px-4 xl:py-3"
    >
      <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-amber text-navy-deep">
        <span className="absolute inset-0 animate-ping rounded-full bg-amber/40 [animation-duration:2.8s]" aria-hidden="true" />
        <svg viewBox="0 0 24 24" className="relative size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      </span>
      <span className="hidden pr-1 text-left leading-tight xl:block">
        <span className="block text-[10px] font-extrabold uppercase tracking-widest text-amber">Konsultasi B2B</span>
        <span className="block text-xs font-bold text-white">{site.phoneDisplay}</span>
      </span>
    </a>
  );
}
