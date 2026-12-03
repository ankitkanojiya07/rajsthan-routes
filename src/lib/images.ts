import credits from "@/data/image-credits.json";

export type ImageCredit = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

const all = credits as Record<string, ImageCredit>;

/** Returns the image for a key, or undefined if it has not been sourced yet. */
export function getImage(key: string): ImageCredit | undefined {
  return all[key];
}

export function allImages(): [string, ImageCredit][] {
  return Object.entries(all);
}
