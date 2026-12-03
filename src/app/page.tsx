import Link from "next/link";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { experiences } from "@/data/experiences";
import { registrationLine, reviews, site } from "@/data/site";
import type { FAQ } from "@/data/types";
import { pageMetadata } from "@/lib/seo";
import { Img } from "@/components/Img";
import { DestinationTile, ExperienceCard, PackageCard } from "@/components/Cards";
import { SectionHeading } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { EnquirySection } from "@/components/EnquirySection";
import { Placeholder } from "@/components/Placeholder";

export const metadata = pageMetadata({
  title: "Rajasthan Tour Packages 2026–27 | RajasthanRoutes",
  description:
    "Private Rajasthan tours with a car, driver and hand-picked hotels. Jaipur, Udaipur, Jodhpur, Jaisalmer and Ranthambore. Get a free itinerary in 24 hours.",
  path: "/",
  image: "hero",
});

const homeFaqs: FAQ[] = [
  { q: "How many days do I need for Rajasthan?", a: "7 to 8 days covers Jaipur, Jodhpur and Udaipur. Add 2 days for Jaisalmer and 2 for Ranthambore. See our [7-day itinerary](/blog/7-days-rajasthan-itinerary/)." },
  { q: "Do your packages start from Delhi?", a: "Yes. Most tours start and end in Delhi or Jaipur. We also arrange pickups from Udaipur and Jodhpur airports." },
  { q: "Is the price per person or per group?", a: "Prices are per person on twin sharing. The final quote depends on hotel category and group size." },
  { q: "Can I customise a package?", a: "Every package can be changed. Tell us what to add or remove and the quote updates before you pay." },
  { q: "Is Rajasthan safe for solo women travellers?", a: "Women travel Rajasthan solo all year. A private car with one vetted driver for the whole trip, hotels inside the main tourist areas and a trip manager on WhatsApp keep the logistics simple. More in our [travel FAQs](/plan-your-trip/rajasthan-travel-faqs/)." },
];

const reasons = [
  { title: "Private car, one driver for the whole trip", text: "No shared coaches. Your driver knows the routes and the dhaba stops.", icon: "M3 13l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5Zm0 0h18M7 15.5h.01M17 15.5h.01" },
  { title: "Hotels we have checked", text: "Heritage havelis, palace hotels and clean budget stays, chosen by location and reviews.", icon: "M4 21V7l8-4 8 4v14M9 21v-6h6v6M3 21h18M9 10h.01M15 10h.01" },
  { title: "Change the plan before you pay", text: "Add a day in Udaipur or drop a city; the quote updates.", icon: "M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4" },
  { title: "Local support on the road", text: `One phone number answers ${site.supportHours ? `from ${site.supportHours}` : "every day"} while you travel.`, icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
];

export default function HomePage() {
  const reg = registrationLine();
  return (
    <>
      {/* Hero */}
      <section className="relative isolate -mt-px overflow-hidden bg-indigo-dark">
        <Img name="hero" sizes="100vw" priority className="-z-20 object-[70%_45%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="container-x flex min-h-[38rem] flex-col justify-center py-24 sm:min-h-[42rem] lg:min-h-[46rem]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">Private Rajasthan tours</p>
          <h1 className="mt-4 max-w-3xl text-[2.6rem] leading-[1.04] text-white sm:text-6xl lg:text-7xl">
            Rajasthan Tour Packages Planned Around You
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
            Private tours across Rajasthan with your own car and driver, hotels we have stayed in, and a day-by-day plan you can change before you pay.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tour-packages/" className="btn-primary px-6 py-3 text-base">View Packages</Link>
            <Link href="/contact-us/#enquiry" className="btn-outline-light px-6 py-3 text-base">Get a Free Itinerary</Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Why book with us" className="border-b border-line bg-white">
        <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-3 py-5 text-sm font-medium sm:flex sm:flex-wrap sm:items-center sm:justify-between">
          {["Private car & driver", "24-hour itinerary reply"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-terracotta" />
              {t}
            </li>
          ))}
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-terracotta" />
            Pay {site.depositPercent ? `${site.depositPercent}%` : <Placeholder label="X%" />} to confirm
          </li>
          <li className="col-span-2 flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-terracotta" />
            {reg ?? <Placeholder label="Rajasthan Tourism / MoT registration no." />}
          </li>
        </ul>
      </section>

      {/* Packages */}
      <section className="container-x py-16 sm:py-24" aria-labelledby="packages-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="packages-heading" eyebrow="Tour packages" title="Popular Rajasthan Tour Packages" lead="Private tours from 3 to 12 days. Every route can be changed." />
          <Link href="/tour-packages/" className="btn-ghost shrink-0">All packages →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <PackageCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-white py-16 sm:py-24" aria-labelledby="dest-heading">
        <div className="container-x">
          <SectionHeading
            id="dest-heading"
            eyebrow="Destinations"
            title="Where to Go in Rajasthan"
            lead="Rajasthan is India's largest state, so most first trips cover 3 or 4 cities. Pick by what you want to see: forts and bazaars in Jaipur, lakes and palaces in Udaipur, the blue old city of Jodhpur, sand dunes in Jaisalmer, tigers in Ranthambore."
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {destinations.map((d) => (
              <DestinationTile key={d.slug} d={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="container-x py-16 sm:py-24" aria-labelledby="why-heading">
        <SectionHeading id="why-heading" eyebrow="Why RajasthanRoutes" title="Why Book Your Rajasthan Tour With Us" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div key={r.title} className="card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-terracotta-50 text-terracotta-dark">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={r.icon} />
                </svg>
              </span>
              <h3 className="mt-5 text-lg leading-snug">{r.title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experiences + best time */}
      <section className="bg-indigo text-white" aria-labelledby="exp-heading">
        <div className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand-300">Experiences</p>
            <h2 id="exp-heading" className="mt-2 text-3xl text-white sm:text-4xl">Things to Do in Rajasthan</h2>
            <div className="mt-8 grid gap-4 text-ink">
              {experiences.map((e) => (
                <ExperienceCard key={e.slug} e={e} />
              ))}
            </div>
          </div>
          <div className="lg:pt-14">
            <div className="relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3]">
                <Img name="thar-desert" sizes="(min-width: 1024px) 480px, 100vw" />
              </div>
            </div>
            <h2 className="mt-8 text-3xl text-white">Best Time to Visit Rajasthan</h2>
            <p className="mt-4 leading-relaxed text-white/85">
              October to March is peak season, with day temperatures around 20–28 °C. April to June is hot, often above 40 °C in the desert, but hotel rates drop. July to September brings monsoon green to Udaipur and Mount Abu.
            </p>
            <Link href="/plan-your-trip/best-time-to-visit-rajasthan/" className="btn-light mt-6">
              Read the month-by-month guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews: real reviews only. Hidden until added in src/data/site.ts. */}
      {reviews.length > 0 && (
        <section className="container-x py-16 sm:py-24" aria-labelledby="reviews-heading">
          <SectionHeading id="reviews-heading" eyebrow="Reviews" title="What Our Travellers Say" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name + r.date} className="card p-6">
                <p aria-label={`${r.rating} out of 5 stars`} className="text-gold">{"★".repeat(r.rating)}</p>
                <blockquote className="mt-3 text-[0.98rem] leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  <span className="font-semibold text-ink">{r.name}</span>, {r.from} · via {r.source}
                </figcaption>
              </figure>
            ))}
          </div>
          {site.googleReviewsUrl && (
            <a href={site.googleReviewsUrl} className="btn-ghost mt-8" target="_blank" rel="noopener noreferrer">
              Read all reviews on Google
            </a>
          )}
        </section>
      )}

      <EnquirySection source="Home page" />

      <section className="container-x py-16 sm:py-24">
        <Faq faqs={homeFaqs} title="Rajasthan tour questions" />
      </section>
    </>
  );
}
