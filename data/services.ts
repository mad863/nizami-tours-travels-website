export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  href: string;
  highlights: string[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "goa-airport-taxi",
    title: "Goa Airport Taxi",
    eyebrow: "Airport Transfers",
    description:
      "Pre-book taxi pickup and drop for Dabolim Airport and Manohar International Airport, Mopa, with vehicle options for families and groups.",
    href: "/goa-airport-taxi",
    highlights: ["Dabolim and Mopa airport support", "Flight-aware pickup planning", "Family and group vehicles"],
    keywords: ["Goa airport taxi", "Goa airport cab", "airport transfer Goa"]
  },
  {
    slug: "goa-local-taxi",
    title: "Goa Local Taxi",
    eyebrow: "Local Transfers",
    description:
      "Taxi service for hotel transfers, beach visits, station pickup, shopping trips and local movement across North and South Goa.",
    href: "/goa-local-taxi",
    highlights: ["Hotel pickup", "North and South Goa travel", "Simple WhatsApp booking"],
    keywords: ["Goa local taxi", "Goa cab booking", "taxi service in Goa"]
  },
  {
    slug: "goa-sightseeing-taxi",
    title: "Goa Sightseeing Taxi",
    eyebrow: "Tours",
    description:
      "Plan comfortable sightseeing by taxi for beaches, forts, Old Goa churches, casinos, waterfalls and family-friendly itineraries.",
    href: "/goa-sightseeing-taxi",
    highlights: ["North Goa sightseeing", "South Goa sightseeing", "Custom family itineraries"],
    keywords: ["Goa sightseeing taxi", "Goa tour taxi", "Goa family taxi"]
  },
  {
    slug: "outstation-taxi-from-goa",
    title: "Outstation Taxi from Goa",
    eyebrow: "Outstation",
    description:
      "Enquire for outstation taxi travel from Goa to nearby cities, railway stations, airports and custom long-distance trips.",
    href: "/outstation-taxi-from-goa",
    highlights: ["One-way and round-trip enquiry", "Comfortable vehicles", "Pre-confirmed estimates"],
    keywords: ["outstation taxi from Goa", "Goa outstation cab", "Goa taxi booking"]
  }
];
