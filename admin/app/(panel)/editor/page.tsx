"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MediaPickerModal } from "@/components/MediaPickerModal";
import { Toast } from "@/components/Toast";
import { BUILTIN_PAGES } from "@/lib/pages-catalog";
import { resolvePreviewImage } from "@/lib/revalidate";
import type {
  CustomBlock,
  CustomBlockBg,
  CustomBlockType,
  ElementOverride,
  PageCustomization,
} from "@/lib/types";

type CanvasSection = { id: string; label: string };

type SelectedElement = {
  veId: string;
  kind: "text" | "link" | "image" | "section" | "block";
  label: string;
  sectionId?: string;
  blockId?: string;
  current: {
    text?: string;
    href?: string;
    src?: string;
    alt?: string;
    color?: string;
    bgColor?: string;
    fontSize?: string;
    textAlign?: "left" | "center" | "right";
  };
};

const BESUKI_COLORS = [
  { label: "Asli", value: "" },
  { label: "Navy", value: "#11204a" },
  { label: "Cobalt", value: "#2447b5" },
  { label: "Amber", value: "#f2a93b" },
  { label: "Brick", value: "#c2391f" },
  { label: "Cokelat", value: "#8f3f17" },
  { label: "Cream", value: "#f3eee4" },
  { label: "Mist", value: "#e8eef9" },
  { label: "Putih", value: "#ffffff" },
];

const FONT_SIZES = [
  { label: "Ukuran Asli", value: "" },
  { label: "Kecil (14px)", value: "0.875rem" },
  { label: "Normal (17px)", value: "1.0625rem" },
  { label: "Sedang (22px)", value: "1.375rem" },
  { label: "Besar (32px)", value: "2rem" },
  { label: "Sangat Besar (48px)", value: "3rem" },
  { label: "Raksasa (68px)", value: "4.25rem" },
];

const BLOCK_TEMPLATES: {
  type: CustomBlockType;
  name: string;
  desc: string;
  create: () => Omit<CustomBlock, "id" | "position">;
}[] = [
  {
    type: "hero",
    name: "Spanduk Pembuka Besar",
    desc: "Judul raksasa, teks pengantar, dan 2 tombol aksi khas Besuki.",
    create: () => ({
      type: "hero",
      bg: "cobalt",
      badge: "Informasi Resmi Besuki",
      title: "Abon asli dari dapur Besuki sejak 1984",
      subtitle: "Klik tulisan ini langsung di layar kanan atau ubah dari panel kiri sesuai kebutuhan Anda.",
      buttonLabel: "Minta Penawaran Maklon",
      buttonHref: "/maklon/penawaran",
      secondaryLabel: "Lihat Katalog Produk",
      secondaryHref: "/produk",
    }),
  },
  {
    type: "split",
    name: "Cerita & Foto 2 Kolom",
    desc: "Foto besar di satu sisi dan penjelasan + tombol di sisi sebelahnya.",
    create: () => ({
      type: "split",
      bg: "cream",
      badge: "Dapur & Kualitas",
      title: "Dimasak perlahan 6 jam bersama rempah segar",
      subtitle: "Daging sapi dan ayam segar direbus dengan kontrol suhu 100°C lalu disuwir searah serat agar menghasilkan tekstur renyah yang tahan simpan.",
      image: "/img/generated/heritage-braising.jpg",
      buttonLabel: "Pelajari Proses Kami",
      buttonHref: "/tentang/proses-produksi",
    }),
  },
  {
    type: "cards",
    name: "3 Kartu Keunggulan",
    desc: "Tiga kotak poin utama berjajar rapi untuk menonjolkan kelebihan.",
    create: () => ({
      type: "cards",
      bg: "mist",
      badge: "Keunggulan Utama",
      title: "Mengapa mitra memilih Besuki",
      items: [
        { title: "Resep Konsisten", text: "Takaran rempah dan kontrol suhu terjaga di setiap batch produksi." },
        { title: "BPOM & Halal Resmi", text: "Didukung izin edar BPOM RI MD dan Sertifikat Halal BPJPH." },
        { title: "Kerahasiaan Terjaga", text: "Formula khusus merek mitra dijaga penuh kerahasiaannya." },
      ],
    }),
  },
  {
    type: "stats",
    name: "Deretan Angka Statistik",
    desc: "Empat angka pencapaian besar untuk meningkatkan kepercayaan mitra.",
    create: () => ({
      type: "stats",
      bg: "navy",
      title: "Rekam jejak manufaktur Besuki",
      items: [
        { badge: "1984", title: "Tahun Berdiri", text: "Dirintis di Ampel, Boyolali" },
        { badge: "62", title: "Produk Halal", text: "Tersertifikasi Halal BPJPH" },
        { badge: "6 Jam", title: "Rebus 100°C", text: "Standar titik kendali CCP" },
        { badge: "OEM", title: "Siap Maklon", text: "White & Private Label" },
      ],
    }),
  },
  {
    type: "banner",
    name: "Pita Pengumuman / Promo",
    desc: "Kotak pengumuman mencolok untuk info pameran, promo, atau jam buka.",
    create: () => ({
      type: "banner",
      bg: "amber",
      badge: "Pengumuman",
      title: "Konsultasi sampel maklon kini bisa dijadwalkan langsung via WhatsApp",
      subtitle: "Hubungi tim B2B kami untuk mendiskusikan varian rasa dan kemasan merek Anda.",
      buttonLabel: "Chat Tim Maklon",
      buttonHref: "https://wa.me/6285124669498",
    }),
  },
  {
    type: "faq",
    name: "Daftar Tanya Jawab",
    desc: "Pertanyaan dan jawaban ringkas yang mudah dibaca pengunjung.",
    create: () => ({
      type: "faq",
      bg: "white",
      badge: "Tanya Jawab",
      title: "Pertanyaan yang sering diajukan",
      items: [
        { title: "Apakah bisa memesan sampel lebih dulu?", text: "Bisa. Tim kami menyiapkan sampel uji rasa sebelum masuk tahap produksi massal." },
        { title: "Pilihan kemasan apa saja yang tersedia?", text: "Tersedia kemasan pouch berdiri, toples, sachet, maupun plastik PP 1000 g." },
      ],
    }),
  },
  {
    type: "cta",
    name: "Kotak Ajakan WhatsApp (CTA)",
    desc: "Penutup halaman dengan tombol besar menuju penawaran atau WhatsApp.",
    create: () => ({
      type: "cta",
      bg: "cobalt",
      title: "Siap meluncurkan produk abon dengan merek Anda sendiri?",
      subtitle: "Ceritakan rencana produk dan kemasan Anda, tim dapur Besuki siap mendampingi dari sampel hingga pengiriman.",
      buttonLabel: "Minta Penawaran Sekarang",
      buttonHref: "/maklon/penawaran",
    }),
  },
];

function emptyData(): PageCustomization {
  return { elements: {}, sectionOrder: [], hiddenSections: [], customBlocks: [] };
}

export default function VisualPageEditor() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPath = searchParams.get("path") || "/";
  const webBase = (process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3001").replace(/\/$/, "");

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const blockSeqRef = useRef(1);
  const [pageTitle, setPageTitle] = useState("Beranda Utama");
  const [allPages, setAllPages] = useState<{ path: string; title: string; isCustom?: boolean }[]>(
    BUILTIN_PAGES.map((b) => ({ path: b.path, title: b.title }))
  );

  const [data, setData] = useState<PageCustomization>(emptyData());
  const [past, setPast] = useState<PageCustomization[]>([]);
  const [future, setFuture] = useState<PageCustomization[]>([]);
  const [dirty, setDirty] = useState(false);

  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [previewMode, setPreviewMode] = useState(false);
  const [leftTab, setLeftTab] = useState<"elemen" | "tambah" | "susunan">("tambah");
  const [insertPos, setInsertPos] = useState<string>("bottom");

  const [sections, setSections] = useState<CanvasSection[]>([]);
  const [selected, setSelected] = useState<SelectedElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  const [pickerTarget, setPickerTarget] = useState<{ mode: "element"; veId: string } | { mode: "block"; blockId: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [newPageModal, setNewPageModal] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState("");
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" } | null>(null);

  // Kirim state terbaru ke kanvas iframe secara instan
  const pushToCanvas = useCallback((nextData: PageCustomization, isPreview: boolean) => {
    iframeRef.current?.contentWindow?.postMessage(
      { source: "besuki-ve-parent", type: "APPLY_STATE", data: nextData, previewMode: isPreview },
      "*"
    );
  }, []);

  // Mutasi state dengan riwayat Undo/Redo
  const commitChange = useCallback(
    (updater: (prev: PageCustomization) => PageCustomization) => {
      setData((prev) => {
        const next = updater(prev);
        setPast((h) => [...h.slice(-35), prev]);
        setFuture([]);
        setDirty(true);
        pushToCanvas(next, previewMode);
        return next;
      });
    },
    [previewMode, pushToCanvas]
  );

  // Muat daftar semua halaman + data halaman aktif
  useEffect(() => {
    let active = true;

    Promise.all([
      fetch("/api/pages").then((r) => r.json()),
      fetch(`/api/pages?path=${encodeURIComponent(currentPath)}`).then((r) => r.json()),
    ])
      .then(([listData, pageData]) => {
        if (!active) return;
        setSelected(null);
        setPast([]);
        setFuture([]);
        setDirty(false);
        const merged = [
          ...(listData.builtinPages ?? []).map((p: { path: string; title: string }) => ({ path: p.path, title: p.title })),
          ...(listData.customPages ?? []).map((p: { path: string; title: string }) => ({ path: p.path, title: `${p.title} (Baru)`, isCustom: true })),
        ];
        if (merged.length > 0) setAllPages(merged);
        if (pageData?.page) {
          setPageTitle(pageData.page.title || currentPath);
          setData(pageData.page.draft || emptyData());
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [currentPath]);

  // Sinkron saat data atau mode pratinjau berubah dan kanvas siap
  useEffect(() => {
    if (canvasReady) {
      pushToCanvas(data, previewMode);
    }
  }, [canvasReady, data, previewMode, pushToCanvas]);

  // Dengarkan pesan dari iframe website (klik elemen, ketik langsung di layar, daftar seksi)
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const msg = e.data;
      if (!msg || msg.source !== "besuki-ve-canvas") return;

      if (msg.type === "CANVAS_READY") {
        setSections(Array.isArray(msg.sections) ? msg.sections : []);
        setCanvasReady(true);
      } else if (msg.type === "ELEMENT_SELECTED") {
        setSelected(msg.element as SelectedElement);
        setLeftTab("elemen");
      } else if (msg.type === "INLINE_TEXT_CHANGE") {
        const veId = String(msg.veId || "");
        const text = String(msg.text ?? "");
        if (!veId) return;
        setData((prev) => {
          const next: PageCustomization = {
            ...prev,
            elements: {
              ...prev.elements,
              [veId]: { ...(prev.elements[veId] ?? {}), text },
            },
          };
          setDirty(true);
          return next;
        });
        setSelected((prev) => (prev && prev.veId === veId ? { ...prev, current: { ...prev.current, text } } : prev));
      } else if (msg.type === "OPEN_IMAGE_PICKER") {
        const veId = String(msg.veId || "");
        if (veId) setPickerTarget({ mode: "element", veId });
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  function undo() {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [data, ...f]);
    setData(previous);
    setDirty(true);
    pushToCanvas(previous, previewMode);
  }

  function redo() {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, data]);
    setData(next);
    setDirty(true);
    pushToCanvas(next, previewMode);
  }

  function updateElement(veId: string, patch: Partial<ElementOverride>) {
    commitChange((prev) => ({
      ...prev,
      elements: {
        ...prev.elements,
        [veId]: { ...(prev.elements[veId] ?? {}), ...patch },
      },
    }));
    setSelected((prev) =>
      prev && prev.veId === veId ? { ...prev, current: { ...prev.current, ...patch } } : prev
    );
  }

  function resetElement(veId: string) {
    commitChange((prev) => {
      const nextEls = { ...prev.elements };
      delete nextEls[veId];
      return { ...prev, elements: nextEls };
    });
    setToast({ msg: "Elemen dikembalikan ke tampilan aslinya." });
  }

  function addCustomBlock(tplIndex: number) {
    const tpl = BLOCK_TEMPLATES[tplIndex];
    if (!tpl) return;
    blockSeqRef.current += 1;
    const newBlock: CustomBlock = {
      id: `blk-${currentPath.replace(/[^a-z0-9]/gi, "") || "home"}-${data.customBlocks.length + blockSeqRef.current}`,
      position: insertPos,
      ...tpl.create(),
    };
    commitChange((prev) => ({
      ...prev,
      customBlocks: [...prev.customBlocks, newBlock],
    }));
    setSelected({
      veId: `block:${newBlock.id}`,
      kind: "block",
      label: `Blok: ${tpl.name}`,
      blockId: newBlock.id,
      current: { text: newBlock.title },
    });
    setLeftTab("elemen");
    setTimeout(() => {
      iframeRef.current?.contentWindow?.postMessage(
        { source: "besuki-ve-parent", type: "SCROLL_TO", targetId: newBlock.id },
        "*"
      );
    }, 120);
    setToast({ msg: `Blok "${tpl.name}" ditambahkan ke halaman!` });
  }

  function updateBlock(blockId: string, patch: Partial<CustomBlock>) {
    commitChange((prev) => ({
      ...prev,
      customBlocks: prev.customBlocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    }));
  }

  function duplicateBlock(blockId: string) {
    blockSeqRef.current += 1;
    const nextSeq = blockSeqRef.current;
    commitChange((prev) => {
      const idx = prev.customBlocks.findIndex((b) => b.id === blockId);
      if (idx === -1) return prev;
      const copy: CustomBlock = {
        ...JSON.parse(JSON.stringify(prev.customBlocks[idx])),
        id: `${blockId}-copy-${nextSeq}`,
      };
      const next = [...prev.customBlocks];
      next.splice(idx + 1, 0, copy);
      return { ...prev, customBlocks: next };
    });
    setToast({ msg: "Blok berhasil digandakan." });
  }

  function removeBlock(blockId: string) {
    commitChange((prev) => ({
      ...prev,
      customBlocks: prev.customBlocks.filter((b) => b.id !== blockId),
    }));
    if (selected?.blockId === blockId) setSelected(null);
    setToast({ msg: "Blok dihapus dari halaman." });
  }

  function toggleSectionVisibility(secId: string) {
    commitChange((prev) => {
      const hidden = new Set(prev.hiddenSections ?? []);
      if (hidden.has(secId)) hidden.delete(secId);
      else hidden.add(secId);
      return { ...prev, hiddenSections: Array.from(hidden) };
    });
  }

  function moveSection(secId: string, dir: -1 | 1) {
    commitChange((prev) => {
      const baseOrder =
        prev.sectionOrder && prev.sectionOrder.length === sections.length
          ? [...prev.sectionOrder]
          : sections.map((s) => s.id);
      const idx = baseOrder.indexOf(secId);
      const swap = idx + dir;
      if (idx < 0 || swap < 0 || swap >= baseOrder.length) return prev;
      [baseOrder[idx], baseOrder[swap]] = [baseOrder[swap], baseOrder[idx]];
      return { ...prev, sectionOrder: baseOrder };
    });
  }

  async function saveLayout(mode: "draft" | "publish" | "reset") {
    if (mode === "reset" && !confirm("Kembalikan seluruh halaman ini ke tampilan awal? Semua perubahan pada halaman ini akan dihapus.")) {
      return;
    }
    setSaving(true);
    const res = await fetch("/api/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: currentPath, title: pageTitle, mode, data }),
    });
    const resData = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) {
      setToast({ msg: resData.message || "Belum berhasil menyimpan halaman.", tone: "error" });
      return;
    }
    if (mode === "reset") {
      const clean = emptyData();
      setData(clean);
      setPast([]);
      setFuture([]);
      setSelected(null);
      pushToCanvas(clean, previewMode);
      setDirty(false);
      setToast({ msg: "Halaman dikembalikan ke tampilan awal." });
    } else if (mode === "draft") {
      setDirty(false);
      setToast({ msg: "Draf halaman disimpan (belum tayang ke pengunjung)." });
    } else {
      setDirty(false);
      setToast({ msg: "Halaman berhasil diterbitkan ke website utama!" });
    }
  }

  async function createNewPage(e: React.FormEvent) {
    e.preventDefault();
    if (!newPageTitle.trim()) return;
    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newPageTitle.trim() }),
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) {
      setToast({ msg: d.message || "Gagal membuat halaman baru.", tone: "error" });
      return;
    }
    setNewPageModal(false);
    setNewPageTitle("");
    router.push(`/editor?path=${encodeURIComponent(d.path)}`);
  }

  const orderedSections: CanvasSection[] = (() => {
    if (!data.sectionOrder || data.sectionOrder.length === 0) return sections;
    const map = new Map(sections.map((s) => [s.id, s]));
    const list: CanvasSection[] = [];
    for (const id of data.sectionOrder) {
      const found = map.get(id);
      if (found) {
        list.push(found);
        map.delete(id);
      }
    }
    for (const rest of map.values()) list.push(rest);
    return list;
  })();

  const selectedBlock = selected?.blockId
    ? data.customBlocks.find((b) => b.id === selected.blockId) ?? null
    : null;

  const selectedOverride = selected ? data.elements[selected.veId] ?? {} : {};
  const iframeWidth =
    viewport === "mobile" ? "w-[390px]" : viewport === "tablet" ? "w-[780px]" : "w-full";

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-navy-deep text-ink">
      {/* TOP BAR VISUAL EDITOR (GAYA ELEMENTOR BESUKI) */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-navy px-4 py-2.5 text-white">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/cms"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white/25"
          >
            ← Tutup Editor
          </Link>

          {/* Pemilih Halaman */}
          <div className="flex items-center gap-1.5">
            <label htmlFor="ve-page-select" className="hidden text-xs font-bold text-white/70 xl:inline">
              Halaman:
            </label>
            <select
              id="ve-page-select"
              value={currentPath}
              onChange={(e) => {
                setCanvasReady(false);
                router.push(`/editor?path=${encodeURIComponent(e.target.value)}`);
              }}
              className="rounded-full border border-white/20 bg-navy-deep px-4 py-1.5 text-xs font-extrabold text-white outline-none focus:border-amber"
            >
              {allPages.map((p) => (
                <option key={p.path} value={p.path}>
                  {p.title} ({p.path})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setNewPageModal(true)}
              className="rounded-full bg-white/12 px-3 py-1.5 text-xs font-extrabold text-amber hover:bg-white/20 cursor-pointer"
              title="Buat halaman baru"
            >
              + Halaman Baru
            </button>
          </div>
        </div>

        {/* Tengah: Mode Perangkat + Undo/Redo + Mode Pratinjau */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center rounded-full bg-navy-deep p-1 md:flex">
            {(
              [
                ["desktop", "Layar Komputer"],
                ["tablet", "Tablet"],
                ["mobile", "Layar HP"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setViewport(id)}
                className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider transition cursor-pointer ${
                  viewport === id ? "bg-cobalt text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-full bg-navy-deep p-1">
            <button
              type="button"
              onClick={undo}
              disabled={past.length === 0}
              title="Urungkan (Undo)"
              className="rounded-full px-2.5 py-1 text-xs font-extrabold text-white disabled:opacity-35 hover:bg-white/10 cursor-pointer"
            >
              ⟲ Undo
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={future.length === 0}
              title="Ulangi (Redo)"
              className="rounded-full px-2.5 py-1 text-xs font-extrabold text-white disabled:opacity-35 hover:bg-white/10 cursor-pointer"
            >
              ⟳ Redo
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPreviewMode((p) => !p)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
              previewMode ? "bg-pine text-white" : "bg-white/12 text-white hover:bg-white/20"
            }`}
          >
            {previewMode ? "👁 Mode Pengunjung" : "✎ Mode Klik & Edit"}
          </button>
        </div>

        {/* Kanan: Simpan Draf & Terbitkan */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => saveLayout("draft")}
            className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white/20 cursor-pointer"
          >
            Simpan Draf
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => saveLayout("publish")}
            className="rounded-full bg-amber px-5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white cursor-pointer"
          >
            {saving ? "Menyimpan..." : dirty ? "Terbitkan Perubahan ●" : "Terbitkan ke Web ✓"}
          </button>
        </div>
      </header>

      {/* BODY: PANEL KIRI ELEMENTOR + KANVAS LIVE WEBSITE */}
      <div className="grid min-h-0 flex-1 lg:grid-cols-[23.5rem_1fr]">
        {/* PANEL KIRI */}
        <aside className="flex min-h-0 flex-col border-r-2 border-navy/15 bg-cream">
          {/* 3 Tab Panel Kiri */}
          <div className="grid grid-cols-3 gap-1 border-b-2 border-navy/12 bg-white p-2">
            {(
              [
                ["tambah", "+ Tambah Blok"],
                ["elemen", "Edit Elemen"],
                ["susunan", "Susunan"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setLeftTab(id)}
                className={`rounded-full py-2 text-xs font-extrabold uppercase tracking-wide transition cursor-pointer ${
                  leftTab === id ? "bg-cobalt text-white" : "text-navy hover:bg-mist"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* TAB 1: TAMBAH BLOK BARU ALA ELEMENTOR */}
            {leftTab === "tambah" && (
              <div className="space-y-4">
                <div className="rounded-2xl border-2 border-cobalt/20 bg-mist/70 p-3.5 text-xs leading-relaxed text-navy">
                  <p className="font-extrabold">Cara mengedit paling mudah:</p>
                  <p className="mt-1 text-muted">
                    1. <strong>Klik langsung tulisan, tombol, atau foto</strong> di layar sebelah kanan untuk mengubahnya.<br />
                    2. Atau <strong>klik salah satu blok di bawah</strong> untuk menambahkan bagian baru ke halaman ini.
                  </p>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Taruh blok baru di mana?</label>
                  <select
                    value={insertPos}
                    onChange={(e) => setInsertPos(e.target.value)}
                    className="input-base py-2.5 text-xs font-bold"
                  >
                    <option value="top">Di paling atas halaman</option>
                    {orderedSections.map((s) => (
                      <option key={s.id} value={`after:${s.id}`}>
                        Setelah {s.label}
                      </option>
                    ))}
                    <option value="bottom">Di bagian bawah halaman</option>
                  </select>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-navy">Pilih blok siap pakai Besuki:</p>
                  {BLOCK_TEMPLATES.map((tpl, idx) => (
                    <button
                      key={tpl.type}
                      type="button"
                      onClick={() => addCustomBlock(idx)}
                      className="group flex w-full items-start justify-between gap-3 rounded-2xl border-2 border-navy/12 bg-white p-3.5 text-left transition hover:-translate-y-0.5 hover:border-cobalt cursor-pointer"
                    >
                      <div>
                        <span className="block text-sm font-extrabold text-navy group-hover:text-cobalt">{tpl.name}</span>
                        <span className="mt-0.5 block text-xs leading-snug text-muted">{tpl.desc}</span>
                      </div>
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-amber text-base font-extrabold text-navy-deep">
                        +
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: EDIT ELEMEN YANG DIKLIK DI KANVAS */}
            {leftTab === "elemen" && (
              <div className="space-y-4">
                {!selected ? (
                  <div className="rounded-2xl border-2 border-dashed border-navy/20 bg-white p-6 text-center space-y-2">
                    <p className="display text-2xl text-navy">Klik elemen di layar kanan</p>
                    <p className="text-xs leading-relaxed text-muted">
                      Arahkan mouse ke layar website di sebelah kanan, lalu klik judul, paragraf, tombol, foto, atau blok mana saja yang ingin Anda ubah.
                    </p>
                  </div>
                ) : selectedBlock ? (
                  /* INSPECTOR BLOK TAMBAHAN KUSTOM */
                  <div className="rounded-2xl border-2 border-navy/15 bg-white p-4 space-y-4">
                    <div className="flex items-center justify-between gap-2 border-b border-navy/10 pb-3">
                      <div>
                        <span className="rounded-full bg-amber px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-navy-deep">
                          Blok Tambahan
                        </span>
                        <h3 className="mt-1 text-sm font-extrabold text-navy">{selected.label}</h3>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => duplicateBlock(selectedBlock.id)} className="btn-secondary py-1 px-2.5 text-[11px]">
                          Gandakan
                        </button>
                        <button type="button" onClick={() => removeBlock(selectedBlock.id)} className="btn-danger py-1 px-2.5 text-[11px]">
                          Hapus
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="mb-1 block text-[11px] font-extrabold uppercase text-navy">Warna Latar</label>
                        <select
                          value={selectedBlock.bg}
                          onChange={(e) => updateBlock(selectedBlock.id, { bg: e.target.value as CustomBlockBg })}
                          className="input-base py-2 text-xs font-bold"
                        >
                          <option value="cobalt">Biru Cobalt</option>
                          <option value="navy">Biru Navy Gelap</option>
                          <option value="cream">Cream Hangat</option>
                          <option value="mist">Biru Muda Mist</option>
                          <option value="amber">Kuning Amber</option>
                          <option value="brown">Cokelat Rempah</option>
                          <option value="white">Putih Bersih</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-extrabold uppercase text-navy">Letak Blok</label>
                        <select
                          value={selectedBlock.position}
                          onChange={(e) => updateBlock(selectedBlock.id, { position: e.target.value })}
                          className="input-base py-2 text-xs font-bold"
                        >
                          <option value="top">Paling Atas</option>
                          {orderedSections.map((s) => (
                            <option key={s.id} value={`after:${s.id}`}>
                              Setelah {s.label}
                            </option>
                          ))}
                          <option value="bottom">Paling Bawah</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-extrabold uppercase text-navy">Label Kecil di Atas Judul</label>
                      <input
                        value={selectedBlock.badge ?? ""}
                        onChange={(e) => updateBlock(selectedBlock.id, { badge: e.target.value })}
                        className="input-base py-2 text-xs"
                        placeholder="Opsional"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-extrabold uppercase text-navy">Judul Utama Blok</label>
                      <textarea
                        rows={2}
                        value={selectedBlock.title}
                        onChange={(e) => updateBlock(selectedBlock.id, { title: e.target.value })}
                        className="input-base py-2 text-sm font-bold"
                      />
                    </div>

                    {selectedBlock.type !== "stats" && selectedBlock.type !== "cards" && selectedBlock.type !== "faq" && (
                      <div>
                        <label className="mb-1 block text-[11px] font-extrabold uppercase text-navy">Teks Penjelasan</label>
                        <textarea
                          rows={3}
                          value={selectedBlock.subtitle ?? ""}
                          onChange={(e) => updateBlock(selectedBlock.id, { subtitle: e.target.value })}
                          className="input-base py-2 text-xs"
                        />
                      </div>
                    )}

                    {selectedBlock.type === "split" && (
                      <div className="space-y-2">
                        <label className="block text-[11px] font-extrabold uppercase text-navy">Foto Pendamping</label>
                        {selectedBlock.image && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={resolvePreviewImage(selectedBlock.image)}
                            alt=""
                            className="h-28 w-full rounded-xl object-cover bg-mist"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setPickerTarget({ mode: "block", blockId: selectedBlock.id })}
                          className="btn-primary w-full py-2 text-xs"
                        >
                          Pilih / Unggah Foto
                        </button>
                      </div>
                    )}

                    {(selectedBlock.type === "hero" || selectedBlock.type === "split" || selectedBlock.type === "cta" || selectedBlock.type === "banner") && (
                      <div className="grid gap-2 border-t border-navy/10 pt-3">
                        <label className="text-[11px] font-extrabold uppercase text-navy">Tombol Aksi</label>
                        <input
                          value={selectedBlock.buttonLabel ?? ""}
                          onChange={(e) => updateBlock(selectedBlock.id, { buttonLabel: e.target.value })}
                          placeholder="Tulisan tombol (kosongkan jika tanpa tombol)"
                          className="input-base py-2 text-xs font-bold"
                        />
                        <input
                          value={selectedBlock.buttonHref ?? ""}
                          onChange={(e) => updateBlock(selectedBlock.id, { buttonHref: e.target.value })}
                          placeholder="Tujuan link (mis. /maklon/penawaran atau https://wa.me/...)"
                          className="input-base py-2 text-xs"
                        />
                      </div>
                    )}

                    {Array.isArray(selectedBlock.items) && (
                      <div className="space-y-2.5 border-t border-navy/10 pt-3">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-extrabold uppercase text-navy">Daftar Item ({selectedBlock.items.length})</label>
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(selectedBlock.id, {
                                items: [...(selectedBlock.items ?? []), { title: "Judul Baru", text: "Keterangan singkat...", badge: "★" }],
                              })
                            }
                            className="btn-secondary py-1 px-2.5 text-[11px]"
                          >
                            + Tambah Item
                          </button>
                        </div>
                        {selectedBlock.items.map((it, idx) => (
                          <div key={idx} className="rounded-xl bg-cream/70 p-2.5 space-y-1.5">
                            {selectedBlock.type === "stats" && (
                              <input
                                value={it.badge ?? ""}
                                placeholder="Angka besar (mis. 1984)"
                                onChange={(e) => {
                                  const next = [...(selectedBlock.items ?? [])];
                                  next[idx] = { ...next[idx], badge: e.target.value };
                                  updateBlock(selectedBlock.id, { items: next });
                                }}
                                className="input-base py-1.5 text-xs font-extrabold"
                              />
                            )}
                            <div className="flex gap-1.5">
                              <input
                                value={it.title}
                                placeholder="Judul"
                                onChange={(e) => {
                                  const next = [...(selectedBlock.items ?? [])];
                                  next[idx] = { ...next[idx], title: e.target.value };
                                  updateBlock(selectedBlock.id, { items: next });
                                }}
                                className="input-base py-1.5 text-xs font-bold"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const next = (selectedBlock.items ?? []).filter((_, i) => i !== idx);
                                  updateBlock(selectedBlock.id, { items: next });
                                }}
                                className="btn-danger py-1 px-2.5 text-[11px]"
                              >
                                ✕
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={it.text}
                              placeholder="Penjelasan"
                              onChange={(e) => {
                                const next = [...(selectedBlock.items ?? [])];
                                next[idx] = { ...next[idx], text: e.target.value };
                                updateBlock(selectedBlock.id, { items: next });
                              }}
                              className="input-base py-1.5 text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* INSPECTOR ELEMEN ASLI HALAMAN (TEKS, JUDUL, TOMBOL, GAMBAR, SEKSI) */
                  <div className="rounded-2xl border-2 border-navy/15 bg-white p-4 space-y-4">
                    <div className="flex items-center justify-between gap-2 border-b border-navy/10 pb-3">
                      <div>
                        <span className="rounded-full bg-mist px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-cobalt">
                          {selected.kind === "image"
                            ? "Foto / Gambar"
                            : selected.kind === "link"
                              ? "Tombol / Tautan"
                              : selected.kind === "section"
                                ? "Bagian Halaman"
                                : "Tulisan / Judul"}
                        </span>
                        <h3 className="mt-1 text-sm font-extrabold text-navy">{selected.label}</h3>
                      </div>
                      {data.elements[selected.veId] && (
                        <button
                          type="button"
                          onClick={() => resetElement(selected.veId)}
                          className="btn-secondary py-1 px-2.5 text-[11px]"
                        >
                          Reset Asli
                        </button>
                      )}
                    </div>

                    {/* Editor Teks / Judul / Label Tombol */}
                    {(selected.kind === "text" || selected.kind === "link") && (
                      <div>
                        <label className="mb-1 block text-xs font-extrabold uppercase text-navy">
                          Isi Tulisan <span className="font-normal text-muted">(bisa juga diketik langsung di layar kanan)</span>
                        </label>
                        <textarea
                          rows={3}
                          value={selectedOverride.text ?? selected.current.text ?? ""}
                          onChange={(e) => updateElement(selected.veId, { text: e.target.value })}
                          className="input-base py-2.5 text-sm"
                        />
                      </div>
                    )}

                    {/* Editor Tujuan Tombol / Link */}
                    {selected.kind === "link" && (
                      <div className="space-y-2">
                        <label className="block text-xs font-extrabold uppercase text-navy">Tujuan Saat Diklik</label>
                        <input
                          value={selectedOverride.href ?? selected.current.href ?? ""}
                          onChange={(e) => updateElement(selected.veId, { href: e.target.value })}
                          placeholder="Contoh: /maklon/penawaran atau https://wa.me/6285..."
                          className="input-base py-2 text-xs"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            ["Ke WhatsApp", "https://wa.me/6285124669498"],
                            ["Ke Form Penawaran", "/maklon/penawaran"],
                            ["Ke Produk", "/produk"],
                            ["Ke Kontak", "/hubungi-kami"],
                          ].map(([lbl, url]) => (
                            <button
                              key={url}
                              type="button"
                              onClick={() => updateElement(selected.veId, { href: url })}
                              className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-navy hover:bg-mist cursor-pointer"
                            >
                              {lbl}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Editor Gambar / Foto */}
                    {selected.kind === "image" && (
                      <div className="space-y-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={resolvePreviewImage(selectedOverride.src ?? selected.current.src ?? "")}
                          alt=""
                          className="max-h-44 w-full rounded-xl border border-navy/10 object-cover bg-mist"
                        />
                        <button
                          type="button"
                          onClick={() => setPickerTarget({ mode: "element", veId: selected.veId })}
                          className="btn-amber w-full py-2.5 text-xs"
                        >
                          Pilih / Unggah Foto Pengganti
                        </button>
                        <div>
                          <label className="mb-1 block text-xs font-extrabold uppercase text-navy">Keterangan Gambar</label>
                          <input
                            value={selectedOverride.alt ?? selected.current.alt ?? ""}
                            onChange={(e) => updateElement(selected.veId, { alt: e.target.value })}
                            placeholder="Ceritakan isi foto singkat..."
                            className="input-base py-2 text-xs"
                          />
                        </div>
                      </div>
                    )}

                    {/* Pengaturan Gaya Visual (Warna Teks, Latar, Ukuran, Rata) */}
                    {selected.kind !== "image" && (
                      <div className="space-y-3 border-t border-navy/10 pt-3">
                        {selected.kind !== "section" && (
                          <>
                            <div>
                              <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Warna Tulisan</label>
                              <div className="flex flex-wrap gap-1.5">
                                {BESUKI_COLORS.map((c) => (
                                  <button
                                    key={c.label}
                                    type="button"
                                    onClick={() => updateElement(selected.veId, { color: c.value })}
                                    className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                      (selectedOverride.color ?? "") === c.value
                                        ? "border-cobalt bg-mist text-cobalt"
                                        : "border-navy/15 bg-white text-navy"
                                    }`}
                                  >
                                    {c.value && (
                                      <span className="size-3 rounded-full border border-black/20" style={{ background: c.value }} />
                                    )}
                                    <span>{c.label}</span>
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="mb-1 block text-[11px] font-extrabold uppercase text-navy">Ukuran Huruf</label>
                                <select
                                  value={selectedOverride.fontSize ?? ""}
                                  onChange={(e) => updateElement(selected.veId, { fontSize: e.target.value })}
                                  className="input-base py-2 text-xs font-bold"
                                >
                                  {FONT_SIZES.map((f) => (
                                    <option key={f.label} value={f.value}>
                                      {f.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="mb-1 block text-[11px] font-extrabold uppercase text-navy">Perataan</label>
                                <div className="grid grid-cols-3 gap-1">
                                  {(
                                    [
                                      ["left", "Kiri"],
                                      ["center", "Tengah"],
                                      ["right", "Kanan"],
                                    ] as const
                                  ).map(([al, lbl]) => (
                                    <button
                                      key={al}
                                      type="button"
                                      onClick={() => updateElement(selected.veId, { textAlign: al })}
                                      className={`rounded-lg border py-2 text-[11px] font-extrabold cursor-pointer ${
                                        selectedOverride.textAlign === al
                                          ? "border-cobalt bg-cobalt text-white"
                                          : "border-navy/15 bg-cream text-navy"
                                      }`}
                                    >
                                      {lbl}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </>
                        )}

                        {(selected.kind === "link" || selected.kind === "section") && (
                          <div>
                            <label className="mb-1.5 block text-xs font-extrabold uppercase text-navy">Warna Latar</label>
                            <div className="flex flex-wrap gap-1.5">
                              {BESUKI_COLORS.map((c) => (
                                <button
                                  key={c.label}
                                  type="button"
                                  onClick={() => updateElement(selected.veId, { bgColor: c.value })}
                                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                    (selectedOverride.bgColor ?? "") === c.value
                                      ? "border-cobalt bg-mist text-cobalt"
                                      : "border-navy/15 bg-white text-navy"
                                  }`}
                                >
                                  {c.value && (
                                    <span className="size-3 rounded-full border border-black/20" style={{ background: c.value }} />
                                  )}
                                  <span>{c.label}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Sembunyikan Elemen */}
                    <div className="border-t border-navy/10 pt-3">
                      <label className="flex items-center justify-between rounded-xl bg-cream/70 px-3 py-2.5 text-xs font-extrabold text-navy cursor-pointer">
                        <span>Sembunyikan elemen ini dari halaman</span>
                        <input
                          type="checkbox"
                          checked={Boolean(selectedOverride.hidden)}
                          onChange={(e) => updateElement(selected.veId, { hidden: e.target.checked })}
                          className="size-4 accent-brick"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: SUSUNAN BAGIAN / NAVIGATOR HALAMAN */}
            {leftTab === "susunan" && (
              <div className="space-y-5">
                {data.customBlocks.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-cobalt">
                      Blok Tambahan Anda ({data.customBlocks.length})
                    </p>
                    {data.customBlocks.map((blk) => (
                      <div
                        key={blk.id}
                        className="flex items-center justify-between gap-2 rounded-2xl border-2 border-cobalt/25 bg-white px-3.5 py-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelected({
                              veId: `block:${blk.id}`,
                              kind: "block",
                              label: blk.title.slice(0, 32),
                              blockId: blk.id,
                              current: { text: blk.title },
                            });
                            setLeftTab("elemen");
                            iframeRef.current?.contentWindow?.postMessage(
                              { source: "besuki-ve-parent", type: "SCROLL_TO", targetId: blk.id },
                              "*"
                            );
                          }}
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <span className="block truncate text-xs font-extrabold text-navy">{blk.title}</span>
                          <span className="text-[11px] text-muted">Tipe: {blk.type} · Latar: {blk.bg}</span>
                        </button>
                        <button type="button" onClick={() => removeBlock(blk.id)} className="btn-danger py-1 px-2.5 text-[11px]">
                          Hapus
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-navy">
                    Bagian Bawaan Halaman ({orderedSections.length})
                  </p>
                  {orderedSections.length === 0 ? (
                    <p className="text-xs text-muted">Halaman ini hanya berisi blok tambahan Anda.</p>
                  ) : (
                    orderedSections.map((sec, idx) => {
                      const isHidden = (data.hiddenSections ?? []).includes(sec.id);
                      return (
                        <div
                          key={sec.id}
                          className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 ${
                            isHidden ? "border-navy/10 bg-cream/50 opacity-60" : "border-navy/15 bg-white"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              iframeRef.current?.contentWindow?.postMessage(
                                { source: "besuki-ve-parent", type: "SCROLL_TO", targetId: sec.id },
                                "*"
                              )
                            }
                            className="min-w-0 flex-1 text-left cursor-pointer"
                          >
                            <span className="block truncate text-xs font-extrabold text-navy">{sec.label}</span>
                          </button>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveSection(sec.id, -1)}
                              className="rounded-lg bg-cream px-2 py-1 text-xs font-extrabold text-navy disabled:opacity-30 cursor-pointer"
                              title="Geser naik"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              disabled={idx === orderedSections.length - 1}
                              onClick={() => moveSection(sec.id, 1)}
                              className="rounded-lg bg-cream px-2 py-1 text-xs font-extrabold text-navy disabled:opacity-30 cursor-pointer"
                              title="Geser turun"
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleSectionVisibility(sec.id)}
                              className="rounded-lg bg-mist px-2.5 py-1 text-[11px] font-extrabold text-cobalt cursor-pointer"
                            >
                              {isHidden ? "Tampilkan" : "Sembunyi"}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Daftar perubahan teks/gambar yang aktif */}
                {Object.keys(data.elements).length > 0 && (
                  <div className="rounded-2xl border-2 border-navy/12 bg-white p-3.5 space-y-2">
                    <p className="text-xs font-extrabold text-navy">
                      {Object.keys(data.elements).length} elemen telah Anda ubah di halaman ini
                    </p>
                    <button
                      type="button"
                      onClick={() => saveLayout("reset")}
                      className="btn-danger w-full py-2 text-xs"
                    >
                      Kembalikan Seluruh Halaman ke Awal
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* KANVAS LIVE WEBSITE UTAMA */}
        <section className="flex min-h-0 flex-col items-center justify-center overflow-auto bg-[#1b2646] p-3 sm:p-5">
          <div className={`relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 ${iframeWidth}`}>
            {!canvasReady && (
              <div className="absolute inset-0 z-20 grid place-items-center bg-cream/90 text-center">
                <div>
                  <p className="display text-3xl text-navy">Memuat kanvas halaman...</p>
                  <p className="mt-1 text-sm text-muted">Menyiapkan mode klik &amp; edit langsung untuk {currentPath}</p>
                </div>
              </div>
            )}
            <iframe
              key={currentPath}
              ref={iframeRef}
              src={`${webBase}${currentPath}${currentPath.includes("?") ? "&" : "?"}besuki_editor=1`}
              title={`Kanvas Visual Editor ${currentPath}`}
              className="h-full w-full flex-1 border-0 bg-cream"
            />
          </div>
        </section>
      </div>

      {/* Modal Buat Halaman Baru */}
      {newPageModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy-deep/75 p-4" onClick={() => setNewPageModal(false)}>
          <form
            onSubmit={createNewPage}
            onClick={(e) => e.stopPropagation()}
            className="card-label w-full max-w-md p-7 space-y-4"
          >
            <h2 className="display text-3xl text-navy">Buat halaman baru</h2>
            <p className="text-sm text-muted">Masukkan judul halaman, misalnya untuk promo musiman atau katalog khusus mitra.</p>
            <input
              required
              autoFocus
              value={newPageTitle}
              onChange={(e) => setNewPageTitle(e.target.value)}
              placeholder="Contoh: Promo Paket Lebaran Besuki"
              className="input-base"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setNewPageModal(false)} className="btn-secondary">
                Batal
              </button>
              <button type="submit" className="btn-primary">
                Buat Halaman →
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pemilih & Pengunggah Foto */}
      <MediaPickerModal
        open={Boolean(pickerTarget)}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (!pickerTarget) return;
          if (pickerTarget.mode === "element") {
            updateElement(pickerTarget.veId, { src: url });
          } else {
            updateBlock(pickerTarget.blockId, { image: url });
          }
          setPickerTarget(null);
          setToast({ msg: "Foto berhasil diganti!" });
        }}
      />

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onClose={() => setToast(null)} />
    </div>
  );
}
