import { notFound } from "next/navigation";
import { postBySlug, posts } from "@/data/blog";
import { articleLd, pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/ArticleLayout";
import { Prose } from "@/components/Prose";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = postBySlug[(await params).slug];
  if (!p) return {};
  return pageMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/blog/${p.slug}/`, image: p.image, type: "article" });
}

export default async function BlogPostPage({ params }: Props) {
  const p = postBySlug[(await params).slug];
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const date = new Date(p.updated ?? p.published).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <ArticleLayout
      image={p.image}
      eyebrow="Blog"
      title={p.h1}
      crumbs={[
        { name: "Blog", path: "/blog/" },
        { name: p.title, path },
      ]}
      packages={p.packages}
      destinations={p.destinations}
      faqs={p.faqs}
      source={`Blog: ${p.title}`}
      meta={
        <p className="mt-4 text-sm text-white/80">
          {p.updated ? "Updated" : "Published"} <time dateTime={p.updated ?? p.published}>{date}</time> · {p.readingMinutes} min read
        </p>
      }
    >
      <Prose blocks={p.blocks} />
      <JsonLd data={articleLd({ title: p.title, description: p.metaDescription, path, image: p.image, published: p.published, updated: p.updated })} />
    </ArticleLayout>
  );
}
