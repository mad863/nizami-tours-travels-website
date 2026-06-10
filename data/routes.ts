import type { FAQ } from "./faqs";

export type RoutePage = {
  slug: string;
  from: string;
  to: string;
  title: string;
  h1: string;
  metaDescription: string;
  overview: string;
  pickupDetails: string;
  dropDetails: string;
  travelTime: string;
  fareEstimate: string;
  advice: string[];
  relatedSlugs: string[];
  faqs: FAQ[];
  published: boolean;
};

const routeFaqs = (from: string, to: string): FAQ[] => [
  {
    question: `Can I pre-book a taxi from ${from} to ${to}?`,
    answer:
      "Yes. Send your pickup time, exact pickup point, passenger count and luggage details on WhatsApp for availability and an estimate."
  },
  {
    question: `Which vehicle is best for ${from} to ${to}?`,
    answer:
      "For couples and small families, Ertiga, Carens or Innova Crysta usually work well. For larger groups, enquire for Winger or Tempo Traveller."
  },
  {
    question: "Is the fare shown online final?",
    answer:
      "Fare details on this site are estimates or enquiry guidance. Final pricing depends on vehicle type, timing, waiting and route conditions."
  }
];

export const routes: RoutePage[] = [
  {
    slug: "goa-airport-to-calangute",
    from: "Goa Airport",
    to: "Calangute",
    title: "Taxi from Goa Airport to Calangute",
    h1: "Taxi from Goa Airport to Calangute",
    metaDescription:
      "Book a Goa Airport to Calangute taxi for families, tourists and hotel guests. Dabolim and Mopa pickup support, vehicle options and WhatsApp enquiry.",
    overview:
      "Calangute is one of North Goa's busiest beach areas, so pre-booking your airport taxi helps you move from arrival gate to hotel with less waiting. Share whether you land at Dabolim or Mopa because travel time and pickup planning are different.",
    pickupDetails:
      "For airport pickup, send your airport name, flight number, arrival time and passenger count. The driver coordination point can be confirmed before travel.",
    dropDetails:
      "Drop can be planned for Calangute hotels, guest houses, beach road areas and nearby stays. Share the hotel name or Google Maps pin for smoother navigation.",
    travelTime: "Approx. travel time: 45 minutes to 2 hours depending on airport, traffic and season.",
    fareEstimate: "Fare estimate: final quote shared on WhatsApp based on vehicle and pickup airport.",
    advice: ["Mopa is usually more convenient for many North Goa stays.", "Keep hotel address and booking name ready.", "Choose Innova/Carens if travelling with family luggage."],
    relatedSlugs: ["goa-airport-to-baga", "goa-airport-to-candolim", "madgaon-railway-station-to-calangute"],
    faqs: routeFaqs("Goa Airport", "Calangute"),
    published: true
  },
  {
    slug: "goa-airport-to-baga",
    from: "Goa Airport",
    to: "Baga",
    title: "Taxi from Goa Airport to Baga | Airport Cab Booking Goa",
    h1: "Taxi from Goa Airport to Baga",
    metaDescription:
      "Pre-book taxi from Goa Airport to Baga for hotels, beach stays and groups. WhatsApp Nizami Tours And Travels for availability and estimate.",
    overview:
      "Baga is a popular North Goa destination known for beach stays, nightlife and hotels. Airport arrivals can get busy, so a pre-booked taxi is useful for families and groups.",
    pickupDetails:
      "Share Dabolim or Mopa airport, arrival time, flight number and luggage details. This helps us suggest the right vehicle.",
    dropDetails:
      "We can plan drop near Baga Beach, Tito's Lane, hotel entrances and nearby lanes where vehicle access is allowed.",
    travelTime: "Approx. travel time: varies by airport, season and beach traffic.",
    fareEstimate: "Fare estimate: confirm by WhatsApp before booking.",
    advice: ["Baga lanes can be crowded in evenings.", "Send hotel pin for accurate drop guidance.", "Groups should mention luggage count early."],
    relatedSlugs: ["goa-airport-to-calangute", "goa-airport-to-candolim", "vasco-to-north-goa"],
    faqs: routeFaqs("Goa Airport", "Baga"),
    published: true
  },
  {
    slug: "goa-airport-to-candolim",
    from: "Goa Airport",
    to: "Candolim",
    title: "Taxi from Goa Airport to Candolim | Family Airport Transfer",
    h1: "Taxi from Goa Airport to Candolim",
    metaDescription:
      "Book a taxi from Goa Airport to Candolim with family-friendly vehicles, airport pickup guidance and WhatsApp enquiry.",
    overview:
      "Candolim is a good base for families and couples in North Goa. Pre-booking helps when you are arriving with luggage or travelling after a long flight.",
    pickupDetails:
      "Confirm airport, flight time and passenger count. Mention if you need space for extra luggage or child-friendly travel.",
    dropDetails:
      "Drop can be planned for Candolim hotels, villas, beach road stays and nearby Sinquerim areas.",
    travelTime: "Approx. travel time: depends on Dabolim/Mopa airport and traffic.",
    fareEstimate: "Fare estimate: vehicle-wise estimate shared before confirmation.",
    advice: ["Candolim is close to Aguada and Sinquerim.", "Families may prefer Carens or Innova Crysta.", "Late-night arrivals should be booked in advance."],
    relatedSlugs: ["goa-airport-to-calangute", "goa-airport-to-baga", "vasco-to-north-goa"],
    faqs: routeFaqs("Goa Airport", "Candolim"),
    published: true
  },
  {
    slug: "goa-airport-to-panjim",
    from: "Goa Airport",
    to: "Panjim",
    title: "Taxi from Goa Airport to Panjim | Goa Airport Transfer",
    h1: "Taxi from Goa Airport to Panjim",
    metaDescription:
      "Need a taxi from Goa Airport to Panjim? Book airport pickup for hotels, offices, casinos and city stays with Nizami Tours And Travels.",
    overview:
      "Panjim is Goa's capital city and a common destination for business travelers, casino guests, families and tourists connecting to other parts of Goa.",
    pickupDetails:
      "Send flight details and whether your pickup is from Dabolim or Mopa. Both airports can be supported by enquiry.",
    dropDetails:
      "Drop can be arranged for Panjim hotels, Miramar, Campal, casino jetties and city addresses.",
    travelTime: "Approx. travel time: airport and bridge traffic can affect timing.",
    fareEstimate: "Fare estimate: ask for current estimate on WhatsApp.",
    advice: ["Panjim traffic can be slower during office hours.", "Share exact hotel or casino name.", "Keep ID and booking details handy for hotel check-in."],
    relatedSlugs: ["goa-airport-to-candolim", "goa-airport-to-margao", "vasco-to-north-goa"],
    faqs: routeFaqs("Goa Airport", "Panjim"),
    published: true
  },
  {
    slug: "goa-airport-to-margao",
    from: "Goa Airport",
    to: "Margao",
    title: "Taxi from Goa Airport to Margao | South Goa Transfer",
    h1: "Taxi from Goa Airport to Margao",
    metaDescription:
      "Book Goa Airport to Margao taxi for South Goa hotels, railway connections and family travel. WhatsApp for vehicle availability.",
    overview:
      "Margao is a major South Goa city and railway hub. This route is useful for hotel guests, residents and travelers connecting onward by train.",
    pickupDetails:
      "Share airport name, landing time and whether you have checked-in luggage. Dabolim is usually closer than Mopa for Margao.",
    dropDetails:
      "Drop can be planned for Margao city, Madgaon railway station, hotels and nearby South Goa addresses.",
    travelTime: "Approx. travel time: depends on selected airport and city traffic.",
    fareEstimate: "Fare estimate: confirmed quote shared on enquiry.",
    advice: ["Dabolim is commonly preferred for South Goa.", "Mention train timing if you need station drop.", "Leave buffer time for evening traffic."],
    relatedSlugs: ["goa-airport-to-colva", "goa-airport-to-palolem", "madgaon-railway-station-to-palolem"],
    faqs: routeFaqs("Goa Airport", "Margao"),
    published: true
  },
  {
    slug: "goa-airport-to-colva",
    from: "Goa Airport",
    to: "Colva",
    title: "Taxi from Goa Airport to Colva | South Goa Beach Taxi",
    h1: "Taxi from Goa Airport to Colva",
    metaDescription:
      "Pre-book a taxi from Goa Airport to Colva for beach hotels, families and South Goa stays. Vehicle options and WhatsApp booking enquiry.",
    overview:
      "Colva is a well-known South Goa beach area with hotels, homestays and family-friendly stays. A pre-booked airport taxi keeps arrival simple.",
    pickupDetails:
      "Share airport, flight number, arrival time, group size and luggage. Mention if you are carrying large suitcases or sports equipment.",
    dropDetails:
      "Drop can be planned for Colva beach hotels, nearby guest houses and South Goa resorts.",
    travelTime: "Approx. travel time: varies by Dabolim or Mopa airport.",
    fareEstimate: "Fare estimate: ask on WhatsApp for current route estimate.",
    advice: ["South Goa routes can be longer from Mopa.", "Share resort name exactly.", "Families may want a larger vehicle for luggage comfort."],
    relatedSlugs: ["goa-airport-to-margao", "goa-airport-to-palolem", "madgaon-railway-station-to-palolem"],
    faqs: routeFaqs("Goa Airport", "Colva"),
    published: true
  },
  {
    slug: "goa-airport-to-palolem",
    from: "Goa Airport",
    to: "Palolem",
    title: "Taxi from Goa Airport to Palolem | South Goa Airport Taxi",
    h1: "Taxi from Goa Airport to Palolem",
    metaDescription:
      "Book taxi from Goa Airport to Palolem for South Goa beach stays. Comfortable vehicle options for couples, families and groups.",
    overview:
      "Palolem is in far South Goa, so planning your airport transfer in advance is important, especially for late arrivals and family trips.",
    pickupDetails:
      "Share whether you arrive at Dabolim or Mopa, arrival time, luggage count and any halt requirement.",
    dropDetails:
      "Drop can be planned for Palolem beach access points, hotels, cottages and nearby Canacona stays.",
    travelTime: "Approx. travel time: allow extra time because Palolem is far South Goa.",
    fareEstimate: "Fare estimate: final estimate depends on airport and vehicle.",
    advice: ["Choose Dabolim if you have a choice for South Goa.", "Book ahead for late-night arrivals.", "Carry hotel contact details for beach-side stays."],
    relatedSlugs: ["madgaon-railway-station-to-palolem", "goa-airport-to-colva", "goa-airport-to-margao"],
    faqs: routeFaqs("Goa Airport", "Palolem"),
    published: true
  },
  {
    slug: "madgaon-railway-station-to-calangute",
    from: "Madgaon Railway Station",
    to: "Calangute",
    title: "Taxi from Madgaon Railway Station to Calangute",
    h1: "Taxi from Madgaon Railway Station to Calangute",
    metaDescription:
      "Book Madgaon Railway Station to Calangute taxi for North Goa hotel transfers, families and groups. WhatsApp for availability.",
    overview:
      "Madgaon Railway Station is a major arrival point in South Goa, while Calangute is in North Goa. A planned station pickup is helpful after long train journeys.",
    pickupDetails:
      "Send train number, arrival time, platform updates if available, passenger count and luggage details.",
    dropDetails:
      "Drop can be arranged for Calangute hotels, apartments, guest houses and beach-side stays where vehicle access is possible.",
    travelTime: "Approx. travel time: depends on traffic and station exit timing.",
    fareEstimate: "Fare estimate: confirm by WhatsApp.",
    advice: ["Share live train delay updates.", "Keep pickup contact reachable after arrival.", "Groups should choose Winger or Tempo Traveller early."],
    relatedSlugs: ["goa-airport-to-calangute", "goa-airport-to-baga", "madgaon-railway-station-to-palolem"],
    faqs: routeFaqs("Madgaon Railway Station", "Calangute"),
    published: true
  },
  {
    slug: "madgaon-railway-station-to-palolem",
    from: "Madgaon Railway Station",
    to: "Palolem",
    title: "Taxi from Madgaon Railway Station to Palolem",
    h1: "Taxi from Madgaon Railway Station to Palolem",
    metaDescription:
      "Pre-book taxi from Madgaon Railway Station to Palolem for beach cottages, hotels, families and luggage-friendly travel.",
    overview:
      "Palolem is one of South Goa's most loved beach stays. Booking a taxi from Madgaon station helps avoid confusion after your train arrives.",
    pickupDetails:
      "Share train number, arrival timing and luggage details. Confirm if pickup is from Madgaon/Margao railway station.",
    dropDetails:
      "Drop can be coordinated for Palolem hotels, cottages and nearby Canacona addresses.",
    travelTime: "Approx. travel time: depends on road conditions and time of day.",
    fareEstimate: "Fare estimate: current estimate shared before confirmation.",
    advice: ["Mention if your stay is beach-side with limited vehicle access.", "Carry a hotel phone number.", "Book ahead in peak season."],
    relatedSlugs: ["goa-airport-to-palolem", "goa-airport-to-colva", "goa-airport-to-margao"],
    faqs: routeFaqs("Madgaon Railway Station", "Palolem"),
    published: true
  },
  {
    slug: "vasco-to-north-goa",
    from: "Vasco",
    to: "North Goa",
    title: "Taxi from Vasco to North Goa | Goa Local Transfer",
    h1: "Taxi from Vasco to North Goa",
    metaDescription:
      "Book taxi from Vasco to North Goa hotels, beaches and towns. Suitable vehicles for families, groups and luggage.",
    overview:
      "Vasco is close to Dabolim Airport and a common pickup area for travelers heading to North Goa destinations such as Calangute, Baga, Candolim and Anjuna.",
    pickupDetails:
      "Share exact Vasco pickup point, time, passenger count and luggage. If pickup is from airport or station, mention that clearly.",
    dropDetails:
      "Drop can be planned for North Goa hotels, villas, beach areas and town centers.",
    travelTime: "Approx. travel time: depends on the exact North Goa destination.",
    fareEstimate: "Fare estimate: route-specific quote shared on WhatsApp.",
    advice: ["Send destination pin for accurate estimate.", "Avoid tight timing during evening traffic.", "Large groups should enquire for Winger or Tempo Traveller."],
    relatedSlugs: ["goa-airport-to-calangute", "goa-airport-to-baga", "goa-airport-to-candolim"],
    faqs: routeFaqs("Vasco", "North Goa"),
    published: true
  },
  {
    slug: "goa-airport-to-anjuna",
    from: "Goa Airport",
    to: "Anjuna",
    title: "Taxi from Goa Airport to Anjuna",
    h1: "Taxi from Goa Airport to Anjuna",
    metaDescription: "Draft framework for a future Goa Airport to Anjuna taxi page.",
    overview: "Future high-quality page planned.",
    pickupDetails: "To be written before publishing.",
    dropDetails: "To be written before publishing.",
    travelTime: "Draft travel time to be researched before publishing.",
    fareEstimate: "Draft fare guidance to be researched before publishing.",
    advice: [],
    relatedSlugs: [],
    faqs: routeFaqs("Goa Airport", "Anjuna"),
    published: false
  },
  {
    slug: "panjim-to-calangute",
    from: "Panjim",
    to: "Calangute",
    title: "Taxi from Panjim to Calangute",
    h1: "Taxi from Panjim to Calangute",
    metaDescription: "Draft framework for a future Panjim to Calangute taxi page.",
    overview: "Future high-quality page planned.",
    pickupDetails: "To be written before publishing.",
    dropDetails: "To be written before publishing.",
    travelTime: "Draft travel time to be researched before publishing.",
    fareEstimate: "Draft fare guidance to be researched before publishing.",
    advice: [],
    relatedSlugs: [],
    faqs: routeFaqs("Panjim", "Calangute"),
    published: false
  }
];

export const publishedRoutes = routes.filter((route) => route.published);
export const getRoute = (slug: string) => routes.find((route) => route.slug === slug && route.published);
