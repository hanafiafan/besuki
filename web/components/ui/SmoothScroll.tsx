"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { onWide, pageReady } from "@/lib/motion";

// Guliran halus Lenis yang ringan, responsif, dan selaras dengan ScrollTrigger. Layar sentuh sudah punya guliran halus sendiri.
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => { pageReady(); }, []);

  useEffect(() => onWide(({ gsap, ScrollTrigger }) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let gone = false;
    let stop: (() => void) | undefined;
    document.documentElement.style.scrollBehavior = "auto";
    import("lenis").then(({ default: Lenis }) => {
      if (gone) return;
      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        syncTouch: false,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(500, 33);
      stop = () => { gsap.ticker.remove(tick); lenis.destroy(); };
    }).catch(() => {});
    return () => { gone = true; stop?.(); };
  }), []);

  // Ukur ulang sekali, setelah huruf siap dan halaman baru terpasang.
  useEffect(() => onWide(({ ScrollTrigger }) => {
    let t: ReturnType<typeof setTimeout>;
    let gone = false;
    document.fonts.ready.then(() => { if (!gone) t = setTimeout(() => ScrollTrigger.refresh(), 180); });
    return () => { gone = true; clearTimeout(t); };
  }), [pathname]);

  return null;
}
