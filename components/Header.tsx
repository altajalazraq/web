"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { ArrowUpRight, Close, Menu } from "./icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Hide the bar when scrolling down, show it when scrolling up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-4 z-50 px-4 transition-transform duration-500 ${
        hidden && !open ? "-translate-y-28" : "translate-y-0"
      }`}
    >
      <div className="mx-auto max-w-3xl rounded-[1.75rem] bg-white/95 shadow-[0_12px_40px_-12px_rgba(8,51,93,0.25)] backdrop-blur">
        <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-5">
          <Link href="/" aria-label="TAGCO home" className="shrink-0">
            <Image src="/logo.svg" alt="TAGCO General Contracting" width={188} height={78} priority className="-my-3 -ml-3 h-14 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-[0.9375rem] transition-colors ${isActive(item.href) ? "text-navy font-medium" : "text-muted hover:text-ink"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden min-h-11 items-center gap-3 rounded-full bg-navy py-1.5 pr-1.5 pl-5 text-[0.9375rem] font-medium text-white transition-colors hover:bg-navy-deep sm:inline-flex"
            >
              Contact
              <span className="grid size-8 place-items-center rounded-full bg-white text-navy transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full bg-surface text-navy md:hidden"
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line px-5 pt-3 pb-5 md:hidden">
            <ul className="flex flex-col">
              {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-between text-lg ${isActive(item.href) ? "text-navy font-medium" : "text-ink"}`}
                  >
                    {item.label}
                    <ArrowUpRight className="size-4 text-slate" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
