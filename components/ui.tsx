import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./icons";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "light" | "outline";
  external?: boolean;
  className?: string;
};

const variants = {
  primary: "bg-navy text-white hover:bg-navy-deep",
  light: "bg-white text-navy hover:bg-surface",
  outline: "border border-navy/20 text-navy hover:border-navy",
};

const circle = {
  primary: "bg-white text-navy",
  light: "bg-navy text-white",
  outline: "bg-navy text-white",
};

/** Pill button with a round arrow badge, as in the reference template. */
export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const classes = `group inline-flex min-h-11 items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-[0.9375rem] font-medium transition-colors ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className={`grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${circle[variant]}`}>
        <ArrowUpRight className="size-3.5" />
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/** Small pill label that sits above section headings. */
export function Tag({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  const styles =
    tone === "dark"
      ? "border-white/25 text-white/80"
      : "border-line bg-white text-muted";
  return (
    <span data-reveal className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.8125rem] ${styles}`}>
      {children}
    </span>
  );
}

/** Neutral stand-in until real project photos are supplied. */
export function PhotoPlaceholder({ label = "Photo coming soon", className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-[#e9edf2] ${className}`}>
      <svg viewBox="17 19 49 40" className="absolute size-24 opacity-[0.12]" aria-hidden="true">
        <path d="M40.3 19c-6.6 0-12 5.3-11.9 11.9V59h8V30.9c0-2.1 1.7-3.8 3.9-3.8h6.2v-8L40.3 19Z" fill="#08335D" />
        <path d="M54.1 19h-5.1v7.9h4.2c2.6 0 4.7 2.1 4.7 4.7v.4h7.9v-1.3C65.8 24.3 60.6 19 54.1 19Z" fill="#08335D" />
        <path d="M17 26.9h9.6c.9-3.2 2.9-6 5.7-7.9H17v7.9Z" fill="#08335D" />
        <path d="M46.4 34.5v8h11.3v3.7c0 2.6-2.1 4.7-4.7 4.7H38.9V59H54c6.5 0 11.8-5.3 11.8-11.8V34.5H46.4Z" fill="#08335D" />
      </svg>
      <span className="relative text-sm text-muted">{label}</span>
    </div>
  );
}

/** Page header used on inner pages: a full-width banner photo with the title over it. */
export function PageHero({
  tag,
  title,
  intro,
  image = "/banners/general.jpg",
}: {
  tag: string;
  title: string;
  intro?: string;
  image?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-navy-deep text-white sm:min-h-[70svh]">
      <div className="absolute inset-x-0 -top-[10%] -bottom-[10%] -z-20">
        <Image data-parallax src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/45 to-navy-deep/10" />
      <div className="container-site pt-36 pb-14 sm:pb-20">
        <Tag tone="dark">{tag}</Tag>
        <h1 data-reveal className="heading-xl mt-6 max-w-4xl">
          {title}
        </h1>
        {intro && (
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
