"use client";

import { useState } from "react";
import { ArrowRight } from "./icons";

const items = [
  {
    title: "One contractor, groundwork to handover",
    text: "Structure, MEP, finishing and handover under one accountable team, so nothing falls between trades.",
  },
  {
    title: "Built to code and inspected",
    text: "Work is checked against the drawings and the Saudi Building Code before it is covered up.",
  },
  {
    title: "Safe sites, every day",
    text: "Written HSE plans, daily toolbox talks and permit-to-work for high-risk tasks, with a zero lost-time target.",
  },
  {
    title: "Clear progress reporting",
    text: "Regular reports with photos, programme and open issues, so clients always know where the job stands.",
  },
];

export default function WhyAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.title} data-reveal>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-expanded={isOpen}
              className={`w-full rounded-2xl border px-5 py-4 text-left transition-colors duration-300 ${
                isOpen ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-steel"
              }`}
            >
              <span className="flex items-center justify-between gap-4">
                <span className="text-[1.0625rem] font-medium">{item.title}</span>
                <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-300 ${isOpen ? "rotate-90 bg-white text-navy" : "bg-surface text-navy"}`}>
                  <ArrowRight className="size-3.5" />
                </span>
              </span>
              <span
                className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <span className="overflow-hidden">
                  <span className="block pt-3 pr-10 leading-relaxed text-white/80">{item.text}</span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
