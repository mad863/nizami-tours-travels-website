import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCallButton, FloatingWhatsAppButton } from "@/components/Buttons";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { business } from "@/data/business";
import { localBusinessJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(business.baseUrl),
  title: {
    default: "Nizami Tours And Travels | Goa Airport Taxi & Local Cab Service",
    template: "%s | Nizami Tours And Travels"
  },
  description:
    "Direct Goa taxi booking for airport transfers, local taxi service, sightseeing and family or group transport across Goa.",
  applicationName: business.name
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <SEOJsonLd data={localBusinessJsonLd()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingCallButton />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
