import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection, FleetSection, InternalLinksSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Taxi Fleet in Goa | Innova, Ertiga, Carens, Winger & Tempo Traveller",
  description:
    "View Goa taxi fleet options including Toyota Innova Crysta, Kia Carens, Suzuki Ertiga, Tata Winger 16 seater and Tempo Traveller 24 seater.",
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
