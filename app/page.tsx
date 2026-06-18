import { ExploreGoaLensSection } from "@/components/ExploreGoaLensSection";
import { ContactSection, DestinationsSection, FleetSection, HeroSection, HomeFaqSection, InternalLinksSection, ReviewsSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { commonFaqs } from "@/data/faqs";
import { breadcrumbsJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Premium Taxi & Tour Service in Goa",
  description:
    "Book premium taxi and tour service in Goa with Nizami Tours And Travels for airport transfers, sightseeing tours, Tempo Traveller, family trips and outstation travel.",
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <SEOJsonLd data={[faqJsonLd(commonFaqs), breadcrumbsJsonLd([{ name: "Home", href: "/" }])]} />
      <HeroSection />
      <FleetSection />
      <DestinationsSection />
      <ExploreGoaLensSection />
      <ReviewsSection />
      <HomeFaqSection />
      <ContactSection />
      <InternalLinksSection title="Plan Your Goa Taxi Booking" />
    </>
  );
}
