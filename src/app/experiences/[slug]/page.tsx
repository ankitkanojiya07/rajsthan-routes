import { notFound } from "next/navigation";
import { experienceBySlug, experiences, festivals, heritageHotels } from "@/data/experiences";
import type { ExperienceSlug } from "@/data/types";
import { pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/ArticleLayout";
import { Prose, Table } from "@/components/Prose";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props) {
  const e = experienceBySlug[(await params).slug as ExperienceSlug];
  if (!e) return {};
  return pageMetadata({ title: e.metaTitle, description: e.metaDescription, path: `/experiences/${e.slug}/`, image: e.image });
}

export default async function ExperiencePage({ params }: Props) {
  const e = experienceBySlug[(await params).slug as ExperienceSlug];
  if (!e) notFound();

  // Page-specific tables rendered from data rather than prose.
  const afterHeading: Record<string, React.ReactNode> = {};
  if (e.slug === "rajasthan-fairs-festivals") {
    afterHeading["Festival calendar"] = (
      <Table
        head={["Festival", "Where", "When", "Good to know"]}
        rows={festivals.map((f) => [f.name, f.where, f.dates ?? f.month, f.note])}
        caption="Dates follow the lunar calendar and are confirmed each year."
      />
    );
  }
  if (e.slug === "heritage-hotels-rajasthan" && heritageHotels.length > 0) {
    afterHeading["What to expect"] = (
      <Table
        head={["City", "Hotel", "Type", "Price", "Why we pick it"]}
        rows={heritageHotels.map((h) => [h.city, h.hotel, h.type, h.priceBand, h.why])}
      />
    );
  }

  return (
    <ArticleLayout
      image={e.image}
      eyebrow="Experiences"
      title={e.h1}
      lead={e.summary}
      crumbs={[
        { name: "Experiences", path: "/experiences/" },
        { name: e.name, path: `/experiences/${e.slug}/` },
      ]}
      packages={e.packages}
      destinations={e.destinations}
      faqs={e.faqs}
      source={`Experience: ${e.name}`}
    >
      <Prose blocks={e.blocks} afterHeading={afterHeading} />
    </ArticleLayout>
  );
}
