"use client";

import { useState } from "react";
import gsap from "gsap";
import type { Project } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects, sectors }: { projects: Project[]; sectors: string[] }) {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.sector === filter);

  const choose = (value: string) => {
    setFilter(value);
    // Cards rendered after a filter change are shown with a quick fade.
    requestAnimationFrame(() => {
      gsap.fromTo("[data-grid] [data-reveal]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" });
    });
  };

  return (
    <>
      <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
        {["All", ...sectors].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => choose(s)}
            aria-pressed={filter === s}
            className={`min-h-11 rounded-full border px-5 text-[0.9375rem] transition-colors ${
              filter === s ? "border-navy bg-navy text-white" : "border-line text-ink hover:border-steel"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      <div data-grid className="mt-6 grid gap-x-6 gap-y-12 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
