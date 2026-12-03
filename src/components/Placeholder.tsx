/**
 * Marks business details that are still missing (phone, prices, registration).
 * Deliberately visible so nothing launches half-filled. See PLACEHOLDERS.md.
 */
export function Placeholder({ label }: { label: string }) {
  return (
    <span
      title="Placeholder: fill this in before launch (see PLACEHOLDERS.md)"
      className="inline-block rounded border border-dashed border-gold/70 bg-gold/10 px-1.5 text-[0.9em] font-medium text-[#7a5a14]"
    >
      [{label}]
    </span>
  );
}
