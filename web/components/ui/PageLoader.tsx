"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Animasi loading awal saat pertama kali membuka website (ringan, maksimal ~900ms,
// menghormati prefers-reduced-motion, dan tidak menghalangi navigasi antar halaman).
export default function PageLoader() {
  const [phase, setPhase] = useState<"visible" | "leaving" | "done">("visible");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let finished = false;
    let doneTimer = 0;

    const leave = () => {
      if (finished) return;
      finished = true;
      if (reduced) {
        setPhase("done");
        return;
      }
      setPhase("leaving");
      doneTimer = window.setTimeout(() => setPhase("done"), 340);
    };

    const minDelay = window.setTimeout(() => {
      if (reduced || document.readyState === "complete") {
        leave();
      } else {
        window.addEventListener("load", leave, { once: true });
      }
    }, reduced ? 0 : 360);

    const maxDelay = window.setTimeout(leave, reduced ? 0 : 900);

    return () => {
      window.clearTimeout(minDelay);
      window.clearTimeout(maxDelay);
      window.clearTimeout(doneTimer);
      window.removeEventListener("load", leave);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-navy-deep px-6 transition-opacity duration-300 ease-out motion-reduce:hidden ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <Image
          src="/logo/05-horizontal-navy.svg"
          alt=""
          width={210}
          height={44}
          priority
          className="h-10 w-auto brightness-0 invert opacity-95"
        />
        <div className="h-[3px] w-44 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-full origin-left animate-[loaderBar_0.85s_cubic-bezier(0.22,1,0.36,1)_forwards] bg-amber" />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
          CV Besuki Jaya Hanuris Sejahtera
        </p>
      </div>
      <style>{`@keyframes loaderBar{0%{transform:scaleX(0.08)}60%{transform:scaleX(0.72)}100%{transform:scaleX(1)}}`}</style>
    </div>
  );
}
