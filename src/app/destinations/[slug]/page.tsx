import Link from "next/link";
import { notFound } from "next/navigation";
import { destinationBySlug, destinations } from "@/data/destinations";
import { packageBySlug } from "@/data/packages";
import { experienceBySlug } from "@/data/experiences";
import type { DestinationSlug } from "@/data/types";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { DestinationTile, ExperienceCard, PackageCard } from "@/components/Cards";
import { Faq } from "@/components/Faq";
import { EnquirySection } from "@/components/EnquirySection";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props) {
  const d = destinationBySlug[(await params).slug as DestinationSlug];
  if (!d) return {};
  return pageMetadata({ title: d.metaTitle, description: d.metaDescription, path: `/destinations/${d.slug}/`, image: d.image });
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta-dark">{label}</dt>
      <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/85">{children}</dd>
    </div>
  );
}

export default async function DestinationPage({ params }: Props) {
  const d = destinationBySlug[(await params).slug as DestinationSlug];
  if (!d) notFound();

  return (
    <>
      <PageHero
        image={d.image}
        eyebrow={d.tagline}
        title={d.h1}
        crumbs={[
          { name: "Destinations", path: "/destinations/" },
          { name: d.name, path: `/destinations/${d.slug}/` },
        ]}
      />

      <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_22rem]">
        <article className="min-w-0">
          <div className="prose-rr text-lg">
            {d.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <h2 className="mt-14 text-3xl">{d.topPlacesHeading}</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {d.topPlaces.map((p, i) => (
              <li key={p.name} className="card p-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-2xl text-terracotta/80">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg leading-snug">{p.name}</h3>
                </div>
                <p className="mt-2 text-[0.95rem] text-muted">{p.text}</p>
              </li>
            ))}
          </ol>

          <div className="prose-rr mt-4">
            <h2>How many days in {d.name}?</h2>
            <p>{d.days}</p>
            <h2>How to reach {d.name}</h2>
            <p>{d.reach}</p>
            <h2>Best time to visit {d.name}</h2>
            <p>{d.bestTime}</p>
            {d.stay && (
              <>
                <h2>Where to stay in {d.name}</h2>
                <p>{d.stay}</p>
              </>
            )}
          </div>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="font-display text-xl font-semibold">{d.name} at a glance</p>
            <dl className="mt-5 divide-y divide-line">
              <Fact label="Time needed">{d.days.split(".")[0]}.</Fact>
              <Fact label="Best months">{d.bestTime.split(".")[0]}.</Fact>
              <Fact label="Nearby">
                {d.nearby.map((n, i) => (
                  <span key={n}>
                    {i > 0 && ", "}
                    <Link href={`/destinations/${n}/`} className="font-medium text-terracotta-dark hover:underline">
                      {destinationBySlug[n].name}
                    </Link>
                  </span>
                ))}
              </Fact>
            </dl>
            <Link href="#enquiry" className="btn-primary mt-6 w-full">
              Plan a trip with {d.name}
            </Link>
          </div>
        </aside>
      </div>

      <section className="bg-white py-14 sm:py-20" aria-labelledby="pkg-heading">
        <div className="container-x">
          <h2 id="pkg-heading" className="text-3xl">{d.name} tour packages</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {d.packages.map((s) => (
              <PackageCard key={s} p={packageBySlug[s]} />
            ))}
          </div>
          {d.experiences && d.experiences.length > 0 && (
            <>
              <h2 className="mt-16 text-2xl">Things to do around {d.name}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {d.experiences.map((e) => (
                  <ExperienceCard key={e} e={experienceBySlug[e]} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="container-x py-14 sm:py-20" aria-labelledby="nearby-heading">
        <h2 id="nearby-heading" className="text-3xl">Combine {d.name} with</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {d.nearby.map((n) => (
            <DestinationTile key={n} d={destinationBySlug[n]} />
          ))}
        </div>
      </section>

      <EnquirySection source={`Destination: ${d.name}`} defaultCities={[d.name]} title={`Plan Your ${d.name} Trip`} />

      <section className="container-x py-16 sm:py-20">
        <Faq faqs={d.faqs} title={`${d.name} FAQs`} />
      </section>
    </>
  );
}
