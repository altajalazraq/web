// TAGCO project list. Ordered newest first. Photos live in
// public/projects/<slug>/1.jpg … <images>.jpg, where 1.jpg is the cover.
// This file is the shape Sanity will take over later.

export type Project = {
  slug: string;
  title: string;
  client: string;
  location: string;
  sector: "Government" | "Private";
  completed: string; // month and year
  year: string;
  status: "Completed" | "Ongoing";
  role: string;
  area: string;
  duration: string;
  services: string[]; // slugs from lib/services.ts
  tags: string[];
  summary: string[]; // paragraphs
  images: number;
};

export const projects: Project[] = [
  {
    slug: "aramco-dhahran-fire-training-center",
    title: "Saudi Aramco Dhahran Fire Training Center",
    client: "Arabian FAL",
    location: "Dhahran",
    sector: "Government",
    completed: "May 2025",
    year: "2025",
    status: "Completed",
    role: "Subcontractor",
    area: "7,000+ m²",
    duration: "3 months",
    services: ["building-construction", "civil-infrastructure"],
    tags: ["ACP cladding", "Building facades", "Smart gate", "Civil works", "Concrete slabs"],
    summary: [
      "TAGCO upgraded buildings and site facilities at Saudi Aramco's fire training center in Dhahran, working as a subcontractor to Arabian FAL. The works covered more than 7,000 square metres across building facades, the site entrance and outdoor areas.",
      "We clad the external walls of the training buildings and vehicle bays in aluminium composite panels (ACP), carried out the civil works for the new smart gate at the site entrance, and laid reinforced concrete slabs beneath the shaded areas. The project was completed in three months, in May 2025.",
    ],
    images: 9,
  },
  {
    slug: "king-khalid-airport-crew-parking",
    title: "King Khalid International Airport Crew Parking",
    client: "Abdul Rahman Al Othaishan",
    location: "Riyadh",
    sector: "Government",
    completed: "January 2025",
    year: "2025",
    status: "Completed",
    role: "Subcontractor",
    area: "8,000+ m²",
    duration: "4 months",
    services: ["civil-infrastructure"],
    tags: ["Asphalt paving", "Kerbs and wheel stops", "Road marking", "Accessible parking", "Site works"],
    summary: [
      "TAGCO delivered the civil works for a crew parking area at King Khalid International Airport in Riyadh, working as a subcontractor to Abdul Rahman Al Othaishan. The scope covered more than 8,000 square metres of parking bays and access lanes for airport staff.",
      "Our team laid the asphalt surface, installed and painted kerbs and wheel stops, and marked out parking bays, directional arrows and accessible spaces. The work was carried out within an operating airport and completed in four months, in January 2025.",
    ],
    images: 6,
  },
  {
    slug: "aramco-khurais-plant",
    title: "Saudi Aramco Khurais Plant",
    client: "Abdul Rahman Al Othaishan",
    location: "Khurais, Riyadh Region",
    sector: "Government",
    completed: "June 2023",
    year: "2023",
    status: "Completed",
    role: "Subcontractor",
    area: "4,000+ m²",
    duration: "2 months",
    services: ["renovation-maintenance", "fit-out"],
    tags: ["Roof waterproofing", "Mess hall fit-out", "Phenolic partitions", "Washroom renovation", "Guard room refurbishment"],
    summary: [
      "At Saudi Aramco's Khurais facility, TAGCO renovated the security mess hall, the guard room and the building roofs as a subcontractor to Abdul Rahman Al Othaishan. The work areas covered more than 4,000 square metres.",
      "Inside, we refitted the mess hall dining area, installed phenolic toilet partitions, solid-surface vanity counters and wall tiling in the washrooms, and refurbished the guard room counters and floors. On the roofs, we installed a new waterproofing system. Everything was delivered in two months inside an operating plant, finishing in June 2023.",
    ],
    images: 11,
  },
  {
    slug: "aramco-riyadh-plant",
    title: "Saudi Aramco Riyadh Plant",
    client: "Abdul Rahman Al Othaishan",
    location: "Riyadh",
    sector: "Government",
    completed: "March 2021",
    year: "2021",
    status: "Completed",
    role: "Subcontractor",
    area: "3,600+ m²",
    duration: "1 month",
    services: ["civil-infrastructure", "renovation-maintenance"],
    tags: ["Asphalt removal", "Excavation", "Asphalt reinstatement", "Plant road works"],
    summary: [
      "At Saudi Aramco's Riyadh plant, TAGCO removed and replaced worn asphalt on internal roads and work areas, working as a subcontractor to Abdul Rahman Al Othaishan. The works covered more than 3,600 square metres.",
      "Our crews broke out and excavated the damaged surface with heavy plant, prepared the base and reinstated the asphalt, working alongside live process units under the plant's safety controls. The job was completed in one month, in March 2021.",
    ],
    images: 3,
  },
  {
    slug: "awatad-commercial-building",
    title: "Awatad Commercial Building, Takhassusi",
    client: "Saudi Cyprian Construction Company Ltd",
    location: "Riyadh",
    sector: "Private",
    completed: "September 2018",
    year: "2018",
    status: "Completed",
    role: "Subcontractor",
    area: "2,400+ m²",
    duration: "7 months",
    services: ["building-construction"],
    tags: ["Foundations", "Reinforcement", "Formwork", "Concrete slabs", "Structural works"],
    summary: [
      "TAGCO carried out the structural works for the Awatad commercial building on Takhassusi Street in Riyadh, as a subcontractor to Saudi Cyprian Construction Company Ltd. The building covers more than 2,400 square metres.",
      "Our teams built the foundations and ground slab, fixed the reinforcement and formwork for columns and suspended slabs, and placed and finished the concrete. The structural works were completed in seven months, in September 2018.",
    ],
    images: 4,
  },
  {
    slug: "el-seif-medical-equipment",
    title: "El-Seif Medical Equipment Company",
    client: "Saudi Cyprian Construction Company Ltd",
    location: "Riyadh",
    sector: "Private",
    completed: "June 2017",
    year: "2017",
    status: "Completed",
    role: "Subcontractor",
    area: "2,600+ m²",
    duration: "3 months",
    services: ["fit-out"],
    tags: ["Gypsum ceilings", "Wood panelling", "Marble flooring", "Joinery", "Interior finishing"],
    summary: [
      "TAGCO completed the interior finishing of the El-Seif Medical Equipment Company offices in Riyadh, working as a subcontractor to Saudi Cyprian Construction Company Ltd. The project covered more than 2,600 square metres of reception halls, corridors, a boardroom and offices.",
      "Our scope included decorative gypsum ceilings and cornices, timber wall panelling and doors, marble flooring with inlaid patterns, and staircase balustrades. The fit-out was finished in three months, in June 2017.",
    ],
    images: 6,
  },
];

export const projectSectors = Array.from(new Set(projects.map((p) => p.sector)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectImage(slug: string, n = 1) {
  return `/projects/${slug}/${n}.jpg`;
}

export function projectsForService(serviceSlug: string) {
  return projects.filter((p) => p.services.includes(serviceSlug));
}
