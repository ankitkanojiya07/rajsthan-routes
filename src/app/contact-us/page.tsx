import { addressLine, mapUrl, site, whatsappLink } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/PageHero";
import { EnquirySection } from "@/components/EnquirySection";

export const metadata = pageMetadata({
  title: "Contact RajasthanRoutes: Plan Your Rajasthan Tour",
  description: "Call, WhatsApp or email us for a free Rajasthan itinerary. We reply within 24 hours.",
  path: "/contact-us/",
});

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-5 first:border-t-0 first:pt-0">
      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta-dark">{label}</dt>
      <dd className="mt-1.5 text-lg">{children}</dd>
    </div>
  );
}

export default function ContactPage() {
  const wa = whatsappLink();

  return (
    <>
      <section className="container-x py-12 sm:py-16">
        <Breadcrumbs items={[{ name: "Contact Us", path: "/contact-us/" }]} />
        <div className="mt-6 grid gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl sm:text-5xl">Contact Us</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              Send your travel dates and the cities you have in mind. We reply with a plan and price within 24 hours, usually sooner on WhatsApp.
            </p>
            <dl className="card mt-8 p-6 sm:p-8">
              <Row label="Phone / WhatsApp">
                {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">{site.phone}</a>}
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn ml-3 bg-whatsapp px-3.5 py-1.5 text-white hover:opacity-90">
                    WhatsApp
                  </a>
                )}
              </Row>
              <Row label="Email">
                {site.email && <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>}
              </Row>
              <Row label="Office">{addressLine}</Row>
              {site.officeHours && <Row label="Hours">{site.officeHours}</Row>}
            </dl>
          </div>
          <div className="relative min-h-[20rem] overflow-hidden rounded-2xl bg-sand-100 ring-1 ring-line">
            <iframe
              src={mapUrl}
              title={`Map of the ${site.name} office`}
              className="absolute inset-0 size-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
      <EnquirySection source="Contact page" />
    </>
  );
}
