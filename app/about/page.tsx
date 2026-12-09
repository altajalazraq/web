import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Tag } from "@/components/ui";
import ScrubText from "@/components/ScrubText";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description: "TAGCO is a Riyadh general contractor delivering building, fit-out and infrastructure projects across Saudi Arabia.",
};

const values = [
  { title: "Safety first", text: "No task starts until it can be done safely, and every worker can stop unsafe work." },
  { title: "Do what we said", text: "Programme, budget and scope commitments are kept, and changes are agreed in writing." },
  { title: "Quality you can inspect", text: "Work is checked against the drawings and the Saudi Building Code before it is covered up." },
  { title: "Clear communication", text: "Clients get regular progress reports with photos, so there are no surprises." },
  { title: "Building local capability", text: "Hiring and training Saudi engineers and technicians, in line with Vision 2030." },
];

// Status shown until the client supplies certificate details.
const compliance = [
  { title: "Contractor classification", body: "Ministry of Municipalities and Housing, via Balady", status: "Details to be confirmed" },
  { title: "Saudi Contractors Authority", body: "Membership for government tenders", status: "Details to be confirmed" },
  { title: "ISO 9001", body: "Quality management", status: "Details to be confirmed" },
  { title: "ISO 45001", body: "Occupational health and safety", status: "Details to be confirmed" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/banners/about.jpg"
        tag="About us"
        title="A Riyadh contractor built on doing what we said"
        intro="Al Taj Al Azraq General Contracting Co. (TAGCO) delivers building, fit-out and infrastructure projects for government, commercial and residential clients across the Kingdom."
      />

      {/* Story */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div data-reveal className="overflow-hidden rounded-3xl">
            <Image
              src="/team.jpg"
              alt="TAGCO site team reviewing drawings together"
              width={1400}
              height={1443}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-full max-h-[36rem] w-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <Tag>Our story</Tag>
            <h2 data-reveal className="heading-md">One accountable team from the first excavation to the final inspection</h2>
            <p data-reveal className="body-lg">
              TAGCO covers the full build, from civil and structural works to MEP, finishing and handover, with in-house engineers and site teams based in Riyadh.
            </p>
            <p data-reveal className="body-lg">
              We work with clients who need a project handed over on time, to specification and safely, and we back every claim with a named project or a number.
            </p>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="section bg-surface">
        <div className="container-site">
          <ScrubText as="h2" className="heading-lg max-w-4xl" text="To be the Riyadh contractor clients choose again for their next project." />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div data-reveal className="rounded-3xl bg-white p-8 sm:p-10">
              <p className="text-sm text-muted">Vision</p>
              <p className="mt-4 text-xl leading-relaxed text-ink">To be the Riyadh contractor clients choose again for their next project.</p>
            </div>
            <div data-reveal className="rounded-3xl bg-white p-8 sm:p-10">
              <p className="text-sm text-muted">Mission</p>
              <p className="mt-4 text-xl leading-relaxed text-ink">
                To deliver building, fit-out and infrastructure projects safely, to specification and on schedule, with clear reporting from the first estimate to final handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-site">
          <Tag>Values</Tag>
          <h2 data-reveal className="heading-lg mt-6 max-w-2xl">How we work on every site</h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} data-reveal className="bg-white p-8">
                <p className="text-xl font-medium text-navy">{v.title}</p>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HSE and compliance */}
      <section className="section bg-navy-deep text-white">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Tag tone="dark">Safety and quality</Tag>
            <h2 data-reveal className="heading-lg mt-6">Safe sites and documented quality</h2>
            <p data-reveal className="mt-6 text-lg leading-relaxed text-white/70">
              Every TAGCO site runs under a written HSE plan, daily toolbox talks and permit-to-work for high-risk tasks. Our target is zero lost-time incidents,
              and any worker can stop work they believe is unsafe.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {compliance.map((c) => (
              <li key={c.title} data-reveal className="rounded-2xl border border-white/12 p-6">
                <p className="text-lg font-medium">{c.title}</p>
                <p className="mt-1 text-sm text-white/60">{c.body}</p>
                <p className="mt-6 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">{c.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Work with us" text="For projects, partnerships or subcontracting, get in touch with our team." illustration />
    </>
  );
}
