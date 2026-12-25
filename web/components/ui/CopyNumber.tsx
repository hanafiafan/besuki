"use client";

import { useState } from "react";

// Nomor izin yang bisa disalin, supaya pengunjung mudah mencocokkannya di situs BPOM atau BPJPH.
export default function CopyNumber({ text }: { text: string }) {
  const [state, setState] = useState<"" | "Tersalin" | "Gagal, salin manual">("");
  const number = text.replace(/^(BPOM RI MD|NIB)\s+/, "").replace(/\s*\(.*\)$/, "");
  return (
    <span className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
      <span className="display text-2xl text-navy [overflow-wrap:anywhere] md:text-3xl">{text}</span>
      <button
        type="button"
        aria-label={`Salin nomor ${number}`}
        onClick={async () => {
          try { await navigator.clipboard.writeText(number); setState("Tersalin"); } catch { setState("Gagal, salin manual"); }
          setTimeout(() => setState(""), 2200);
        }}
        className={`min-h-9 border-2 px-3 text-sm font-bold transition-colors ${state === "Tersalin" ? "border-cobalt bg-cobalt text-white" : "border-navy/50 text-navy hover:border-cobalt hover:text-cobalt"}`}
      >
        <span aria-live="polite">{state || "Salin"}</span>
      </button>
    </span>
  );
}
