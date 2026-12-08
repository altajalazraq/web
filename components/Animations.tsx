"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Site-wide scroll animations, re-run on every route change.
 *  [data-reveal]        fades and rises into view
 *  [data-scrub-word]    words darken one by one as the section scrolls past
 *  [data-parallax]      image drifts slightly against the scroll
 *  [data-hero-line]     hero headline lines rise in on load
 */
export default function Animations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance
        const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
        if (heroLines.length) {
          gsap.from(heroLines, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.09, delay: 0.15 });
          gsap.from("[data-hero-fade]", { opacity: 0, y: 20, duration: 0.9, ease: "power3.out", delay: 0.6, stagger: 0.1 });
          gsap.fromTo("[data-hero-image]", { scale: 1.15 }, { scale: 1, duration: 2.2, ease: "power2.out" });
        }

        // Fade-up reveals, batched so items in the same row stagger together
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(els, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }),
        });

        // Word-by-word colour reveal on large statements
        gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((block) => {
          const words = block.querySelectorAll("[data-scrub-word]");
          gsap.fromTo(
            words,
            { color: "#c3cad5" },
            {
              color: "#08335d",
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: block, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        });

        // Gentle parallax on wide images
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -8 },
            { yPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-reveal]", { opacity: 1 });
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
