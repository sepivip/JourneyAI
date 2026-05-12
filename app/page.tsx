import { BulletList } from "@/components/sections/bullet-list";
import { CredentialsBar } from "@/components/sections/credentials-bar";
import { FooterCTA } from "@/components/sections/footer-cta";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCardGrid } from "@/components/sections/service-card-grid";
import { ThreePillars } from "@/components/sections/three-pillars";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: site.tagline,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero
        headline={home.hero.headline}
        subhead={home.hero.subhead}
        supporting={home.hero.supporting}
        cta={home.hero.button}
        bgVideo={{ src: "/hero.mp4" }}
      />

      <CredentialsBar items={site.credentials} />

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={home.whatIDo.heading} intro={home.whatIDo.body} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <ThreePillars pillars={home.whatIDo.pillars} />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={home.whoThisIsFor.heading} intro={home.whoThisIsFor.body} />
        <p className="mt-8 font-medium">This is for you if:</p>
        <BulletList items={home.whoThisIsFor.bullets} className="mt-4" />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading title={home.services.heading} />
        <div className="mt-12">
          <ServiceCardGrid />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={home.credibility.heading} />
        <BulletList items={home.credibility.bullets} className="mt-6" />
      </section>

      <FooterCTA
        heading={home.footerCta.heading}
        body={home.footerCta.body}
        cta={home.footerCta.button}
      />
    </>
  );
}
