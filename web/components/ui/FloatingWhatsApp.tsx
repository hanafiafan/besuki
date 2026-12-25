"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, waLink } from "@/lib/data";

// Tombol WhatsApp ringkas: nomornya baru terbuka saat disorot atau difokus, dan ia menyingkir
// ketika ajakan penutup atau footer (yang sudah memuat kontak lengkap) terlihat, supaya tidak menutupi isi halaman.
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const href = waLink("Halo Besuki, saya ingin berkonsultasi mengenai produk / layanan maklon.");

  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setHidden(seen.size > 0);
    });
    document.querySelectorAll("footer, [data-cta]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (!href) return null;

  return (
    <aside aria-label="Kontak cepat" inert={hidden} className={`fixed bottom-4 right-4 z-40 transition-[opacity,translate] duration-300 md:bottom-6 md:right-6 ${hidden ? "translate-y-6 opacity-0" : ""}`}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat WhatsApp Besuki ${site.phoneDisplay}`}
        className="group flex items-center rounded-full border-2 border-white bg-navy-deep p-1.5 text-white shadow-[0_14px_28px_-12px_rgb(10_18_48/0.7)] transition-colors duration-300 hover:bg-cobalt"
      >
        <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-out-expo group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
          <span className="overflow-hidden whitespace-nowrap text-sm font-bold"><span className="block pl-4 pr-3">{site.phoneDisplay}</span></span>
        </span>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-amber text-navy-deep">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
          </svg>
        </span>
      </a>
    </aside>
  );
}
