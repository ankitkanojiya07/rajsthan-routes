/**
 * Content model for the whole site. Every page is generated from these types,
 * so the copy lives in src/data/*.ts and the layout lives in src/components.
 */

export type FAQ = { q: string; a: string };

/**
 * Rich-text block used by experiences, guides and blog posts.
 * Inline text supports [link text](/url/) and **bold**.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "note"; text: string }
  | { type: "cta"; title: string; text: string; packages: PackageSlug[] };

export type DestinationSlug =
  | "jaipur"
  | "udaipur"
  | "jodhpur"
  | "jaisalmer"
  | "pushkar"
  | "ranthambore"
  | "mount-abu"
  | "bikaner"
  | "chittorgarh"
  | "kumbhalgarh";

export type PackageSlug =
  | "golden-triangle-udaipur-tour"
  | "royal-rajasthan-tour"
  | "rajasthan-desert-tour"
  | "jaipur-ranthambore-tour"
  | "udaipur-mount-abu-tour"
  | "jaipur-weekend-trip-from-delhi";

export type ExperienceSlug =
  | "desert-safari-jaisalmer"
  | "ranthambore-tiger-safari"
  | "heritage-hotels-rajasthan"
  | "rajasthan-fairs-festivals"
  | "rajasthani-food";

export type GuideSlug =
  | "best-time-to-visit-rajasthan"
  | "how-to-reach-rajasthan"
  | "rajasthan-travel-faqs";

export type SeoMeta = {
  /** Under 60 characters including the " | RajasthanRoutes" suffix when it is added. */
  metaTitle: string;
  /** Under 155 characters. */
  metaDescription: string;
  h1: string;
};

export type Destination = SeoMeta & {
  slug: DestinationSlug;
  name: string;
  /** One line for the destination tiles. */
  tagline: string;
  image: string;
  region: "east" | "west" | "south";
  intro: string[];
  topPlacesHeading: string;
  topPlaces: { name: string; text: string }[];
  days: string;
  reach: string;
  bestTime: string;
  stay?: string;
  packages: PackageSlug[];
  experiences?: ExperienceSlug[];
  nearby: DestinationSlug[];
  faqs: FAQ[];
};

export type TripType = "Heritage" | "Desert" | "Wildlife" | "Family" | "Honeymoon" | "Weekend";

export type ItineraryDay = { day: number; title: string; text: string };

export type TourPackage = SeoMeta & {
  slug: PackageSlug;
  name: string;
  nights: number;
  days: number;
  /** Stops in order, used for the route strip and the Google Maps link. */
  route: string[];
  startCity: "Delhi" | "Jaipur" | "Udaipur" | "Jodhpur";
  types: TripType[];
  image: string;
  /** One line on the package card. */
  summary: string;
  intro: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  /** Per person on twin sharing, INR. null = rate not set yet (shows "Price on request"). */
  priceFrom: number | null;
  priceNote?: string;
  /** Per person, INR, for 2 / 4 / 6 travellers. null = not set yet. */
  prices: { tier: string; pax2: number | null; pax4: number | null; pax6: number | null }[];
  notes: string[];
  addOns?: string[];
  destinations: DestinationSlug[];
  faqs: FAQ[];
};

export type Experience = SeoMeta & {
  slug: ExperienceSlug;
  name: string;
  navLabel: string;
  summary: string;
  image: string;
  blocks: Block[];
  packages: PackageSlug[];
  destinations: DestinationSlug[];
  faqs: FAQ[];
};

export type Guide = SeoMeta & {
  slug: GuideSlug;
  name: string;
  summary: string;
  image: string;
  blocks: Block[];
  packages: PackageSlug[];
  faqs: FAQ[];
};

export type BlogPost = SeoMeta & {
  slug: string;
  title: string;
  keyword: string;
  excerpt: string;
  image: string;
  /** ISO date. */
  published: string;
  updated?: string;
  readingMinutes: number;
  blocks: Block[];
  packages: PackageSlug[];
  destinations: DestinationSlug[];
  faqs?: FAQ[];
};

/** Posts from the 20-article plan that are not written yet. Not rendered on the site. */
export type PlannedPost = { n: number; title: string; keyword: string; linksTo: string };
