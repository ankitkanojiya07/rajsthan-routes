import { notFound } from "next/navigation";
import { driveTimes, guideBySlug, guides } from "@/data/guides";
import type { GuideSlug } from "@/data/types";
import { faqLd, pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/ArticleLayout";
import { Prose, Table } from "@/components/Prose";
import { Inline } from "@/components/Inline";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props) {
  const g = guideBySlug[(await params).slug as GuideSlug];
  if (!g) return {};
  return pageMetadata({ title: g.metaTitle, description: g.metaDescription, path: `/plan-your-trip/${g.slug}/`, image: g.image });
}

export default async function GuidePage({ params }: Props) {
  const g = guideBySlug[(await params).slug as GuideSlug];
  if (!g) notFound();

  const isFaqPage = g.slug === "rajasthan-travel-faqs";

  return (
    <ArticleLayout
      image={g.image}
      eyebrow="Plan your trip"
      title={g.h1}
      lead={g.summary}
      crumbs={[
        { name: "Plan Your Trip", path: "/plan-your-trip/" },
        { name: g.name, path: `/plan-your-trip/${g.slug}/` },
      ]}
      packages={g.packages}
      // On the FAQ page the questions are the main content, so they render in the article instead.
      faqs={isFaqPage ? [] : g.faqs}
      source={`Guide: ${g.name}`}
    >
      <Prose
        blocks={g.blocks}
        afterHeading={{
          "Drive times between cities": (
            <Table
              head={["From", "To", "Distance", "Drive time"]}
              rows={driveTimes.map(([a, b, km, h]) => [a, b, `~${km} km`, `~${h} hrs`])}
              caption="Approximate, without stops. Traffic around Delhi and Jaipur can add an hour."
            />
          ),
        }}
      />
      {isFaqPage && (
        <div className="prose-rr mt-10">
          {g.faqs.map((f) => (
            <section key={f.q}>
              <h2 className="!mt-10 !text-2xl">{f.q}</h2>
              <p className="mt-3">
                <Inline text={f.a} />
              </p>
            </section>
          ))}
          <JsonLd data={faqLd(g.faqs)} />
        </div>
      )}
    </ArticleLayout>
  );
}
