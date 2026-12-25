import { useId } from "react";

// Stempel bundar seperti segel di tutup kemasan. Teksnya berputar pelan.
export default function Seal({ text = "Dapur Besuki · Ampel · Boyolali · ", className = "" }: { text?: string; className?: string }) {
  const id = useId();
  return (
    <span aria-hidden="true" className={`grid place-items-center ${className}`}>
      <svg viewBox="0 0 120 120" className="spin-slow col-start-1 row-start-1 size-full">
        <defs><path id={id} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <circle cx="60" cy="60" r="58" fill="currentColor" />
        <text className="fill-white text-[9px] font-extrabold uppercase tracking-[0.14em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="relative z-10 col-start-1 row-start-1 size-[34%] text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14c0-4 3.6-7 8-7s8 3 8 7H4Z" /><path d="M3 17h18" /><path d="M12 7V4" />
      </svg>
    </span>
  );
}
