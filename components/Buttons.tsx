"use client";

import { Phone, MessageCircle } from "lucide-react";
import { business } from "@/data/business";
import { hasPhoneNumber, hasWhatsappNumber, phoneHref, whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppButton({ label = "Book on WhatsApp", message }: { label?: string; message?: string }) {
  const configured = hasWhatsappNumber();

  return (
    <a
      className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d6b25e] px-6 py-3 text-sm font-black text-[#06111f] shadow-[0_18px_35px_rgba(214,178,94,0.28)] transition hover:-translate-y-0.5 hover:bg-[#f0d484]"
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
      className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d6b25e]/50 bg-white/95 px-6 py-3 text-sm font-black text-[#06111f] shadow-[0_16px_35px_rgba(255,255,255,0.14)] transition hover:-translate-y-0.5 hover:bg-[#f8fafc] hover:text-[#06111f]"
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
      className="focus-ring fixed bottom-5 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1fae5b] text-white shadow-2xl transition hover:-translate-y-1 hover:bg-[#168848] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
      aria-label="Book taxi on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-sm font-bold sm:inline">WhatsApp Booking</span>
    </a>
  );
}

export function FloatingCallButton() {
  return (
    <a
      href={hasPhoneNumber() ? `tel:+${business.phone.replace(/[^\d]/g, "")}` : "/contact#booking"}
      className="focus-ring fixed bottom-24 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#d6b25e] text-[#06111f] shadow-2xl transition hover:-translate-y-1 hover:bg-[#f0d484] sm:bottom-20 sm:right-5"
      aria-label="Call Nizami Tours And Travels"
    >
      <Phone className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
