import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ContactSection, InternalLinksSection, SectionHeader } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { airportFaqs, commonFaqs } from "@/data/faqs";
import { breadcrumbsJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

const faqs = [...commonFaqs, ...airportFaqs];

export const metadata = pageMetadata({
  title: "Goa Taxi Booking FAQ",
  description:
    "Frequently asked questions about Goa airport taxi booking, local taxi service, sightseeing cabs, vehicle options and fare estimates.",
  path: "/faq"
});

export default function FAQPage() {
  return (
    <>
      <SEOJsonLd data={[faqJsonLd(faqs), breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: "FAQ", href: "/faq" }])]} />
      <Breadcrumbs items={[{ label: "FAQ", href: "/faq" }]} />
      <section className="px-4 py-10">
        <div className="mx-auto max-w-4xl">
          <SectionHeader eyebrow="FAQ" title="Goa Taxi Booking FAQ" />
          <div className="mt-8">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>
      <InternalLinksSection />
      <ContactSection />
    </>
  );
}
