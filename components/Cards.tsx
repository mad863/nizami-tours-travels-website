import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Briefcase, Users } from "lucide-react";
import type { Service } from "@/data/services";
import type { RoutePage } from "@/data/routes";
import type { Vehicle } from "@/data/fleet";
import { WhatsAppButton } from "./Buttons";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="rounded-lg border border-emerald-100 bg-white p-5 shadow-soft">
      <p className="text-xs font-bold uppercase tracking-wide text-nizamiGold">{service.eyebrow}</p>
      <h3 className="mt-2 text-xl font-black text-nizamiInk">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-700">{service.description}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-700">
        {service.highlights.map((item) => (
          <li className="flex gap-2" key={item}>
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-nizamiGold" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Link className="focus-ring mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-nizamiGreen" href={service.href}>
        View service <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function RouteCard({ route }: { route: RoutePage }) {
  return (
    <article className="rounded-lg border border-emerald-100 bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-nizamiGold">{route.from}</p>
      <h3 className="mt-1 text-xl font-black text-nizamiInk">Taxi to {route.to}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-700">{route.overview}</p>
      <p className="mt-3 text-sm font-semibold text-slate-800">{route.travelTime}</p>
      <Link className="focus-ring mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-nizamiGreen" href={`/routes/${route.slug}`}>
        Route details <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function FleetCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="overflow-hidden rounded-lg border border-emerald-100 bg-white shadow-soft">
      <div className="relative h-52 overflow-hidden bg-[#071426]">
        {vehicle.image ? (
          <Image
            src={vehicle.image}
            alt={`${vehicle.name} taxi in Goa`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#071426] via-[#10233b] to-[#071426] px-6 text-center text-white">
            <Users className="h-10 w-10 text-nizamiGold" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.28em] text-nizamiGold">Image Coming Soon</p>
            <p className="mt-2 text-sm text-slate-200">Real vehicle photo will be added after confirmation.</p>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06111f]/70 via-transparent to-transparent" />
      </div>
      <div className="p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-black text-nizamiInk">{vehicle.name}</h3>
        <Users className="h-6 w-6 text-nizamiGold" aria-hidden="true" />
      </div>
      <dl className="mt-4 grid gap-3 text-sm">
        <div>
          <dt className="font-bold text-slate-900">Seating</dt>
          <dd className="text-slate-700">{vehicle.seating}</dd>
        </div>
        <div>
          <dt className="font-bold text-slate-900">Best use</dt>
          <dd className="text-slate-700">{vehicle.bestFor}</dd>
        </div>
        <div>
          <dt className="font-bold text-slate-900">Luggage</dt>
          <dd className="text-slate-700">{vehicle.luggage}</dd>
        </div>
        <div className="flex gap-2">
          <Briefcase className="mt-0.5 h-4 w-4 text-nizamiGold" aria-hidden="true" />
          <dd className="text-slate-700">{vehicle.familyGroup}</dd>
        </div>
      </dl>
      <div className="mt-5">
        <WhatsAppButton label="Book this vehicle" message={`Hi Nizami Tours And Travels, I want to book ${vehicle.name} in Goa. Please share availability and price.`} />
      </div>
      </div>
    </article>
  );
}

export function TestimonialCard({ quote, name, context }: { quote: string; name: string; context: string }) {
  return (
    <figure className="rounded-lg border border-emerald-100 bg-white p-5 shadow-soft">
      <blockquote className="text-sm leading-6 text-slate-700">“{quote}”</blockquote>
      <figcaption className="mt-4">
        <p className="font-bold text-nizamiInk">{name}</p>
        <p className="text-sm text-slate-600">{context}</p>
      </figcaption>
    </figure>
  );
}
