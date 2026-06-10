import Link from "next/link";
import { business } from "@/data/business";
import { publishedRoutes } from "@/data/routes";
import { publishedBlogPosts } from "@/data/blog";
import { services } from "@/data/services";
import { CallNowButton, WhatsAppButton } from "./Buttons";

export function Footer() {
  return (
    <footer className="border-t border-emerald-100 bg-emerald-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="text-xl font-black">{business.name}</p>
          <p className="mt-3 text-sm leading-6 text-emerald-50">
            Goa airport taxi, local cab, sightseeing and group travel service for families, tourists and hotel guests.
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
          <p className="font-bold text-nizamiGold">Guides</p>
          <ul className="mt-3 space-y-2 text-sm text-emerald-50">
            {publishedBlogPosts.slice(0, 5).map((post) => (
              <li key={post.slug}>
                <Link className="hover:text-white" href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-emerald-800 px-4 py-4 text-center text-xs text-emerald-100">
        © {new Date().getFullYear()} {business.name}. Direct taxi booking for Goa travelers.
      </div>
    </footer>
  );
}
