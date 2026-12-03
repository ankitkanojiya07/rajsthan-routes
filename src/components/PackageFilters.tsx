"use client";

import { useMemo, useState, type ReactNode } from "react";

export type FilterablePackage = { slug: string; days: number; startCity: string; types: string[] };

const durations = [
  { label: "2–4 days", test: (d: number) => d <= 4 },
  { label: "5–7 days", test: (d: number) => d >= 5 && d <= 7 },
  { label: "8+ days", test: (d: number) => d >= 8 },
];
const starts = ["Delhi", "Jaipur", "Udaipur"];
const types = ["Heritage", "Desert", "Wildlife", "Family", "Honeymoon"];

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
        on ? "border-indigo bg-indigo text-white" : "border-line bg-white text-ink hover:border-indigo/40"
      }`}
    >
      {children}
    </button>
  );
}

/**
 * Filters server-rendered cards by slug. Cards are passed as children keyed by slug,
 * so all package content stays in server HTML (good for SEO) and only metadata ships to the client.
 */
export function PackageFilters({ items, cards }: { items: FilterablePackage[]; cards: Record<string, ReactNode> }) {
  const [duration, setDuration] = useState<string | null>(null);
  const [start, setStart] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      items.filter(
        (p) =>
          (!duration || durations.find((d) => d.label === duration)?.test(p.days)) &&
          (!start || p.startCity === start) &&
          (!type || p.types.includes(type)),
      ),
    [items, duration, start, type],
  );

  const toggle = (v: string, cur: string | null, set: (x: string | null) => void) => set(cur === v ? null : v);

  return (
    <div>
      <div className="card grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Duration</legend>
          <div className="flex flex-wrap gap-2">
            {durations.map((d) => (
              <Chip key={d.label} on={duration === d.label} onClick={() => toggle(d.label, duration, setDuration)}>
                {d.label}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Start city</legend>
          <div className="flex flex-wrap gap-2">
            {starts.map((s) => (
              <Chip key={s} on={start === s} onClick={() => toggle(s, start, setStart)}>
                {s}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Trip type</legend>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <Chip key={t} on={type === t} onClick={() => toggle(t, type, setType)}>
                {t}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted">
        Showing {visible.length} of {items.length} packages
        {(duration || start || type) && (
          <button
            type="button"
            className="ml-3 font-medium text-terracotta-dark hover:underline"
            onClick={() => {
              setDuration(null);
              setStart(null);
              setType(null);
            }}
          >
            Clear filters
          </button>
        )}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <div key={p.slug} hidden={!visible.includes(p)} className="flex [&>*]:flex-1">
            {cards[p.slug]}
          </div>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="card mt-6 p-6 text-center text-muted">
          No package matches all three filters. Clear one, or{" "}
          <a href="#enquiry" className="font-semibold text-terracotta-dark hover:underline">
            ask us to build one
          </a>
          .
        </p>
      )}
    </div>
  );
}
