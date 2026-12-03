/** Wordmark with a small jharokha (arched window) mark. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg aria-hidden viewBox="0 0 32 32" className="size-8 shrink-0">
        <rect width="32" height="32" rx="8" className="fill-terracotta" />
        <path d="M9 25V15.5C9 11.36 12.13 8 16 8s7 3.36 7 7.5V25" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M13 25v-7.5a3 3 0 0 1 6 0V25" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M7 25h18" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-[1.2rem] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Rajasthan<span className="text-terracotta-dark">Routes</span>
      </span>
    </span>
  );
}
