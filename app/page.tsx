import { ContactSection, FleetSection, HeroSection, HomeFaqSection, InternalLinksSection, PopularRoutesSection, ReviewsSection, ServicesSection, WhyChooseUsSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { commonFaqs } from "@/data/faqs";
import { breadcrumbsJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trusted Goa Airport Taxi & Local Cab Service",
  description:
    "Book Goa airport taxi, local cab, sightseeing taxi and family/group transport with Nizami Tours And Travels. WhatsApp-first direct booking.",
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <SEOJsonLd data={[faqJsonLd(commonFaqs), breadcrumbsJsonLd([{ name: "Home", href: "/" }])]} />
      <HeroSection />
      <PopularRoutesSection />
      <ServicesSection />
      <FleetSection limit={3} />
      <WhyChooseUsSection />
      <ReviewsSection />
      <HomeFaqSection />
      <ContactSection />
      <InternalLinksSection title="Plan Your Goa Taxi Booking" />
    </>
  );
}
