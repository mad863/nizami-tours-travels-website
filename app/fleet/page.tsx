import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection, FleetSection, InternalLinksSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Taxi Fleet in Goa | Innova, Ertiga, Venue, Carens, Winger & Tempo Traveller",
  description:
    "View Goa taxi fleet options including Toyota Innova Crysta, Suzuki Ertiga, Tempo Traveller, Hyundai Venue, Kia Carens and Tata Winger.",
  path: "/fleet"
});

export default function FleetPage() {
  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Fleet", href: "/fleet" }])} />
      <Breadcrumbs items={[{ label: "Fleet", href: "/fleet" }]} />
      <FleetSection />
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
