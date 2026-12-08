// Company details used across the site. Values in [brackets] in the
// company profile are still to be confirmed by the client.

export const site = {
  name: "Al Taj Al Azraq General Contracting Co.",
  shortName: "TAGCO",
  nameAr: "شركة التاج الأزرق للمقاولات العامة",
  url: "https://www.altajazraq.com",
  description:
    "TAGCO is a Riyadh-based general contractor delivering building, fit-out and infrastructure projects for government and private clients across Saudi Arabia.",
  email: "info@altajazraq.com",
  // TODO: replace with the real numbers before launch.
  phone: "+966 88 888 8888",
  phoneHref: "tel:+966888888888",
  whatsapp: "966888888888", // international format, digits only
  address: {
    line1: "RKWE6538, Fatima Bint Muhammad Altabari",
    line2: "Tuwaiq District, Riyadh 14928",
    country: "Kingdom of Saudi Arabia",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Tuwaiq+District+Riyadh+14928",
  cr: "7027407936",
  hours: "Sunday to Thursday, 8:00 to 17:00",
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "X", href: "#" },
  ],
};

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
