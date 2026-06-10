import type { Metadata } from "next";
import { business } from "@/data/business";

export const absoluteUrl = (path = "") => {
  const base = business.baseUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

export const pageMetadata = ({
  title,
  description,
  path,
  image = "/opengraph-image"
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata => ({
  title,
  description,
  alternates: {
    canonical: absoluteUrl(path)
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl(path),
    siteName: business.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: business.name }]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [absoluteUrl(image)]
  }
});

export const localBusinessJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "TaxiService"],
  name: business.name,
  legalName: business.legalName,
  url: business.baseUrl,
  telephone: business.phone || undefined,
  email: business.email || undefined,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 661, Vd1 Molla, Sao Jose De Areal",
    addressLocality: "Margao",
    addressRegion: "Goa",
    postalCode: "403709",
    addressCountry: "IN"
  },
  areaServed: ["Goa", "Dabolim Airport", "Manohar International Airport Mopa", "North Goa", "South Goa"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  },
  sameAs: business.socialProfiles.justdial ? [business.socialProfiles.justdial] : undefined
});

export const faqJsonLd = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
    }
  }))
});

export const breadcrumbsJsonLd = (items: { name: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.href)
  }))
});

export const routeJsonLd = (route: { from: string; to: string; title: string; slug: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: route.title,
  provider: {
    "@type": "LocalBusiness",
    name: business.name,
    telephone: business.phone || undefined
  },
  areaServed: "Goa",
  serviceType: "Taxi service",
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: absoluteUrl(`/routes/${route.slug}`),
    servicePhone: business.phone || undefined
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "INR",
      description: "Fare estimate shared on enquiry based on vehicle, timing and route."
    }
  }
});
