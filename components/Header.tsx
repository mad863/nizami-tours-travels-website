"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { business, siteNav } from "@/data/business";
import { CallNowButton, WhatsAppButton } from "./Buttons";
import { hasPhoneNumber, phoneHref } from "@/lib/whatsapp";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="focus-ring rounded-sm" aria-label="Nizami Tours And Travels home">
          <span className="block text-lg font-black text-nizamiGreen">{business.shortName}</span>
          <span className="block text-xs font-semibold uppercase tracking-wide text-nizamiGold">Taxi Service Goa</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-semibold text-slate-700 lg:flex" aria-label="Main navigation">
          {siteNav.map((item) => (
            <Link className="focus-ring rounded-sm hover:text-nizamiGreen" key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <CallNowButton label={hasPhoneNumber() ? business.phone : "Call Now"} />
          <WhatsAppButton label="WhatsApp" />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a className="focus-ring rounded-md border border-emerald-200 p-3 text-nizamiGreen" href={hasPhoneNumber() ? phoneHref() : "/contact#booking"} aria-label="Call now">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            className="focus-ring rounded-md border border-emerald-200 p-3 text-nizamiGreen"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-emerald-100 bg-white px-4 py-4 lg:hidden">
          <nav className="mx-auto grid max-w-6xl gap-3 text-base font-semibold" aria-label="Mobile navigation">
            {siteNav.map((item) => (
              <Link className="focus-ring rounded-md px-2 py-2 hover:bg-emerald-50" key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className="grid gap-2 pt-2 sm:grid-cols-2">
              <CallNowButton />
              <WhatsAppButton />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
