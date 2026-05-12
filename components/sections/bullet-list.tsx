import { cn } from "@/lib/utils";

/**
 * En-dash bulleted list — matches the brief's typographic style ("– item"
 * rather than disc bullets). Used on Home for the "This is for you if"
 * and "Credibility" sections, and reused throughout services / about.
 *
 * Server component.
 *
 * The dash is rendered via a `::before` pseudo-element (Tailwind
 * `before:content-['–_']`) rather than a literal character in the text
 * node, so screen readers read the list items as a list, and copy/paste
 * doesn't include a stray "–" prefix on each line.
 */
export type BulletListProps = {
  items: readonly string[];
  className?: string;
};

export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="text-foreground before:text-muted-foreground text-base before:content-['–_'] md:text-lg"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
