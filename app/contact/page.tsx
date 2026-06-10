import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Nizami Tours And Travels for airport taxi, local cab, sightseeing taxi and group vehicle booking enquiries.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }])} />
      <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
      <ContactSection />
    </>
  );
}
