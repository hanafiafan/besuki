"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Kursor interaktif ala Awwwards (hanya desktop mouse): mengikuti halus dengan GSAP quickTo,
// membesar di atas tautan/tombol, dan menampilkan label kontekstual saat melewati kartu [data-cursor].
export default function CursorFollower() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const el = ring.current;
    if (
      !el ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        gsap.to(el, { opacity: 1, duration: 0.25 });
      }
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const labeled = target?.closest<HTMLElement>("[data-cursor]");
      if (labeled) {
        setLabel(labeled.dataset.cursor ?? "");
        setHovering(true);
        return;
      }
      setLabel("");
      const interactive = target?.closest("a, button, input, select, textarea");
      setHovering(Boolean(interactive));
    };

    const onLeave = () => {
      visible = false;
      gsap.to(el, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[80] hidden -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full opacity-0 transition-[width,height,background-color,border-color] duration-300 ease-out-expo lg:grid ${
        label
          ? "h-12 w-auto min-w-[4.5rem] bg-amber px-4 text-[11px] font-extrabold uppercase tracking-widest text-navy-deep shadow-lg"
          : hovering
            ? "size-11 border-2 border-amber bg-amber/15"
            : "size-6 border border-cobalt/60 bg-cobalt/10"
      }`}
    >
      {label && <span>{label}</span>}
    </div>
  );
}
