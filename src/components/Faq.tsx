import type { FAQ } from "@/data/types";
import { faqLd } from "@/lib/seo";
import { Inline } from "./Inline";
import { JsonLd } from "./JsonLd";

/** FAQ block for the bottom of every page, with FAQPage schema. */
export function Faq({ faqs, title = "Frequently asked questions" }: { faqs: FAQ[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl">
      <h2 id="faq-heading" className="text-3xl">
        {title}
      </h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-1">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-left text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
              <span>{f.q}</span>
              <span aria-hidden className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sand-100 text-terracotta-dark transition-transform group-open:rotate-45">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </span>
            </summary>
            <p className="prose-rr pb-5 pr-10 text-muted">
              <Inline text={f.a} />
            </p>
          </details>
        ))}
      </div>
      <JsonLd data={faqLd(faqs)} />
    </section>
  );
}
