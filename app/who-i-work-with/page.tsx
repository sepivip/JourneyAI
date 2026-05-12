import { BulletList } from "@/components/sections/bullet-list";
import { FooterCTA } from "@/components/sections/footer-cta";
import { SectionHeading } from "@/components/sections/section-heading";
import { whoIWorkWith } from "@/content/who-i-work-with";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Who I Work With",
  description: whoIWorkWith.subhead,
  path: "/who-i-work-with",
});

export default function WhoIWorkWithPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pt-24 pb-12">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          {whoIWorkWith.headline}
        </h1>
        <p className="text-muted-foreground mt-8 text-lg md:text-xl">{whoIWorkWith.subhead}</p>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading
          title={whoIWorkWith.primarySector.heading}
          intro={whoIWorkWith.primarySector.body}
        />
        <p className="mt-8 font-medium">{whoIWorkWith.primarySector.leadIn}</p>
        <BulletList items={whoIWorkWith.primarySector.bullets} className="mt-4" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading
          title={whoIWorkWith.otherSectors.heading}
          intro={whoIWorkWith.otherSectors.body}
        />
        <p className="mt-8 font-medium">{whoIWorkWith.otherSectors.leadIn}</p>
        <BulletList items={whoIWorkWith.otherSectors.bullets} className="mt-4" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={whoIWorkWith.whatYouNeed.heading} />
        <BulletList items={whoIWorkWith.whatYouNeed.bullets} className="mt-8" />
        <p className="text-muted-foreground mt-8 text-base md:text-lg">
          {whoIWorkWith.whatYouNeed.closer}
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading title={whoIWorkWith.whatIAmNot.heading} />
        <BulletList items={whoIWorkWith.whatIAmNot.bullets} className="mt-8" />
      </section>

      <FooterCTA
        heading={whoIWorkWith.cta.heading}
        body={whoIWorkWith.cta.body}
        cta={whoIWorkWith.cta.button}
      />
    </>
  );
}
