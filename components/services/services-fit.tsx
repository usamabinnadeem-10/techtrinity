import Link from "next/link";
import { EditorialLabel } from "@/components/home/label";

const GOOD_FIT = [
  `Your team repeats the same manual steps every day or week`,
  `Work is copied between inboxes, documents, spreadsheets, and systems`,
  `You want AI to take on real work, not just a chatbot on your website`,
  `You need someone to tell you honestly where AI won't help`,
  `You have real examples of the work for us to test against`,
  `You're the decision-maker or can bring the decision-maker into the process`,
];

const BAD_FIT = [
  `An off-the-shelf tool already does the job well`,
  `You want AI for its own sake, without a task it should improve`,
  `You only want the cheapest developer`,
  `You need a rushed two-week build for something complex`,
  `You cannot give access to the people who actually do the work`,
];

export function ServicesFit() {
  return (
    <section className="border-t border-border py-28 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="grid items-start gap-14 md:grid-cols-[5fr_7fr] md:gap-20">
          <div data-reveal>
            <EditorialLabel>Right Fit</EditorialLabel>
            <h2 className="mt-4 font-display text-[clamp(32px,3.6vw,54px)] font-bold leading-[1.05] tracking-[-0.025em]">
              We&apos;re selective about{" "}
              <em className="italic text-primary">who we work with.</em>
            </h2>
            <p className="mt-6 max-w-[440px] text-[15px] font-light leading-[1.75] text-muted">
              These criteria apply to our AI &amp; automation and custom
              software engagements. Building a B2B product instead? See{" "}
              <Link
                href="/services/mvp-development"
                className="border-b border-border pb-0.5 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                MVP development
              </Link>
              . Need engineers inside your own team? See{" "}
              <Link
                href="/services/staff-augmentation"
                className="border-b border-border pb-0.5 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                staff augmentation
              </Link>
              .
            </p>
          </div>

          <div
            data-reveal
            data-reveal-delay="1"
            className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2"
          >
            <div className="bg-card p-8 md:p-10">
              <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-primary">
                We&apos;re a good fit if
              </h3>
              <ul className="mt-7 space-y-5">
                {GOOD_FIT.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-[15px] font-light leading-[1.6] text-foreground"
                  >
                    <span
                      aria-hidden
                      className="mt-[9px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card p-8 md:p-10">
              <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
                We&apos;re not a good fit if
              </h3>
              <ul className="mt-7 space-y-5">
                {BAD_FIT.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-[15px] font-light leading-[1.6] text-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-[9px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-border-strong"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
