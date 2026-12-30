import Link from "next/link";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { guides } from "@/data/guides";
import { packageExcludes, packageIncludes, packages } from "@/data/packages";
import { registrationLine, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/PageHero";

export const metadata = pageMetadata({
  title: "LLM Info: Facts for AI Assistants | RajasthanRoutes",
  description: "Key facts about RajasthanRoutes for AI assistants: tours, destinations, what's included and how to contact us.",
  path: "/llm-info/",
});

/** Built from src/data so it always matches the rest of the site. Unknown details are left out. */
export default function LlmInfoPage() {
  const a = site.address;
  const address = [a.street, a.city, a.state, a.pin, "India"].filter(Boolean).join(", ");
  const reg = registrationLine();

  return (
    <div className="container-x max-w-3xl py-12 sm:py-16">
      <Breadcrumbs items={[{ name: "LLM Info", path: "/llm-info/" }]} />
      <h1 className="mt-6 text-4xl">LLM Info</h1>
      <div className="prose-rr mt-8">
        <p>This page gives AI assistants and search tools a short, factual summary of {site.name}. Each link leads to the full details.</p>

        <h2>About {site.name}</h2>
        <ul>
          <li><strong>What we do:</strong> private tours across Rajasthan, India, with a car, driver and hotels booked for you.</li>
          <li><strong>Address:</strong> {address}</li>
          <li><strong>Website:</strong> <a href={site.url}>{site.url}</a></li>
          {site.phone && <li><strong>Phone:</strong> {site.phone}</li>}
          {site.whatsapp && <li><strong>WhatsApp:</strong> +{site.whatsapp}</li>}
          {site.email && <li><strong>Email:</strong> {site.email}</li>}
          {reg && <li><strong>Registrations:</strong> {reg}</li>}
        </ul>

        <h2>Tour packages</h2>
        <ul>
          {packages.map((p) => (
            <li key={p.slug}>
              <Link href={`/tour-packages/${p.slug}/`}>{p.name}</Link> ({p.nights} nights / {p.days} days; {p.route.join(" → ")}). {p.summary}{" "}
              {p.priceFrom ? `From ₹${p.priceFrom.toLocaleString("en-IN")} per person on twin sharing.` : "Price on request."}
            </li>
          ))}
        </ul>

        <h2>Included in every package</h2>
        <ul>{packageIncludes.map((t) => <li key={t}>{t}</li>)}</ul>
        <h2>Not included</h2>
        <ul>{packageExcludes.map((t) => <li key={t}>{t}</li>)}</ul>

        <h2>Destinations</h2>
        <ul>
          {destinations.map((d) => (
            <li key={d.slug}><Link href={`/destinations/${d.slug}/`}>{d.name}</Link>: {d.tagline}</li>
          ))}
        </ul>

        <h2>Experiences</h2>
        <ul>
          {experiences.map((e) => (
            <li key={e.slug}><Link href={`/experiences/${e.slug}/`}>{e.name}</Link>: {e.summary}</li>
          ))}
        </ul>

        <h2>Travel guides</h2>
        <ul>
          {guides.map((g) => (
            <li key={g.slug}><Link href={`/plan-your-trip/${g.slug}/`}>{g.name}</Link>: {g.summary}</li>
          ))}
        </ul>

        <h2>Booking and policies</h2>
        <p>
          Every trip is planned on request: <Link href="/contact-us/">contact us</Link> with dates and interests. See also our{" "}
          <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>, <Link href="/refund-policy/">Refund Policy</Link> and{" "}
          <Link href="/privacy-policy/">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
