import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";
import { business } from "@/data/business";
import { publishedRoutes } from "@/data/routes";
import { services } from "@/data/services";
import { CallNowButton, WhatsAppButton } from "./Buttons";
import { BookingEnquiryForm } from "./BookingEnquiryForm";
import { RouteCard, ServiceCard } from "./Cards";
import { FAQAccordion } from "./FAQAccordion";
import { commonFaqs } from "@/data/faqs";
import { fleet } from "@/data/fleet";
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
    <section className="relative min-h-screen overflow-hidden bg-[#06111f] text-white">
      <Image
        src="/images/banner/hero-banner.webp"
        alt="Premium taxi and tour service in Goa"
        fill
        priority
        sizes="100vw"
        className="luxury-hero-image object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#06111f]/95 via-[#06111f]/72 to-[#071426]/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(214,178,94,0.22),transparent_34%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.12),transparent_26%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 pb-14 pt-28 md:grid-cols-[1.05fr_0.95fr] lg:pt-32">
        <div className="luxury-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[#d6b25e] shadow-2xl backdrop-blur-md">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Luxury Goa Travel
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-normal text-white md:text-7xl">
            Premium Taxi & Tour Service in Goa
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-slate-100 md:text-2xl">
            Airport Transfers • Sightseeing Tours • Tempo Traveller • Family Trips • Outstation Travel
          </p>
          <div className="mt-8 grid gap-3 sm:flex">
            <WhatsAppButton />
            <CallNowButton />
          </div>
          <div className="mt-8 grid gap-3 text-sm text-slate-100 sm:grid-cols-3">
            {["Dabolim & Mopa airport", "Premium family fleet", "Goa, Karnataka, Maharashtra, Kerala"].map((item) => (
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 p-3 backdrop-blur-md" key={item}>
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#d6b25e]" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="luxury-fade-up luxury-delay rounded-3xl border border-white/20 bg-white/12 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.38)] backdrop-blur-xl md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#d6b25e]">Reserve your ride</p>
              <p className="mt-2 text-2xl font-black text-white">Luxury Booking Enquiry</p>
            </div>
            <div className="hidden rounded-2xl border border-[#d6b25e]/30 bg-[#d6b25e]/15 px-4 py-3 text-sm font-bold text-[#f5dfaa] sm:block">
              WhatsApp first
            </div>
          </div>
          <div className="[&_form]:border-white/15 [&_form]:bg-white/95 [&_form]:shadow-none">
            <BookingEnquiryForm />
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
    <section className="bg-[#071426] px-4 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#d6b25e]">Premium fleet</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">Choose Your Perfect Ride</h2>
          <p className="mt-4 text-base leading-7 text-slate-300">Luxury comfort for couples, families and groups across Goa and nearby states.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {vehicles.map((vehicle) => (
            <article
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-[0_24px_70px_rgba(0,0,0,0.25)] transition duration-500 hover:-translate-y-2 hover:border-[#d6b25e]/60 hover:bg-white/[0.09]"
              key={vehicle.name}
            >
              <div className="relative h-52 overflow-hidden">
                {vehicle.image ? (
                  <Image src={vehicle.image} alt={`${vehicle.name} taxi in Goa`} fill sizes="(min-width: 1280px) 17vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#071426] via-[#10233b] to-[#071426] px-5 text-center">
                    <Sparkles className="h-9 w-9 text-[#d6b25e]" aria-hidden="true" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.24em] text-[#d6b25e]">Image Coming Soon</p>
                    <p className="mt-2 text-sm leading-5 text-slate-200">Real vehicle photo will be added after confirmation.</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#06111f] via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-black text-white">{vehicle.name}</h3>
                <dl className="mt-4 grid gap-3 text-sm text-slate-200">
                  <div><dt className="font-bold text-[#d6b25e]">Capacity</dt><dd>{vehicle.seating}</dd></div>
                  <div><dt className="font-bold text-[#d6b25e]">Luggage</dt><dd>{vehicle.luggage}</dd></div>
                  <div><dt className="font-bold text-[#d6b25e]">AC</dt><dd>{vehicle.ac}</dd></div>
                  <div><dt className="font-bold text-[#d6b25e]">Best for</dt><dd>{vehicle.bestFor}</dd></div>
                </dl>
                <div className="mt-5">
                  <WhatsAppButton label="Book Vehicle" message={`Hi Nizami Tours And Travels, I want to book ${vehicle.name} in Goa. Please share availability and price.`} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DestinationsSection() {
  const destinations = [
    ["Agonda", "/images/gallery/agonda-beach.jpg"],
    ["Benaulim", "/images/gallery/benaulim-beach 1.jpg"],
    ["Betul", "/images/gallery/betul-bridge.jpeg"],
    ["Cabo de Rama", "/images/gallery/cabo-de-rama-cliff.jpg"],
    ["Cavelossim", "/images/gallery/cavelossim-beach.jpeg"],
    ["Bogmalo", "/images/gallery/vasco-da-gama-bogmalo.jpg"]
  ];

  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Goa destinations" title="Curated Routes, Beaches & Getaways" description="Airport transfers, beach drops, temple trips, waterfall tours and outstation travel with comfortable vehicles." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map(([name, image]) => (
            <article className="group relative h-72 overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(7,20,38,0.14)]" key={name}>
              <Image src={image} alt={`${name} taxi and tour destination`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06111f]/90 via-[#06111f]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d6b25e]">Taxi tour</p>
                <h3 className="mt-2 text-3xl font-black text-white">{name}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const gallery = [
    { src: "/images/gallery/agonda-beach.jpg", title: "Agonda Beach" },
    { src: "/images/gallery/agonda-beach 1.jpeg", title: "Agonda Beach" },
    { src: "/images/gallery/agonda-village.jpg", title: "Agonda Village" },
    { src: "/images/gallery/benaukim-beach-sunset.jpeg", title: "Benaulim Beach Sunset" },
    { src: "/images/gallery/benaulim-beach 1.jpg", title: "Benaulim Beach" },
    { src: "/images/gallery/benaulim-beach2.jpg", title: "Benaulim Beach" },
    { src: "/images/gallery/betul-bridge.jpeg", title: "Betul Bridge" },
    { src: "/images/gallery/betul-morning.jpeg", title: "Betul Morning" },
    { src: "/images/gallery/cabo-de-rama-beach1.jpg", title: "Cabo de Rama Beach" },
    { src: "/images/gallery/cabo-de-rama-cliff.jpg", title: "Cabo de Rama Cliff" },
    { src: "/images/gallery/cabo-de-rama-serene.jpg", title: "Cabo de Rama" },
    { src: "/images/gallery/cavelossim-beach.jpeg", title: "Cavelossim Beach" },
    { src: "/images/gallery/vasco-da-gama-bogmalo.jpg", title: "Bogmalo Beach, Vasco da Gama" }
  ];

  return (
    <section className="bg-[#06111f] px-4 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#d6b25e]">Gallery</p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">Travel Moments Across the Coast</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-300">Explore comfortable Goa airport transfers, sightseeing tours, beach trips and outstation journeys.</p>
        </div>
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {gallery.map((item, index) => (
            <figure className="group mb-5 break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl" key={item.src}>
              <div className={`relative ${index % 3 === 1 ? "h-96" : "h-72"}`}>
                <Image
                  src={item.src}
                  alt={`${item.title} travel photograph by Nizami Tours and Travels Goa`}
                  fill
                  loading="lazy"
                  quality={90}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06111f]/75 to-transparent opacity-80 transition group-hover:opacity-40" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-lg font-black text-white">{item.title}</figcaption>
              </div>
            </figure>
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
    <section className="bg-[#f8fafc] px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Testimonials" title="Google Reviews Coming Soon" description="Real customer reviews will be added only after they are available and approved. No fake reviews are used." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["Verified reviews only", "Google review cards will be connected when genuine customer feedback is available."],
            ["Family-first service", "Share passenger count, luggage and hotel details so the right vehicle can be suggested."],
            ["Group travel ready", "Winger and Tempo Traveller enquiries are handled with itinerary and luggage planning."]
          ].map(([title, copy]) => (
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_55px_rgba(7,20,38,0.08)]" key={title}>
              <div className="flex gap-1 text-[#d6b25e]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => <Star className="h-5 w-5 fill-current" key={star} />)}
              </div>
              <h3 className="mt-5 text-xl font-black text-[#071426]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#d6b25e]">Google reviews</p>
            </article>
          ))}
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
