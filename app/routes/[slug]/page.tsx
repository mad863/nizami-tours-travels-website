import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingEnquiryForm } from "@/components/BookingEnquiryForm";
import { CallNowButton, WhatsAppButton } from "@/components/Buttons";
import { FAQAccordion } from "@/components/FAQAccordion";
import { InternalLinksSection } from "@/components/Sections";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { fleet } from "@/data/fleet";
import { getRoute, publishedRoutes } from "@/data/routes";
import { breadcrumbsJsonLd, faqJsonLd, pageMetadata, routeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return publishedRoutes.map((route) => ({ slug: route.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) return {};

  return pageMetadata({
    title: route.title,
    description: route.metaDescription,
    path: `/routes/${route.slug}`
  });
}

export default async function RoutePage({ params }: PageProps) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) notFound();

  const related = route.relatedSlugs
    .map((slug) => publishedRoutes.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <SEOJsonLd
        data={[
          routeJsonLd(route),
          faqJsonLd(route.faqs),
          breadcrumbsJsonLd([
            { name: "Home", href: "/" },
            { name: "Routes", href: "/routes/goa-airport-to-calangute" },
            { name: route.h1, href: `/routes/${route.slug}` }
          ])
        ]}
      />
      <Breadcrumbs items={[{ label: route.h1, href: `/routes/${route.slug}` }]} />
      <section className="bg-emerald-50 px-4 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-nizamiGold">Route taxi booking</p>
            <h1 className="mt-2 text-4xl font-black text-nizamiInk md:text-5xl">{route.h1}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-700">{route.overview}</p>
            <div className="mt-6 grid gap-3 sm:flex">
              <WhatsAppButton message={`Hi Nizami Tours And Travels, I need a taxi from ${route.from} to ${route.to}. Please share availability and price.`} />
              <CallNowButton />
            </div>
          </div>
          <BookingEnquiryForm defaultDrop={route.to} />
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          <article className="content-prose">
            <h2>Route Overview</h2>
            <p>{route.overview}</p>
            <h2>Pickup Details</h2>
            <p>{route.pickupDetails}</p>
            <h2>Drop Details</h2>
            <p>{route.dropDetails}</p>
            <h2>Approx Travel Time</h2>
            <p>{route.travelTime}</p>
            <h2>Fare Estimate</h2>
            <p>{route.fareEstimate}</p>
            <h2>Travel Advice</h2>
            <ul className="space-y-2 text-slate-700">
              {route.advice.map((item) => (
                <li className="flex gap-2" key={item}>
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-nizamiGold" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <aside className="space-y-4">
            <div className="rounded-lg border border-emerald-100 bg-white p-5 shadow-soft">
              <h2 className="text-2xl font-black text-nizamiInk">Vehicle Options</h2>
              <div className="mt-4 grid gap-3">
                {fleet.map((vehicle) => (
                  <div className="rounded-md bg-emerald-50 p-3" key={vehicle.name}>
                    <p className="font-bold text-nizamiInk">{vehicle.name}</p>
                    <p className="text-sm text-slate-700">{vehicle.seating} · {vehicle.luggage}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-emerald-100 bg-white p-5 shadow-soft">
              <h2 className="text-2xl font-black text-nizamiInk">Why book with us?</h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>Direct WhatsApp enquiry with trip details</li>
                <li>Family and group vehicle options</li>
                <li>Airport, station and hotel pickup planning</li>
                <li>Estimate shared before confirmation</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-emerald-50 px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black text-nizamiInk">FAQs for {route.from} to {route.to}</h2>
          <div className="mt-6">
            <FAQAccordion faqs={route.faqs} />
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-black text-nizamiInk">Related Routes</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {related.map((item) => (
                <a className="focus-ring rounded-lg border border-emerald-100 p-4 font-bold text-nizamiGreen shadow-soft hover:border-nizamiGreen" href={`/routes/${item.slug}`} key={item.slug}>
                  {item.from} to {item.to}
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <InternalLinksSection />
    </>
  );
}
