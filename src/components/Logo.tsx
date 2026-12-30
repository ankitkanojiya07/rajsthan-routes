import Image from "next/image";

/** Camel-and-Rajasthan-map mark with the wordmark. `light` is for dark backgrounds. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image src={light ? "/logo-gold.png" : "/logo-dark.png"} alt="" width={284} height={256} unoptimized loading="eager" className="h-14 w-auto shrink-0 lg:h-11 xl:h-14" />
      <span className={`font-display text-[1.2rem] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Rajasthan<span className={light ? "text-terracotta" : "text-terracotta-dark"}>Routes</span>
      </span>
    </span>
  );
}
