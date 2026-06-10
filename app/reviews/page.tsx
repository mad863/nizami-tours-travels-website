import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection, InternalLinksSection, ReviewsSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { breadcrumbsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reviews",
  description:
    "Customer review page for Nizami Tours And Travels, with a verified-review policy for Google, Justdial and direct customer feedback.",
  path: "/reviews"
});

export default function ReviewsPage() {
  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "Reviews", href: "/reviews" }])} />
      <Breadcrumbs items={[{ label: "Reviews", href: "/reviews" }]} />
      <ReviewsSection />
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
