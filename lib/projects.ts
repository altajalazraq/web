// Sample projects so the layout can be reviewed. Every entry is marked
// `sample: true` and must be replaced with real TAGCO projects (and later
// moved to Sanity) before launch.

export type Project = {
  slug: string;
  title: string;
  client: string;
  location: string;
  sector: string;
  year: string;
  status: "Completed" | "Ongoing";
  role: string;
  area: string;
  duration: string;
  scope: string[];
  summary: string;
  highlight: string;
  sample: boolean;
};

export const projects: Project[] = [
  {
    slug: "office-building-riyadh",
    title: "Office Building",
    client: "Private client",
    location: "Riyadh",
    sector: "Commercial",
    year: "2025",
    status: "Completed",
    role: "Main contractor",
    area: "[0,000 m²]",
    duration: "[00 months]",
    scope: ["Structure", "MEP", "Facade", "Fit-out"],
    summary:
      "[Two to three sentences: what the client needed, what TAGCO built, and how it was delivered.]",
    highlight: "[One-line result, such as handed over on schedule]",
    sample: true,
  },
  {
    slug: "residential-villas",
    title: "Residential Villas",
    client: "Private client",
    location: "Riyadh",
    sector: "Residential",
    year: "2025",
    status: "Completed",
    role: "Main contractor",
    area: "[0,000 m²]",
    duration: "[00 months]",
    scope: ["Structure", "MEP", "Finishing"],
    summary:
      "[Two to three sentences: what the client needed, what TAGCO built, and how it was delivered.]",
    highlight: "[One-line result]",
    sample: true,
  },
  {
    slug: "school-rehabilitation",
    title: "School Rehabilitation",
    client: "[Government client]",
    location: "Riyadh",
    sector: "Government",
    year: "2024",
    status: "Completed",
    role: "Main contractor",
    area: "[0,000 m²]",
    duration: "[00 months]",
    scope: ["Renovation", "MEP upgrade", "Finishing"],
    summary:
      "[Two to three sentences: what the client needed, what TAGCO built, and how it was delivered.]",
    highlight: "[One-line result]",
    sample: true,
  },
  {
    slug: "warehouse-logistics",
    title: "Warehouse and Logistics Facility",
    client: "Private client",
    location: "Riyadh",
    sector: "Industrial",
    year: "2026",
    status: "Ongoing",
    role: "Main contractor",
    area: "[0,000 m²]",
    duration: "[00 months]",
    scope: ["Earthworks", "Steel structure", "Industrial flooring", "MEP"],
    summary:
      "[Two to three sentences: what the client needed, what TAGCO is building, and the programme.]",
    highlight: "[One-line status]",
    sample: true,
  },
  {
    slug: "retail-fit-out",
    title: "Retail Showroom Fit-out",
    client: "Private client",
    location: "Riyadh",
    sector: "Commercial",
    year: "2024",
    status: "Completed",
    role: "Fit-out contractor",
    area: "[000 m²]",
    duration: "[0 months]",
    scope: ["Fit-out", "Joinery", "Lighting"],
    summary:
      "[Two to three sentences: what the client needed, what TAGCO built, and how it was delivered.]",
    highlight: "[One-line result]",
    sample: true,
  },
  {
    slug: "site-infrastructure",
    title: "Site Infrastructure Works",
    client: "[Client]",
    location: "Riyadh",
    sector: "Infrastructure",
    year: "2026",
    status: "Ongoing",
    role: "Main contractor",
    area: "[00,000 m²]",
    duration: "[00 months]",
    scope: ["Earthworks", "Roads", "Drainage", "Utilities"],
    summary:
      "[Two to three sentences: what the client needed, what TAGCO is building, and the programme.]",
    highlight: "[One-line status]",
    sample: true,
  },
];

export const projectSectors = Array.from(new Set(projects.map((p) => p.sector)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
