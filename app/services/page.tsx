import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Tag, PhotoPlaceholder } from "@/components/ui";
import CtaBand from "@/components/CtaBand";
import { services, sectors } from "@/lib/services";
import { projectsForService } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Services",
  description: "Building construction, civil and infrastructure, MEP, fit-out, renovation and design-and-build services in Riyadh.",
};

const steps = [
  { title: "Brief and site visit", text: "We review drawings, visit the site and agree the scope with you." },
  { title: "Estimate and planning", text: "A priced scope, programme and method statement, with risks flagged early." },
  { title: "Construction", text: "Site works under a written HSE plan, with inspections at every stage." },
  { title: "Handover and support", text: "Snagging, testing, as-built documents and support after handover." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="/banners/services.jpg"
        tag="Services"
        title="Everything a project needs, under one contract"
        intro="Six service lines delivered by our own engineers and site teams, from the first excavation to the final finish."
      />

      <section className="section">
        <div className="container-site space-y-20 sm:space-y-28">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div data-reveal className={`relative overflow-hidden rounded-3xl ${i % 2 ? "lg:order-2" : ""}`}>
                {s.image ? (
                  <div className="relative aspect-[4/3]">
                    <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                ) : (
                  <PhotoPlaceholder label={`${s.title} photo`} className="aspect-[4/3]" />
                )}
              </div>
              <div>
                <p data-reveal className="text-sm text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <h2 data-reveal className="heading-md mt-3">{s.title}</h2>
                <p data-reveal className="body-lg mt-4">{s.summary}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.scope.map((item) => (
                    <li key={item} data-reveal className="flex items-start gap-3 border-t border-line pt-3 text-ink">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-navy" />
                      {item}
                    </li>
                  ))}
                </ul>
                {projectsForService(s.slug).length > 0 && (
                  <p data-reveal className="mt-8 text-sm text-muted">
                    Projects:{" "}
                    {projectsForService(s.slug).map((p, j, arr) => (
                      <span key={p.slug}>
                        <Link href={`/projects/${p.slug}`} className="text-navy underline underline-offset-4">{p.title}</Link>
                        {j < arr.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section bg-surface">
        <div className="container-site">
          <Tag>How we work</Tag>
          <h2 data-reveal className="heading-lg mt-6 max-w-2xl">How a project runs</h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} data-reveal className="rounded-3xl bg-white p-7">
                <span className="grid size-10 place-items-center rounded-full bg-navy text-sm font-medium text-white">{i + 1}</span>
                <p className="mt-8 text-xl font-medium text-ink">{step.title}</p>
                <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sectors */}
      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Tag>Sectors</Tag>
            <h2 data-reveal className="heading-md mt-6">Who we build for</h2>
          </div>
          <ul className="flex flex-wrap content-start gap-3">
            {sectors.map((s) => (
              <li key={s} data-reveal className="rounded-full border border-line px-5 py-3 text-[1.0625rem] text-ink">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Tell us about the project and we'll advise on the right scope." />
    </>
  );
}
