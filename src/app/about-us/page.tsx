import Link from "next/link";
import Image from "next/image";
import { site, team } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { EnquirySection } from "@/components/EnquirySection";

export const metadata = pageMetadata({
  title: "About RajasthanRoutes: Local Rajasthan Tour Operator",
  description:
    "Who we are, where we're based, and how we plan private Rajasthan tours. Meet the team and our drivers.",
  path: "/about-us/",
  image: "jantar-mantar",
});

const steps = [
  "You share dates and interests.",
  "We send a day-wise plan and price within 24 hours.",
  "You change anything you like.",
  "PAY",
  "Your driver meets you on day 1.",
];

export default function AboutPage() {
  const r = site.registrations;
  const regs = ([
    ["Rajasthan Tourism registration", r.rajasthanTourism],
    ["Ministry of Tourism approval", r.ministryOfTourism],
    ["IATO membership", r.iato],
    ["GSTIN", r.gst],
  ] as [string, string | null][]).filter(([, value]) => value);

  return (
    <>
      <PageHero image="jantar-mantar" eyebrow="About us" title="About RajasthanRoutes" crumbs={[{ name: "About Us", path: "/about-us/" }]} />

      <section className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.3fr_1fr]">
        <div className="prose-rr text-lg">
          <p>
            RajasthanRoutes is a tour operator based in {site.address.city}, planning private trips across
            Rajasthan{site.foundedYear && ` since ${site.foundedYear}`}. Every trip has its own car and driver, and a route you can change before you pay.
          </p>
          <p>
            We work with {site.driverCount ? `${site.driverCount} drivers` : "drivers who know the routes"} and {site.hotelCount ? `${site.hotelCount} hotels` : "hotels"}{" "}
            we have visited ourselves. When you book, one trip manager handles your plan from first message to drop-off.
          </p>
          <p>
            See our <Link href="/tour-packages/">tour packages</Link>, read about the <Link href="/destinations/">places we cover</Link>, or{" "}
            <Link href="/contact-us/#enquiry">ask for a free itinerary</Link>.
          </p>
        </div>
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl">How we plan a trip</h2>
          <ol className="mt-6 space-y-5">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-terracotta text-sm font-semibold text-indigo-dark">{i + 1}</span>
                <span className="pt-1">
                  {s === "PAY" ? (
                    <>You pay {site.depositPercent ? `${site.depositPercent}%` : "a deposit"} to confirm.</>
                  ) : (
                    s
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {team.length > 0 && (
      <section className="bg-white py-14 sm:py-20" aria-labelledby="team-heading">
        <div className="container-x">
          <h2 id="team-heading" className="text-3xl">Our team</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.name} className="card overflow-hidden">
                  {m.photo && (
                    <div className="relative aspect-square">
                      <Image src={m.photo} alt={`${m.name}, ${m.role} at RajasthanRoutes`} fill sizes="300px" className="object-cover" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="font-display text-lg font-semibold">{m.name}</p>
                    <p className="text-sm text-terracotta-dark">{m.role}</p>
                    <p className="mt-2 text-[0.95rem] text-muted">{m.line}</p>
                  </div>
                </li>
              ))}
            </ul>
        </div>
      </section>
      )}

      {regs.length > 0 && (
      <section className="container-x py-14 sm:py-20" aria-labelledby="reg-heading">
        <h2 id="reg-heading" className="text-3xl">Registrations</h2>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {regs.map(([label, value]) => (
            <div key={label} className="card p-5">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      )}

      <EnquirySection source="About page" />
    </>
  );
}
