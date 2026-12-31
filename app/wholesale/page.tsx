import type { Metadata } from "next";
import { AmbientBackground } from "@/components/home/background";
import { LinkButton } from "@/components/home/button";
import { EditorialLabel } from "@/components/home/label";
import { SiteNav } from "@/components/home/nav";
import { RevealController } from "@/components/home/reveal-controller";
import { SiteFooter } from "@/components/home/site-footer";
import { TappyIOProof } from "@/components/home/tappyio-proof";
import { ServiceDetailFaq } from "@/components/services/service-detail-faq";
import { BOOK_HREF, messageHref, RESPONSE_PROMISE } from "@/lib/offer";
import { breadcrumbSchema, JsonLd } from "@/lib/site";
import {
  WHOLESALE_CTA_LABEL,
  WHOLESALE_FAQ,
  WHOLESALE_JOBS,
  WHOLESALE_PROBLEMS,
  WHOLESALE_STEPS,
} from "@/lib/wholesale";

const PATH = "/wholesale";
const DESCRIPTION =
  "Order, stock, and invoicing software for owner-led wholesalers. We fix one job at a time, for a fixed price agreed before we start.";

export const metadata: Metadata = {
  title: "Order & Stock Systems for Wholesalers",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Order & Stock Systems for Wholesalers — TechTrinity",
    description: DESCRIPTION,
    url: PATH,
    type: "website",
  },
};

const H2 =
  "mt-4 font-display text-[clamp(30px,3.4vw,50px)] font-bold leading-[1.08] tracking-[-0.025em]";

function Actions({ section }: { section: string }) {
  return (
    <div className="flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
      <LinkButton
        href={BOOK_HREF}
        size="lg"
        className="justify-center"
        cta={{ label: WHOLESALE_CTA_LABEL, section, service: "development" }}
      >
        {WHOLESALE_CTA_LABEL}
      </LinkButton>
      <LinkButton
        href={messageHref("development")}
        variant="ghost"
        size="lg"
        className="justify-center"
        cta={{ label: "Send a Message", section, service: "development" }}
      >
        Send a Message
      </LinkButton>
    </div>
  );
}

export default function WholesalePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "For Wholesalers", path: PATH },
        ])}
      />
      <AmbientBackground />
      <SiteNav />
      <main>
        <section className="mx-auto max-w-[1240px] px-6 pt-32 pb-16 md:px-12 md:pt-40 md:pb-20">
          <div className="hero-rise-sm max-w-[900px] [animation-delay:0.1s]">
            <EditorialLabel>For Wholesalers</EditorialLabel>
            <h1 className="mt-5 font-display text-[clamp(44px,6.5vw,92px)] font-black leading-[0.98] tracking-[-0.04em]">
              Take the order once.{" "}
              <em className="block italic font-bold text-primary">Not three times.</em>
            </h1>
            <p className="mt-7 mb-10 max-w-[620px] text-[17px] font-light leading-[1.75] text-muted">
              We build order and stock systems for owner-led wholesalers who
              have outgrown spreadsheets, email, and retyping. Start with the
              one job that costs you most, for a fixed price agreed before we
              start.
            </p>
            <Actions section="wholesale-hero" />
          </div>
        </section>

        <section className="border-t border-border py-24 md:py-28">
          <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-6 md:grid-cols-[5fr_7fr] md:gap-20 md:px-12">
            <div data-reveal>
              <EditorialLabel>Sound Familiar?</EditorialLabel>
              <h2 className={H2}>The goods move faster than the paperwork.</h2>
            </div>
            <ul data-reveal data-reveal-delay="2" className="space-y-5">
              {WHOLESALE_PROBLEMS.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-3.5 text-[16px] font-light leading-[1.7] text-muted"
                >
                  <span
                    aria-hidden
                    className="mt-[10px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border bg-card py-24 md:py-28">
          <div className="mx-auto max-w-[1240px] px-6 md:px-12">
            <div className="mb-12 max-w-[720px]" data-reveal>
              <EditorialLabel>Where to Start</EditorialLabel>
              <h2 className={H2}>Pick one job. Fix it properly.</h2>
              <p className="mt-5 text-[16px] font-light leading-[1.75] text-muted">
                You don&apos;t need to replace everything. These are good first
                jobs, and yours may be a different one.
              </p>
            </div>
            <ul
              data-reveal
              data-reveal-delay="1"
              className="grid gap-4 sm:grid-cols-2"
            >
              {WHOLESALE_JOBS.map((job) => (
                <li
                  key={job.title}
                  className="rounded-lg border border-border bg-background p-7 md:p-8"
                >
                  <h3 className="font-display text-[23px] font-bold leading-[1.15] tracking-[-0.02em]">
                    {job.title}
                  </h3>
                  <p className="mt-3 text-[15px] font-light leading-[1.7] text-muted">
                    {job.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <TappyIOProof />

        <section className="border-t border-border py-24 md:py-28">
          <div className="mx-auto max-w-[1240px] px-6 md:px-12">
            <div className="mb-12" data-reveal>
              <EditorialLabel>How It Works</EditorialLabel>
              <h2 className={H2}>You know the price before we start.</h2>
            </div>
            <ol
              data-reveal
              data-reveal-delay="1"
              className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
            >
              {WHOLESALE_STEPS.map((step, index) => (
                <li key={step.title} className="border-t border-border-strong pt-6">
                  <span aria-hidden className="font-mono text-[13px] text-primary">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-[21px] font-bold leading-[1.2] tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] font-light leading-[1.7] text-muted">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="border-t border-border">
          <ServiceDetailFaq faqs={WHOLESALE_FAQ} currentPath={PATH} />
        </div>

        <section className="border-y border-border bg-card py-24 md:py-28">
          <div className="mx-auto flex max-w-[820px] flex-col items-center px-6 text-center md:px-12">
            <h2 className="mb-7 font-display text-[clamp(34px,4.6vw,64px)] font-black leading-[1] tracking-[-0.035em]">
              Tell us about{" "}
              <em className="block italic text-primary">your last order.</em>
            </h2>
            <p className="mb-10 max-w-[560px] text-[17px] font-light leading-[1.75] text-muted">
              Thirty minutes, no charge. You&apos;ll leave knowing which job to
              fix first, even if you never hire us. {RESPONSE_PROMISE}
            </p>
            <Actions section="wholesale-cta" />
          </div>
        </section>
      </main>
      <SiteFooter />
      <RevealController />
    </>
  );
}
