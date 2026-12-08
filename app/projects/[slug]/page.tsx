import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoPlaceholder, Tag } from "@/components/ui";
import ProjectCard from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { getProject, projects } from "@/lib/projects";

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
    description: `${project.title}, a ${project.sector.toLowerCase()} project in ${project.location} by TAGCO.`,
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
    { label: "Year", value: project.year },
    { label: "Built-up area", value: project.area },
    { label: "Duration", value: project.duration },
  ];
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
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h1 data-reveal className="heading-xl max-w-3xl">{project.title}</h1>
            {project.sample && (
              <span data-reveal className="rounded-full bg-navy px-3 py-1 text-xs text-white">Sample project</span>
            )}
          </div>
          <p data-reveal className="body-lg mt-4">{project.sector}, {project.location}</p>
        </div>
        <div className="container-site mt-12">
          <div data-reveal className="overflow-hidden rounded-3xl">
            <PhotoPlaceholder label="Main project photo" className="aspect-[16/10] sm:aspect-[16/8]" />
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
            <p data-reveal className="mt-6 text-xl leading-relaxed text-ink">{project.summary}</p>
            <p data-reveal className="mt-6 text-lg text-navy">{project.highlight}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <li key={s} data-reveal className="rounded-full border border-line px-4 py-2 text-sm text-ink">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-site">
          <h2 data-reveal className="heading-md">Gallery</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} data-reveal className="overflow-hidden rounded-2xl">
                <PhotoPlaceholder label="Photo" className="aspect-[4/3]" />
              </div>
            ))}
          </div>
        </div>
      </section>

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
