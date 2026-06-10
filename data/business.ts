const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "";

export const business = {
  name: "Nizami Tours And Travels",
  legalName: "Nizami Tours And Travels",
  shortName: "Nizami Tours",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() || "+91 9822845066",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "+91 9822845066",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "nizamitoursandtravels1121@gmail.com",
  address:
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS?.trim() ||
    "Office 661, Vd1 Molla, Sao Jose De Areal, Margao, St Jose De Areal, Goa 403709, India",
  // Google Maps Business Profile is not available yet. Leave empty until the real embed/profile URL is ready.
  mapEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim() || "",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || vercelUrl || "http://localhost:3000",
  hours: "Open daily. Airport pickup and pre-booked taxi service available by enquiry.",
  defaultWhatsappMessage:
    "Hi Nizami Tours And Travels, I need a taxi in Goa. Please share availability and price.",
  socialProfiles: {
    justdial: process.env.NEXT_PUBLIC_JUSTDIAL_URL?.trim() || "https://jsdl.in/DT-26RLDCEV4AR"
  }
};

export const siteNav = [
  { label: "Airport Taxi", href: "/goa-airport-taxi" },
  { label: "Local Taxi", href: "/goa-local-taxi" },
  { label: "Fleet", href: "/fleet" },
  { label: "Routes", href: "/routes/goa-airport-to-calangute" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];
