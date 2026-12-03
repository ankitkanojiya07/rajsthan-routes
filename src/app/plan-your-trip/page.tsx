import Link from "next/link";
import { guides } from "@/data/guides";
import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { EnquirySection } from "@/components/EnquirySection";

export const metadata = pageMetadata({
  title: "Rajasthan Travel Guide: Plan Your Trip | RajasthanRoutes",
  description:
    "When to go, how to get there, what it costs and what to pack. Practical Rajasthan travel guides from our local team.",
  path: "/plan-your-trip/",
  image: "thar-desert",
});

export default function PlanHub() {
  return (
    <>
      <PageHero
        image="thar-desert"
        eyebrow="Rajasthan travel guide"
        title="Plan Your Rajasthan Trip"
        crumbs={[{ name: "Plan Your Trip", path: "/plan-your-trip/" }]}
        lead="The questions to answer before you pick a package: when to go, how to get there and what to expect."
      />
      <section className="container-x grid gap-6 py-14 sm:py-20 md:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/plan-your-trip/${g.slug}/`} className="card group overflow-hidden">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Img name={g.image} sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h2 className="text-2xl group-hover:text-terracotta-dark">{g.h1}</h2>
              <p className="mt-2 text-muted">{g.summary}</p>
            </div>
          </Link>
        ))}
      </section>
      <section className="container-x pb-20">
        <h2 className="text-2xl">Itineraries from the blog</h2>
        <ul className="mt-4 space-y-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}/`} className="font-medium text-terracotta-dark hover:underline">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <EnquirySection source="Plan Your Trip hub" />
    </>
  );
}
