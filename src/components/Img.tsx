import Image from "next/image";
import { getImage } from "@/lib/images";

type Props = {
  name: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Override the stored alt text. */
  alt?: string;
};

/**
 * Fills its (relatively positioned) parent. Falls back to a sandstone
 * gradient if the image has not been sourced yet.
 */
export function Img({ name, sizes, className = "", priority, alt }: Props) {
  const img = getImage(name);
  if (!img) {
    return <div aria-hidden className={`absolute inset-0 bg-gradient-to-br from-sand-300 via-gold/60 to-terracotta/70 ${className}`} />;
  }
  return (
    <Image
      src={img.src}
      alt={alt ?? img.alt}
      fill
      sizes={sizes}
      quality={88}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
