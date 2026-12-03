import Link from "next/link";
import type { Destination, Experience, TourPackage } from "@/data/types";
import { durationLabel } from "@/data/packages";
import { Img } from "./Img";

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export function PriceFrom({ value, className = "" }: { value: number | null; className?: string }) {
  return value ? (
    <span className={className}>
      <span className="text-xs text-muted">from </span>
      <span className="font-semibold text-ink">{formatINR(value)}</span>
      <span className="text-xs text-muted"> per person</span>
    </span>
  ) : (
    <span className={`text-sm font-medium text-muted ${className}`}>Price on request</span>
  );
}

export function PackageCard({ p, headingLevel = "h3" }: { p: TourPackage; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="card group flex flex-col overflow-hidden">
      <Link href={`/tour-packages/${p.slug}/`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
        <Img name={p.image} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink shadow-sm">
          {durationLabel(p)}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <H className="text-xl leading-snug">
          <Link href={`/tour-packages/${p.slug}/`} className="hover:text-terracotta-dark">
            {p.name}
          </Link>
        </H>
        <p className="mt-1 text-sm font-medium text-indigo">{p.route.filter((c, i, a) => a.indexOf(c) === i).join(" · ")}</p>
        <p className="mt-3 text-[0.95rem] text-muted">{p.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <PriceFrom value={p.priceFrom} />
          <Link href={`/tour-packages/${p.slug}/`} className="btn-ghost px-4 py-2 text-[0.82rem]">
            View Itinerary
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DestinationTile({ d, size = "md" }: { d: Destination; size?: "md" | "lg" }) {
  return (
    <Link
      href={`/destinations/${d.slug}/`}
      className={`group relative isolate flex overflow-hidden rounded-2xl ${size === "lg" ? "aspect-[4/5] sm:aspect-auto sm:min-h-[22rem]" : "aspect-[4/5]"}`}
    >
      <Img name={d.image} sizes="(min-width: 1024px) 300px, 50vw" className="-z-10 transition-transform duration-500 group-hover:scale-105" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <div className="mt-auto p-4 sm:p-5">
        <h3 className="font-display text-xl text-white sm:text-2xl">{d.name}</h3>
        <p className="mt-1 text-sm leading-snug text-white/85">{d.tagline}</p>
      </div>
    </Link>
  );
}

export function ExperienceCard({ e }: { e: Experience }) {
  return (
    <Link href={`/experiences/${e.slug}/`} className="card group flex overflow-hidden">
      <div className="relative w-28 shrink-0 overflow-hidden sm:w-36">
        <Img name={e.image} sizes="150px" className="transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-lg leading-snug group-hover:text-terracotta-dark">{e.name}</h3>
        <p className="mt-1.5 text-sm text-muted">{e.summary}</p>
      </div>
    </Link>
  );
}
