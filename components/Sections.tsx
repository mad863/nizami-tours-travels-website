import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";
import { business } from "@/data/business";
import { fleet } from "@/data/fleet";
import { publishedRoutes } from "@/data/routes";
import { services } from "@/data/services";
import { CallNowButton, WhatsAppButton } from "./Buttons";
import { BookingEnquiryForm } from "./BookingEnquiryForm";
import { FleetCard, RouteCard, ServiceCard, TestimonialCard } from "./Cards";
import { FAQAccordion } from "./FAQAccordion";
import { commonFaqs } from "@/data/faqs";
import { hasPhoneNumber, hasWhatsappNumber, phoneHref } from "@/lib/whatsapp";

export function SectionHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? <p className="text-sm font-bold uppercase tracking-wide text-nizamiGold">{eyebrow}</p> : null}
      <h2 className="mt-2 text-3xl font-black text-nizamiInk md:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-base leading-7 text-slate-700">{description}</p> : null}
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-emerald-50 to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div>
          <p className="inline-flex rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-nizamiGreen">
            Direct Goa taxi booking
          </p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-nizamiInk md:text-6xl">Trusted Goa Airport Taxi & Local Cab Service</h1>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Airport transfers, sightseeing tours, family taxis and group travel across Goa.
          </p>
          <div className="mt-6 grid gap-3 sm:flex">
            <WhatsAppButton />
            <CallNowButton />
          </div>
          <div className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
            {["Dabolim & Mopa airport", "Family and group vehicles", "Clear estimate before booking"].map((item) => (
              <div className="flex items-center gap-2" key={item}>
                <CheckCircle2 className="h-5 w-5 text-nizamiGreen" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-emerald-100 bg-white shadow-soft">
          {/* Replace this clean placeholder visual with real vehicle photos when available. */}
          <Image
            src="/images/goa-taxi-hero.svg"
            alt="Taxi service in Goa for airport transfers, families and group travel"
            width={1200}
            height={720}
            priority
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
          <p className="text-lg font-black text-nizamiInk">Quick Booking Enquiry</p>
          <p className="mt-1 text-sm text-slate-600">Send trip details directly on WhatsApp.</p>
          <div className="mt-4">
            <BookingEnquiryForm />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Services" title="Taxi Services for Goa Travelers" description="Airport transfers, local movement, sightseeing and outstation travel with vehicle choices for different group sizes." />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PopularRoutesSection() {
  return (
    <section className="bg-emerald-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Popular routes" title="Airport, Station and Hotel Transfers" description="Start with these launch pages. More route guides can be added weekly using the same data structure." />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {publishedRoutes.slice(0, 6).map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link className="focus-ring inline-flex rounded-md border border-nizamiGreen px-5 py-3 text-sm font-bold text-nizamiGreen hover:bg-white" href="/routes/goa-airport-to-calangute">
            View route examples
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FleetSection({ limit }: { limit?: number }) {
  const vehicles = limit ? fleet.slice(0, limit) : fleet;
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Fleet" title="Vehicles for Couples, Families and Groups" description="Choose based on passengers, luggage and travel distance. Final vehicle availability is confirmed before booking." />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <FleetCard key={vehicle.name} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  const items = [
    "Direct contact with a local Goa taxi business",
    "Useful planning for airport, station and hotel pickup",
    "Vehicle options for families, groups and luggage",
    "Simple WhatsApp-first booking flow",
    "No fake prices or unsupported claims",
    "Scalable route guides for better traveler information"
  ];

  return (
    <section className="bg-white px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Why choose us" title="Built for Clear, Direct Taxi Booking" />
        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div className="flex gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-4" key={item}>
              <CheckCircle2 className="h-5 w-5 shrink-0 text-nizamiGreen" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-800">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-emerald-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Reviews" title="Customer Reviews" description="Verified customer reviews will be added only after customers share permission to publish them." />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <TestimonialCard
            name="Review policy"
            context="Verified customers only"
            quote="We publish only genuine customer feedback from completed bookings. No invented ratings or testimonials are used on this website."
          />
          <TestimonialCard
            name="Family travel"
            context="Airport and hotel transfers"
            quote="For family bookings, share passenger count, luggage and hotel details so the most suitable vehicle can be suggested before confirmation."
          />
          <TestimonialCard
            name="Group travel"
            context="Winger and Tempo Traveller enquiries"
            quote="For group trips, send the itinerary and luggage details early so availability can be checked for the right seating capacity."
          />
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="px-4 py-12" id="booking">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-nizamiGold">Contact</p>
          <h2 className="mt-2 text-3xl font-black text-nizamiInk">Book a Taxi in Goa</h2>
          <div className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
            {hasPhoneNumber() ? (
              <p>
                Phone: <a className="font-bold text-nizamiGreen" href={phoneHref()}>{business.phone}</a>
              </p>
            ) : null}
            {hasWhatsappNumber() ? <p>WhatsApp: {business.whatsapp}</p> : null}
            {business.email ? <p>Email: {business.email}</p> : null}
            <p>Address: {business.address}</p>
            <p>Hours: {business.hours}</p>
            {business.socialProfiles.justdial ? (
              <p>
                Justdial:{" "}
                <a className="font-bold text-nizamiGreen" href={business.socialProfiles.justdial} target="_blank" rel="noopener noreferrer">
                  View business profile
                </a>
              </p>
            ) : null}
          </div>
          <div className="mt-5 grid gap-3 sm:flex">
            <WhatsAppButton />
            <CallNowButton />
          </div>
          <div className="mt-6 overflow-hidden rounded-lg border border-emerald-200 bg-emerald-50">
            {business.mapEmbedUrl ? (
              <iframe
                title={`${business.name} map`}
                src={business.mapEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : null}
            <div className="p-5">
            <div className="flex items-center gap-2 font-bold text-nizamiInk">
              <MapPin className="h-5 w-5 text-nizamiGreen" aria-hidden="true" />
              Serving travelers across Goa
            </div>
            <p className="mt-2 text-sm text-slate-700">Airport transfers, hotel pickup, railway station transfers and sightseeing taxi enquiries are handled across North Goa and South Goa.</p>
            </div>
          </div>
        </div>
        <BookingEnquiryForm />
      </div>
    </section>
  );
}

export function HomeFaqSection() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <SectionHeader eyebrow="FAQ" title="Goa Taxi Booking Questions" />
        <div className="mt-8">
          <FAQAccordion faqs={commonFaqs} />
        </div>
      </div>
    </section>
  );
}

export function InternalLinksSection({ title = "Helpful Taxi Pages" }: { title?: string }) {
  const links = [
    { href: "/goa-airport-taxi", label: "Goa Airport Taxi" },
    { href: "/fleet", label: "Fleet" },
    { href: "/goa-sightseeing-taxi", label: "Goa Sightseeing Taxi" },
    { href: "/routes/goa-airport-to-calangute", label: "Airport to Calangute" },
    { href: "/routes/goa-airport-to-palolem", label: "Airport to Palolem" },
    { href: "/blog/goa-airport-taxi-price-guide", label: "Airport Taxi Price Guide" },
    { href: "/contact", label: "Contact" }
  ];

  return (
    <section className="bg-emerald-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-black text-nizamiInk">{title}</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map((link) => (
            <Link className="focus-ring rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-bold text-nizamiGreen hover:border-nizamiGreen" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
