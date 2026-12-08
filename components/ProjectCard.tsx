import Link from "next/link";
import type { Project } from "@/lib/projects";
import { PhotoPlaceholder } from "./ui";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} data-reveal className="group block">
      <div className="relative overflow-hidden rounded-2xl">
        <PhotoPlaceholder className="aspect-[4/3] transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs text-navy">{project.status}</span>
        {project.sample && (
          <span className="absolute top-4 right-4 rounded-full bg-navy px-3 py-1 text-xs text-white">Sample</span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-navy">{project.title}</h3>
        <p className="shrink-0 text-sm text-muted">
          {project.sector} <span className="px-1 text-line">|</span> {project.year}
        </p>
      </div>
    </Link>
  );
}
