import Link from "next/link";
import Image from "next/image";
import { business } from "@/data/business";
import { publishedRoutes } from "@/data/routes";
import { services } from "@/data/services";
import { CallNowButton, WhatsAppButton } from "./Buttons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06111f] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <Image src="/images/logo/logo-main.png" alt="Nizami Tours And Travels logo" width={220} height={74} className="h-16 w-auto rounded-xl object-contain" />
          <p className="mt-3 text-sm leading-6 text-emerald-50">
            Premium taxi, tour and group travel service for Goa, Karnataka, Maharashtra and Kerala.
          </p>
          {business.socialProfiles.justdial ? (
            <a className="mt-3 inline-flex text-sm font-bold text-nizamiGold hover:text-white" href={business.socialProfiles.justdial} target="_blank" rel="noopener noreferrer">
              Justdial profile
            </a>
          ) : null}
          <div className="mt-4 grid gap-2">
            <WhatsAppButton label="Book Taxi" />
            <CallNowButton />
          </div>
        </div>
        <div>
          <p className="font-bold text-nizamiGold">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-emerald-50">
            {services.map((service) => (
              <li key={service.href}>
                <Link className="hover:text-white" href={service.href}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-nizamiGold">Popular Routes</p>
          <ul className="mt-3 space-y-2 text-sm text-emerald-50">
            {publishedRoutes.slice(0, 6).map((route) => (
              <li key={route.slug}>
                <Link className="hover:text-white" href={`/routes/${route.slug}`}>
                  {route.from} to {route.to}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-nizamiGold">Service Area</p>
          <ul className="mt-3 space-y-2 text-sm text-emerald-50">
            {["Goa", "Karnataka", "Maharashtra", "Kerala"].map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm font-bold text-nizamiGold">Phone</p>
          <a className="mt-2 inline-flex text-sm text-emerald-50 hover:text-white" href="tel:+919822845066">9822845066</a>
        </div>
      </div>
      <div className="border-t border-emerald-800 px-4 py-4 text-center text-xs text-emerald-100">
        © {new Date().getFullYear()} {business.name}. Direct taxi booking for Goa travelers.
      </div>
    </footer>
  );
}
