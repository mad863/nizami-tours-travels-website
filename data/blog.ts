export type BlogPost = {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  readTime: string;
  sections: { heading: string; body: string[] }[];
  published: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "goa-airport-taxi-price-guide",
    title: "Goa Airport Taxi Price Guide",
    metaDescription:
      "A practical Goa airport taxi price guide for tourists, with fare factors, airport differences, vehicle options and booking tips.",
    excerpt:
      "Understand what affects Goa airport taxi pricing before you book: airport, distance, vehicle, luggage, timing and waiting.",
    date: "2026-06-10",
    readTime: "5 min read",
    sections: [
      {
        heading: "What affects airport taxi prices in Goa?",
        body: [
          "Goa airport taxi fares can change based on whether you land at Dabolim or Mopa, your final destination, vehicle type, travel time, luggage and waiting requirements.",
          "Instead of relying on a single fixed number online, share your exact details and ask for a clear estimate before confirming."
        ]
      },
      {
        heading: "How to get a better estimate",
        body: [
          "Send your airport name, flight number, arrival time, destination hotel, passengers and luggage count.",
          "For families and groups, mention if you need an Innova Crysta, Carens, Ertiga, Winger or Tempo Traveller."
        ]
      }
    ],
    published: true
  },
  {
    slug: "best-way-to-travel-from-goa-airport-to-calangute",
    title: "Best Way to Travel from Goa Airport to Calangute",
    metaDescription:
      "Planning Goa Airport to Calangute travel? Learn airport choices, pickup tips, luggage planning and when to pre-book a taxi.",
    excerpt:
      "A simple guide for tourists travelling from Goa Airport to Calangute hotels, beach stays and family resorts.",
    date: "2026-06-10",
    readTime: "4 min read",
    sections: [
      {
        heading: "Dabolim or Mopa for Calangute?",
        body: [
          "Calangute is in North Goa. Mopa can be convenient for many North Goa stays, while Dabolim may still be used depending on your flight.",
          "Always tell your taxi provider which airport you are using because pickup timing and route planning are different."
        ]
      },
      {
        heading: "Why families often pre-book",
        body: [
          "If you are arriving with children, senior family members or multiple bags, a pre-arranged pickup can reduce waiting and confusion.",
          "Share the hotel pin and passenger count so the right vehicle can be suggested."
        ]
      }
    ],
    published: true
  },
  {
    slug: "goa-taxi-vs-goamiles-what-tourists-should-know",
    title: "Goa Taxi vs GoaMiles: What Tourists Should Know",
    metaDescription:
      "Compare practical booking considerations for Goa taxis and app-based options, including availability, family travel, luggage and support.",
    excerpt:
      "A balanced tourist guide to choosing between local taxi booking and app-based options in Goa.",
    date: "2026-06-10",
    readTime: "5 min read",
    sections: [
      {
        heading: "Choose based on your travel situation",
        body: [
          "Some travelers prefer app-based booking, while others prefer a direct taxi contact who can understand flight delays, luggage needs and family requirements.",
          "For airport pickup, group travel or late-night movement, direct confirmation can be useful."
        ]
      },
      {
        heading: "Questions to ask before booking",
        body: [
          "Ask about vehicle type, pickup point, waiting terms, estimated fare and driver coordination.",
          "Avoid vague bookings when you have a flight, train or hotel check-in deadline."
        ]
      }
    ],
    published: true
  },
  {
    slug: "north-goa-taxi-guide-for-tourists",
    title: "North Goa Taxi Guide for Tourists",
    metaDescription:
      "A North Goa taxi guide covering Calangute, Baga, Candolim, Anjuna, Vagator, airport transfers and sightseeing planning.",
    excerpt:
      "Plan taxi travel around North Goa beaches, hotels, nightlife areas and family sightseeing points.",
    date: "2026-06-10",
    readTime: "4 min read",
    sections: [
      {
        heading: "Popular North Goa taxi routes",
        body: [
          "Tourists commonly book taxis to Calangute, Baga, Candolim, Anjuna, Vagator, Panjim and Fort Aguada.",
          "Traffic can be heavier near beach belts in the evening, so leave buffer time."
        ]
      },
      {
        heading: "Vehicle planning",
        body: [
          "Small families can usually consider Ertiga, Carens or Innova Crysta. Larger groups should enquire for Winger or Tempo Traveller in advance."
        ]
      }
    ],
    published: true
  },
  {
    slug: "south-goa-taxi-guide-for-families",
    title: "South Goa Taxi Guide for Families",
    metaDescription:
      "Family-friendly South Goa taxi guide for Colva, Margao, Palolem, Agonda, airport pickup and sightseeing travel.",
    excerpt:
      "Helpful taxi planning notes for families staying in South Goa beach towns and resorts.",
    date: "2026-06-10",
    readTime: "4 min read",
    sections: [
      {
        heading: "South Goa is more spread out",
        body: [
          "South Goa destinations such as Colva, Palolem and Agonda can involve longer road travel, especially from Mopa Airport.",
          "If you are travelling with children or seniors, pre-book and choose a comfortable vehicle."
        ]
      },
      {
        heading: "Station and airport connections",
        body: [
          "Madgaon Railway Station and Dabolim Airport are common arrival points for South Goa travelers.",
          "Share your train or flight details when enquiring so pickup timing can be planned sensibly."
        ]
      }
    ],
    published: true
  },
  {
    slug: "taxi-rates-in-goa",
    title: "Taxi Rates in Goa",
    metaDescription: "Draft framework for a future detailed Goa taxi rates article.",
    excerpt: "Future article planned.",
    date: "2026-06-10",
    readTime: "5 min read",
    sections: [],
    published: false
  }
];

export const publishedBlogPosts = blogPosts.filter((post) => post.published);
export const getBlogPost = (slug: string) => blogPosts.find((post) => post.slug === slug && post.published);
