import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tag } from "@/components/ui";
import ProjectCard from "@/components/ProjectCard";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import { getProject, projectImage, projects } from "@/lib/projects";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary[0],
    openGraph: { images: [projectImage(project.slug)] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const facts = [
    { label: "Client", value: project.client },
    { label: "Location", value: project.location },
    { label: "Sector", value: project.sector },
    { label: "Status", value: project.status },
    { label: "Our role", value: project.role },
    { label: "Completed", value: project.completed },
    { label: "Built-up area", value: project.area },
    { label: "Duration", value: project.duration },
  ];
  const projectServices = services.filter((s) => project.services.includes(s.slug));
  const gallery = Array.from({ length: project.images }, (_, i) => projectImage(project.slug, i + 1));
  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <section className="pt-36 sm:pt-44">
        <div className="container-site">
          <nav aria-label="Breadcrumb" data-reveal className="flex gap-2 text-sm text-muted">
            <Link href="/projects" className="hover:text-navy">Projects</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{project.title}</span>
          </nav>
          <h1 data-reveal className="heading-xl mt-6 max-w-4xl">{project.title}</h1>
          <p data-reveal className="body-lg mt-4">
            {project.sector}, {project.location}, {project.year}
          </p>
        </div>
        <div className="container-site mt-12">
          <div data-reveal className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-surface sm:aspect-[16/8]">
            <Image src={projectImage(project.slug)} alt={project.title} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 self-start">
            {facts.map((f) => (
              <div key={f.label} data-reveal className="border-t border-line pt-3">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <Tag>About the project</Tag>
            {project.summary.map((para) => (
              <p key={para.slice(0, 24)} data-reveal className="mt-6 text-lg leading-relaxed text-ink">
                {para}
              </p>
            ))}
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Works carried out">
              {project.tags.map((t) => (
                <li key={t} data-reveal className="rounded-full border border-line px-4 py-2 text-sm text-ink">{t}</li>
              ))}
            </ul>
            <p data-reveal className="mt-8 text-sm text-muted">
              Services:{" "}
              {projectServices.map((s, i) => (
                <span key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-navy underline underline-offset-4">{s.title}</Link>
                  {i < projectServices.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {gallery.length > 1 && (
        <section className="pb-20 sm:pb-28">
          <div className="container-site">
            <h2 data-reveal className="heading-md">Gallery</h2>
            <div className="mt-8">
              <Gallery images={gallery} title={project.title} />
            </div>
          </div>
        </section>
      )}

      <section className="section bg-surface">
        <div className="container-site">
          <div className="flex items-end justify-between gap-6">
            <h2 data-reveal className="heading-md">More projects</h2>
            <Link href="/projects" data-reveal className="text-navy underline underline-offset-4">All projects</Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {more.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Planning something similar?" />
    </>
  );
}
