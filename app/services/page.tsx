import { FooterCTA } from "@/components/sections/footer-cta";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCardGrid } from "@/components/sections/service-card-grid";
import { home } from "@/content/home";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description: "Four ways to work together. Fixed scope. Pricing on request.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pt-24 pb-12">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Four ways to work together.
        </h1>
        <p className="text-muted-foreground mt-6 text-lg">
          Every engagement is fixed scope and designed to produce a concrete output your team can
          act on immediately. Pricing on request.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <ServiceCardGrid />
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24 text-center md:text-left">
        <SectionHeading
          title="Not sure which is right for you?"
          intro="Book a free 30-minute scoping call. I will tell you honestly which engagement — if any — makes sense for where you are."
        />
      </section>

      <FooterCTA
        heading={home.footerCta.heading}
        body={home.footerCta.body}
        cta={home.footerCta.button}
      />
    </>
  );
}
