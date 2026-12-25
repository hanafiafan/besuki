import Link from "next/link";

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

// Tombol pil. Tautan ke luar situs (WhatsApp, peta) dibuka di tab baru supaya pengunjung tidak kehilangan halaman ini.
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
  const cls = `group inline-flex items-center gap-4 rounded-full py-1.5 sm:whitespace-nowrap pl-5 pr-1.5 text-xs font-extrabold uppercase tracking-[0.11em] transition-transform duration-300 ease-out-expo active:scale-[0.98] sm:gap-6 sm:py-2 sm:pl-7 sm:pr-2 sm:text-sm ${v[variant].b} ${className}`;
  const inner = (
    <>
      {children}
      <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 sm:size-11 ${v[variant].c}`}>
        <ArrowIcon />
      </span>
    </>
  );

  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
        <span className="sr-only">(buka di tab baru)</span>
      </a>
    );
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}
