"use client";

import { Fragment, useEffect, useId, useRef } from "react";
import { burst } from "@/lib/shapes";

const star = burst(10, 0.72);

const tones = {
  amber: { strip: "bg-amber text-navy-deep", mark: "bg-brick", ribbon: "text-amber", ink: "fill-navy-deep" },
  cobalt: { strip: "bg-cobalt text-white", mark: "bg-amber", ribbon: "text-cobalt", ink: "fill-white" },
  brick: { strip: "bg-brick text-white", mark: "bg-amber", ribbon: "text-brick", ink: "fill-white" },
  navy: { strip: "bg-navy-deep text-white", mark: "bg-amber", ribbon: "text-navy-deep", ink: "fill-white" },
  cream: { strip: "bg-cream text-navy-deep", mark: "bg-brick", ribbon: "text-cream", ink: "fill-navy-deep" },
};
export type PitaTone = keyof typeof tones;

// Acak yang tetap: benih sama selalu menghasilkan pita sama, jadi server dan browser tidak berbeda.
function randomFrom(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9;
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  };
}

function Strip({ words, tone, dir, speed, phase, className = "" }: { words: string[]; tone: PitaTone; dir: number; speed: number; phase: number; className?: string }) {
  const t = tones[tone];
  // Satu salinan harus lebih lebar dari layar, supaya sambungannya tidak pernah terlihat.
  const reps = Math.ceil(170 / (words.join("").length + words.length * 4));
  const run = Array.from({ length: reps }, () => words).flat();
  return (
    <div className={`overflow-hidden ${t.strip} ${className}`}>
      <div data-pita data-dir={dir} data-speed={speed} data-phase={phase} className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {run.map((w, i) => (
              <Fragment key={i}>
                <span className="display whitespace-nowrap py-3 text-2xl md:py-4 md:text-4xl">{w}</span>
                <span className={`mx-5 size-5 shrink-0 md:mx-8 md:size-7 ${t.mark}`} style={{ clipPath: star }} />
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

// Pita segel kemasan yang berjalan. Kata-katanya diambil dari isi halaman; arah, laju, dan miringnya dari `seed`.
// - silang    : dua pita bersilangan      - miring : satu pita menyerong
// - gelombang : pita meliuk               - sudut  : dua pita di pojok pembuka halaman (absolut)
// Laju berubah pelan dengan sendirinya, dan ikut terdorong saat halaman digulir.
export default function Pita({
  words, seed, shape = "miring", tone = "amber", tone2 = "cobalt", from = "bg-cream", fromRight, to = "bg-cream",
}: { words: string[]; seed: string; shape?: "silang" | "miring" | "gelombang" | "sudut"; tone?: PitaTone; tone2?: PitaTone; from?: string; fromRight?: string; to?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const uid = useId();
  const r = randomFrom(seed);
  const dir = r() > 0.5 ? 1 : -1;
  const angle = 1.6 + r() * 1.8;
  const speed = 46 + Math.round(r() * 34);
  const phase = Math.round(r() * 100) / 10;
  const amp = 46 + Math.round(r() * 34);
  const flip = r() > 0.5 ? 1 : -1;

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const strips = Array.from(el.querySelectorAll<HTMLElement>("[data-pita]")).map((node) => ({
      node, dir: Number(node.dataset.dir), speed: Number(node.dataset.speed), phase: Number(node.dataset.phase), pos: 0, unit: 0,
    }));
    const paths = Array.from(el.querySelectorAll<SVGTextPathElement>("[data-pita-path]")).map((node) => ({
      node, dir: Number(node.dataset.dir), speed: Number(node.dataset.speed), phase: Number(node.dataset.phase), reps: Number(node.dataset.reps), pos: 0, unit: 0,
    }));

    const measure = () => {
      strips.forEach((s) => { s.unit = s.node.scrollWidth / 2; });
      paths.forEach((p) => { p.unit = p.node.getComputedTextLength() / p.reps; });
    };
    let shown = false;
    document.fonts?.ready.then(() => { if (shown) measure(); });

    let raf = 0;
    let last = 0;
    let lastY = window.scrollY;
    let push = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const y = window.scrollY;
      push += (Math.max(-900, Math.min(900, (y - lastY) / (dt || 0.016))) - push) * 0.08;
      lastY = y;
      if (document.documentElement.dataset.diam !== undefined) return;

      for (const s of [...strips, ...paths]) {
        if (!s.unit) continue;
        const drift = 1 + 0.45 * Math.sin(now / 2600 + s.phase);
        s.pos = (((s.pos + s.dir * (s.speed * drift + push * 0.5) * dt) % s.unit) + s.unit) % s.unit;
      }
      strips.forEach((s) => { s.node.style.transform = `translate3d(${-s.pos}px,0,0)`; });
      paths.forEach((p) => p.node.setAttribute("startOffset", String(-p.pos)));
    };

    // Hanya bergerak, dan baru diukur, saat terlihat.
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      shown = e.isIntersecting;
      if (shown) { measure(); last = performance.now(); lastY = window.scrollY; raf = requestAnimationFrame(frame); }
    }, { rootMargin: "10% 0px" });
    io.observe(el);
    const onResize = () => { if (shown) measure(); };
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  const strip = { words, speed, phase };

  if (shape === "sudut") {
    return (
      <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden select-none overflow-hidden lg:block">
        <div className="absolute left-[56%] top-1/2 w-[70rem]" style={{ transform: `translateY(-10%) rotate(${flip * -(17 + angle * 2)}deg)` }}><Strip {...strip} tone={tone2} dir={-dir} phase={phase + 3} /></div>
        <div className="absolute left-[58%] top-1/2 w-[70rem] shadow-[0_18px_30px_-14px_rgb(10_18_48/0.55)]" style={{ transform: `translateY(20%) rotate(${flip * (9 + angle * 2)}deg)` }}><Strip {...strip} tone={tone} dir={dir} /></div>
      </div>
    );
  }

  // Pertemuan warna seksi atas (`from`) dan bawah (`to`) mengikuti garis tengah pita, jadi selalu tertutup pita.
  if (shape === "gelombang") {
    const chars = words.join("").length + words.length * 5;
    const reps = Math.ceil(105 / chars) + 2;
    const line = words.map((w) => `${w}\u2002\u2022\u2002`).join("");
    const mid = 160;
    const a = amp * flip;
    const d = `M-160 ${mid} C 40 ${mid - a * 2}, 220 ${mid - a * 1.5}, 420 ${mid} S 800 ${mid + a * 1.7}, 980 ${mid} S 1380 ${mid - a * 1.6}, 1620 ${mid + a * 0.5}`;
    return (
      <div ref={root} aria-hidden="true" className={`pita relative select-none overflow-hidden ${from}`}>
        {fromRight && <span aria-hidden="true" className={`absolute inset-y-0 right-0 hidden w-1/2 md:block ${fromRight}`} />}
        <span className={`absolute inset-x-0 bottom-0 h-1 ${to}`} />
        <svg viewBox="0 0 1440 320" className="relative left-1/2 block w-[max(100%,56rem)] -translate-x-1/2">
          <path d={`${d} V 330 H -160 Z`} fill={`var(--color-${to.slice(3)})`} />
          <path d={d} fill="none" stroke="var(--color-navy-deep)" strokeOpacity="0.18" strokeWidth="78" transform="translate(0 12)" />
          <path id={uid} d={d} fill="none" stroke="currentColor" strokeWidth="78" className={tones[tone].ribbon} />
          <text dy="14" className={`display text-[42px] ${tones[tone].ink}`} style={{ whiteSpace: "pre" }}>
            <textPath data-pita-path data-dir={dir} data-speed={speed} data-phase={phase} data-reps={reps} href={`#${uid}`}>{line.repeat(reps)}</textPath>
          </text>
        </svg>
      </div>
    );
  }

  const place = "absolute left-1/2 top-1/2 w-[112vw]";
  const turn = (deg: number) => ({ transform: `translate(-50%,-50%) rotate(${deg}deg)` });
  return (
    <div ref={root} aria-hidden="true" className={`pita relative select-none overflow-hidden ${from} ${shape === "silang" ? "h-44 md:h-72" : "h-36 md:h-56"}`}>
      <span className={`absolute left-1/2 top-1/2 h-[60vw] w-[120vw] origin-top ${to}`} style={{ transform: `translateX(-50%) rotate(${flip * angle}deg)` }} />
      {shape === "silang" && <div className={place} style={turn(-flip * (angle + 1.2))}><Strip {...strip} tone={tone2} dir={-dir} phase={phase + 4} /></div>}
      <div className={`${place} shadow-[0_18px_30px_-14px_rgb(10_18_48/0.45)]`} style={turn(flip * angle)}><Strip {...strip} tone={tone} dir={dir} /></div>
    </div>
  );
}
