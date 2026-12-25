"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/ui/PillButton";
import { maklonSteps, productList } from "@/lib/data";
import { isActivePath, isItemActive, mainNav, navCta, type NavItem } from "@/lib/nav";

const topLink =
  "relative py-1 text-xs xl:text-[13px] font-extrabold uppercase tracking-[0.09em] whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:origin-left after:rounded-full after:bg-amber after:transition-transform after:duration-500 after:ease-out-expo";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wrap = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const open = (label: string) => { clearTimeout(timer.current); setOpenId(label); };
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpenId(null), 140); };
  const closeAll = () => { setOpenId(null); setMobile(false); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenId(null); setMobile(false); } };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("keydown", onKey); clearTimeout(timer.current); };
  }, []);

  const active = mainNav.find((n) => n.label === openId);
  const left = mainNav.slice(0, 3);
  const right = mainNav.slice(3);
  const solid = scrolled || !!openId;

  const renderTop = (item: NavItem) => {
    const on = isItemActive(pathname, item);
    const isOpen = openId === item.label;
    return (
      <div key={item.label} className="flex items-center gap-0.5" onMouseEnter={() => open(item.label)}>
        <Link href={item.href} onClick={closeAll} aria-current={on ? "true" : undefined} className={`${topLink} ${isOpen || on ? "text-cobalt" : "text-ink"} ${on || isOpen ? "after:scale-x-100" : "after:scale-x-0"}`}>
          {item.label}
        </Link>
        <button
          type="button"
          aria-label={`Submenu ${item.label}`}
          aria-expanded={isOpen}
          aria-controls="mega"
          onClick={() => (isOpen ? setOpenId(null) : (open(item.label), setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus(), 60)))}
          className="grid size-6 place-items-center rounded-full text-ink transition-colors hover:bg-mist"
        >
          <Chevron open={isOpen} />
        </button>
      </div>
    );
  };

  return (
    <header className="container-site sticky top-3 z-50 mt-5 -mb-[5.25rem] md:top-4 md:mt-6 md:-mb-[5.5rem]">
      <div
        ref={wrap}
        className="relative"
        onMouseLeave={closeSoon}
        onMouseEnter={() => clearTimeout(timer.current)}
        onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) setOpenId(null); }}
      >
        <div className={`grid grid-cols-[1fr_auto_1fr] items-center rounded-full border border-navy/10 bg-white/95 px-4 backdrop-blur-md transition-[height,box-shadow] duration-500 ease-out-expo xl:px-7 ${solid ? "h-14 shadow-[0_18px_40px_-14px_rgb(10_18_48/0.38)]" : "h-[3.75rem] shadow-[0_10px_28px_-12px_rgb(10_18_48/0.24)]"}`}>
          <nav aria-label="Menu utama" className="hidden items-center gap-5 xl:flex 2xl:gap-7">{left.map(renderTop)}</nav>

          <Link href="/" onClick={closeAll} onMouseEnter={() => setOpenId(null)} aria-label="Besuki, beranda" className="col-start-2 justify-self-center">
            <Image src="/logo/05-horizontal-navy.svg" alt="CV Besuki Jaya Hanuris Sejahtera" width={176} height={37} priority className={`w-auto transition-[height] duration-500 ease-out-expo ${solid ? "h-7" : "h-8 md:h-9"}`} />
          </Link>

          <div className="flex items-center justify-end gap-4 xl:gap-6">
            <nav aria-label="Menu tambahan" className="hidden items-center gap-5 xl:flex 2xl:gap-6">
              {right.map(renderTop)}
              <Link href={navCta.href} onMouseEnter={() => setOpenId(null)} className="whitespace-nowrap rounded-full bg-cobalt px-4 py-2 text-xs font-extrabold uppercase tracking-[0.09em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber hover:text-navy-deep xl:px-5">
                {navCta.label}
              </Link>
            </nav>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full bg-cobalt text-white transition-transform duration-300 active:scale-90 xl:hidden"
              aria-label={mobile ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobile}
              aria-controls="menu-mobile"
              onClick={() => setMobile(!mobile)}
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${mobile ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity ${mobile ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${mobile ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Mega-menu desktop dengan layout bervariasi per tab */}
        {active && (
          <div id="mega" ref={panelRef} key={active.label} className="menu-in absolute inset-x-0 top-full mt-3 hidden rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-20px_rgb(10_18_48/0.5)] xl:block">
            <div className="mb-5 flex items-baseline justify-between border-b border-mist pb-3">
              <div className="flex items-center gap-3">
                <p className="display text-3xl text-navy">{active.label}</p>
                {active.feature.badge && <span className="rounded-full bg-mist px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-cobalt">{active.feature.badge}</span>}
              </div>
              <Link href={active.href} onClick={closeAll} className="text-xs font-extrabold uppercase tracking-wider text-cobalt hover:text-brick">Lihat halaman utama &rarr;</Link>
            </div>

            {/* Variant 1: Tentang (Grid tautan + Feature card) */}
            {active.variant === "grid-feature" && (
              <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {active.children.map((c, i) => (
                    <li key={c.href} className="menu-in" style={{ ["--i" as string]: i + 1 }}>
                      <Link href={c.href} onClick={closeAll} aria-current={isActivePath(pathname, c.href) && c.href !== active.href ? "page" : undefined} className="group flex items-start justify-between gap-3 rounded-2xl p-3.5 transition-colors hover:bg-mist">
                        <span>
                          <span className="block font-extrabold text-ink group-hover:text-cobalt">{c.label}</span>
                          <span className="mt-0.5 block text-sm text-muted">{c.desc}</span>
                        </span>
                        <ArrowIcon className="mt-1 size-4 shrink-0 -translate-x-2 text-cobalt opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={active.feature.href} onClick={closeAll} className="menu-in group relative block min-h-60 overflow-hidden rounded-[1.5rem]" style={{ ["--i" as string]: 2 }}>
                  <Image src={active.feature.img} alt={active.feature.title} fill sizes="22rem" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/65 to-transparent p-5 pt-16 text-white">
                    <span className="display block text-2xl">{active.feature.title}</span>
                    <span className="mt-1 block text-sm text-white/85">{active.feature.text}</span>
                  </span>
                </Link>
              </div>
            )}

            {/* Variant 2: Produk (3 visual showcase cards + link bar bawah) */}
            {active.variant === "showcase-cards" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {productList.map((p, i) => (
                    <Link key={p.slug} href={`/produk/${p.slug}`} onClick={closeAll} className="menu-in group flex items-center gap-4 rounded-2xl border border-mist bg-mist/40 p-3 transition-all hover:border-cobalt/30 hover:bg-mist" style={{ ["--i" as string]: i + 1 }}>
                      <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                        <Image src={p.img} alt={p.name} fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                      </span>
                      <span>
                        <span className="display block text-xl text-navy group-hover:text-cobalt">{p.name}</span>
                        <span className="mt-1 line-clamp-2 block text-xs text-muted">{p.text}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist/60 px-5 py-3">
                  <div className="flex flex-wrap gap-6">
                    {active.children.filter((c) => c.href === "/produk" || c.href === "/produk/kemasan").map((c) => (
                      <Link key={c.href} href={c.href} onClick={closeAll} className="text-sm font-extrabold text-navy hover:text-cobalt">
                        {c.label} <span className="font-normal text-muted">— {c.desc}</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/produk" onClick={closeAll} className="rounded-full bg-navy px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-cobalt">Jelajahi Katalog</Link>
                </div>
              </div>
            )}

            {/* Variant 3: Maklon & Mitra (Links di kiri + 4 Langkah Maklon di kanan) */}
            {active.variant === "workflow-steps" && (
              <div className="grid gap-8 lg:grid-cols-[1fr_26rem]">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {active.children.map((c, i) => (
                    <li key={c.href} className="menu-in" style={{ ["--i" as string]: i + 1 }}>
                      <Link href={c.href} onClick={closeAll} className="group flex items-start justify-between gap-2 rounded-2xl p-3.5 transition-colors hover:bg-mist">
                        <span>
                          <span className="flex items-center gap-2 font-extrabold text-ink group-hover:text-cobalt">
                            {c.label}
                            {c.badge && <span className="rounded-full bg-amber px-2 py-0.5 text-[10px] font-extrabold uppercase text-navy-deep">{c.badge}</span>}
                          </span>
                          <span className="mt-0.5 block text-sm text-muted">{c.desc}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="menu-in flex flex-col justify-between rounded-[1.5rem] bg-navy p-5 text-white" style={{ ["--i" as string]: 2 }}>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-amber">Alur Kerja Sama Maklon</p>
                    <ol className="mt-3 grid grid-cols-2 gap-3">
                      {maklonSteps.map((s, idx) => (
                        <li key={s.title} className="rounded-xl bg-white/10 p-3">
                          <span className="display block text-lg text-amber">0{idx + 1}. {s.title}</span>
                          <span className="mt-0.5 block text-xs text-white/80">{s.text}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <Link href="/maklon/penawaran" onClick={closeAll} className="mt-4 inline-flex items-center justify-center rounded-full bg-amber px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-navy-deep hover:bg-white">Mulai Konsultasi Maklon &rarr;</Link>
                </div>
              </div>
            )}

            {/* Variant 4: Media (Kategori di kiri + Kartu Editorial Berita di kanan) */}
            {active.variant === "editorial-media" && (
              <div className="grid gap-8 lg:grid-cols-[1fr_25rem]">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {active.children.map((c, i) => (
                    <li key={c.href} className="menu-in" style={{ ["--i" as string]: i + 1 }}>
                      <Link href={c.href} onClick={closeAll} className="group block rounded-2xl border border-mist p-4 transition-colors hover:border-cobalt/30 hover:bg-mist/50">
                        <span className="block font-extrabold text-navy group-hover:text-cobalt">{c.label}</span>
                        <span className="mt-1 block text-sm text-muted">{c.desc}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={active.feature.href} onClick={closeAll} className="menu-in group flex items-center gap-4 rounded-[1.5rem] border border-mist bg-cream/60 p-4 transition-colors hover:bg-cream" style={{ ["--i" as string]: 2 }}>
                  <span className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={active.feature.img} alt={active.feature.title} fill sizes="144px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                  <span>
                    <span className="rounded-full bg-amber px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-navy-deep">Terbaru</span>
                    <span className="display mt-2 block text-xl text-navy group-hover:text-cobalt">{active.feature.title}</span>
                    <span className="mt-1.5 block text-xs text-muted">{active.feature.text}</span>
                  </span>
                </Link>
              </div>
            )}

            {/* Variant 5: Kontak & Karir (Action cards + visual split) */}
            {active.variant === "action-split" && (
              <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {active.children.map((c, i) => (
                    <li key={c.href} className="menu-in" style={{ ["--i" as string]: i + 1 }}>
                      <Link href={c.href} onClick={closeAll} className="group flex h-full flex-col justify-between rounded-2xl bg-mist/60 p-4 transition-colors hover:bg-cobalt hover:text-white">
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-extrabold">{c.label}</span>
                          {c.badge && <span className="rounded-full bg-amber px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-navy-deep">{c.badge}</span>}
                        </span>
                        <span className="mt-1.5 block text-xs opacity-80">{c.desc}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={active.feature.href} onClick={closeAll} className="menu-in group relative block min-h-52 overflow-hidden rounded-[1.5rem]" style={{ ["--i" as string]: 2 }}>
                  <Image src={active.feature.img} alt={active.feature.title} fill sizes="22rem" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/65 to-transparent p-5 pt-14 text-white">
                    <span className="display block text-2xl">{active.feature.title}</span>
                    <span className="mt-1 block text-xs text-white/85">{active.feature.text}</span>
                  </span>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Menu ponsel: bertingkat, nyaman disentuh di semua ukuran layar */}
        <nav
          id="menu-mobile"
          aria-label="Menu seluler"
          inert={!mobile}
          className={`absolute inset-x-0 top-full mt-3 max-h-[82svh] overflow-y-auto bg-white p-5 shadow-2xl transition-[clip-path,opacity,visibility] duration-500 ease-out-expo xl:hidden ${mobile ? "visible opacity-100 [clip-path:inset(0_0_0_0_round_1.75rem)]" : "invisible opacity-0 [clip-path:inset(0_0_100%_0_round_1.75rem)]"}`}
        >
          <ul>
            {mainNav.map((item, n) => {
              const on = isItemActive(pathname, item);
              const isOpen = mobileOpen === item.label;
              return (
                <li key={item.label} className={`border-b border-mist transition-all duration-500 ease-out-expo ${mobile ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`} style={{ transitionDelay: mobile ? `${80 + n * 50}ms` : "0ms" }}>
                  <div className="flex items-center justify-between">
                    <Link href={item.href} onClick={closeAll} className={`display py-3.5 text-2xl sm:text-3xl ${on ? "text-brick" : "text-navy"}`}>{item.label}</Link>
                    <button type="button" aria-expanded={isOpen} aria-label={`Submenu ${item.label}`} onClick={() => setMobileOpen(isOpen ? null : item.label)} className="grid size-10 place-items-center rounded-full bg-mist text-navy">
                      <Chevron open={isOpen} />
                    </button>
                  </div>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <ul className="overflow-hidden">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={closeAll} className="block py-2.5 pl-3 font-bold text-ink">
                            <span className="flex items-center gap-2">
                              {c.label}
                              {c.badge && <span className="rounded-full bg-amber px-2 py-0.5 text-[10px] font-extrabold uppercase text-navy-deep">{c.badge}</span>}
                            </span>
                            <span className="block text-sm font-normal text-muted">{c.desc}</span>
                          </Link>
                        </li>
                      ))}
                      <li className="pb-2" />
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link href={navCta.href} onClick={closeAll} className="mt-5 block rounded-full bg-cobalt px-6 py-3.5 text-center text-sm font-extrabold uppercase tracking-[0.12em] text-white">{navCta.label}</Link>
        </nav>
      </div>
    </header>
  );
}
