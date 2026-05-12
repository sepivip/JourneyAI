import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Designed bullet list — each item is a flex row with a colored Check
 * icon in primary orange and full-contrast body text. Replaces the
 * earlier en-dash prefix which read as raw notepad output rather than a
 * designed list. Used on Home for "This is for you if" and Credibility,
 * and across services / about for the same patterns.
 *
 * Server component.
 *
 * The Check icon is `aria-hidden` — screen readers read the items as a
 * plain unordered list and we don't want a "check mark" announced before
 * each one.
 */
export type BulletListProps = {
  items: readonly string[];
  className?: string;
};

export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul className={cn("space-y-4", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base md:text-lg">
          <span
            aria-hidden="true"
            className="bg-primary/10 text-primary mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full"
          >
            <Check className="size-4" strokeWidth={2.5} />
          </span>
          <span className="text-foreground">{item}</span>
        </li>
      ))}
    </ul>
  );
}
