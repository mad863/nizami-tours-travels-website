import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingEnquiryForm } from "@/components/BookingEnquiryForm";
import { CallNowButton, WhatsAppButton } from "@/components/Buttons";
import { ContactSection, FleetSection, InternalLinksSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Goa Sightseeing Taxi | North Goa & South Goa Tours",
  description:
    "Book Goa sightseeing taxi for North Goa, South Goa, Old Goa churches, forts, beaches, waterfalls and family-friendly custom itineraries.",
  path: "/goa-sightseeing-taxi"
});

export default function GoaSightseeingTaxiPage() {
  const ideas = ["North Goa beaches and forts", "South Goa beaches and temples", "Old Goa churches and Panjim", "Dudhsagar Falls enquiry", "Casino and evening transfers", "Custom family itinerary"];

  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Goa Sightseeing Taxi", href: "/goa-sightseeing-taxi" }])} />
      <Breadcrumbs items={[{ label: "Goa Sightseeing Taxi", href: "/goa-sightseeing-taxi" }]} />
      <section className="bg-emerald-50 px-4 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-nizamiGold">Sightseeing</p>
            <h1 className="mt-2 text-4xl font-black text-nizamiInk">Goa Sightseeing Taxi</h1>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Plan a comfortable sightseeing taxi for beaches, forts, churches, waterfalls, casinos and family-friendly itineraries. Share your hotel location and places you want to cover.
            </p>
            <div className="mt-6 grid gap-3 sm:flex">
              <WhatsAppButton message="Hi Nizami Tours And Travels, I need a Goa sightseeing taxi. Please share itinerary options and price." />
              <CallNowButton />
            </div>
          </div>
          <BookingEnquiryForm defaultDrop="Sightseeing itinerary" />
        </div>
      </section>
      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black text-nizamiInk">Popular Sightseeing Ideas</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {ideas.map((idea) => (
              <div className="rounded-lg border border-emerald-100 bg-white p-4 text-sm font-semibold text-slate-800 shadow-soft" key={idea}>
                {idea}
              </div>
            ))}
          </div>
        </div>
      </section>
      <FleetSection limit={3} />
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
