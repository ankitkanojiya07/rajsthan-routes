import { destinations } from "@/data/destinations";
import { site, whatsappLink } from "@/data/site";
import { EnquiryForm } from "./EnquiryForm";
import { Placeholder } from "./Placeholder";

/** "Get your free itinerary" block used on the home page, contact page and at the bottom of content pages. */
export function EnquirySection({
  source,
  defaultCities,
  title = "Get Your Free Rajasthan Itinerary",
  id = "enquiry",
}: {
  source: string;
  defaultCities?: string[];
  title?: string;
  id?: string;
}) {
  const wa = whatsappLink();
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="bg-sand-100">
      <div className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <p className="eyebrow">Free, no obligation</p>
          <h2 id={`${id}-heading`} className="mt-2 text-3xl leading-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-muted">
            Tell us your dates and who&apos;s travelling. We reply with a day-wise plan and price within 24 hours.
          </p>
          <ol className="mt-8 space-y-4">
            {[
              "Share your dates and interests.",
              "Get a day-wise plan and price within 24 hours.",
              "Change anything you like.",
            ].map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-terracotta text-sm font-semibold text-indigo-dark">{i + 1}</span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
            <li className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-terracotta text-sm font-semibold text-indigo-dark">4</span>
              <span className="pt-0.5">
                Pay {site.depositPercent ? `${site.depositPercent}%` : <Placeholder label="X%" />} to confirm. Your driver meets you on day 1.
              </span>
            </li>
          </ol>
          <div className="mt-8 space-y-1 text-sm">
            <p>
              <span className="text-muted">WhatsApp: </span>
              {wa ? (
                <a href={wa} className="font-semibold text-whatsapp hover:underline" target="_blank" rel="noopener noreferrer">
                  Message us
                </a>
              ) : (
                <Placeholder label="WhatsApp number" />
              )}
            </p>
            <p>
              <span className="text-muted">Email: </span>
              {site.email ? (
                <a href={`mailto:${site.email}`} className="font-semibold hover:underline">
                  {site.email}
                </a>
              ) : (
                <Placeholder label="email" />
              )}
            </p>
          </div>
        </div>
        <EnquiryForm cities={destinations.map((d) => d.name)} source={source} defaultCities={defaultCities} whatsappHref={wa} />
      </div>
    </section>
  );
}
