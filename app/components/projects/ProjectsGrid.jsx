"use client";

import { useState } from "react";
import Image from "next/image";

const filters = ["All", "Full-Stack", "Frontend"];

const ProjectsGrid = ({ projects }) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.type === activeFilter);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === "All"
              ? projects.length
              : projects.filter((p) => p.type === filter).length;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition duration-200 ${
                isActive
                  ? "bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20"
                  : "border border-white/10 bg-[#111827] text-slate-300 hover:border-cyan-400/40 hover:text-white"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-xs ${
                  isActive
                    ? "bg-slate-950/15 text-slate-950"
                    : "bg-white/5 text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {visibleProjects.map((item) => (
          <article
            key={item.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111827]/90 shadow-xl transition duration-300 hover:border-cyan-400/40"
          >
            <div className="relative h-60 w-full overflow-hidden border-b border-white/10 bg-[#090d16]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-5 p-6">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                    {item.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      item.type === "Full-Stack"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                        : "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-300">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                {item.highlights && (
                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-300">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#090d16] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ProjectsGrid;
