import Link from "next/link";
import { ctaAttrs } from "@/lib/cta";
import { LinkButton } from "./button";
import { EditorialLabel } from "./label";

const DELIVERABLES = [
  "An agreed task and its boundaries",
  "Clear human-approval points",
  "Scoped integrations with your tools",
  "Testing on your real examples",
  "A reviewed pilot before full use",
  "Monitoring, handover, and launch support",
];

export function OneWorkflow() {
  return (
    <section id="start" className="border-t border-border py-28 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="grid items-start gap-14 md:grid-cols-[6fr_5fr] md:gap-20">
          <div data-reveal className="min-w-0">
            <EditorialLabel>Where to start</EditorialLabel>
            <h2 className="mt-4 font-display text-[clamp(32px,3.6vw,54px)] font-bold leading-[1.06] tracking-[-0.025em]">
              Start with one task{" "}
              <em className="italic text-primary">worth automating.</em>
            </h2>
            <p className="mt-6 text-[17px] font-light leading-[1.8] text-muted">
              Choose one piece of recurring work—enquiry handling, document
              processing, support requests, data entry, or reporting. We map the
              steps, check the systems involved, test on your real examples, and
              put an automation into daily use. Then we expand when it&apos;s
              proving its value.
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <LinkButton
                href="/services/ai-workflow-automation"
                variant="accent"
                className="justify-center"
                cta={{
                  label: "AI & Automation",
                  section: "one-workflow",
                  service: "ai-automation",
                }}
              >
                AI &amp; Automation
              </LinkButton>
              <LinkButton
                href="/services/workflow-assessment"
                variant="ghost"
                className="justify-center"
                cta={{
                  label: "Automation Assessment",
                  section: "one-workflow",
                  service: "workflow-assessment",
                }}
              >
                Not sure where to start? Assessment
              </LinkButton>
            </div>
            <Link
              href="/services"
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.04em] text-muted-foreground transition-colors hover:text-primary"
              {...ctaAttrs("All services", "one-workflow")}
            >
              All services, including custom development and staff augmentation →
            </Link>
          </div>

          <div data-reveal data-reveal-delay="2" className="min-w-0 space-y-4">
            <div className="rounded-lg border border-border bg-card p-8 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                What you get
              </p>
              <ul className="mt-6 space-y-3.5">
                {DELIVERABLES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-[15px] font-light leading-[1.6] text-foreground"
                  >
                    <span
                      aria-hidden
                      className="mt-[8px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="rounded-lg border border-border p-8 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Honest advice
              </p>
              <p className="mt-4 text-[15px] font-light leading-[1.75] text-muted">
                Not every task needs AI. If a standard integration, a simple
                rule, or a tool you already pay for does the job, use it. AI
                earns its place when the work involves reading, judging, or
                writing at volume—and we&apos;ll tell you which one you have.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
