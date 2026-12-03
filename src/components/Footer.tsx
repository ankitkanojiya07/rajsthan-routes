import Link from "next/link";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { guides } from "@/data/guides";
import { registrationLine, site, whatsappLink } from "@/data/site";
import { Logo } from "./Logo";
import { Placeholder } from "./Placeholder";

const topDestinations = ["jaipur", "udaipur", "jodhpur", "jaisalmer", "ranthambore", "pushkar"];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-300">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[0.95rem]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/80 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const socialIcons: Record<string, string> = {
  instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.2 1.2 0 1 0 0 2.3 1.2 1.2 0 0 0 0-2.3Z",
  facebook: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z",
  x: "M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.3 5.5-6.3Zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16Z",
  youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z",
};

export function Footer() {
  const wa = whatsappLink();
  const reg = registrationLine();
  const year = new Date().getFullYear();
  const socials = Object.entries(site.social).filter(([, url]) => url) as [string, string][];

  return (
    <footer className="bg-indigo-dark text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-white/75">
            RajasthanRoutes plans private tours across Rajasthan with a car, driver and hotels booked for you. Based in{" "}
            {site.address.city ?? <Placeholder label="city" />}.
          </p>
          <div className="mt-5 space-y-1.5 text-[0.95rem]">
            <p>
              {site.phone ? (
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">{site.phone}</a>
              ) : (
                <Placeholder label="phone" />
              )}
            </p>
            <p>
              {wa ? (
                <a href={wa} className="text-[#5fd394] hover:underline" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
              ) : (
                <Placeholder label="WhatsApp number" />
              )}
            </p>
          </div>
        </div>
        <Col
          title="Top Packages"
          links={packages.map((p) => ({ label: p.name, href: `/tour-packages/${p.slug}/` }))}
        />
        <Col
          title="Destinations"
          links={destinations
            .filter((d) => topDestinations.includes(d.slug))
            .map((d) => ({ label: d.name, href: `/destinations/${d.slug}/` }))}
        />
        <Col title="Plan Your Trip" links={guides.map((g) => ({ label: g.name, href: `/plan-your-trip/${g.slug}/` }))} />
        <Col
          title="Company"
          links={[
            { label: "About Us", href: "/about-us/" },
            { label: "Contact", href: "/contact-us/" },
            { label: "Blog", href: "/blog/" },
            { label: "Privacy Policy", href: "/privacy-policy/" },
            { label: "Terms & Cancellation", href: "/terms-and-cancellation/" },
            { label: "Image Credits", href: "/image-credits/" },
            { label: "Sitemap", href: "/sitemap.xml" },
          ]}
        />
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name} · {reg ?? <Placeholder label="registration number" />}
          </p>
          {socials.length > 0 && (
            <ul className="flex gap-3">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} aria-label={name} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                      <path d={socialIcons[name]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {/* Space for the sticky mobile WhatsApp bar. */}
      {wa && <div className="h-16 sm:hidden" />}
    </footer>
  );
}
