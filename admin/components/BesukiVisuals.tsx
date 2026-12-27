import { useId } from "react";

export function burstPolygon(points = 14, inner = 0.84) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 ? inner : 1;
    pts.push(`${(50 + Math.cos(a) * 50 * r).toFixed(1)}% ${(50 + Math.sin(a) * 50 * r).toFixed(1)}%`);
  }
  return `polygon(${pts.join(",")})`;
}

export function BesukiSeal({
  text = "Dapur Besuki · Ampel · Boyolali · ",
  className = "size-20 text-amber",
  textClass = "fill-navy-deep",
  iconClass = "text-navy-deep",
}: {
  text?: string;
  className?: string;
  textClass?: string;
  iconClass?: string;
}) {
  const id = useId();
  return (
    <span aria-hidden="true" className={`grid place-items-center select-none ${className}`}>
      <svg viewBox="0 0 120 120" className="spin-slow col-start-1 row-start-1 size-full">
        <defs>
          <path id={id} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="currentColor" />
        <text className={`text-[8.8px] font-extrabold uppercase tracking-[0.14em] ${textClass}`}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <svg
        viewBox="0 0 24 24"
        className={`relative z-10 col-start-1 row-start-1 size-[34%] ${iconClass}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 14c0-4 3.6-7 8-7s8 3 8 7H4Z" />
        <path d="M3 17h18" />
        <path d="M12 7V4" />
      </svg>
    </span>
  );
}

export function ArrowCircle({ tone = "white" }: { tone?: "white" | "navy" | "cobalt" | "amber" }) {
  const colors = {
    white: "bg-white text-cobalt",
    navy: "bg-navy-deep text-white",
    cobalt: "bg-cobalt text-white",
    amber: "bg-amber text-navy-deep",
  }[tone];

  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${colors}`}>
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

const ACCENT_DOT = {
  cobalt: "bg-cobalt",
  navy: "bg-navy",
  brown: "bg-brown",
  amber: "bg-amber",
};

/**
 * Header halaman kerja yang tenang, bersih, dan langsung memberi ruang bagi isi halaman.
 * Tidak lagi berupa blok warna raksasa di setiap halaman agar antarmuka terasa profesional.
 */
export function BesukiPageHeader({
  badge,
  title,
  subtitle,
  tone = "cobalt",
  webPath,
  action,
}: {
  badge?: string;
  title: string;
  subtitle: string;
  tone?: keyof typeof ACCENT_DOT;
  webPath?: string;
  action?: React.ReactNode;
}) {
  const webBase = (process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3001").replace(/\/$/, "");

  return (
    <section className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0 max-w-2xl">
        {badge && (
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
            <span className={`size-2 rounded-full ${ACCENT_DOT[tone]}`} aria-hidden="true" />
            <span>{badge}</span>
          </p>
        )}
        <h1 className="display mt-1 text-2xl text-navy sm:text-3xl">{title}</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">{subtitle}</p>
      </div>

      {(webPath || action) && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {webPath && (
            <a
              href={`${webBase}${webPath}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Lihat di website ↗
            </a>
          )}
          {action}
        </div>
      )}
    </section>
  );
}

export function StepBadge({ num, title, hint }: { num: number; title: string; hint?: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-navy text-xs font-extrabold text-amber">
        {num}
      </span>
      <div>
        <h3 className="text-base font-bold text-navy">{title}</h3>
        {hint && <p className="text-sm text-muted">{hint}</p>}
      </div>
    </div>
  );
}

export function BackToSettingHub() {
  return null;
}
