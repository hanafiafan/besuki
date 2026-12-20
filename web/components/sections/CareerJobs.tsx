"use client";

import { useState } from "react";
import { jobs, site } from "@/lib/data";

export default function CareerJobs() {
  const depts = ["Semua", ...Array.from(new Set(jobs.map((j) => j.dept)))];
  const [active, setActive] = useState("Semua");

  if (jobs.length === 0) {
    return (
      <div className="rounded-[2rem] border border-navy/15 bg-white p-8 md:p-10">
        <span className="inline-block rounded-full bg-amber px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-navy-deep">
          Status Rekrutmen
        </span>
        <h3 className="display mt-4 text-3xl text-navy md:text-4xl">Belum ada lowongan aktif saat ini</h3>
        <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-muted md:text-lg">
          Saat ini {site.name} belum membuka posisi rekrutmen khusus. Namun kami selalu terbuka menerima profil talenta maupun pengajuan program magang/PKL melalui formulir di bawah atau melalui email resmi{" "}
          <a href={`mailto:${site.email}`} className="font-bold text-cobalt underline underline-offset-4 hover:text-brick">
            {site.email}
          </a>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#lamaran" className="rounded-full bg-cobalt px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-navy">
            Kirim profil talenta &rarr;
          </a>
          <a href="#magang" className="rounded-full bg-mist px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-navy transition-colors hover:bg-amber">
            Lihat program magang
          </a>
        </div>
      </div>
    );
  }

  const filtered = active === "Semua" ? jobs : jobs.filter((j) => j.dept === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter departemen lowongan">
        {depts.map((dept) => {
          const on = active === dept;
          return (
            <button
              key={dept}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(dept)}
              className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition-all ${
                on ? "bg-cobalt text-white shadow-md" : "bg-white text-ink hover:bg-amber hover:text-navy-deep"
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((job) => (
          <article key={job.id} className="flex flex-col justify-between rounded-[1.75rem] border border-mist bg-white p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="display text-2xl text-navy">{job.title}</h3>
                <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">{job.type}</span>
              </div>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-cobalt">
                {job.dept} &bull; {job.loc}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{job.summary}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-mist pt-4">
              <span className="text-xs font-semibold text-muted">Penempatan: {job.loc}</span>
              <a href="#lamaran" className="rounded-full bg-navy px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-cobalt">
                Lamar posisi &rarr;
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
