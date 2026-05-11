export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-32">
      <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
        Journey AI
      </p>
      <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        Coming soon.
      </h1>
      <p className="text-muted-foreground mt-6 text-lg">
        playerjourneyai.com — boutique CRM and lifecycle consultancy. The site is being built; the
        home page lands in Phase 4 of{" "}
        <a
          href="https://github.com/sepivip/JourneyAI/blob/main/docs/plan.md"
          className="text-primary underline-offset-4 hover:underline"
        >
          the implementation plan
        </a>
        .
      </p>
    </div>
  );
}
