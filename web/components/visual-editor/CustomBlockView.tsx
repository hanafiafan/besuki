"use client";

import type { CustomBlock } from "@/lib/cms";

const BG_STYLES: Record<CustomBlock["bg"], { wrap: string; badge: string; btn: string; sub: string; card: string }> = {
  cobalt: {
    wrap: "bg-cobalt text-white",
    badge: "bg-amber text-navy-deep",
    btn: "bg-amber text-navy-deep hover:bg-white",
    sub: "text-white/85",
    card: "bg-white/12 border border-white/20 text-white",
  },
  navy: {
    wrap: "bg-navy text-white",
    badge: "bg-amber text-navy-deep",
    btn: "bg-amber text-navy-deep hover:bg-white",
    sub: "text-white/85",
    card: "bg-white/10 border border-white/15 text-white",
  },
  brown: {
    wrap: "bg-brown text-white",
    badge: "bg-amber text-navy-deep",
    btn: "bg-amber text-navy-deep hover:bg-white",
    sub: "text-white/85",
    card: "bg-white/12 border border-white/20 text-white",
  },
  amber: {
    wrap: "bg-amber text-navy-deep",
    badge: "bg-navy-deep text-white",
    btn: "bg-navy-deep text-white hover:bg-cobalt",
    sub: "text-navy-deep/85",
    card: "bg-white/90 border border-navy/15 text-navy",
  },
  cream: {
    wrap: "bg-cream text-navy",
    badge: "bg-mist text-cobalt",
    btn: "bg-cobalt text-white hover:bg-navy",
    sub: "text-muted",
    card: "bg-white border border-navy/12 text-navy",
  },
  mist: {
    wrap: "bg-mist text-navy",
    badge: "bg-white text-cobalt",
    btn: "bg-cobalt text-white hover:bg-navy",
    sub: "text-muted",
    card: "bg-white border border-navy/12 text-navy",
  },
  white: {
    wrap: "bg-white text-navy",
    badge: "bg-mist text-cobalt",
    btn: "bg-cobalt text-white hover:bg-navy",
    sub: "text-muted",
    card: "bg-cream/65 border border-navy/12 text-navy",
  },
};

export function CustomBlockView({
  block,
  cmsPublicUrl,
}: {
  block: CustomBlock;
  cmsPublicUrl?: string;
}) {
  const s = BG_STYLES[block.bg] ?? BG_STYLES.cream;
  const resolveImg = (src?: string) => {
    if (!src) return "/img/generated/factory-hygienic.jpg";
    if (src.startsWith("/api/uploads/") && cmsPublicUrl) {
      return `${cmsPublicUrl.replace(/\/$/, "")}${src}`;
    }
    return src;
  };

  return (
    <section
      data-ve-block={block.id}
      data-ve-block-label={block.title}
      className={`relative w-full overflow-hidden py-14 md:py-20 ${s.wrap}`}
    >
      <div className="container-site">
        {block.type === "hero" && (
          <div className="max-w-4xl py-6 md:py-10">
            {block.badge && (
              <span className={`inline-block rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-wider ${s.badge}`}>
                {block.badge}
              </span>
            )}
            <h2 className="display mt-4 text-[clamp(2.6rem,6.5vw,5.5rem)]">{block.title}</h2>
            {block.subtitle && <p className={`mt-5 max-w-2xl text-lg leading-relaxed md:text-xl ${s.sub}`}>{block.subtitle}</p>}
            {(block.buttonLabel || block.secondaryLabel) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {block.buttonLabel && (
                  <a
                    href={block.buttonHref || "#"}
                    className={`inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] transition ${s.btn}`}
                  >
                    {block.buttonLabel} →
                  </a>
                )}
                {block.secondaryLabel && (
                  <a
                    href={block.secondaryHref || "#"}
                    className="inline-flex items-center gap-3 rounded-full border-2 border-current/30 px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] transition hover:bg-black/10"
                  >
                    {block.secondaryLabel}
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {block.type === "split" && (
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              {block.badge && (
                <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${s.badge}`}>
                  {block.badge}
                </span>
              )}
              <h2 className="display mt-4 text-[clamp(2.1rem,4.5vw,3.75rem)]">{block.title}</h2>
              {block.subtitle && <p className={`mt-4 text-base leading-relaxed md:text-lg ${s.sub}`}>{block.subtitle}</p>}
              {block.buttonLabel && (
                <a
                  href={block.buttonHref || "#"}
                  className={`mt-7 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] transition ${s.btn}`}
                >
                  {block.buttonLabel} →
                </a>
              )}
            </div>
            <div className="overflow-hidden rounded-[2rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={resolveImg(block.image)} alt={block.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        )}

        {block.type === "cards" && (
          <div>
            {block.badge && (
              <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${s.badge}`}>
                {block.badge}
              </span>
            )}
            <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.6rem)]">{block.title}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {(block.items ?? []).map((it, idx) => (
                <div key={idx} className={`rounded-[1.75rem] p-6 md:p-7 ${s.card}`}>
                  <h3 className="display text-2xl md:text-3xl">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-85 md:text-base">{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {block.type === "stats" && (
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">{block.title}</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {(block.items ?? []).map((it, idx) => (
                <div key={idx} className={`rounded-[1.75rem] p-6 ${s.card}`}>
                  <p className="display text-4xl text-amber md:text-5xl">{it.badge || idx + 1}</p>
                  <p className="mt-2 font-extrabold">{it.title}</p>
                  <p className="mt-1 text-xs opacity-80">{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {block.type === "banner" && (
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] border-2 border-current/15 bg-black/5 p-7 md:flex-row md:items-center md:p-9">
            <div className="max-w-2xl">
              {block.badge && (
                <span className={`inline-block rounded-full px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider ${s.badge}`}>
                  {block.badge}
                </span>
              )}
              <h2 className="display mt-2.5 text-2xl md:text-4xl">{block.title}</h2>
              {block.subtitle && <p className={`mt-2 text-sm md:text-base ${s.sub}`}>{block.subtitle}</p>}
            </div>
            {block.buttonLabel && (
              <a
                href={block.buttonHref || "#"}
                className={`shrink-0 rounded-full px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] transition ${s.btn}`}
              >
                {block.buttonLabel} →
              </a>
            )}
          </div>
        )}

        {block.type === "faq" && (
          <div className="grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-14">
            <div>
              {block.badge && (
                <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${s.badge}`}>
                  {block.badge}
                </span>
              )}
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">{block.title}</h2>
            </div>
            <div className="space-y-3">
              {(block.items ?? []).map((it, idx) => (
                <div key={idx} className={`rounded-2xl p-5 ${s.card}`}>
                  <h3 className="text-lg font-extrabold">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-85 md:text-base">{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {block.type === "cta" && (
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="display text-[clamp(2.2rem,5vw,4.2rem)]">{block.title}</h2>
              {block.subtitle && <p className={`mt-3 text-base leading-relaxed md:text-lg ${s.sub}`}>{block.subtitle}</p>}
            </div>
            {block.buttonLabel && (
              <a
                href={block.buttonHref || "#"}
                className={`shrink-0 rounded-full px-8 py-4 text-xs font-extrabold uppercase tracking-[0.11em] transition ${s.btn}`}
              >
                {block.buttonLabel} →
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
