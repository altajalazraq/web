export type Service = {
  slug: string;
  title: string;
  summary: string;
  scope: string[];
  image?: string; // a project photo that shows this service
};

export const services: Service[] = [
  {
    slug: "building-construction",
    image: "/projects/awatad-commercial-building/1.jpg",
    title: "Building construction",
    summary:
      "Structures built to the Saudi Building Code, from foundations to the finished envelope.",
    scope: [
      "Substructure and foundations",
      "Reinforced concrete and steel frames",
      "Masonry and blockwork",
      "Building envelope and roofing",
    ],
  },
  {
    slug: "civil-infrastructure",
    image: "/projects/king-khalid-airport-crew-parking/1.jpg",
    title: "Civil and infrastructure works",
    summary:
      "Site development and the networks that serve it, delivered safely and to programme.",
    scope: [
      "Earthworks and site levelling",
      "Roads, paving and hardscape",
      "Stormwater and drainage",
      "Water and power networks",
    ],
  },
  {
    slug: "mep",
    image: "/services/mep.jpg",
    title: "MEP works",
    summary:
      "Mechanical, electrical and plumbing systems installed, tested and commissioned.",
    scope: [
      "Electrical and low current",
      "HVAC supply and installation",
      "Plumbing and drainage",
      "Fire protection, testing and commissioning",
    ],
  },
  {
    slug: "fit-out",
    image: "/projects/el-seif-medical-equipment/1.jpg",
    title: "Fit-out and finishing",
    summary:
      "Interiors for offices, retail, villas and hospitality, finished to specification.",
    scope: [
      "Partitions, ceilings and flooring",
      "Joinery and custom millwork",
      "Wall finishes and cladding",
      "Turnkey office and retail fit-out",
    ],
  },
  {
    slug: "renovation-maintenance",
    image: "/projects/aramco-khurais-plant/8.jpg",
    title: "Renovation, maintenance and demolition",
    summary:
      "Upgrades and rehabilitation for existing buildings, plus controlled demolition.",
    scope: [
      "Rehabilitation and upgrades",
      "Planned maintenance contracts",
      "Controlled demolition",
      "Site clearing and waste removal",
    ],
  },
  {
    slug: "design-build",
    image: "/services/design-build.jpg",
    title: "Design and build, project management",
    summary:
      "One accountable team from design coordination and permits to handover.",
    scope: [
      "Design coordination and value engineering",
      "Permits and authority approvals",
      "Procurement and scheduling",
      "Site supervision and reporting",
    ],
  },
];

export const sectors = [
  "Government and semi-government",
  "Commercial and offices",
  "Residential villas and compounds",
  "Education and healthcare",
  "Industrial and logistics",
];
