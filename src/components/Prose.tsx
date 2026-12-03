import type { Block } from "@/data/types";
import { packageBySlug } from "@/data/packages";
import { Inline } from "./Inline";
import { PackageCard } from "./Cards";

export function Table({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <div className="not-prose -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[32rem] border-collapse overflow-hidden rounded-xl text-left text-[0.95rem] ring-1 ring-line">
        {caption && <caption className="mb-2 text-left text-sm text-muted">{caption}</caption>}
        <thead className="bg-sand-100">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="px-4 py-3 font-semibold text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-white">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                    <Inline text={c} />
                  </th>
                ) : (
                  <td key={j} className="px-4 py-3 align-top text-ink/85">
                    <Inline text={c} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Renders a content block list. `after` lets a page inject custom content after a given h2. */
export function Prose({ blocks, afterHeading }: { blocks: Block[]; afterHeading?: Record<string, React.ReactNode> }) {
  return (
    <div className="prose-rr">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "h2":
            return [
              <h2 key={i} id={b.id}>
                {b.text}
              </h2>,
              afterHeading?.[b.text] ? <div key={`${i}-after`}>{afterHeading[b.text]}</div> : null,
            ];
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ol>
            );
          case "table":
            return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
          case "note":
            return (
              <p key={i} className="rounded-xl border-l-4 border-gold bg-gold/10 px-4 py-3 text-[0.98rem]">
                <Inline text={b.text} />
              </p>
            );
          case "cta":
            return (
              <aside key={i} className="not-prose rounded-2xl bg-sand-100 p-5 sm:p-6">
                <p className="font-display text-xl font-semibold">{b.title}</p>
                {b.text && <p className="mt-1 text-muted">{b.text}</p>}
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {b.packages.map((slug) => (
                    <PackageCard key={slug} p={packageBySlug[slug]} />
                  ))}
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}
