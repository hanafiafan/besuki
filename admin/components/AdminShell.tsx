"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icons";
import { NAV_SECTIONS, findNav, isActivePath } from "@/lib/nav";
import type { SessionUser } from "@/lib/types";

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "B"
  );
}

function SidebarContent({
  pathname,
  unread,
  user,
  onNavigate,
  onLogout,
}: {
  pathname: string;
  unread: number;
  user: SessionUser;
  onNavigate?: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="flex h-full flex-col bg-navy text-white border-r border-navy-deep/40">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-besuki.svg" alt="Besuki" className="h-6 w-auto brightness-0 invert" />
        </Link>
        <span className="rounded-md bg-amber/15 px-2 py-0.5 text-[11px] font-bold text-amber ring-1 ring-amber/30">
          CMS
        </span>
      </div>

      <nav aria-label="Menu utama" className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.id} className="mt-5 first:mt-0">
            <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wide text-white/45">
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      title={item.hint}
                      className={`group relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                        active
                          ? "bg-white text-navy shadow-xs"
                          : "text-white/78 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      <Icon
                        name={item.icon}
                        className={`size-[17px] shrink-0 ${
                          active ? "text-cobalt" : "text-white/50 group-hover:text-amber"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                      {item.badge === "unread" && unread > 0 && (
                        <span
                          className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                            active ? "bg-cobalt text-white" : "bg-amber text-navy-deep"
                          }`}
                        >
                          {unread}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <div className="flex items-center gap-2.5 rounded-lg bg-white/5 px-2.5 py-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-amber text-xs font-extrabold text-navy-deep">
            {initials(user.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-bold leading-tight text-white">{user.name}</p>
            <p className="truncate text-[11px] text-white/55">{user.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="mt-1.5 w-full rounded-lg px-3 py-1.5 text-left text-[13px] font-semibold text-white/65 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          Keluar dari panel
        </button>
      </div>
    </div>
  );
}

export function AdminShell({
  user,
  unreadInquiries,
  webUrl,
  children,
}: {
  user: SessionUser;
  unreadInquiries: number;
  webUrl: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDrawer(false), 0);
    return () => clearTimeout(t);
  }, [pathname]);

  // Visual Editor memakai layar penuh sendiri
  if (pathname === "/editor" || pathname.startsWith("/editor/")) {
    return <div className="min-h-screen bg-cream text-ink">{children}</div>;
  }

  const current = findNav(pathname);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-cream text-ink lg:pl-60">
      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 lg:block">
        <SidebarContent pathname={pathname} unread={unreadInquiries} user={user} onLogout={logout} />
      </aside>

      {/* Laci menu ponsel */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setDrawer(false)}
            className="absolute inset-0 bg-navy-deep/60 backdrop-blur-[1px] cursor-pointer"
          />
          <div className="absolute inset-y-0 left-0 w-64 max-w-[85vw] shadow-2xl">
            <SidebarContent
              pathname={pathname}
              unread={unreadInquiries}
              user={user}
              onNavigate={() => setDrawer(false)}
              onLogout={logout}
            />
          </div>
        </div>
      )}

      {/* Bilah atas ringkas: breadcrumb satu baris + aksi utama */}
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="flex h-14 items-center gap-3 px-4 sm:px-7">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-label="Buka menu"
            className="grid size-9 place-items-center rounded-lg border border-line-strong bg-white text-navy lg:hidden cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <nav aria-label="Posisi halaman" className="flex min-w-0 flex-1 items-center gap-2 text-sm">
            <span className="hidden text-muted sm:inline">{current?.section.label ?? "Panel"}</span>
            <span className="hidden text-line-strong sm:inline" aria-hidden="true">/</span>
            <span className="truncate font-bold text-navy">{current?.item.label ?? "Panel Besuki"}</span>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/editor"
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber px-3.5 py-1.5 text-[13px] font-bold text-navy-deep transition hover:bg-amber-soft"
            >
              <Icon name="edit" className="size-3.5" />
              <span className="hidden sm:inline">Visual editor</span>
              <span className="sm:hidden">Editor</span>
            </Link>
            <a
              href={webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[13px] font-semibold text-navy transition hover:border-cobalt hover:text-cobalt"
            >
              <span className="size-1.5 rounded-full bg-pine" aria-hidden="true" />
              <span className="hidden sm:inline">Lihat website</span>
              <span className="sm:hidden">Web</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1220px] px-4 py-6 sm:px-7 sm:py-7">{children}</main>
    </div>
  );
}
