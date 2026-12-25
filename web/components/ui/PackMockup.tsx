import Image from "next/image";

export const packs = ["Pouch", "Toples", "Sachet"] as const;
export type Pack = (typeof packs)[number];

export const labelTones = {
  Kuning: "bg-amber text-navy-deep",
  Krem: "bg-cream text-navy",
  Merah: "bg-brick text-white",
  Biru: "bg-cobalt text-white",
};
export type LabelTone = keyof typeof labelTones;

// Letak label pada tiap foto, dalam persen terhadap foto persegi. `ratio` = tinggi dibagi lebar.
const spots: Record<Pack, { img: string; x: number; y: number; w: number; ratio: number; deg: number }> = {
  Pouch: { img: "/img/kemasan-1.jpg", x: 50, y: 57, w: 33, ratio: 1.12, deg: 0.6 },
  Toples: { img: "/img/kemasan-2.jpg", x: 50.2, y: 60, w: 47.5, ratio: 0.62, deg: 0 },
  Sachet: { img: "/img/kemasan-3.jpg", x: 68, y: 54.4, w: 23.5, ratio: 1.2, deg: 29.5 },
};

// `blend` membaurkan tepi atas dan bawah foto ke latar di belakangnya.
// Label merek pengunjung di atas foto kemasan. Labelnya satu, jadi ia berpindah saat kemasannya diganti.
export default function PackMockup({ brand, product, pack, tone = "Kuning", blend = false, className = "" }: { brand: string; product: string; pack: Pack; tone?: LabelTone; blend?: boolean; className?: string }) {
  const name = brand.trim() || "Merek Anda";
  const spot = spots[pack];
  const words = name.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  // Huruf sebesar yang muat: dibatasi kata terpanjang dan jumlah barisnya.
  const size = Math.min(31, 76 / (longest * 0.43), (spot.ratio * 56) / words.length);

  return (
    <div role="img" aria-label={`Contoh ${pack.toLowerCase()} dengan label ${name}, ${product.toLowerCase()}`} className={`relative aspect-square overflow-hidden ${className}`}>
      {packs.map((k) => (
        <Image key={k} src={spots[k].img} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover ${blend ? "lg:[mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)]" : ""} transition-opacity duration-500 ${k === pack ? "" : "opacity-0"}`} />
      ))}
      <div
        className="absolute transition-[left,top,width,rotate] duration-700 ease-out-expo"
        style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.w}%`, translate: "-50% -50%", rotate: `${spot.deg}deg` }}
      >
        <div className={`@container relative flex flex-col items-center justify-center overflow-hidden text-center shadow-[0_2px_6px_rgb(10_18_48/0.35)] transition-colors duration-500 ${labelTones[tone]}`} style={{ aspectRatio: `1 / ${spot.ratio}` }}>
          <span className="absolute inset-[3%] border border-current opacity-60" />
          <span className="display px-[6cqw]" style={{ fontSize: `${size}cqw`, lineHeight: 0.92 }}>{words.map((w, i) => <span key={i} className="block">{w}</span>)}</span>
          <span className="mt-[3cqw] font-bold" style={{ fontSize: "max(7cqw, 0.5rem)", lineHeight: 1.1 }}>{product}</span>
          {/* Bayangan kemasan ikut jatuh di label: melengkung di toples, berkilau tipis di plastik. */}
          <span className={`absolute inset-0 transition-opacity duration-500 bg-[linear-gradient(90deg,rgb(10_18_48/0.42),transparent_22%,rgb(255_255_255/0.2)_38%,transparent_58%,rgb(10_18_48/0.42))] ${pack === "Toples" ? "" : "opacity-35"}`} />
        </div>
      </div>
    </div>
  );
}
