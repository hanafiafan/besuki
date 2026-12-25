import Link from "next/link";
import { isActivePath, mainNav } from "@/lib/nav";

// Penanda posisi + semantic Breadcrumbs di seluruh halaman dalam, sejajar dengan container-site.
export default function SectionTabs({ section, current }: { section: string; current: string }) {
  const item = mainNav.find((n) => n.label === section);
  if (!item) return null;

  const activeChild = item.children.find(
    (c) =>
      c.href === current ||
      (c.href !== "/" &&
        c.href.length > 1 &&
        current.startsWith(c.href + "/") &&
        !item.children.some((o) => o.href !== c.href && isActivePath(current, o.href) && o.href.length > c.href.length))
  );

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id";
  const crumbs = [
    { name: "Beranda", path: "" },
    { name: item.label, path: item.href },
    ...(activeChild && activeChild.href !== item.href ? [{ name: activeChild.label, path: activeChild.href }] : []),
  ];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${base}${c.path}` })),
  };

  return (
    <div className="border-b border-navy/10 bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div className="container-site py-3.5">
        <nav aria-label="Breadcrumb" className="mb-2.5 flex items-center gap-2 text-xs font-bold text-muted">
          <Link href="/" className="transition-colors hover:text-cobalt">Beranda</Link>
          <span aria-hidden="true" className="opacity-45">/</span>
          <Link href={item.href} className="transition-colors hover:text-cobalt">{item.label}</Link>
          {activeChild && activeChild.href !== item.href && (
            <>
              <span aria-hidden="true" className="opacity-45">/</span>
              <span aria-current="page" className="text-navy">{activeChild.label}</span>
            </>
          )}
        </nav>

        <nav aria-label={`Bagian ${section}`} className="flex items-center gap-2.5 overflow-x-auto [scrollbar-width:none]">
          <span className="display shrink-0 pr-2 text-xl text-navy md:text-2xl">{section}</span>
          {item.children.map((c) => {
            const on = activeChild?.href === c.href;
            return (
              <Link
                key={c.href}
                href={c.href}
                aria-current={on ? "page" : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition-colors duration-300 sm:text-sm ${
                  on ? "bg-cobalt text-white shadow-sm" : "bg-mist text-ink hover:bg-amber-soft"
                }`}
              >
                {c.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
