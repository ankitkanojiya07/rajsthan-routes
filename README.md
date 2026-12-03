# RajasthanRoutes website

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. All 43 pages are pre-rendered as static HTML; the only server code is the enquiry form endpoint.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run check:seo    # title/description lengths, duplicate titles, broken internal links, image alt text
```

## Where things live
| What | File |
|---|---|
| Phone, address, registrations, deposit %, reviews, team | `src/data/site.ts` |
| City pages | `src/data/destinations.ts` |
| Tour packages, itineraries, prices | `src/data/packages.ts` |
| Experiences, festival calendar, heritage hotels | `src/data/experiences.ts` |
| Plan Your Trip guides, drive-time table | `src/data/guides.ts` |
| Blog posts and the remaining article plan | `src/data/blog.ts` |
| Image files / credits | `public/images/`, `src/data/image-credits.json` |

Content text supports `[link](/path/)`, `**bold**` and `{{placeholder}}`.

**Adding a blog post:** add an object to `posts` in `src/data/blog.ts`. The page, sitemap entry and schema are generated automatically.

## SEO built in
- One H1 per page; titles under 60 characters and descriptions under 155, checked by `npm run check:seo`
- Canonical URLs with trailing slashes, Open Graph tags, `sitemap.xml`, `robots.txt`
- JSON-LD: TravelAgency (site-wide), BreadcrumbList, FAQPage, TouristTrip (packages), BlogPosting
- Every content page links to packages, city pages and the enquiry form

## Deploy
Vercel works out of the box (import the `web/` folder). Set the three `RESEND_*`/`ENQUIRY_*` environment variables for the enquiry form. See `PLACEHOLDERS.md` before going live.
