import { destinations, regions } from "@/data/destinations";
import { pageMetadata } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { DestinationTile, PackageCard } from "@/components/Cards";
import { EnquirySection } from "@/components/EnquirySection";
import { packageBySlug } from "@/data/packages";
import { Faq } from "@/components/Faq";

export const metadata = pageMetadata({
  title: "Places to Visit in Rajasthan: 10 Cities | RajasthanRoutes",
  description:
    "Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore and more. What to see in each Rajasthan city, how many days to spend, and how to plan the route.",
  path: "/destinations/",
  image: "udaipur",
});

export default function DestinationsHub() {
  return (
    <>
      <PageHero
        image="udaipur"
        eyebrow="10 cities"
        title="Places to Visit in Rajasthan"
        crumbs={[{ name: "Destinations", path: "/destinations/" }]}
        lead="Most Rajasthan trips follow one of three loops. Pick a loop first, then the cities."
      />

      <section className="container-x py-14 sm:py-20" aria-labelledby="loops">
        <SectionHeading id="loops" title="Three ways to see Rajasthan" />
        <div className="mt-10 space-y-14">
          {(Object.keys(regions) as (keyof typeof regions)[]).map((key) => {
            const r = regions[key];
            const cities = destinations.filter((d) => d.region === key);
            return (
              <div key={key}>
                <div className="flex flex-col gap-1 border-l-4 border-terracotta pl-4">
                  <h3 className="text-2xl">{r.name}</h3>
                  <p className="text-muted">{r.text}</p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                  {cities.map((d) => (
                    <DestinationTile key={d.slug} d={d} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20" aria-labelledby="pkgs">
        <div className="container-x">
          <SectionHeading id="pkgs" title="Tours that link these cities" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(["royal-rajasthan-tour", "golden-triangle-udaipur-tour", "udaipur-mount-abu-tour"] as const).map((s) => (
              <PackageCard key={s} p={packageBySlug[s]} />
            ))}
          </div>
        </div>
      </section>

      <EnquirySection source="Destinations hub" />

      <section className="container-x py-16">
        <Faq
          faqs={[
            { q: "Which Rajasthan cities should I visit on a first trip?", a: "Jaipur, Jodhpur and Udaipur give you forts, the blue city and the lakes in 7 days. Add Jaisalmer for the desert or Ranthambore for tigers." },
            { q: "How many cities can I cover in a week?", a: "Three, comfortably. Rajasthan is India's largest state and drives between cities take 3 to 6 hours. See our [drive-time table](/plan-your-trip/how-to-reach-rajasthan/)." },
          ]}
        />
      </section>
    </>
  );
}
