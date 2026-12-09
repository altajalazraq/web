import Image from "next/image";
import Link from "next/link";
import { projectImage, type Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} data-reveal className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
        <Image
          src={projectImage(project.slug)}
          alt={project.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs text-navy">{project.status}</span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-navy">{project.title}</h3>
        <p className="shrink-0 text-sm text-muted">
          {project.sector} <span className="px-1 text-line">|</span> {project.year}
        </p>
      </div>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.tags.slice(0, 3).map((t) => (
          <li key={t} className="rounded-full bg-surface px-2.5 py-1 text-xs text-muted">{t}</li>
        ))}
      </ul>
    </Link>
  );
}
