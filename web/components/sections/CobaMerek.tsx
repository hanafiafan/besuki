"use client";

import { useState } from "react";
import PackMockup, { labelTones, packs, type LabelTone, type Pack } from "@/components/ui/PackMockup";
import PillButton from "@/components/ui/PillButton";
import Title from "@/components/ui/Title";
import { productList } from "@/lib/data";

const products = productList.map((p) => p.name);

function Choice<T extends string>({ legend, name, options, value, onChange, swatch }: { legend: string; name: string; options: readonly T[]; value: T; onChange: (v: T) => void; swatch?: (v: T) => string }) {
  return (
    <fieldset>
      <legend className="mb-2.5 font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span className="flex min-h-11 items-center gap-2.5 border-2 border-white/60 px-4 font-bold transition-colors duration-200 hover:border-white peer-checked:border-amber peer-checked:bg-amber peer-checked:text-navy-deep peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-white">
              {swatch && <span aria-hidden="true" className={`size-5 border border-navy-deep/40 ${swatch(o)}`} />}
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Calon mitra mengetik nama mereknya dan langsung melihatnya di kemasan. Pilihannya terbawa ke formulir penawaran.
export default function CobaMerek() {
  const [brand, setBrand] = useState("");
  const [pack, setPack] = useState<Pack>("Pouch");
  const [product, setProduct] = useState(products[0]);
  const [tone, setTone] = useState<LabelTone>("Kuning");
  const query = new URLSearchParams({ ...(brand.trim() && { merek: brand.trim() }), produk: product, kemasan: pack });

  return (
    <section className="bg-cobalt text-white lg:grid lg:grid-cols-2">
      <div className={`grid place-items-center overflow-hidden transition-colors duration-500 ${pack === "Toples" ? "bg-white" : "bg-[#ececeb]"}`}>
        <PackMockup brand={brand} product={product} pack={pack} tone={tone} blend className="w-full max-w-[60rem]" />
      </div>
      <div className="flex flex-col justify-center gap-6 px-5 py-14 sm:px-8 lg:max-w-[46rem] lg:pb-10 lg:pt-28 lg:px-14 xl:px-20">
        <Title size="xl" className="max-w-[18ch]">Coba merek Anda di kemasan</Title>
        <div>
          <label htmlFor="coba-merek" className="mb-2.5 block font-bold">Nama merek</label>
          <input id="coba-merek" value={brand} onChange={(e) => setBrand(e.target.value)} maxLength={24} autoComplete="off" placeholder="Ketik di sini" className="display w-full border-b-4 border-amber bg-transparent pb-2 text-4xl text-white outline-none placeholder:text-white/65 focus-visible:outline-none focus:border-white md:text-5xl" />
        </div>
        <Choice legend="Kemasan" name="coba-kemasan" options={packs} value={pack} onChange={setPack} />
        <Choice legend="Isi" name="coba-isi" options={products} value={product} onChange={setProduct} />
        <Choice legend="Warna label" name="coba-warna" options={Object.keys(labelTones) as LabelTone[]} value={tone} onChange={setTone} swatch={(t) => labelTones[t]} />
        <div>
          <PillButton href={`/maklon/penawaran?${query}`} variant="amber">Minta penawaran</PillButton>
          <p className="mt-4 max-w-[44ch] text-sm text-white/85">Ini gambaran saja. Desain label yang sebenarnya dibahas bersama tim kami.</p>
        </div>
      </div>
    </section>
  );
}
