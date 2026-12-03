/** Shared between the form (client) and the API route (server). No server-only imports here. */

export const hotelCategories = ["3★", "4★", "5★", "Heritage"] as const;

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  cities: string[];
  hotel: (typeof hotelCategories)[number] | "";
  message: string;
  /** Page or package the enquiry came from. */
  source: string;
  /** Honeypot: real users leave this empty. */
  website?: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const int = (v: unknown, min: number, max: number) => {
  const n = Number.parseInt(String(v ?? ""), 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : min;
};

export function parseEnquiry(input: Record<string, unknown>): { data: Enquiry; errors: EnquiryErrors } {
  const data: Enquiry = {
    name: str(input.name, 100),
    phone: str(input.phone, 30),
    email: str(input.email, 150),
    startDate: str(input.startDate, 10),
    endDate: str(input.endDate, 10),
    adults: int(input.adults, 1, 50),
    children: int(input.children, 0, 50),
    cities: Array.isArray(input.cities) ? input.cities.map((c) => str(c, 40)).filter(Boolean).slice(0, 12) : [],
    hotel: (hotelCategories as readonly string[]).includes(str(input.hotel)) ? (str(input.hotel) as Enquiry["hotel"]) : "",
    message: str(input.message, 3000),
    source: str(input.source, 200),
    website: str(input.website, 200),
  };

  const errors: EnquiryErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (data.phone.replace(/\D/g, "").length < 8) errors.phone = "Please enter a phone or WhatsApp number with country code.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.startDate && data.endDate && data.endDate < data.startDate) errors.endDate = "End date is before the start date.";
  return { data, errors };
}

export function enquirySummary(e: Enquiry): string {
  return [
    `Name: ${e.name}`,
    `Phone/WhatsApp: ${e.phone}`,
    `Email: ${e.email}`,
    `Dates: ${e.startDate || "?"} to ${e.endDate || "?"}`,
    `Travellers: ${e.adults} adults, ${e.children} children`,
    `Cities: ${e.cities.join(", ") || "Not sure yet"}`,
    `Hotel category: ${e.hotel || "Not specified"}`,
    `Message: ${e.message || "-"}`,
    `From page: ${e.source}`,
  ].join("\n");
}
