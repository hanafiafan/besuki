"use client";

import { useEffect } from "react";

export function Toast({ message, tone = "ok", onClose }: { message: string | null; tone?: "ok" | "error"; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-24 right-4 z-50 flex items-center gap-3 rounded-full border-2 px-5 py-3 text-sm font-extrabold shadow-xl lg:bottom-6 lg:right-6 ${
        tone === "error"
          ? "border-white/30 bg-brick text-white"
          : "border-amber bg-navy-deep text-white"
      }`}
    >
      <span className={`grid size-6 place-items-center rounded-full text-xs ${tone === "error" ? "bg-white text-brick" : "bg-amber text-navy-deep"}`}>
        {tone === "error" ? "!" : "✓"}
      </span>
      <span>{message}</span>
      <button type="button" onClick={onClose} className="ml-1 opacity-75 hover:opacity-100 cursor-pointer" aria-label="Tutup pemberitahuan">
        ✕
      </button>
    </div>
  );
}
