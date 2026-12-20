"use client";

import Link from "next/link";
import { useRef } from "react";

const v = {
  white: { b: "bg-white text-cobalt", c: "bg-cobalt text-white" },
  cobalt: { b: "bg-cobalt text-white", c: "bg-white text-cobalt" },
  amber: { b: "bg-amber text-navy-deep", c: "bg-navy-deep text-white" },
  outline: { b: "border-2 border-brick text-brick", c: "bg-brick text-white" },
};

export function ArrowIcon({ className = "size-4 sm:size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

// Tombol pil magnetik ala 21st.dev: tertarik halus mengikuti posisi kursor saat disentuh.
export default function PillButton({
  href,
  children,
  variant = "white",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof v;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.22;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.03)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group inline-flex items-center gap-4 rounded-full py-1.5 pl-5 pr-1.5 text-xs font-extrabold uppercase tracking-[0.11em] transition-transform duration-300 ease-out-expo will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber sm:gap-6 sm:py-2 sm:pl-7 sm:pr-2 sm:text-sm ${v[variant].b} ${className}`}
    >
      {children}
      <span className={`grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 sm:size-11 ${v[variant].c}`}>
        <ArrowIcon />
      </span>
    </Link>
  );
}
