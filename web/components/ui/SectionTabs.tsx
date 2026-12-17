import Link from "next/link";
import { isActivePath, mainNav } from "@/lib/nav";

// Penanda posisi di dalam satu bagian menu, dengan tautan ke halaman saudaranya.
export default function SectionTabs({ section, current }: { section: string; current: string }) {
  const item = mainNav.find((n) => n.label === section);
  if (!item) return null;
  return (
    <nav aria-label={`Bagian ${section}`} className="-mb-1 flex items-center gap-3 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
      <span className="display shrink-0 pr-2 text-2xl text-navy">{section}</span>
      {item.children.map((c) => {
        const on = c.href === current || (c.href !== "/" && c.href.length > 1 && current.startsWith(c.href + "/") && !item.children.some((o) => o.href !== c.href && isActivePath(current, o.href) && o.href.length > c.href.length));
        return (
          <Link key={c.href} href={c.href} aria-current={on ? "page" : undefined} className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide transition-colors duration-300 ${on ? "bg-cobalt text-white" : "bg-mist text-ink hover:bg-amber-soft"}`}>
            {c.label}
          </Link>
        );
      })}
    </nav>
  );
}
