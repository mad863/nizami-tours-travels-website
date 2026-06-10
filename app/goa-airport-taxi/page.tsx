import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton, WhatsAppButton } from "@/components/Buttons";
import { BookingEnquiryForm } from "@/components/BookingEnquiryForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FleetSection, InternalLinksSection, SectionHeader } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { airportFaqs } from "@/data/faqs";
import { publishedRoutes } from "@/data/routes";
import { breadcrumbsJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Goa Airport Taxi | Dabolim & Mopa Airport Transfer",
  description:
    "Book Goa Airport Taxi for Dabolim Airport and Mopa Airport pickup or drop. Family vehicles, group taxis, popular routes and WhatsApp enquiry.",
  path: "/goa-airport-taxi"
});

export default function GoaAirportTaxiPage() {
  const airportRoutes = publishedRoutes.filter((route) => route.from.includes("Airport"));

  return (
    <>
      <SEOJsonLd data={[faqJsonLd(airportFaqs), breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Goa Airport Taxi", href: "/goa-airport-taxi" }])]} />
      <Breadcrumbs items={[{ label: "Goa Airport Taxi", href: "/goa-airport-taxi" }]} />
      <section className="bg-emerald-50 px-4 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-nizamiGold">Airport transfers</p>
            <h1 className="mt-2 text-4xl font-black text-nizamiInk md:text-5xl">Goa Airport Taxi</h1>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Book airport pickup and drop for Dabolim Airport and Manohar International Airport, Mopa. Suitable for tourists, families, hotel guests and groups needing a comfortable vehicle with luggage space.
            </p>
            <div className="mt-6 grid gap-3 sm:flex">
              <WhatsAppButton message="Hi Nizami Tours And Travels, I need a Goa Airport Taxi. Please share availability and price." />
              <CallNowButton />
            </div>
          </div>
          <BookingEnquiryForm defaultDrop="Hotel / destination in Goa" />
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeader title="Popular Airport Taxi Routes" description="These initial route pages are written for real traveler questions and direct booking conversion." />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {airportRoutes.map((route) => (
              <Link className="focus-ring rounded-lg border border-emerald-100 bg-white p-5 shadow-soft hover:border-nizamiGreen" href={`/routes/${route.slug}`} key={route.slug}>
                <p className="text-sm font-bold text-nizamiGold">{route.from}</p>
                <h2 className="mt-1 text-xl font-black text-nizamiInk">Taxi to {route.to}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-700">{route.travelTime}</p>
                <p className="mt-2 text-sm font-semibold text-nizamiGreen">{route.fareEstimate}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FleetSection limit={5} />

      <section className="bg-emerald-50 px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <SectionHeader title="Goa Airport Taxi FAQ" />
          <div className="mt-8">
            <FAQAccordion faqs={airportFaqs} />
          </div>
        </div>
      </section>
      <InternalLinksSection />
    </>
  );
}
