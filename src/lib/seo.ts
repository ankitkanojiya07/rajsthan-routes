import type { Metadata } from "next";
import { site, registrationLine } from "@/data/site";
import type { FAQ, TourPackage } from "@/data/types";
import { getImage } from "./images";

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

/** Strip the inline markup used in content ([text](url), **bold**, {{placeholder}}). */
export const plain = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\{\{([^}]+)\}\}/g, "[$1]");

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const img = opts.image ? getImage(opts.image) : getImage("hero");
  return {
    // Titles in the content files already carry the brand suffix and are kept under 60 characters.
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: opts.type ?? "website",
      url: opts.path,
      title: opts.title,
      description: opts.description,
      siteName: site.name,
      locale: site.locale,
      images: img ? [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] : undefined,
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

// ---------- JSON-LD ----------

export function travelAgencyLd() {
  const a = site.address;
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": absoluteUrl("/#agency"),
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl(getImage("hero")?.src ?? "/icon.svg"),
    description: "Private Rajasthan tours with a car, driver and hand-picked hotels.",
    areaServed: { "@type": "State", name: "Rajasthan" },
    ...(site.phone && { telephone: site.phone }),
    ...(site.email && { email: site.email }),
    ...(a.city && {
      address: {
        "@type": "PostalAddress",
        streetAddress: a.street ?? undefined,
        addressLocality: a.city,
        postalCode: a.pin ?? undefined,
        addressRegion: a.state,
        addressCountry: a.country,
      },
    }),
    ...(registrationLine() && { identifier: registrationLine() }),
    sameAs: Object.values(site.social).filter(Boolean),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqLd(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: plain(f.q),
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
}

export function touristTripLd(p: TourPackage) {
  const img = getImage(p.image);
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: p.h1,
    description: p.metaDescription,
    url: absoluteUrl(`/tour-packages/${p.slug}/`),
    ...(img && { image: absoluteUrl(img.src) }),
    touristType: p.types,
    provider: { "@id": absoluteUrl("/#agency") },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: p.itinerary.length,
      itemListElement: p.itinerary.map((d) => ({
        "@type": "ListItem",
        position: d.day,
        item: { "@type": "TouristAttraction", name: `Day ${d.day}: ${d.title}`, description: d.text },
      })),
    },
    ...(p.priceFrom && {
      offers: {
        "@type": "Offer",
        price: p.priceFrom,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: absoluteUrl(`/tour-packages/${p.slug}/`),
      },
    }),
  };
}

export function articleLd(opts: { title: string; description: string; path: string; image?: string; published: string; updated?: string }) {
  const img = opts.image ? getImage(opts.image) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: absoluteUrl(opts.path),
    ...(img && { image: absoluteUrl(img.src) }),
    datePublished: opts.published,
    dateModified: opts.updated ?? opts.published,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": absoluteUrl("/#agency") },
  };
}
