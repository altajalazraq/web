import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import { Mail, Phone, Pin, WhatsApp } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a quote or talk to TAGCO about your project in Riyadh.",
};

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { icon: WhatsApp, label: "WhatsApp", value: "Message us on WhatsApp", href: whatsappLink(), external: true },
    { icon: Pin, label: "Office", value: `${site.address.line1}, ${site.address.line2}`, href: site.mapsUrl, external: true },
  ];

  return (
    <>
      <PageHero
        image="/banners/contact.jpg"
        tag="Contact"
        title="Tell us about your project"
        intro="Share the location, scope and timeline. We usually reply within one working day."
      />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div data-reveal>
            <ContactForm />
          </div>

          <aside className="space-y-4">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                data-reveal
                className="flex items-start gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-navy"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-surface text-navy">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="mt-0.5 block font-medium break-words text-ink">{value}</span>
                </span>
              </a>
            ))}
            <p data-reveal className="px-1 pt-2 text-sm text-muted">Office hours: {site.hours}</p>
          </aside>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-site">
          <div data-reveal className="overflow-hidden rounded-3xl border border-line">
            <iframe
              title="TAGCO office location on Google Maps"
              src="https://www.google.com/maps?q=Tuwaiq+District,+Riyadh+14928&output=embed"
              className="h-[24rem] w-full grayscale-[60%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
