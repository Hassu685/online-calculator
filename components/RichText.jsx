import Link from 'next/link';

const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;

/**
 * Tiny inline renderer for content strings: [label](/path) becomes a link and
 * **text** becomes bold. Keeps copy in plain strings while allowing natural
 * internal links with descriptive anchor text.
 */
export default function RichText({ text }) {
  const parts = String(text).split(TOKEN).filter(Boolean);
  return parts.map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      return href.startsWith('/') ? (
        <Link key={index} href={href}>{label}</Link>
      ) : (
        <a key={index} href={href} rel="noopener noreferrer">{label}</a>
      );
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    return <span key={index}>{part}</span>;
  });
}
