/**
 * Checks the content plan's on-page SEO rules across every content file:
 *   - meta title under 60 characters, meta description under 155
 *   - titles unique across the site
 *   - every internal link in content points at a page that exists
 *   - every image key has a sourced image with alt text
 *
 * Run: npm run check:seo
 */
import { readFileSync } from "node:fs";
import { destinations } from "../src/data/destinations.ts";
import { packages } from "../src/data/packages.ts";
import { experiences } from "../src/data/experiences.ts";
import { guides } from "../src/data/guides.ts";
import { posts } from "../src/data/blog.ts";

type Page = { path: string; metaTitle: string; metaDescription: string; image?: string; text: string };

const pages: Page[] = [
  ...destinations.map((d) => ({ path: `/destinations/${d.slug}/`, ...d, text: JSON.stringify(d) })),
  ...packages.map((p) => ({ path: `/tour-packages/${p.slug}/`, ...p, text: JSON.stringify(p) })),
  ...experiences.map((e) => ({ path: `/experiences/${e.slug}/`, ...e, text: JSON.stringify(e) })),
  ...guides.map((g) => ({ path: `/plan-your-trip/${g.slug}/`, ...g, text: JSON.stringify(g) })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, ...p, text: JSON.stringify(p) })),
];

const routes = new Set([
  "/", "/destinations/", "/tour-packages/", "/experiences/", "/plan-your-trip/", "/blog/",
  "/about-us/", "/contact-us/", "/privacy-policy/", "/terms-and-conditions/", "/refund-policy/", "/llm-info/", "/image-credits/",
  ...pages.map((p) => p.path),
]);

const credits = JSON.parse(readFileSync(new URL("../src/data/image-credits.json", import.meta.url), "utf8")) as Record<string, { alt?: string }>;

let problems = 0;
const fail = (path: string, msg: string) => {
  problems++;
  console.log(`✗ ${path}  ${msg}`);
};

const seenTitles = new Map<string, string>();
for (const p of pages) {
  if (p.metaTitle.length >= 60) fail(p.path, `title ${p.metaTitle.length} chars: "${p.metaTitle}"`);
  if (p.metaDescription.length >= 155) fail(p.path, `description ${p.metaDescription.length} chars`);
  const dup = seenTitles.get(p.metaTitle);
  if (dup) fail(p.path, `title duplicates ${dup}`);
  seenTitles.set(p.metaTitle, p.path);

  for (const m of p.text.matchAll(/\]\((\/[^)#]*)(#[^)]*)?\)/g)) {
    if (!routes.has(m[1]!)) fail(p.path, `broken internal link ${m[1]}`);
  }
  if (/\{\{|\[X%\]/.test(p.text)) fail(p.path, "unfilled placeholder in content");
  if (p.image && !credits[p.image]?.alt) fail(p.path, `image "${p.image}" missing or has no alt text`);
}

console.log(problems ? `\n${problems} problem(s) across ${pages.length} pages.` : `✓ ${pages.length} content pages pass the SEO checks.`);
process.exit(problems ? 1 : 0);
