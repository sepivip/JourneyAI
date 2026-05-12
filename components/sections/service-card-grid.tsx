import { services } from "@/content/services";

import { ServiceCard } from "./service-card";

/**
 * Two-column grid of all services (single column on mobile). Pulls
 * directly from the `services` content array — no props — so any
 * service added to `content/services.ts` lands on Home and on
 * `/services` automatically.
 *
 * Server component.
 *
 * **Pure grid.** This component owns the grid layout only; it does
 * NOT set `max-w-*`, `mx-auto`, or `px-*`. The parent section is
 * responsible for the page container (max-width, gutters). That way
 * the grid can be placed inside any already-padded section without
 * doubling padding, and the section heading + cards stay aligned.
 */
export function ServiceCardGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}
