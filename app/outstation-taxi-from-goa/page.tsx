import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingEnquiryForm } from "@/components/BookingEnquiryForm";
import { CallNowButton, WhatsAppButton } from "@/components/Buttons";
import { ContactSection, FleetSection, InternalLinksSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Outstation Taxi from Goa | One-Way & Round-Trip Enquiry",
  description:
    "Enquire for outstation taxi from Goa for nearby cities, railway stations, airports and custom long-distance family or group travel.",
  path: "/outstation-taxi-from-goa"
});

export default function OutstationTaxiPage() {
  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Outstation Taxi from Goa", href: "/outstation-taxi-from-goa" }])} />
      <Breadcrumbs items={[{ label: "Outstation Taxi", href: "/outstation-taxi-from-goa" }]} />
      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="content-prose">
            <h1 className="text-4xl font-black text-nizamiInk">Outstation Taxi from Goa</h1>
            <p>
              Enquire for one-way or round-trip taxi travel from Goa to nearby destinations, railway stations, airports and custom long-distance routes. Share your dates, stops and vehicle preference for a clear estimate.
            </p>
            <h2>Best for planned travel</h2>
            <p>
              Outstation trips should be confirmed in advance, especially for families and groups with luggage. Pricing depends on distance, route, vehicle, waiting and trip duration.
            </p>
            <div className="grid gap-3 sm:flex">
              <WhatsAppButton message="Hi Nizami Tours And Travels, I need an outstation taxi from Goa. Please share availability and price." />
              <CallNowButton />
            </div>
          </div>
          <BookingEnquiryForm />
        </div>
      </section>
      <FleetSection />
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
