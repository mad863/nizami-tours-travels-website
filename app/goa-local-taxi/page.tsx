import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingEnquiryForm } from "@/components/BookingEnquiryForm";
import { CallNowButton, WhatsAppButton } from "@/components/Buttons";
import { ContactSection, InternalLinksSection, PopularRoutesSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Goa Local Taxi Service | Hotel, Beach & Station Transfers",
  description:
    "Book Goa local taxi service for hotel transfers, beach visits, railway station pickup, shopping trips and local travel across North and South Goa.",
  path: "/goa-local-taxi"
});

export default function GoaLocalTaxiPage() {
  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Goa Local Taxi", href: "/goa-local-taxi" }])} />
      <Breadcrumbs items={[{ label: "Goa Local Taxi", href: "/goa-local-taxi" }]} />
      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="content-prose">
            <h1 className="text-4xl font-black text-nizamiInk">Goa Local Taxi Service</h1>
            <p>
              Book a local taxi in Goa for hotel pickup, beach visits, railway station transfers, market trips, restaurant travel and short point-to-point movement. Share your pickup and drop details for a clear estimate.
            </p>
            <h2>Useful for tourists and hotel guests</h2>
            <p>
              Local trips can be planned across North Goa, South Goa, Panjim, Vasco, Margao and beach areas. Families and groups can choose a vehicle based on luggage and comfort needs.
            </p>
            <div className="grid gap-3 sm:flex">
              <WhatsAppButton message="Hi Nizami Tours And Travels, I need a local taxi in Goa. Please share availability and price." />
              <CallNowButton />
            </div>
          </div>
          <BookingEnquiryForm />
        </div>
      </section>
      <PopularRoutesSection />
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
