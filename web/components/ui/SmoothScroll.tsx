"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// Mengaktifkan Lenis Smooth Scroll yang tersinkronisasi 60fps dengan GSAP ScrollTrigger.
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Layar sentuh sudah punya guliran halus sendiri.
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Ukur ulang sekali, setelah huruf siap dan halaman baru terpasang.
    let t: ReturnType<typeof setTimeout>;
    let gone = false;
    document.fonts.ready.then(() => { if (!gone) t = setTimeout(() => ScrollTrigger.refresh(), 180); });
    return () => { gone = true; clearTimeout(t); };
  }, [pathname]);

  return null;
}
