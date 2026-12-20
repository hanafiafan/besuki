"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import TiltCard from "@/components/ui/TiltCard";
import Title from "@/components/ui/Title";
import { companyMetrics, governancePillars } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const cardTones = [
  "bg-cream text-navy border-navy/15",
  "bg-cobalt text-white border-white/15",
  "bg-amber text-navy-deep border-navy-deep/15",
  "bg-navy text-white border-white/15",
];

// Pinned Card-Stacking ala Awwwards:
// Kolom kiri terkunci diam di posisinya, sementara 4 kartu di kanan naik bergantian dari bawah
// dan menumpuk satu di atas lainnya dengan efek skala kedalaman.
export default function CompanyOverview() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const el = root.current;
    const stg = stage.current;
    if (!el || !stg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-deck-card]", stg);
      if (cards.length < 2) return;

      // Kartu 1 tampil di posisi dasar; kartu 2..4 menunggu di bawah panggung.
      cards.forEach((card, i) => {
        gsap.set(card, {
          yPercent: i === 0 ? 0 : 120,
          y: 0,
          scale: 1,
          opacity: i === 0 ? 1 : 0.95,
          zIndex: i + 1,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stg,
          start: "top top",
          end: `+=${(cards.length - 1) * 72}%`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)));
            setActiveCard((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      // Tiap langkah: kartu baru naik menumpuk di atas, semua kartu di bawahnya mundur & mengecil halus.
      for (let i = 1; i < cards.length; i++) {
        const at = i - 1;
        tl.to(
          cards[i],
          {
            yPercent: 0,
            y: i * 16,
            opacity: 1,
            ease: "power2.out",
            duration: 1,
          },
          at
        );

        for (let prev = 0; prev < i; prev++) {
          const depth = i - prev;
          tl.to(
            cards[prev],
            {
              scale: Math.max(0.82, 1 - depth * 0.055),
              y: prev * 16 - depth * 14,
              opacity: Math.max(0.55, 1 - depth * 0.14),
              ease: "power2.out",
              duration: 1,
            },
            at
          );
        }
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    const ctx = gsap.context(() => {
      gsap.from("[data-gov-pillar]", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-gov-grid]",
          start: "top 82%",
        },
      });
    }, el);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root}>
      <Panel sticky className="bg-mist">
        {/* Panggung utama yang di-pin di desktop: kiri diam, kanan tumpukan kartu bergerak */}
        <div
          ref={stage}
          className="container-site flex flex-col justify-center pb-12 pt-24 lg:min-h-[100svh] lg:py-24"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            {/* Kolom kiri: tetap berada di posisinya selama tumpukan kartu bergulir */}
            <div>
              <span className="mb-4 inline-block rounded-full bg-cobalt/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-cobalt">
                Rekam Jejak &amp; Legalitas
              </span>
              <Title className="text-navy">Standar mutu, legalitas, dan tata kelola</Title>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                Berpengalaman sejak 1984 di Dukuh Besuki, CV Besuki Jaya Hanuris Sejahtera memadukan tradisi resep keluarga dengan standar CPPOB, izin edar BPOM RI MD, Sertifikat Halal BPJPH (62 produk), dan pemberdayaan SDM lokal Boyolali.
              </p>

              {/* Indikator kartu aktif saat di-scroll (desktop) */}
              <div className="mt-7 hidden items-center gap-3 lg:flex">
                <span className="display text-2xl text-cobalt">0{activeCard + 1} / 0{companyMetrics.length}</span>
                <span className="flex gap-1.5">
                  {companyMetrics.map((m, i) => (
                    <span
                      key={m.label}
                      className={`h-2 rounded-full transition-all duration-300 ${i === activeCard ? "w-8 bg-cobalt" : "w-2 bg-navy/20"}`}
                    />
                  ))}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <PillButton href="/tentang#legalitas" variant="cobalt">Lihat sertifikasi</PillButton>
                <PillButton href="/tentang#tata-kelola" variant="outline">Tata kelola &amp; CSR</PillButton>
              </div>
            </div>

            {/* Kolom kanan: tumpukan 4 kartu yang naik & menumpuk saat di-scroll (desktop GSAP pin, mobile CSS sticky) */}
            <div className="relative space-y-5 lg:h-[26rem] lg:space-y-0">
              {companyMetrics.map((m, i) => (
                <article
                  key={m.label}
                  data-deck-card
                  className={`rounded-3xl border p-6 shadow-[0_24px_48px_-24px_rgb(10_18_48/0.4)] will-change-transform max-lg:sticky md:p-9 lg:absolute lg:inset-x-0 lg:top-2 lg:flex lg:h-[22rem] lg:flex-col lg:justify-between ${cardTones[i % cardTones.length]}`}
                  style={{ top: `${5.25 + i * 0.85}rem` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest opacity-70">0{i + 1} / 0{companyMetrics.length}</span>
                    <span className="rounded-full bg-current/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">Terverifikasi</span>
                  </div>
                  <div>
                    <p className="display mt-3 text-4xl sm:text-5xl md:text-6xl">{m.value}</p>
                    <h3 className="mt-3 text-lg font-extrabold md:text-xl">{m.label}</h3>
                    <p className="mt-1.5 max-w-[46ch] text-sm leading-relaxed opacity-85 md:text-base">{m.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Pilar Tata Kelola di bawah panggung kartu */}
        <div className="container-site pb-14 pt-4 md:pb-20">
          <ul data-gov-grid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {governancePillars.map((g) => (
              <li key={g.title} data-gov-pillar className="will-change-transform">
                <TiltCard className="h-full rounded-2xl border-t-4 border-amber bg-cream/85 p-5 shadow-sm">
                  <h3 className="display text-xl text-navy md:text-2xl">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{g.desc}</p>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </div>
  );
}
