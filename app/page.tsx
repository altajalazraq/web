import Image from "next/image";
import Link from "next/link";
import { Button, Tag } from "@/components/ui";
import ScrubText from "@/components/ScrubText";
import ProjectCard from "@/components/ProjectCard";
import WhyAccordion from "@/components/WhyAccordion";
import CtaBand from "@/components/CtaBand";
import { ArrowUpRight } from "@/components/icons";
import { services, sectors } from "@/lib/services";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      {/* Full-screen hero */}
      <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-navy-deep text-white">
        <Image
          data-hero-image
          src="/banners/home.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/55 to-navy-deep/20" />

        <div className="container-site pt-40 pb-14 sm:pb-20">
          <p data-hero-fade className="inline-flex rounded-full border border-white/25 px-3 py-1 text-[0.8125rem] text-white/80">
            General contracting, Riyadh
          </p>
          <h1 className="mt-6 max-w-5xl text-[2.75rem] leading-[1.02] font-medium tracking-[-0.035em] sm:text-7xl lg:text-[5.75rem]">
            <span className="block overflow-hidden pb-1"><span data-hero-line className="block">Building Riyadh,</span></span>
            <span className="block overflow-hidden pb-1"><span data-hero-line className="block">from groundwork</span></span>
            <span className="block overflow-hidden pb-1"><span data-hero-line className="block text-steel">to handover.</span></span>
          </h1>
          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p data-hero-fade className="max-w-md text-lg leading-relaxed text-white/75">
              Building, fit-out and infrastructure projects for government and private clients across Saudi Arabia.
            </p>
            <div data-hero-fade className="flex flex-wrap gap-3">
              <Button href="/projects" variant="light">View our projects</Button>
              <Button href="/contact" variant="outline" className="border-white/30 text-white hover:border-white">
                Request a quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About intro */}
      <section className="section">
        <div className="container-site">
          <Tag>About us</Tag>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <ScrubText
              as="h2"
              className="heading-lg"
              text="A Riyadh contractor you can hand the whole job to, from the first excavation to the final inspection."
            />
            <Image
              data-reveal
              src="/tagco-build.webp"
              alt="Illustration of a building under construction shaped like the TAGCO monogram, with cranes, site crews and MEP services"
              width={1200}
              height={1200}
              sizes="(min-width: 1024px) 480px, 90vw"
              className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
            />
          </div>
          <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-[1fr_1.4fr]">
            <div data-reveal>
              <p className="text-3xl font-medium tracking-[-0.02em] text-navy">Riyadh, KSA</p>
              <p className="mt-1 text-sm text-muted">Headquartered in Tuwaiq District</p>
            </div>
            <div data-reveal className="space-y-5">
              <p className="body-lg">
                TAGCO delivers building, civil, MEP and fit-out works with in-house engineers and site teams. Every project runs on a clear programme,
                a documented safety plan and regular reporting to the client.
              </p>
              <Button href="/about">About TAGCO</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="section bg-surface">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Tag>Services</Tag>
              <h2 data-reveal className="heading-lg mt-6 max-w-xl">What we build</h2>
            </div>
            <div data-reveal>
              <Button href="/services" variant="outline">All services</Button>
            </div>
          </div>

          <ol className="mt-12 border-t border-steel/50">
            {services.map((s, i) => (
              <li key={s.slug} data-reveal className="border-b border-steel/50">
                <Link
                  href={`/services#${s.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[4rem_1fr_1fr_auto] sm:py-8"
                >
                  <span className="text-sm text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xl font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-navy sm:text-2xl">{s.title}</span>
                  <span className="hidden text-muted sm:block">{s.summary}</span>
                  <span className="grid size-10 place-items-center rounded-full border border-steel/70 text-navy transition-all duration-300 group-hover:rotate-45 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Tag>Projects</Tag>
              <h2 data-reveal className="heading-lg mt-6 max-w-xl">Recent projects</h2>
            </div>
            <div data-reveal>
              <Button href="/projects" variant="outline">All projects</Button>
            </div>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {projects.slice(0, 4).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Why TAGCO */}
      <section className="section bg-surface">
        <div className="container-site">
          <Tag>Why TAGCO</Tag>
          <div className="mt-6 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 data-reveal className="heading-lg">Planned carefully, built properly, handed over on time</h2>
              <div className="mt-10">
                <WhyAccordion />
              </div>
            </div>
            <div data-reveal className="relative min-h-96 overflow-hidden rounded-3xl lg:min-h-[34rem]">
              <Image
                src="/why-tagco.jpg"
                alt="TAGCO engineers and site supervisors walking a building under construction"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-[50%_72%]"
              />
            </div>
          </div>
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
              <li key={s} data-reveal className="rounded-full border border-line px-5 py-3 text-[1.0625rem] text-ink">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
