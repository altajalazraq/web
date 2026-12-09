// Company details used across the site. Values in [brackets] in the
// company profile are still to be confirmed by the client.

export const site = {
  name: "Al Taj Al Azraq General Contracting Co.",
  shortName: "TAGCO",
  nameAr: "شركة التاج الازرق للمقاولات العامة", // as on the CR certificate
  url: "https://www.altajazraq.com",
  description:
    "TAGCO is a Riyadh-based general contractor delivering building, fit-out and infrastructure projects for government and private clients across Saudi Arabia.",
  phone: "+966 50 307 8678",
  phoneHref: "tel:+966503078678",
  phoneAlt: "+966 56 366 6632",
  phoneAltHref: "tel:+966563666632",
  whatsapp: "966503078678", // international format, digits only
  address: {
    line1: "RKWE6538, Fatima Bint Muhammad Altabari",
    line2: "Tuwaiq District, Riyadh 14928",
    country: "Kingdom of Saudi Arabia",
  },
  // Office pin: RKWE6538, 6538 Fatima Bint Muhammad Al Tabari, 3466, Tuwaiq, Riyadh 14928
  mapsUrl: "https://maps.app.goo.gl/KJhng9BK7bbssXJT8",
  mapEmbed: "https://www.google.com/maps?q=24.5589015,46.548637&z=16&output=embed",
  cr: "7027407936",
  // Official CR record on the Saudi Business Center, from the QR on the CR certificate
  crVerifyUrl: "https://qr.saudibusiness.gov.sa/viewcr?nCrNumber=vKkfB00JP2WJwz7Ag1omuQ==",
  hours: "Sunday to Thursday, 8:00 to 17:00",
  // Social profiles are hidden until TAGCO has them. Add { label, href } entries
  // here and they appear in the footer.
  social: [] as { label: string; href: string }[],
};

// Email is kept in two parts so the full address never appears in the site's
// HTML or scripts. Use <EmailLink>/<EmailText> on the site, emailAddress() elsewhere.
export const emailParts = { user: "info", domain: "altajazraq.com" };
export function emailAddress() {
  return `${emailParts.user}@${emailParts.domain}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
];

export function whatsappLink(message?: string) {
  const text = message ?? "Hello TAGCO, I would like to discuss a project.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
