import { packages } from "@/data/packages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PackageCard } from "@/components/Cards";
import { PackageFilters } from "@/components/PackageFilters";
import { EnquirySection } from "@/components/EnquirySection";
import { Faq } from "@/components/Faq";

export const metadata = pageMetadata({
  title: "Rajasthan Tour Packages: 3 to 12 Days | RajasthanRoutes",
  description:
    "Private Rajasthan tour packages with car, driver and hotels. Golden Triangle, desert, wildlife and Udaipur tours, with day-wise itineraries and prices.",
  path: "/tour-packages/",
  image: "jaisalmer",
});

export default function PackagesHub() {
  return (
    <>
      <PageHero
        image="jaisalmer"
        eyebrow="3 to 12 days"
        title="Rajasthan Tour Packages"
        crumbs={[{ name: "Tour Packages", path: "/tour-packages/" }]}
        lead="Every package below is a private tour: your own car and driver, hotels booked in advance, and a route you can change. Filter by number of days, start city or trip type, or ask us to build one from scratch."
      />
      <section className="container-x py-12 sm:py-16">
        <PackageFilters
          items={packages.map((p) => ({ slug: p.slug, days: p.days, startCity: p.startCity, types: p.types }))}
          cards={Object.fromEntries(packages.map((p) => [p.slug, <PackageCard key={p.slug} p={p} headingLevel="h2" />]))}
        />
      </section>
      <EnquirySection source="Packages hub" title="Want a Different Route?" />
      <section className="container-x py-16">
        <Faq
          faqs={[
            { q: "Are your Rajasthan tours private?", a: "Yes. Every tour is private: your own car and driver for the whole trip, no shared coaches and no fixed group dates." },
            { q: "What is included in the package price?", a: "Hotels with breakfast, a private AC car with driver, tolls, parking, state taxes and airport or station transfers. Flights, monument fees and most meals are extra. Each package page lists the details." },
            { q: "Can you build a tour that isn't listed?", a: "Yes, most of our trips are custom. [Send us your dates](/contact-us/#enquiry) and the cities you have in mind." },
          ]}
        />
      </section>
    </>
  );
}
