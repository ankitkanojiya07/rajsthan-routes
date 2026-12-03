import Link from "next/link";
import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/PageHero";
import { Img } from "@/components/Img";

export const metadata = pageMetadata({
  title: "Rajasthan Travel Blog: Itineraries & Tips | RajasthanRoutes",
  description:
    "Day-by-day Rajasthan itineraries, trip costs, road routes and practical tips from a local tour operator.",
  path: "/blog/",
});

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogIndex() {
  const [lead, ...rest] = [...posts].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <div className="container-x py-12 sm:py-16">
      <Breadcrumbs items={[{ name: "Blog", path: "/blog/" }]} />
      <h1 className="mt-6 text-4xl sm:text-5xl">Rajasthan Travel Blog</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">Itineraries, routes and practical advice for planning a Rajasthan trip.</p>

      {lead && (
        <Link href={`/blog/${lead.slug}/`} className="card group mt-10 grid overflow-hidden md:grid-cols-2">
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[20rem]">
            <Img name={lead.image} sizes="(min-width: 768px) 50vw, 100vw" priority />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-sm text-muted">{fmt(lead.published)} · {lead.readingMinutes} min read</p>
            <h2 className="mt-2 text-3xl leading-tight group-hover:text-terracotta-dark">{lead.title}</h2>
            <p className="mt-3 text-muted">{lead.excerpt}</p>
          </div>
        </Link>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}/`} className="card group overflow-hidden">
            <div className="relative aspect-[16/10]">
              <Img name={p.image} sizes="(min-width: 1024px) 33vw, 50vw" />
            </div>
            <div className="p-6">
              <p className="text-sm text-muted">{fmt(p.published)} · {p.readingMinutes} min read</p>
              <h2 className="mt-2 text-xl leading-snug group-hover:text-terracotta-dark">{p.title}</h2>
              <p className="mt-2 text-[0.95rem] text-muted">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
