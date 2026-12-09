import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";
import { ArrowUpRight } from "./icons";
import Wordmark from "./Wordmark";
import { EmailLink } from "./Email";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-navy-deep text-white">
      <div className="container-site pt-16 sm:pt-20">
        <div className="grid overflow-hidden rounded-2xl border border-white/12">
          {/* Quick links row: social profiles when TAGCO has them, otherwise contact shortcuts */}
          <ul className="grid grid-cols-1 border-b border-white/12 sm:grid-cols-2 md:grid-cols-4">
            {(site.social.length
              ? [...site.social, { label: "WhatsApp", href: whatsappLink() }]
              : [
                  { label: "Email us", href: "email" },
                  { label: "Call us", href: site.phoneHref },
                  { label: "WhatsApp", href: whatsappLink() },
                  { label: "Directions", href: site.mapsUrl },
                ]
            ).map((s, i) => (
              <li
                key={s.label}
                className={`border-white/12 ${i > 0 ? "border-t sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i === 2 ? "sm:border-t md:border-t-0 md:border-l" : ""} ${i === 3 ? "sm:border-t md:border-t-0" : ""}`}
              >
                {s.href === "email" ? (
                  <EmailLink className="flex min-h-12 items-center justify-between px-5 py-3 text-[0.9375rem] text-white/85 transition-colors hover:bg-white/5 hover:text-white">
                    {s.label}
                    <ArrowUpRight className="size-4" />
                  </EmailLink>
                ) : (
                  <a
                    href={s.href}
                    {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex min-h-12 items-center justify-between px-5 py-3 text-[0.9375rem] text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {s.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="grid md:grid-cols-2">
            <div className="grid grid-cols-2 gap-8 p-5 sm:p-6">
              <ul className="space-y-3 text-[0.9375rem]">
                {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/70 transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3 text-[0.9375rem]">
                <li><Link href="/privacy" className="text-white/70 hover:text-white">Privacy policy</Link></li>
                <li><Link href="/terms" className="text-white/70 hover:text-white">Terms and conditions</Link></li>
              </ul>
              <div className="col-span-2 grid gap-6 pt-4 text-sm text-white/70 sm:grid-cols-2">
                <div className="space-y-1">
                  <EmailLink className="block hover:text-white" />
                  <a href={site.phoneHref} className="block hover:text-white">{site.phone}</a>
                  <a href={site.phoneAltHref} className="block hover:text-white">{site.phoneAlt}</a>
                </div>
                <address className="not-italic">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </address>
              </div>
            </div>

            <div className="border-t border-white/12 p-5 sm:p-6 md:border-t-0 md:border-l">
              <p className="text-xl font-medium">Planning a project in Riyadh?</p>
              <p className="mt-3 max-w-md leading-relaxed text-white/70">
                Send us your drawings or brief and our team will come back to you with a scope and estimate.
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-[0.9375rem] font-medium text-navy"
              >
                Request a quote
                <span className="grid size-8 place-items-center rounded-full bg-navy text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="container-site select-none pt-12 pb-10 sm:pt-16 sm:pb-14" aria-hidden="true">
        <Wordmark className="w-full text-white/[0.07]" />
      </div>

      <div className="border-t border-white/12">
        <div className="container-site flex flex-col gap-2 py-5 text-[0.8125rem] text-white/55 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}.{" "}
            <a href={site.crVerifyUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">
              CR {site.cr}
            </a>
            .
          </p>
          <p lang="ar">{site.nameAr}</p>
        </div>
      </div>
    </footer>
  );
}
