"use client";

import { useState } from "react";
import { jobs } from "@/lib/data";

export default function CareerJobs() {
  const depts = ["Semua", ...Array.from(new Set(jobs.map((j) => j.dept)))];
  const [active, setActive] = useState("Semua");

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
