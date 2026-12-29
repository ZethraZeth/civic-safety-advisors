import Link from "next/link";

/** Renders plain text that may contain [label](href) links. Internal links use next/link; others open as normal links. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <span key={i}>{part}</span>;
        const [, label, href] = m;
        return href.startsWith("/") ? (
          <Link key={i} href={href} className="font-medium text-ink-900 underline hover:text-brass-700">{label}</Link>
        ) : (
          <a key={i} href={href} rel="noopener" className="font-medium text-ink-900 underline hover:text-brass-700">{label}</a>
        );
      })}
    </>
  );
}
