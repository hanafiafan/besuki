import { Fragment, type ElementType } from "react";
import Reveal from "@/components/ui/Reveal";

// Skala tipografi modular profesional: rasio tegas antara Hero (H1), Section (xl/lg), dan Sub-section (md).
const sizes = {
  hero: "text-[clamp(2.65rem,6.2vw,5.4rem)]",
  xl: "text-[clamp(2.1rem,4.4vw,3.9rem)]",
  lg: "text-[clamp(1.7rem,3.1vw,2.85rem)]",
  md: "text-[clamp(1.4rem,2.2vw,2rem)]",
};

/** Kata-kata judul, dibungkus agar bisa naik satu per satu. `accent` mewarnai kata mulai indeks itu. */
export function Words({ text, accent, accentClass = "text-brick" }: { text: string; accent?: number; accentClass?: string }) {
  return text.split(" ").map((w, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="w" style={{ ["--i" as string]: i }}>
        <span className={accent !== undefined && i >= accent ? accentClass : undefined}>{w}</span>
      </span>
    </Fragment>
  ));
}

// Judul seksi: huruf kemasan, kata demi kata muncul saat digulir.
export default function Title({
  children, as = "h2", size = "lg", className = "", accent, accentClass, id, delay = 0,
}: { children: string; as?: ElementType; size?: keyof typeof sizes; className?: string; accent?: number; accentClass?: string; id?: string; delay?: number }) {
  return (
    <Reveal as={as} id={id} variant="words" delay={delay} className={`display words ${sizes[size]} ${className}`}>
      <Words text={children} accent={accent} accentClass={accentClass} />
    </Reveal>
  );
}
