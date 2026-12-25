"use client";

import { useSyncExternalStore } from "react";

const KEY = "besuki-diam";
const listeners = new Set<() => void>();
const read = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };
const apply = () => document.documentElement.toggleAttribute("data-diam", read());
const subscribe = (fn: () => void) => { listeners.add(fn); apply(); return () => { listeners.delete(fn); }; };

// Menghentikan semua gerak yang berjalan sendiri (pita, ban foto, segel). Pilihannya diingat di perangkat ini.
export default function MotionToggle({ className = "" }: { className?: string }) {
  const still = useSyncExternalStore(subscribe, read, () => false);
  const toggle = () => {
    try { localStorage.setItem(KEY, still ? "0" : "1"); } catch { return; }
    apply();
    listeners.forEach((fn) => fn());
  };
  return <button type="button" onClick={toggle} className={className}>{still ? "Jalankan animasi" : "Hentikan animasi"}</button>;
}
