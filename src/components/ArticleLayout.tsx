import Link from "next/link";
import type { ReactNode } from "react";
import type { DestinationSlug, FAQ, PackageSlug } from "@/data/types";
import { packageBySlug, durationLabel } from "@/data/packages";
import { destinationBySlug } from "@/data/destinations";
import { PageHero, type Crumb } from "./PageHero";
import { Faq } from "./Faq";
import { EnquirySection } from "./EnquirySection";
import { DestinationTile } from "./Cards";
import { Img } from "./Img";

/** Shared layout for experiences, Plan Your Trip guides and blog posts. */
export function ArticleLayout({
  image,
  eyebrow,
  title,
  lead,
  crumbs,
  packages,
  destinations = [],
  faqs = [],
  source,
  meta,
  children,
}: {
  image: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  packages: PackageSlug[];
  destinations?: DestinationSlug[];
  faqs?: FAQ[];
  source: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero image={image} eyebrow={eyebrow} title={title} lead={lead} crumbs={crumbs}>
        {meta}
      </PageHero>

      <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <article className="min-w-0 max-w-3xl">{children}</article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden">
            <p className="border-b border-line px-5 py-4 font-display text-lg font-semibold">Tours that fit</p>
            <ul className="divide-y divide-line">
              {packages.map((s) => {
                const p = packageBySlug[s];
                return (
                  <li key={s}>
                    <Link href={`/tour-packages/${s}/`} className="group flex gap-3 p-4 hover:bg-sand-50">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                        <Img name={p.image} sizes="128px" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold leading-snug group-hover:text-terracotta-dark">{p.name}</p>
                        <p className="mt-0.5 text-sm text-muted">{durationLabel(p)} · {p.route.filter((c, i, a) => a.indexOf(c) === i).slice(0, 3).join(", ")}</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-2xl bg-indigo p-6 text-white">
            <p className="font-display text-xl font-semibold">Free itinerary in 24 hours</p>
            <p className="mt-2 text-sm text-white/80">Send your dates and we reply with a day-wise plan and price.</p>
            <Link href="#enquiry" className="btn-light mt-4 w-full">Plan my trip</Link>
          </div>
        </aside>
      </div>

      {destinations.length > 0 && (
        <section className="bg-white py-14 sm:py-16" aria-labelledby="related-dest">
          <div className="container-x">
            <h2 id="related-dest" className="text-3xl">Related destinations</h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {destinations.map((s) => (
                <DestinationTile key={s} d={destinationBySlug[s]} />
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquirySection source={source} />

      {faqs.length > 0 && (
        <section className="container-x py-16 sm:py-20">
          <Faq faqs={faqs} />
        </section>
      )}
    </>
  );
}
