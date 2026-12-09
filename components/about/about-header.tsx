import { EditorialLabel } from "@/components/home/label";

export function AboutHeader() {
  return (
    <section className="px-6 pt-32 pb-16 text-center md:px-12 md:pt-40 md:pb-24">
      <div className="mx-auto flex max-w-[940px] flex-col items-center">
        <div className="hero-rise-sm [animation-delay:0.1s]">
          <EditorialLabel>Who We Are</EditorialLabel>
        </div>
        <h1 className="hero-rise-sm mt-5 font-display text-[clamp(44px,6vw,84px)] font-black leading-[0.96] tracking-[-0.04em] [text-wrap:balance] [animation-delay:0.2s]">
          We started TechTrinity because{" "}
          <em className="italic font-bold text-primary">
            good people shouldn&apos;t spend their days on busy work.
          </em>
        </h1>
        <p className="hero-rise-sm mt-8 max-w-[620px] text-[16px] font-light leading-[1.75] text-muted [text-wrap:pretty] [animation-delay:0.35s]">
          Every growing business has it — enquiries waiting in an inbox,
          details retyped from one system to another, reports that eat half a
          day. AI and automation can now take on much of that work, but only if
          they&apos;re built around how your team actually works. That&apos;s
          what we do, backed by the engineering to build custom software and
          the engineers to join your team when you need them.
        </p>
      </div>
    </section>
  );
}
