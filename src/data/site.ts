/**
 * Business details. Every `null` is something the content document marked as
 * missing. The site leaves out a detail while it is null and shows it once it is
 * filled in. See PLACEHOLDERS.md for the list.
 *
 * Use exactly the same name, address and phone number as your Google Business
 * Profile (NAP consistency helps local rankings).
 */
export const site = {
  name: "RajasthanRoutes",
  url: "https://www.rajasthanroutes.com",
  locale: "en_IN",

  /** e.g. "+91 98290 00000" (display format). */
  phone: "+91 70140 15365" as string | null,
  /** Digits only with country code, e.g. "919829000000". */
  whatsapp: "917014015365" as string | null,
  email: "ranthamboreroutesbooking@gmail.com" as string | null,

  address: {
    street: "Ranthambore Road" as string | null,
    city: "Sawai Madhopur" as string | null,
    pin: null as string | null,
    state: "Rajasthan",
    country: "IN",
  },
  /** Google Maps embed URL for the office (Share → Embed a map → copy src). */
  mapEmbedUrl: null as string | null,
  /** e.g. "Mon–Sat, 10 am – 7 pm IST". */
  officeHours: null as string | null,
  /** On-trip support line hours. The doc says 7 am – 11 pm; confirm before launch. */
  supportHours: "7 am to 11 pm" as string | null,

  /** Year you started operating. */
  foundedYear: null as number | null,
  /** % of the trip cost taken to confirm a booking. */
  depositPercent: null as number | null,
  /** Balance due, e.g. "30 days before arrival". */
  balanceDue: null as string | null,

  registrations: {
    /** Department of Tourism, Govt. of Rajasthan registration (Rajasthan Tourism Trade Act). */
    rajasthanTourism: null as string | null,
    /** Ministry of Tourism, Govt. of India approval (if you hold it). */
    ministryOfTourism: null as string | null,
    iato: null as string | null,
    gst: null as string | null,
  },

  social: {
    instagram: "https://www.instagram.com/ranthamboreroutes" as string | null,
    facebook: "https://www.facebook.com/profile.php?id=61591436339253" as string | null,
    youtube: "https://www.youtube.com/@RanthamboreRoutesofficial" as string | null,
    x: "https://x.com/RRoutessafari" as string | null,
  },

  /** Link to your Google Business Profile reviews. */
  googleReviewsUrl: null as string | null,

  /** Number of drivers and hotels you work with (About page). */
  driverCount: null as number | null,
  hotelCount: null as number | null,
} as const;

/**
 * Real reviews only, copied from Google or TripAdvisor with the reviewer's
 * public first name. The reviews section stays hidden while this is empty.
 */
export const reviews: {
  name: string;
  from: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  source: "Google" | "TripAdvisor";
  date: string;
}[] = [];

/** Team members for the About page. Hidden while empty. */
export const team: { name: string; role: string; line: string; photo?: string }[] = [];

/** Office address on one line, leaving out anything not set. */
export const addressLine = [site.address.street, site.address.city, site.address.state, site.address.pin].filter(Boolean).join(", ");

/** Google Maps embed: your own embed URL if set, otherwise a search for the office address. */
export const mapUrl = site.mapEmbedUrl ?? `https://www.google.com/maps?q=${encodeURIComponent(addressLine)}&output=embed`;

export const whatsappMessage = "Hi, I'd like a Rajasthan tour plan. My travel dates are: ";

export function whatsappLink(message = whatsappMessage): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function registrationLine(): string | null {
  const r = site.registrations;
  const parts = [
    r.rajasthanTourism && `Rajasthan Tourism Reg. ${r.rajasthanTourism}`,
    r.ministryOfTourism && `MoT approved ${r.ministryOfTourism}`,
    r.iato && `IATO ${r.iato}`,
    r.gst && `GSTIN ${r.gst}`,
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}
