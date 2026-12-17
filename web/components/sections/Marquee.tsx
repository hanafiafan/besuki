import { burst } from "@/lib/shapes";

const words = ["Abon sapi", "Abon ayam", "Dendeng", "Maklon", "Dukuh Besuki"];
const star = burst(8, 0.55);

// Pita kata yang bergeser pelan; berhenti saat disentuh kursor.
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <li key={w} className="flex items-center gap-8">
          <span className={`display text-4xl md:text-6xl ${i % 2 ? "text-white" : "text-amber"}`}>{w}</span>
          <span className="size-6 bg-amber-soft" style={{ clipPath: star }} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden rounded-full bg-navy-deep py-5 md:py-7" role="group" aria-label="Produk dan layanan Besuki">
      <div className="marquee-track flex w-max">{row(false)}{row(true)}</div>
    </div>
  );
}
