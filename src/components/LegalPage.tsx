import type { ReactNode } from "react";
import { Breadcrumbs } from "./PageHero";

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <div className="container-x max-w-3xl py-12 sm:py-16">
      <Breadcrumbs items={[{ name: title, path }]} />
      <h1 className="mt-6 text-4xl">{title}</h1>
      <p className="mt-4 rounded-xl border border-dashed border-gold/70 bg-gold/10 px-4 py-3 text-sm text-[#7a5a14]">
        Draft for review. Have this checked by a lawyer before launch, and replace every [placeholder].
      </p>
      <div className="prose-rr mt-8">{children}</div>
    </div>
  );
}
