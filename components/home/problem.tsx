import { EditorialLabel } from "./label";

type Problem = { title: string; body: string };

const PROBLEMS: Problem[] = [
  {
    title: "The same data, typed in twice",
    body: "Details arrive by email, form, or document, then get copied into a spreadsheet, then again into another system — and every copy is a chance for a mistake.",
  },
  {
    title: "Enquiries that wait for a person",
    body: "Leads and customer questions sit in an inbox until someone has time to read, qualify, and route them, and the fastest competitor gets there first.",
  },
  {
    title: "Reports built by hand",
    body: "Someone exports, cleans, and reconciles numbers from several tools before anyone can make a decision — and by then they are already out of date.",
  },
  {
    title: "Skilled people doing routine work",
    body: "Your best people spend hours on lookups, follow-ups, and status updates that follow the same pattern every time, instead of the work only they can do.",
  },
];

export function Problem() {
  return (
    <section id="problem" className="border-t border-border py-28 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="mb-14 grid items-end gap-8 md:grid-cols-2 md:gap-20" data-reveal>
          <div>
            <EditorialLabel>Sound familiar?</EditorialLabel>
            <h2 className="mt-4 font-display text-[clamp(32px,3.8vw,56px)] font-bold leading-[1.08] tracking-[-0.025em]">
              Busy work grows.{" "}
              <em className="italic text-primary">Your team doesn&apos;t.</em>
            </h2>
          </div>
          <p className="text-[17px] font-light leading-[1.8] text-muted">
            Most teams don&apos;t notice it all at once. The same few manual
            steps just cost a little more time — and create a few more mistakes
            — every month the business grows. That&apos;s the work AI and
            automation should be doing.
          </p>
        </div>

        <div
          data-reveal
          data-reveal-delay="1"
          className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2"
        >
          {PROBLEMS.map((problem) => (
            <article
              key={problem.title}
              className="group relative flex flex-col bg-card p-8 transition-colors duration-300 hover:bg-card-elevated md:p-10"
            >
              <h3 className="font-display text-[20px] font-bold leading-[1.2] tracking-[-0.015em] md:text-[22px]">
                {problem.title}
              </h3>
              <p className="mt-3.5 text-[15px] font-light leading-[1.75] text-muted">
                {problem.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
