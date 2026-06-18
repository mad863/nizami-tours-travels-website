import Image from "next/image";
import Link from "next/link";
import { MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton, WhatsAppButton } from "@/components/Buttons";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import type { TravelGuide } from "@/data/travel-guides";
import { absoluteUrl, breadcrumbsJsonLd } from "@/lib/seo";

const ctaText = "Need a comfortable taxi for your Goa trip? Call or WhatsApp Nizami Tours & Travels Goa at 9822845066.";

function GuideCta({ title = "Plan your Goa taxi comfortably" }: { title?: string }) {
  return (
    <aside className="my-10 rounded-3xl border border-[#d6b25e]/30 bg-[#071426] p-6 text-white shadow-[0_26px_70px_rgba(7,20,38,0.22)] md:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.26em] text-[#d6b25e]">Taxi planning</p>
      <h2 className="mt-3 text-2xl font-black md:text-3xl">{title}</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-200">{ctaText}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton />
        <CallNowButton />
      </div>
    </aside>
  );
}

export function TravelGuidePage({ guide }: { guide: TravelGuide }) {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.metaDescription,
    image: absoluteUrl(guide.image),
    author: {
      "@type": "Organization",
      name: "Nizami Tours & Travels Goa"
    },
    publisher: {
      "@type": "Organization",
      name: "Nizami Tours & Travels Goa"
    },
    mainEntityOfPage: absoluteUrl(guide.slug)
  };

  return (
    <>
      <SEOJsonLd data={breadcrumbsJsonLd([{ name: "Home", href: "/" }, { name: guide.h1, href: guide.slug }])} />
      <SEOJsonLd data={articleJsonLd} />
      <Breadcrumbs items={[{ label: guide.h1, href: guide.slug }]} />
      <section className="relative isolate overflow-hidden bg-[#06111f] text-white">
        <Image src={guide.image} alt={guide.imageAlt} fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#06111f]/95 via-[#06111f]/78 to-[#06111f]/48" />
        <div className="relative mx-auto grid min-h-[70vh] max-w-7xl items-center gap-10 px-4 py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[#d6b25e] backdrop-blur">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Goa travel guide
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">{guide.h1}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-100">{guide.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton />
              <CallNowButton />
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#d6b25e]">Best for</p>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-100">
              {guide.bestFor.map((item) => (
                <li className="flex gap-3" key={item}>
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#d6b25e]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <article className="bg-white px-4 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="max-w-none">
            {guide.sections.map((section, index) => (
              <section className="mb-10" key={section.heading}>
                <h2 className="text-3xl font-black leading-tight text-[#071426]">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p className="mt-4 text-base leading-8 text-slate-700" key={paragraph}>{paragraph}</p>
                ))}
                {index === 2 ? <GuideCta title={guide.midCtaTitle} /> : null}
              </section>
            ))}
            <GuideCta title="Book a clean, comfortable taxi for this trip" />
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-soft">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-nizamiGold">Quick links</p>
              <nav className="mt-4 grid gap-3 text-sm font-bold text-[#071426]">
                <Link href="/goa-airport-taxi">Goa Airport Taxi</Link>
                <Link href="/goa-sightseeing-taxi">Goa Sightseeing Taxi</Link>
                <Link href="/fleet">Fleet Options</Link>
                <Link href="/blog">Goa Taxi Guides</Link>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
            <div className="rounded-3xl border border-[#d6b25e]/30 bg-[#fffaf0] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-nizamiGold" aria-hidden="true" />
                <div>
                  <p className="font-black text-[#071426]">Service area</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">Goa, Karnataka, Maharashtra and Kerala for airport transfers, sightseeing tours, family trips, Tempo Traveller rental and outstation taxi enquiries.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
