/**
 * Single-line strip of credential keywords directly under the hero,
 * e.g. "Braze specialist · Gaming · Fintech · …".
 *
 * Server component. Items are interpolated with a middle-dot
 * separator — wraps cleanly to multiple lines on narrow viewports.
 */
export type CredentialsBarProps = {
  items: readonly string[];
};

export function CredentialsBar({ items }: CredentialsBarProps) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-6 text-center">
      <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
        {items.join(" · ")}
      </p>
    </div>
  );
}
