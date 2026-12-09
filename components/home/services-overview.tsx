import Link from "next/link";
import { ctaAttrs } from "@/lib/cta";
import { PILLARS } from "@/lib/services";
import { EditorialLabel } from "./label";

/** The three service lines, AI & automation first and visually leading. */
export function ServicesOverview() {
  const [lead, ...others] = PILLARS;

  return (
    <section id="services" className="border-t border-border py-28 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="mb-14 grid items-end gap-8 md:grid-cols-2 md:gap-20" data-reveal>
          <div>
            <EditorialLabel>What we do</EditorialLabel>
            <h2 className="mt-4 font-display text-[clamp(32px,3.8vw,56px)] font-bold leading-[1.08] tracking-[-0.025em]">
              AI &amp; automation first.{" "}
              <em className="italic text-primary">Engineering behind it.</em>
            </h2>
          </div>
          <p className="text-[17px] font-light leading-[1.8] text-muted">
            Automation is what we lead with. The same team builds custom
            software when the job needs it, and can add engineers to your own
            team when you need more hands.
          </p>
        </div>

        <div data-reveal data-reveal-delay="1" className="grid gap-5 lg:grid-cols-[7fr_5fr] lg:gap-6">
          <Link
            href={lead.href}
            className="group flex flex-col rounded-lg border border-primary/30 bg-card p-8 transition-[border-color,transform] duration-300 hover:-translate-y-px hover:border-primary/60 md:p-12"
            {...ctaAttrs(lead.title, "services-overview", "ai-automation")}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground">
                {lead.num}
              </span>
              <span className="rounded-full border border-ring bg-primary-soft px-3 py-1 font-mono text-[11px] tracking-[0.04em] text-primary">
                Our main focus
              </span>
            </div>
            <h3 className="mt-10 font-display text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.02] tracking-[-0.03em]">
              {lead.title}
            </h3>
            <p className="mt-4 max-w-[560px] text-[16px] font-light leading-[1.75] text-muted">
              {lead.summary}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {lead.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15px] font-light leading-[1.6] text-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-[9px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <span className="mt-auto inline-flex items-center gap-2 pt-10 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-foreground">
              Explore AI &amp; automation
              <span aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:text-primary">
                →
              </span>
            </span>
          </Link>

          <div className="grid gap-5 lg:gap-6">
            {others.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group flex flex-col rounded-lg border border-border bg-card p-8 transition-[border-color,transform] duration-300 hover:-translate-y-px hover:border-primary/30 md:p-10"
                {...ctaAttrs(pillar.title, "services-overview")}
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground">
                  {pillar.num}
                </span>
                <h3 className="mt-6 font-display text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.08] tracking-[-0.02em]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] font-light leading-[1.7] text-muted">
                  {pillar.summary}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-foreground">
                  Learn more
                  <span aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:text-primary">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/services"
          className="mt-8 inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.04em] text-muted-foreground transition-colors hover:text-primary"
          {...ctaAttrs("All services", "services-overview")}
        >
          All services →
        </Link>
      </div>
    </section>
  );
}
