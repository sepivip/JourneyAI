import { services } from "@/content/services";

import { ServiceCard } from "./service-card";

/**
 * Two-column grid of all services (single column on mobile). Pulls
 * directly from the `services` content array — no props — so any
 * service added to `content/services.ts` lands on Home and on
 * `/services` automatically.
 *
 * Server component.
 */
export function ServiceCardGrid() {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}
