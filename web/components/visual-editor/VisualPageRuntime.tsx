"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CustomBlock, PageCustomization, PageLayoutMap } from "@/lib/cms";
import { CustomBlockView } from "./CustomBlockView";

const EDITABLE_SELECTOR = "h1, h2, h3, h4, p, li, dt, dd, blockquote, a, button, img";

function describeTag(el: HTMLElement): { kind: "text" | "link" | "image" | "section"; label: string } {
  const tag = el.tagName.toLowerCase();
  if (tag === "img") {
    return { kind: "image", label: (el.getAttribute("alt") || "Foto halaman").slice(0, 36) };
  }
  if (tag === "a" || tag === "button") {
    return { kind: "link", label: (el.textContent?.trim() || "Tombol / Tautan").slice(0, 36) };
  }
  if (el.hasAttribute("data-ve-sec")) {
    return { kind: "section", label: el.getAttribute("data-ve-sec-label") || "Bagian Halaman" };
  }
  const prefix = tag.startsWith("h") ? `Judul (${tag.toUpperCase()})` : "Tulisan";
  const snippet = (el.textContent?.trim() || "").slice(0, 28);
  return { kind: "text", label: snippet ? `${prefix}: ${snippet}` : prefix };
}

function indexDomElements(): { id: string; label: string }[] {
  const main = document.getElementById("konten");
  if (!main) return [];

  const directChildren = Array.from(main.children).filter(
    (ch): ch is HTMLElement => ch instanceof HTMLElement && !ch.hasAttribute("data-ve-slot")
  );

  const sectionsList: { id: string; label: string }[] = [];

  directChildren.forEach((sec, sIdx) => {
    const secId = `sec-${sIdx}`;
    sec.setAttribute("data-ve-sec", secId);
    const heading = sec.querySelector("h1, h2, h3")?.textContent?.trim().slice(0, 34);
    const label = heading ? `Bagian ${sIdx + 1}: ${heading}` : `Bagian ${sIdx + 1}`;
    sec.setAttribute("data-ve-sec-label", label);
    sec.setAttribute("data-ve-id", secId);
    sectionsList.push({ id: secId, label });

    const counters: Record<string, number> = {};
    const nodes = Array.from(sec.querySelectorAll<HTMLElement>(EDITABLE_SELECTOR));
    for (const node of nodes) {
      if (node.closest("[data-ve-slot]") || node.closest("[data-ve-block]") || node.closest("[aria-hidden='true']")) continue;
      // Jangan menandai elemen dekoratif kosong yang bukan gambar
      const tag = node.tagName.toLowerCase();
      if (tag !== "img" && !(node.textContent?.trim())) continue;
      // Lewati li/a yang membungkus blok kompleks besar bila di dalamnya sudah ada h2/h3/p sendiri
      if ((tag === "li" || tag === "a" || tag === "button") && node.querySelector("h1, h2, h3, p, img") && tag !== "a") {
        continue;
      }
      const n = counters[tag] ?? 0;
      counters[tag] = n + 1;
      node.setAttribute("data-ve-id", `${secId}:${tag}-${n}`);
    }
  });

  return sectionsList;
}

function applyDomCustomization(data: PageCustomization, cmsPublicUrl?: string) {
  const main = document.getElementById("konten");
  if (!main) return;

  const hiddenSet = new Set(data.hiddenSections ?? []);
  const orderList = data.sectionOrder ?? [];

  // Terapkan urutan & visibilitas seksi
  const secs = Array.from(main.querySelectorAll<HTMLElement>(":scope > [data-ve-sec]"));
  for (const sec of secs) {
    const id = sec.getAttribute("data-ve-sec") || "";
    sec.style.display = hiddenSet.has(id) ? "none" : "";
    const orderIdx = orderList.indexOf(id);
    sec.style.order = orderIdx >= 0 ? String(orderIdx * 10 + 10) : "";
  }

  // Kembalikan elemen yang sebelumnya diubah tapi kini di-reset
  const allIndexed = Array.from(main.querySelectorAll<HTMLElement>("[data-ve-id]"));
  for (const el of allIndexed) {
    const id = el.getAttribute("data-ve-id") || "";
    const ov = data.elements?.[id];

    // Simpan nilai asli sekali saja sebelum diubah
    if (!el.hasAttribute("data-ve-touched") && ov) {
      el.setAttribute("data-ve-touched", "1");
      if (el.tagName === "IMG") {
        el.setAttribute("data-ve-orig-src", el.getAttribute("src") || "");
        el.setAttribute("data-ve-orig-srcset", el.getAttribute("srcset") || "");
        el.setAttribute("data-ve-orig-alt", el.getAttribute("alt") || "");
      } else {
        // Untuk link/tombol dengan ikon panah SVG, simpan HTML aslinya agar bisa dipulihkan
        el.setAttribute("data-ve-orig-html", el.innerHTML);
        if (el.tagName === "A") {
          el.setAttribute("data-ve-orig-href", el.getAttribute("href") || "");
        }
      }
    }

    if (!ov) {
      if (el.hasAttribute("data-ve-touched")) {
        if (el.tagName === "IMG") {
          const origSrc = el.getAttribute("data-ve-orig-src") || "";
          const origSrcset = el.getAttribute("data-ve-orig-srcset") || "";
          if (origSrc) el.setAttribute("src", origSrc);
          if (origSrcset) el.setAttribute("srcset", origSrcset);
          el.setAttribute("alt", el.getAttribute("data-ve-orig-alt") || "");
        } else {
          const origHtml = el.getAttribute("data-ve-orig-html");
          if (origHtml !== null && document.activeElement !== el) el.innerHTML = origHtml;
          if (el.tagName === "A") {
            const origHref = el.getAttribute("data-ve-orig-href");
            if (origHref !== null) el.setAttribute("href", origHref);
          }
        }
        el.style.color = "";
        el.style.backgroundColor = "";
        el.style.fontSize = "";
        el.style.textAlign = "";
        if (!el.hasAttribute("data-ve-sec")) el.style.display = "";
        el.removeAttribute("data-ve-touched");
      }
      continue;
    }

    // Terapkan override aktif
    if (el.tagName === "IMG") {
      if (ov.src) {
        const resolved =
          ov.src.startsWith("/api/uploads/") && cmsPublicUrl
            ? `${cmsPublicUrl.replace(/\/$/, "")}${ov.src}`
            : ov.src;
        if (el.getAttribute("src") !== resolved) {
          el.removeAttribute("srcset");
          el.removeAttribute("sizes");
          el.setAttribute("src", resolved);
        }
      }
      if (ov.alt !== undefined) el.setAttribute("alt", ov.alt);
    } else {
      if (ov.text !== undefined && document.activeElement !== el) {
        // Bila ini elemen link/button yang punya ikon SVG di dalamnya, pertahankan ikonnya
        const iconSpan = el.querySelector(":scope > span:has(svg), :scope > svg");
        if (iconSpan && (el.tagName === "A" || el.tagName === "BUTTON")) {
          const cloneIcon = iconSpan.cloneNode(true);
          el.textContent = ov.text + " ";
          el.appendChild(cloneIcon);
        } else if (el.textContent !== ov.text) {
          el.textContent = ov.text;
        }
      }
      if (ov.href !== undefined && el.tagName === "A") {
        el.setAttribute("href", ov.href);
      }
    }

    el.style.color = ov.color || "";
    el.style.backgroundColor = ov.bgColor || "";
    el.style.fontSize = ov.fontSize || "";
    el.style.textAlign = ov.textAlign || "";
    if (!el.hasAttribute("data-ve-sec")) {
      el.style.display = ov.hidden ? "none" : "";
    }
  }
}

export default function VisualPageRuntime({
  pageLayouts,
  cmsPublicUrl,
}: {
  pageLayouts: PageLayoutMap;
  cmsPublicUrl?: string;
}) {
  const pathname = usePathname() || "/";
  const [editorMode, setEditorMode] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [liveData, setLiveData] = useState<PageCustomization | null>(null);
  const [slots, setSlots] = useState<Record<string, HTMLElement>>({});
  const [hoverBox, setHoverBox] = useState<{ top: number; left: number; width: number; height: number; label: string } | null>(null);
  const [selectBox, setSelectBox] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    label: string;
    isImage: boolean;
    veId: string;
  } | null>(null);

  const selectedNodeRef = useRef<HTMLElement | null>(null);
  const activeData: PageCustomization = useMemo(
    () => liveData ?? pageLayouts[pathname]?.data ?? { elements: {}, customBlocks: [] },
    [liveData, pageLayouts, pathname]
  );

  // Siapkan slot portal untuk blok kustom ("top", "after:sec-N", "bottom")
  const ensureSlots = useCallback((sectionsList: { id: string; label: string }[]) => {
    const main = document.getElementById("konten");
    if (!main) return;

    const map: Record<string, HTMLElement> = {};
    const topRoot = document.getElementById("ve-top-root");
    const bottomRoot = document.getElementById("ve-bottom-root");
    if (topRoot) map["top"] = topRoot;
    if (bottomRoot) map["bottom"] = bottomRoot;

    for (const s of sectionsList) {
      const secEl = main.querySelector<HTMLElement>(`:scope > [data-ve-sec="${s.id}"]`);
      if (!secEl) continue;
      const key = `after:${s.id}`;
      let afterSlot = secEl.querySelector<HTMLElement>(`:scope > [data-ve-slot="${key}"]`);
      if (!afterSlot) {
        afterSlot = document.createElement("div");
        afterSlot.setAttribute("data-ve-slot", key);
        afterSlot.className = "contents";
        secEl.appendChild(afterSlot);
      }
      map[key] = afterSlot;
    }

    setSlots(map);
  }, []);

  // Indeks halaman saat rute berganti & cek apakah dibuka di dalam iframe Visual Editor
  useEffect(() => {
    const timer = setTimeout(() => {
      const isEditor = new URLSearchParams(window.location.search).get("besuki_editor") === "1";
      setEditorMode(isEditor);
      setLiveData(null);
      setHoverBox(null);
      setSelectBox(null);

      const sectionsList = indexDomElements();
      ensureSlots(sectionsList);
      applyDomCustomization(pageLayouts[pathname]?.data ?? { elements: {}, customBlocks: [] }, cmsPublicUrl);

      if (isEditor && window.parent !== window) {
        window.parent.postMessage(
          { source: "besuki-ve-canvas", type: "CANVAS_READY", path: pathname, sections: sectionsList },
          "*"
        );
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [pathname, pageLayouts, cmsPublicUrl, ensureSlots]);

  // Terapkan ulang setiap kali data kustomisasi berubah
  useEffect(() => {
    indexDomElements();
    applyDomCustomization(activeData, cmsPublicUrl);
  }, [activeData, cmsPublicUrl]);

  // Komunikasi dua arah dengan Visual Page Editor di admin/
  useEffect(() => {
    if (!editorMode) return;

    function onMessage(e: MessageEvent) {
      const msg = e.data;
      if (!msg || msg.source !== "besuki-ve-parent") return;

      if (msg.type === "APPLY_STATE") {
        setLiveData(msg.data as PageCustomization);
        setPreviewMode(Boolean(msg.previewMode));
        if (msg.previewMode) {
          setHoverBox(null);
          setSelectBox(null);
          if (selectedNodeRef.current) {
            selectedNodeRef.current.removeAttribute("contenteditable");
          }
        }
      } else if (msg.type === "SCROLL_TO") {
        const id = String(msg.targetId || "");
        const el =
          document.querySelector<HTMLElement>(`[data-ve-sec="${id}"]`) ||
          document.querySelector<HTMLElement>(`[data-ve-block="${id}"]`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [editorMode]);

  // Interaksi hover, klik pilih elemen, dan ketik langsung di kanvas (inline contentEditable)
  useEffect(() => {
    if (!editorMode || previewMode) return;

    function findTarget(raw: EventTarget | null): HTMLElement | null {
      const el = raw as HTMLElement | null;
      if (!el || el.closest("[data-ve-overlay]")) return null;
      const customBlk = el.closest<HTMLElement>("[data-ve-block]");
      if (customBlk) return customBlk;
      return el.closest<HTMLElement>("[data-ve-id]");
    }

    function updateSelectionRect() {
      const node = selectedNodeRef.current;
      if (!node || !document.body.contains(node)) return;
      const r = node.getBoundingClientRect();
      setSelectBox((prev) =>
        prev
          ? {
              ...prev,
              top: r.top + window.scrollY,
              left: r.left + window.scrollX,
              width: r.width,
              height: r.height,
            }
          : null
      );
    }

    function onMouseOver(e: MouseEvent) {
      const target = findTarget(e.target);
      if (!target) {
        setHoverBox(null);
        return;
      }
      const r = target.getBoundingClientRect();
      const label = target.hasAttribute("data-ve-block")
        ? `Blok Tambahan: ${(target.getAttribute("data-ve-block-label") || "").slice(0, 26)}`
        : describeTag(target).label;
      setHoverBox({
        top: r.top + window.scrollY,
        left: r.left + window.scrollX,
        width: r.width,
        height: r.height,
        label,
      });
    }

    function onClick(e: MouseEvent) {
      const target = findTarget(e.target);
      if (!target) return;

      e.preventDefault();
      e.stopPropagation();

      if (selectedNodeRef.current && selectedNodeRef.current !== target) {
        selectedNodeRef.current.removeAttribute("contenteditable");
      }
      selectedNodeRef.current = target;
      const r = target.getBoundingClientRect();

      // Bila blok kustom yang diklik
      if (target.hasAttribute("data-ve-block")) {
        const blockId = target.getAttribute("data-ve-block") || "";
        const title = target.getAttribute("data-ve-block-label") || "Blok Tambahan";
        setSelectBox({
          top: r.top + window.scrollY,
          left: r.left + window.scrollX,
          width: r.width,
          height: r.height,
          label: `Blok: ${title.slice(0, 28)}`,
          isImage: false,
          veId: `block:${blockId}`,
        });
        window.parent.postMessage(
          {
            source: "besuki-ve-canvas",
            type: "ELEMENT_SELECTED",
            element: {
              veId: `block:${blockId}`,
              kind: "block",
              label: title.slice(0, 34),
              blockId,
              current: { text: title },
            },
          },
          "*"
        );
        return;
      }

      const veId = target.getAttribute("data-ve-id") || "";
      const info = describeTag(target);
      setSelectBox({
        top: r.top + window.scrollY,
        left: r.left + window.scrollX,
        width: r.width,
        height: r.height,
        label: info.label,
        isImage: info.kind === "image",
        veId,
      });

      // Aktifkan ketik langsung di tempat untuk elemen teks/judul/tombol!
      if (info.kind === "text" || info.kind === "link") {
        target.setAttribute("contenteditable", "true");
        target.style.outline = "none";
        target.focus();
      }

      window.parent.postMessage(
        {
          source: "besuki-ve-canvas",
          type: "ELEMENT_SELECTED",
          element: {
            veId,
            kind: info.kind,
            label: info.label,
            current: {
              text: info.kind === "image" ? undefined : target.textContent?.trim() || "",
              href: target.tagName === "A" ? target.getAttribute("href") || "" : undefined,
              src: target.tagName === "IMG" ? target.getAttribute("src") || "" : undefined,
              alt: target.tagName === "IMG" ? target.getAttribute("alt") || "" : undefined,
            },
          },
        },
        "*"
      );
    }

    function onInput(e: Event) {
      const target = e.target as HTMLElement | null;
      if (!target || !target.isContentEditable) return;
      const veId = target.getAttribute("data-ve-id");
      if (!veId) return;
      window.parent.postMessage(
        {
          source: "besuki-ve-canvas",
          type: "INLINE_TEXT_CHANGE",
          veId,
          text: target.innerText.replace(/\n+/g, " ").trim(),
        },
        "*"
      );
      updateSelectionRect();
    }

    document.addEventListener("mouseover", onMouseOver, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("input", onInput, true);
    window.addEventListener("scroll", updateSelectionRect, { passive: true });
    window.addEventListener("resize", updateSelectionRect);

    return () => {
      document.removeEventListener("mouseover", onMouseOver, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("input", onInput, true);
      window.removeEventListener("scroll", updateSelectionRect);
      window.removeEventListener("resize", updateSelectionRect);
    };
  }, [editorMode, previewMode]);

  // Kelompokkan blok kustom berdasarkan posisi slotnya
  const blocksByPos = new Map<string, CustomBlock[]>();
  for (const blk of activeData.customBlocks ?? []) {
    const key = slots[blk.position] ? blk.position : "bottom";
    const list = blocksByPos.get(key) ?? [];
    list.push(blk);
    blocksByPos.set(key, list);
  }

  return (
    <>
      {Object.entries(slots).map(([posKey, container]) => {
        const list = blocksByPos.get(posKey);
        if (!list || list.length === 0) return null;
        return createPortal(
          list.map((blk) => <CustomBlockView key={blk.id} block={blk} cmsPublicUrl={cmsPublicUrl} />),
          container,
          posKey
        );
      })}

      {/* Bingkai Visual Hover & Selected ala Elementor (Hanya muncul saat di dalam Visual Editor) */}
      {editorMode && !previewMode && (
        <div data-ve-overlay="1" className="pointer-events-none absolute inset-0 z-[9999] overflow-hidden">
          {hoverBox && (!selectBox || hoverBox.top !== selectBox.top || hoverBox.left !== selectBox.left) && (
            <div
              style={{
                position: "absolute",
                top: hoverBox.top,
                left: hoverBox.left,
                width: hoverBox.width,
                height: hoverBox.height,
              }}
              className="border-2 border-dashed border-cobalt bg-cobalt/5 transition-all duration-75"
            >
              <span className="absolute -top-6 left-0 whitespace-nowrap rounded-md bg-cobalt px-2 py-0.5 font-sans text-[11px] font-bold text-white shadow">
                {hoverBox.label}
              </span>
            </div>
          )}

          {selectBox && (
            <div
              style={{
                position: "absolute",
                top: selectBox.top,
                left: selectBox.left,
                width: selectBox.width,
                height: selectBox.height,
              }}
              className="border-[3px] border-amber shadow-[0_0_0_2px_#11204a]"
            >
              <div className="pointer-events-auto absolute -top-7 left-0 flex items-center gap-1.5 whitespace-nowrap rounded-md bg-navy px-2.5 py-1 font-sans text-[11px] font-extrabold text-amber shadow-md">
                <span>✎ {selectBox.label}</span>
                {selectBox.isImage && (
                  <button
                    type="button"
                    onClick={() =>
                      window.parent.postMessage(
                        { source: "besuki-ve-canvas", type: "OPEN_IMAGE_PICKER", veId: selectBox.veId },
                        "*"
                      )
                    }
                    className="ml-1 rounded bg-amber px-2 py-0.5 text-[10px] font-extrabold uppercase text-navy-deep cursor-pointer"
                  >
                    Ganti Foto
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
