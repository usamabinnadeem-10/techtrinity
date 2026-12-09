import Link from "next/link";
import { EditorialLabel } from "@/components/home/label";
import {
  getServicesByPillar,
  PILLARS,
  type PillarInfo,
  type ServiceDetail,
} from "@/lib/services";

function ServiceCard({
  service,
  index,
  className,
}: {
  service: ServiceDetail;
  index: number;
  className?: string;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      data-reveal
      data-reveal-delay={Math.min(index + 1, 4)}
      className={[
        "group relative flex flex-col rounded-lg border border-border bg-card p-8 transition-[border-color,transform] duration-300 hover:-translate-y-px hover:border-primary/30 md:p-12",
        className ?? "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground">
          {service.num}
        </span>
        <span className="text-right font-mono text-[11px] tracking-[0.12em] text-muted-foreground">
          {service.card.timeline}
        </span>
      </div>

      <h3 className="mt-10 font-display text-[clamp(28px,3vw,40px)] font-bold leading-[1.05] tracking-[-0.025em]">
        {service.title}
      </h3>

      <p className="mt-4 max-w-[560px] text-[15px] font-light leading-[1.75] text-muted">
        {service.card.description}
      </p>

      <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
        <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
          View Details
        </span>
        <span
          aria-hidden
          className="font-mono text-[16px] text-muted-foreground transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-primary"
        >
          →
        </span>
      </div>
    </Link>
  );
}

function PillarSection({ pillar }: { pillar: PillarInfo }) {
  const services = getServicesByPillar(pillar.id);
  const featured = services.filter((s) => s.featured);
  const rest = services.filter((s) => !s.featured);
  const isLead = pillar.id === "ai";

  return (
    <section
      id={pillar.anchor}
      className="mx-auto max-w-[1240px] scroll-mt-28 px-6 pb-28 md:px-12 md:pb-32"
    >
      <div className="mb-12 max-w-[760px]" data-reveal>
        <EditorialLabel>
          {pillar.num} · {pillar.title}
          {isLead ? " · Our main focus" : ""}
        </EditorialLabel>
        <h2 className="mt-4 font-display text-[clamp(30px,3.4vw,50px)] font-bold leading-[1.05] tracking-[-0.025em]">
          {pillar.headlineLead}{" "}
          <em className="italic text-primary">{pillar.headlineTail}</em>
        </h2>
        <p className="mt-5 text-[16px] font-light leading-[1.75] text-muted">
          {pillar.summary}
        </p>
      </div>

      {featured.map((service, index) => (
        <ServiceCard
          key={service.slug}
          service={service}
          index={index}
          className={[
            rest.length > 0 ? "mb-5 md:mb-6" : "",
            isLead ? "border-primary/30" : "",
          ].join(" ")}
        />
      ))}

      {rest.length > 0 && (
        <div
          className={[
            "grid gap-5 md:gap-6",
            rest.length % 2 === 0 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
          ].join(" ")}
        >
          {rest.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}

export function ServicesGrid() {
  return (
    <>
      {PILLARS.map((pillar) => (
        <PillarSection key={pillar.id} pillar={pillar} />
      ))}
    </>
  );
}
