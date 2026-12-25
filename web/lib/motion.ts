// Pengatur beban gerak. HP hanya memakai CSS dan IntersectionObserver; GSAP dan Lenis baru diunduh di layar 768px ke atas.
type Motion = { gsap: typeof import("gsap").default; ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger };

const phone = "(max-width: 767px)";
const wide = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

let motion: Promise<Motion> | undefined;
const load = () =>
  (motion ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    return { gsap, ScrollTrigger };
  }));

/** Jalankan animasi GSAP di layar lebar saja; dibongkar bila layar mengecil. Kembaliannya dipakai sebagai pembersih useEffect. */
export function onWide(run: (m: Motion) => void | (() => void)) {
  const mq = window.matchMedia(wide);
  let stop: void | (() => void);
  let gone = false;
  const start = () => {
    stop?.();
    stop = undefined;
    if (mq.matches) load().then((m) => { if (!gone && mq.matches && !stop) stop = run(m); }).catch(() => {});
  };
  start();
  mq.addEventListener("change", start);
  return () => { gone = true; mq.removeEventListener("change", start); stop?.(); };
}

let ready: Promise<void> | undefined;

/**
 * Selesai ketika seluruh halaman sudah ditata. Di HP, bagian yang belum terlihat ditunda dulu (kelas `bertahap` di <html>,
 * lihat globals.css), lalu ditata satu per satu saat browser luang, supaya halaman cepat bisa disentuh.
 */
export function pageReady() {
  return (ready ??= new Promise<void>((resolve) => {
    const root = document.documentElement;
    if (!window.matchMedia(phone).matches) {
      root.classList.remove("bertahap");
      return resolve();
    }
    const parts = Array.from(document.querySelectorAll<HTMLElement>("#konten section, .pita, footer"));
    const idle = (fn: () => void) => { if ("requestIdleCallback" in window) window.requestIdleCallback(fn, { timeout: 300 }); else setTimeout(fn, 40); };
    let i = 0;
    const next = () => {
      if (i < parts.length) {
        parts[i++].style.contentVisibility = "visible";
        requestAnimationFrame(() => idle(next));
        return;
      }
      root.classList.remove("bertahap");
      parts.forEach((el) => { el.style.contentVisibility = ""; });
      resolve();
    };
    document.fonts.ready.then(() => idle(next));
  }));
}
