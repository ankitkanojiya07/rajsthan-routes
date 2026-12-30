import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { experiences } from "@/data/experiences";
import { guides } from "@/data/guides";
import { posts } from "@/data/blog";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    priority,
    ...(lastModified && { lastModified }),
  });

  return [
    page("/", 1),
    page("/tour-packages/", 0.9),
    ...packages.map((p) => page(`/tour-packages/${p.slug}/`, 0.9)),
    page("/destinations/", 0.8),
    ...destinations.map((d) => page(`/destinations/${d.slug}/`, 0.8)),
    page("/experiences/", 0.7),
    ...experiences.map((e) => page(`/experiences/${e.slug}/`, 0.7)),
    page("/plan-your-trip/", 0.7),
    ...guides.map((g) => page(`/plan-your-trip/${g.slug}/`, 0.7)),
    page("/blog/", 0.6),
    ...posts.map((p) => page(`/blog/${p.slug}/`, 0.6, p.updated ?? p.published)),
    page("/about-us/", 0.5),
    page("/contact-us/", 0.6),
    page("/terms-and-conditions/", 0.2),
    page("/refund-policy/", 0.2),
    page("/llm-info/", 0.3),
  ];
}
