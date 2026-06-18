"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CallNowButton, WhatsAppButton } from "./Buttons";

type LensImage = {
  src: string;
  title: string;
  alt: string;
};

type LensGroup = {
  title: string;
  description: string;
  images: LensImage[];
};

const locationGroups: LensGroup[] = [
  {
    title: "Agonda",
    description: "Quiet South Goa beach days, village drives and peaceful coastal routes for families and couples.",
    images: [
      { src: "/images/gallery/agonda-beach.jpg", title: "Agonda Beach", alt: "Agonda Beach photograph captured by Nizami Tours and Travels Goa" },
      { src: "/images/gallery/agonda-beach 1.jpeg", title: "Agonda Beach", alt: "Agonda Beach shoreline photograph captured by Nizami Tours and Travels Goa" },
      { src: "/images/gallery/agonda-village.jpg", title: "Agonda Village", alt: "Agonda Village travel photograph captured by Nizami Tours and Travels Goa" }
    ]
  },
  {
    title: "Benaulim Beach",
    description: "Soft sunsets, family-friendly sands and relaxed South Goa taxi routes near Margao and Colva.",
    images: [
      { src: "/images/gallery/benaukim-beach-sunset.jpeg", title: "Benaulim Beach Sunset", alt: "Benaulim Beach sunset photograph captured by Nizami Tours and Travels Goa" },
      { src: "/images/gallery/benaulim-beach 1.jpg", title: "Benaulim Beach", alt: "Benaulim Beach photograph captured by Nizami Tours and Travels Goa" },
      { src: "/images/gallery/benaulim-beach2.jpg", title: "Benaulim Beach", alt: "Benaulim Beach coastal photograph captured by Nizami Tours and Travels Goa" }
    ]
  },
  {
    title: "Betul",
    description: "A quieter coastal pocket with fishing village character, river views and slow Goa travel moments.",
    images: [
      { src: "/images/gallery/betul-morning.jpeg", title: "Betul Morning", alt: "Betul morning travel photograph captured by Nizami Tours and Travels Goa" },
      { src: "/images/gallery/betul-bridge.jpeg", title: "Betul Bridge", alt: "Betul Bridge photograph captured by Nizami Tours and Travels Goa" }
    ]
  },
  {
    title: "Cabo de Rama",
    description: "Dramatic cliffs, beach views and one of South Goa's most scenic sightseeing taxi routes.",
    images: [
      { src: "/images/gallery/cabo-de-rama-beach1.jpg", title: "Cabo de Rama Beach", alt: "Cabo de Rama Beach photograph captured by Nizami Tours and Travels Goa" },
      { src: "/images/gallery/cabo-de-rama-cliff.jpg", title: "Cabo de Rama Cliff", alt: "Cabo de Rama Cliff photograph captured by Nizami Tours and Travels Goa" },
      { src: "/images/gallery/cabo-de-rama-serene.jpg", title: "Cabo de Rama", alt: "Cabo de Rama serene view photograph captured by Nizami Tours and Travels Goa" }
    ]
  },
  {
    title: "Cavelossim Beach",
    description: "Premium South Goa beach scenery for resort stays, family holidays and relaxed coastal drives.",
    images: [{ src: "/images/gallery/cavelossim-beach.jpeg", title: "Cavelossim Beach", alt: "Cavelossim Beach photograph captured by Nizami Tours and Travels Goa" }]
  },
  {
    title: "Bogmalo Beach, Vasco da Gama",
    description: "A convenient coastal stop near Vasco, useful for airport-area stays and relaxed local taxi plans.",
    images: [{ src: "/images/gallery/vasco-da-gama-bogmalo.jpg", title: "Bogmalo Beach, Vasco da Gama", alt: "Bogmalo Beach Vasco da Gama photograph captured by Nizami Tours and Travels Goa" }]
  }
];

export function ExploreGoaLensSection() {
  const [active, setActive] = useState<{ groupIndex: number; imageIndex: number } | null>(null);
  const touchStartX = useRef<number | null>(null);
  const activeGroup = active ? locationGroups[active.groupIndex] : null;
  const activeImage = activeGroup && active ? activeGroup.images[active.imageIndex] : null;
  const currentCount = activeGroup && active ? `${activeGroup.title} · ${active.imageIndex + 1} of ${activeGroup.images.length}` : "";

  const closeLightbox = useCallback(() => setActive(null), []);

  const navigate = useCallback((direction: -1 | 1) => {
    setActive((current) => {
      if (!current) return current;
      const group = locationGroups[current.groupIndex];
      const nextIndex = (current.imageIndex + direction + group.images.length) % group.images.length;
      return { ...current, imageIndex: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") navigate(-1);
      if (event.key === "ArrowRight") navigate(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, closeLightbox, navigate]);

  return (
    <section className="overflow-hidden bg-[#06111f] px-4 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#d6b25e]">Original travel gallery</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">Goa Through Our Lens</h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Photographs from Goa routes, beach drives, family trips and outstation journeys captured by Nizami Tours & Travels.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {locationGroups.map((group, groupIndex) => {
            const featured = group.images[0];

            return (
              <article
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-[0_28px_80px_rgba(0,0,0,0.28)] transition duration-500 hover:-translate-y-1 hover:border-[#d6b25e]/60 hover:bg-white/[0.09]"
                key={group.title}
              >
                <button
                  className="focus-ring relative block aspect-[4/3] w-full overflow-hidden text-left"
                  onClick={() => setActive({ groupIndex, imageIndex: 0 })}
                  type="button"
                  aria-label={`Open ${featured.title} photo`}
                >
                  <Image
                    src={featured.src}
                    alt={featured.alt}
                    fill
                    loading="lazy"
                    quality={92}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06111f]/92 via-[#06111f]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d6b25e]">Location {String(groupIndex + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-3xl font-black text-white">{featured.title}</h3>
                  </div>
                </button>
                <div className="p-6">
                  <h4 className="text-2xl font-black text-white">{group.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{group.description}</p>
                  {group.images.length > 1 ? (
                    <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
                      {group.images.map((image, imageIndex) => (
                        <figure className="w-32 shrink-0" key={image.src}>
                          <button
                            className="focus-ring relative block h-20 w-full overflow-hidden rounded-2xl border border-white/10"
                            onClick={() => setActive({ groupIndex, imageIndex })}
                            type="button"
                            aria-label={`Open ${image.title} photo`}
                          >
                            <Image
                              src={image.src}
                              alt={image.alt}
                              fill
                              loading="lazy"
                              quality={88}
                              sizes="128px"
                              className="object-cover transition duration-500 hover:scale-110"
                            />
                          </button>
                          <figcaption className="mt-2 text-xs font-bold text-[#d6b25e]">{image.title}</figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-[#d6b25e]/30 bg-white/[0.08] p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur md:p-8">
          <h3 className="text-3xl font-black text-white">Want to explore these beautiful places?</h3>
          <p className="mt-3 text-base leading-7 text-slate-200">Call or WhatsApp Nizami Tours & Travels Goa at 9822845066.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <CallNowButton label="Call Now (9822845066)" />
            <WhatsAppButton label="WhatsApp (9822845066)" />
          </div>
        </div>
      </div>

      {active && activeGroup && activeImage ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030914]/92 p-4 backdrop-blur-md"
          onClick={closeLightbox}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = event.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 48) navigate(delta > 0 ? -1 : 1);
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0].clientX;
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeGroup.title} gallery lightbox`}
        >
          <div className="relative flex h-full max-h-[92vh] w-full max-w-6xl flex-col" onClick={(event) => event.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-white shadow-2xl backdrop-blur">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d6b25e]">{currentCount}</p>
                <p className="mt-1 text-lg font-black">{activeImage.title}</p>
              </div>
              <button
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                onClick={closeLightbox}
                type="button"
                aria-label="Close gallery"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                priority
                quality={95}
                sizes="100vw"
                className="object-contain"
              />
              {activeGroup.images.length > 1 ? (
                <>
                  <button
                    className="focus-ring absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#06111f]/75 text-white shadow-2xl backdrop-blur transition hover:bg-[#d6b25e] hover:text-[#06111f] md:left-5"
                    onClick={() => navigate(-1)}
                    type="button"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-7 w-7" aria-hidden="true" />
                  </button>
                  <button
                    className="focus-ring absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#06111f]/75 text-white shadow-2xl backdrop-blur transition hover:bg-[#d6b25e] hover:text-[#06111f] md:right-5"
                    onClick={() => navigate(1)}
                    type="button"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-7 w-7" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {activeGroup.images.map((image, imageIndex) => (
                <button
                  className={`focus-ring relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border transition ${imageIndex === active.imageIndex ? "border-[#d6b25e]" : "border-white/15 opacity-70 hover:opacity-100"}`}
                  key={image.src}
                  onClick={() => setActive({ groupIndex: active.groupIndex, imageIndex })}
                  type="button"
                  aria-label={`View ${image.title}`}
                >
                  <Image src={image.src} alt={image.alt} fill loading="lazy" quality={80} sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

    </section>
  );
}
