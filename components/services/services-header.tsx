import { EditorialLabel } from "@/components/home/label";

export function ServicesHeader() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 pt-32 pb-20 md:px-12 md:pt-40 md:pb-24">
      <div className="grid gap-10 md:grid-cols-[7fr_5fr] md:items-end md:gap-16">
        <div className="hero-rise-sm [animation-delay:0.1s]">
          <EditorialLabel>Services</EditorialLabel>
          <h1 className="mt-4 font-display text-[clamp(44px,6vw,84px)] font-black leading-[0.96] tracking-[-0.04em]">
            AI &amp; automation first.
            <br />
            <em className="italic font-bold text-primary">Engineering behind it.</em>
          </h1>
        </div>
        <div className="hero-rise-sm [animation-delay:0.3s] md:pb-3">
          <p className="max-w-[560px] text-[16px] font-light leading-[1.75] text-muted">
            Three ways to work with us. AI &amp; automation is our main focus:
            agents and automations that take repetitive work off your team.
            Behind it sits the engineering to build custom software, and
            engineers you can add to your own team.
          </p>
          <p className="mt-4 max-w-[560px] text-[16px] font-light leading-[1.75] text-foreground">
            Start with one task worth automating, then expand when it proves
            its value.
          </p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            AI agents · LLMs · Automation · React · Next.js · Node.js · Django
          </p>
        </div>
      </div>
    </section>
  );
}
