import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbLd } from "@/lib/seo";
import { Img } from "./Img";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? "text-white/80" : "text-muted"}`}>
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden>/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className={light ? "text-white" : "text-ink"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}

/** Full-bleed image header for inner pages. */
export function PageHero({
  image,
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  image: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-indigo-dark">
      <Img name={image} sizes="(max-width: 767px) 170vw, 100vw" priority className={`-z-20 ${image === "mount-abu" ? "object-[50%_62%]" : "object-[50%_20%]"}`} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="container-x flex min-h-[22rem] flex-col justify-end pb-10 pt-24 sm:min-h-[28rem] sm:pb-14">
        <Breadcrumbs items={crumbs} light />
        {eyebrow && <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-sand-300">{eyebrow}</p>}
        <h1 className="mt-2 max-w-4xl text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl">{title}</h1>
        {lead && <div className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{lead}</div>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lead, id, center }: { eyebrow?: string; title: string; lead?: ReactNode; id?: string; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-3xl leading-tight sm:text-4xl">
        {title}
      </h2>
      {lead && <div className="mt-3 text-lg leading-relaxed text-muted">{lead}</div>}
    </div>
  );
}
