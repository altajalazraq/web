import Image from "next/image";
import { whatsappLink } from "@/lib/site";
import { Button } from "./ui";

export default function CtaBand({
  title = "Have a project in mind?",
  text = "Send us your drawings or a short brief. We'll review the scope and come back with next steps.",
  illustration = false,
}: {
  title?: string;
  text?: string;
  /** Show the TAGCO building illustration, faded, behind the content */
  illustration?: boolean;
}) {
  return (
    <section className="section">
      <div className="container-site">
        <div data-reveal className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-white sm:px-14 sm:py-20">
          {illustration ? (
            <Image
              src="/tagco-build.webp"
              alt=""
              width={1200}
              height={1200}
              sizes="(min-width: 1024px) 460px, 320px"
              className="pointer-events-none absolute -right-16 -bottom-16 w-80 opacity-20 sm:w-[26rem] lg:right-4 lg:-bottom-10 lg:w-[30rem] lg:opacity-30"
            />
          ) : (
            <svg viewBox="0 0 400 300" className="pointer-events-none absolute -right-10 -bottom-10 w-[28rem] text-white/[0.07]" aria-hidden="true">
              <path d="M40 280V120l60-40v200M100 280V60h90v220M190 280V140l70-30v170M260 280V90h100v190M20 280h360" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          )}
          <div className="relative max-w-2xl">
            <h2 className="heading-lg">{title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact" variant="light">Request a quote</Button>
              <Button href={whatsappLink()} variant="outline" external className="border-white/30 text-white hover:border-white">
                WhatsApp us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
