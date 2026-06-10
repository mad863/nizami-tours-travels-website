import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection, InternalLinksSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { business } from "@/data/business";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Learn about Nizami Tours And Travels, a direct taxi booking service for airport transfers, local travel, sightseeing and group transport.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "About", href: "/about" }])} />
      <Breadcrumbs items={[{ label: "About", href: "/about" }]} />
      <section className="px-4 py-10">
        <div className="mx-auto max-w-4xl content-prose">
          <h1 className="text-4xl font-black text-nizamiInk">About {business.name}</h1>
          <p>
            Nizami Tours And Travels is being built as the official direct booking website for a family-run Goa taxi service. The goal is simple: help travelers contact the business directly for airport transfers, local taxis, sightseeing and group transport.
          </p>
          <p>
            This website avoids fake claims and invented prices. It gives useful route information, vehicle guidance and a WhatsApp-first enquiry flow so customers can share their trip details and receive an estimate before confirming.
          </p>
          <h2>Who we serve</h2>
          <p>
            Tourists arriving at Dabolim or Mopa Airport, families staying in Goa hotels, groups booking Tempo Traveller or Winger, and travelers moving between stations, beaches and sightseeing points.
          </p>
          <h2>Direct booking website</h2>
          <p>
            The website is designed to support direct enquiries by phone, WhatsApp and booking form, while keeping future route guides, destination pages and travel articles easy to add without publishing thin pages.
          </p>
        </div>
      </section>
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
