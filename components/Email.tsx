"use client";

// The email address is never written into the page HTML: it is put together
// in the browser after the page loads, so address-scraping bots that read the
// raw HTML don't find it. Visitors see and click it as normal.

import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { emailParts } from "@/lib/site";

function useAddress() {
  const [address, setAddress] = useState<string | null>(null);
  useEffect(() => {
    setAddress([emailParts.user, emailParts.domain].join("@"));
  }, []);
  return address;
}

// Readable fallback shown before JavaScript runs (and to bots).
const fallback = `${emailParts.user} [at] ${emailParts.domain.replace(/\./g, " [dot] ")}`;

/** The address as text. */
export function EmailText() {
  const address = useAddress();
  return <>{address ?? fallback}</>;
}

/** A mailto link. Shows the address unless children are given. */
export function EmailLink({
  children,
  ...rest
}: { children?: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const address = useAddress();
  return (
    <a href={address ? `mailto:${address}` : "/contact"} {...rest}>
      {children ?? address ?? fallback}
    </a>
  );
}
