import Link from "next/link";
import { experiences } from "@/data/experiences";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { EnquirySection } from "@/components/EnquirySection";

export const metadata = pageMetadata({
  title: "Things to Do in Rajasthan | RajasthanRoutes",
  description:
    "Desert safaris at Sam dunes, tiger safaris in Ranthambore, heritage hotel stays, fairs and festivals, and the food of Rajasthan.",
  path: "/experiences/",
  image: "desert-safari",
});

export default function ExperiencesHub() {
  return (
    <>
      <PageHero
        image="desert-safari"
        eyebrow="Experiences"
        title="Things to Do in Rajasthan"
        crumbs={[{ name: "Experiences", path: "/experiences/" }]}
        lead="Five things worth building a trip around. Each can be added to any package."
      />
      <section className="container-x grid gap-6 py-14 sm:grid-cols-2 sm:py-20 lg:grid-cols-3">
        {experiences.map((e, i) => (
          <Link
            key={e.slug}
            href={`/experiences/${e.slug}/`}
            className={`group relative isolate flex min-h-[20rem] overflow-hidden rounded-2xl ${i === 0 ? "sm:col-span-2 lg:row-span-2 lg:min-h-full" : ""}`}
          >
            <Img name={e.image} sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 transition-transform duration-500 group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="mt-auto p-6">
              <h2 className="text-2xl text-white sm:text-3xl">{e.name}</h2>
              <p className="mt-2 max-w-md text-white/85">{e.summary}</p>
            </div>
          </Link>
        ))}
      </section>
      <EnquirySection source="Experiences hub" />
    </>
  );
}
