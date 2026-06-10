"use client";

import { FormEvent } from "react";
import { Send } from "lucide-react";
import { bookingMessage, whatsappUrl } from "@/lib/whatsapp";

export function BookingEnquiryForm({ defaultDrop = "" }: { defaultDrop?: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = bookingMessage({
      Name: String(form.get("name") || ""),
      Phone: String(form.get("phone") || ""),
      Pickup: String(form.get("pickup") || ""),
      Drop: String(form.get("drop") || ""),
      Date: String(form.get("date") || ""),
      Time: String(form.get("time") || ""),
      Passengers: String(form.get("passengers") || ""),
      Message: String(form.get("message") || "")
    });

    window.location.href = whatsappUrl(message);
  }

  const inputClass = "min-h-12 rounded-md border border-emerald-200 px-3 text-sm focus:border-nizamiGreen focus:outline-none focus:ring-2 focus:ring-emerald-100";

  return (
    <form className="grid gap-3 rounded-lg border border-emerald-100 bg-white p-5 shadow-soft" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold text-slate-800">
          Name
          <input className={inputClass} name="name" required />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800">
          Phone / WhatsApp number
          <input className={inputClass} name="phone" inputMode="tel" required />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold text-slate-800">
          Pickup location
          <input className={inputClass} name="pickup" required />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800">
          Drop location
          <input className={inputClass} name="drop" defaultValue={defaultDrop} required />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="grid gap-1 text-sm font-semibold text-slate-800">
          Date
          <input className={inputClass} name="date" type="date" />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800">
          Time
          <input className={inputClass} name="time" type="time" />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800">
          Passengers
          <input className={inputClass} name="passengers" inputMode="numeric" />
        </label>
      </div>
      <label className="grid gap-1 text-sm font-semibold text-slate-800">
        Message
        <textarea className={`${inputClass} min-h-28 py-3`} name="message" placeholder="Flight number, luggage count, vehicle preference or special request" />
      </label>
      <button className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-nizamiGreen px-5 py-3 text-sm font-bold text-white hover:bg-nizamiGreenDark" type="submit">
        <Send className="h-5 w-5" aria-hidden="true" />
        Send Enquiry on WhatsApp
      </button>
    </form>
  );
}
