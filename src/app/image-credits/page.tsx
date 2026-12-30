import Image from "next/image";
import { allImages } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/PageHero";

export const metadata = {
  ...pageMetadata({ title: "Image Credits | RajasthanRoutes", description: "Credits and licences for photographs used on this site.", path: "/image-credits/" }),
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  const images = allImages();
  return (
    <div className="container-x py-12 sm:py-16">
      <Breadcrumbs items={[{ name: "Image Credits", path: "/image-credits/" }]} />
      <h1 className="mt-6 text-4xl">Image Credits</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Photographs from Wikimedia Commons, used under the licences listed. We resized them and adjusted contrast, colour and sharpness. Thank you to the photographers.
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map(([key, img]) => (
          <li key={key} className="card overflow-hidden">
            <div className="relative aspect-[16/10]">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
            </div>
            <div className="p-4 text-sm">
              <p className="font-semibold">{img.alt}</p>
              <p className="mt-1 text-muted">
                Photo: {img.author} ·{" "}
                <a href={img.licenseUrl} className="underline" target="_blank" rel="noopener noreferrer license">
                  {img.license}
                </a>{" "}
                ·{" "}
                <a href={img.sourceUrl} className="underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
