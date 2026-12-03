import Link from "next/link";
import { notFound } from "next/navigation";
import { durationLabel, packageBySlug, packageExcludes, packageIncludes, packages } from "@/data/packages";
import { destinationBySlug } from "@/data/destinations";
import type { PackageSlug } from "@/data/types";
import { pageMetadata, touristTripLd } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { DestinationTile, PackageCard, PriceFrom, formatINR } from "@/components/Cards";
import { Faq } from "@/components/Faq";
import { EnquirySection } from "@/components/EnquirySection";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = packageBySlug[(await params).slug as PackageSlug];
  if (!p) return {};
  return pageMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/tour-packages/${p.slug}/`, image: p.image });
}

function Tick({ ok }: { ok: boolean }) {
  return ok ? (
    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-whatsapp" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-terracotta-dark" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M6 6l8 8M14 6l-8 8" />
    </svg>
  );
}

export default async function PackagePage({ params }: Props) {
  const p = packageBySlug[(await params).slug as PackageSlug];
  if (!p) notFound();

  const mapsUrl = `https://www.google.com/maps/dir/${p.route.map((c) => encodeURIComponent(`${c}, India`)).join("/")}`;
  const others = packages.filter((o) => o.slug !== p.slug && o.types.some((t) => p.types.includes(t))).slice(0, 3);

  return (
    <>
      <PageHero
        image={p.image}
        eyebrow={`${durationLabel(p)} · Private tour`}
        title={p.h1}
        crumbs={[
          { name: "Tour Packages", path: "/tour-packages/" },
          { name: p.name, path: `/tour-packages/${p.slug}/` },
        ]}
        lead={p.intro[0]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="rounded-full bg-white/95 px-4 py-2">
            <PriceFrom value={p.priceFrom} />
          </div>
          <Link href="#enquiry" className="btn-primary px-6 py-3">
            Get this itinerary priced
          </Link>
        </div>
      </PageHero>

      {/* Route strip */}
      <nav aria-label="Route" className="border-b border-line bg-white">
        <div className="container-x flex items-center gap-3 overflow-x-auto py-4 text-sm">
          <span className="shrink-0 font-semibold text-muted">Route:</span>
          <ol className="flex items-center gap-2">
            {p.route.map((c, i) => (
              <li key={`${c}-${i}`} className="flex shrink-0 items-center gap-2">
                {i > 0 && <span aria-hidden className="h-px w-5 bg-terracotta/50" />}
                <span className="rounded-full bg-sand-100 px-3 py-1 font-medium">{c}</span>
              </li>
            ))}
          </ol>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="ml-auto shrink-0 pl-4 font-medium text-terracotta-dark hover:underline">
            View on map ↗
          </a>
        </div>
      </nav>

      <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_22rem]">
        <article className="min-w-0">
          {p.intro.slice(1).map((t) => (
            <p key={t} className="mb-6 text-lg leading-relaxed">{t}</p>
          ))}

          <h2 className="text-3xl">Highlights</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-xl bg-white p-4 ring-1 ring-line">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-3xl">Day-by-day itinerary</h2>
          <ol className="relative mt-8 border-l-2 border-sand-200 pl-8">
            {p.itinerary.map((d) => (
              <li key={d.day} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[3.05rem] grid size-9 place-items-center rounded-full bg-terracotta text-sm font-semibold text-indigo-dark ring-4 ring-sand-50">
                  {d.day}
                </span>
                <h3 className="text-xl leading-snug">
                  <span className="sr-only">Day {d.day}: </span>
                  {d.title}
                </h3>
                <p className="mt-1.5 text-muted">{d.text}</p>
              </li>
            ))}
          </ol>

          {p.notes.length > 0 && (
            <div className="mt-10 space-y-3">
              {p.notes.map((n) => (
                <p key={n} className="rounded-xl border-l-4 border-gold bg-gold/10 px-4 py-3">
                  {n}
                </p>
              ))}
            </div>
          )}

          <h2 className="mt-14 text-3xl">What&apos;s included</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <h3 className="text-lg">Includes</h3>
              <ul className="mt-4 space-y-3 text-[0.95rem]">
                {packageIncludes.map((i) => (
                  <li key={i} className="flex gap-3"><Tick ok />{i}</li>
                ))}
              </ul>
            </div>
            <div className="card p-6">
              <h3 className="text-lg">Excludes</h3>
              <ul className="mt-4 space-y-3 text-[0.95rem]">
                {packageExcludes.map((i) => (
                  <li key={i} className="flex gap-3"><Tick ok={false} />{i}</li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="mt-14 text-3xl">Price per person</h2>
          <p className="mt-2 text-muted">On twin sharing, by hotel category and group size. {p.priceNote}</p>
          <div className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[30rem] overflow-hidden rounded-xl text-left ring-1 ring-line">
              <thead className="bg-sand-100 text-sm">
                <tr>
                  <th scope="col" className="px-4 py-3">Hotel category</th>
                  <th scope="col" className="px-4 py-3">2 travellers</th>
                  <th scope="col" className="px-4 py-3">4 travellers</th>
                  <th scope="col" className="px-4 py-3">6 travellers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-white">
                {p.prices.map((r) => (
                  <tr key={r.tier}>
                    <th scope="row" className="px-4 py-3 font-semibold">{r.tier}</th>
                    {[r.pax2, r.pax4, r.pax6].map((v, i) => (
                      <td key={i} className="px-4 py-3">{v ? formatINR(v) : <span className="text-muted">On request</span>}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {p.addOns && p.addOns.length > 0 && (
            <>
              <h2 className="mt-14 text-3xl">Add-ons</h2>
              <ul className="mt-5 space-y-3">
                {p.addOns.map((a) => (
                  <li key={a} className="flex gap-3"><span aria-hidden className="text-terracotta-dark">+</span>{a}</li>
                ))}
              </ul>
            </>
          )}
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="font-display text-xl font-semibold">{p.name}</p>
            <dl className="mt-4 space-y-3 text-[0.95rem]">
              <div className="flex justify-between gap-4"><dt className="text-muted">Duration</dt><dd className="font-medium">{p.nights} nights / {p.days} days</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Starts in</dt><dd className="font-medium">{p.startCity}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Ends in</dt><dd className="font-medium">{p.route[p.route.length - 1]}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Trip type</dt><dd className="text-right font-medium">{p.types.join(", ")}</dd></div>
            </dl>
            <div className="mt-5 border-t border-line pt-5">
              <PriceFrom value={p.priceFrom} />
            </div>
            <Link href="#enquiry" className="btn-primary mt-5 w-full py-3">Enquire about this tour</Link>
            <p className="mt-3 text-center text-xs text-muted">Free quote in 24 hours. Change anything before you pay.</p>
          </div>
        </aside>
      </div>

      <section className="bg-white py-14 sm:py-20" aria-labelledby="dest-heading">
        <div className="container-x">
          <h2 id="dest-heading" className="text-3xl">Places on this tour</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {p.destinations.map((s) => (
              <DestinationTile key={s} d={destinationBySlug[s]} />
            ))}
          </div>
        </div>
      </section>

      <EnquirySection
        source={`Package: ${p.name}`}
        title={`Get the ${p.name} Priced`}
        defaultCities={p.destinations.map((s) => destinationBySlug[s].name)}
      />

      <section className="container-x py-16 sm:py-20">
        <Faq faqs={p.faqs} />
      </section>

      {others.length > 0 && (
        <section className="container-x pb-20" aria-labelledby="more-heading">
          <h2 id="more-heading" className="text-3xl">Similar tours</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <PackageCard key={o.slug} p={o} />
            ))}
          </div>
        </section>
      )}

      <JsonLd data={touristTripLd(p)} />
    </>
  );
}
