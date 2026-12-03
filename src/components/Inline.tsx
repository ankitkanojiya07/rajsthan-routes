import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Placeholder } from "./Placeholder";

const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\{\{[^}]+\}\})/g;

/**
 * Renders the small inline syntax used in content files:
 * [text](/internal/ or https://external), **bold**, {{placeholder}}.
 * Links and bold may nest one level (e.g. **[Jaipur](/destinations/jaipur/)**).
 */
export function Inline({ text }: { text: string }): ReactNode {
  const parts = text.split(TOKEN);
  return parts.map((part, i) => {
    if (!part) return null;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label = "", href = ""] = link;
      return href.startsWith("http") ? (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ) : (
        <Link key={i} href={href}>
          {label}
        </Link>
      );
    }
    const bold = /^\*\*(.+)\*\*$/.exec(part);
    if (bold) return <strong key={i}><Inline text={bold[1] ?? ""} /></strong>;
    const ph = /^\{\{(.+)\}\}$/.exec(part);
    if (ph) return <Placeholder key={i} label={ph[1] ?? ""} />;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
