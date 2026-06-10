"use client";

import { Phone, MessageCircle } from "lucide-react";
import { business } from "@/data/business";
import { hasPhoneNumber, hasWhatsappNumber, phoneHref, whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppButton({ label = "Book on WhatsApp", message }: { label?: string; message?: string }) {
  const configured = hasWhatsappNumber();

  return (
    <a
      className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-nizamiGreen px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-nizamiGreenDark"
      href={whatsappUrl(message)}
      target={configured ? "_blank" : undefined}
      rel={configured ? "noopener noreferrer" : undefined}
      aria-label={label}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {label}
    </a>
  );
}

export function CallNowButton({ label = "Call Now" }: { label?: string }) {
  const configured = hasPhoneNumber();

  return (
    <a
      className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-nizamiGreen px-5 py-3 text-sm font-bold text-nizamiGreen transition hover:bg-emerald-50"
      href={configured ? phoneHref() : "/contact#booking"}
      aria-label={label}
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      {label}
    </a>
  );
}

export function FloatingWhatsAppButton() {
  const configured = hasWhatsappNumber();

  return (
    <a
      href={whatsappUrl()}
      target={configured ? "_blank" : undefined}
      rel={configured ? "noopener noreferrer" : undefined}
      className="focus-ring fixed bottom-4 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-nizamiGreen text-white shadow-2xl transition hover:bg-nizamiGreenDark sm:h-auto sm:w-auto sm:gap-2 sm:rounded-md sm:px-5 sm:py-3"
      aria-label="Book taxi on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-sm font-bold sm:inline">WhatsApp Booking</span>
    </a>
  );
}
