import type { Metadata } from "next";
import { AiAutomation } from "@/components/home/ai-automation";
import { AmbientBackground } from "@/components/home/background";
import { BuiltToLast } from "@/components/home/built-to-last";
import { CTA } from "@/components/home/cta";
import { TappyIOProof } from "@/components/home/tappyio-proof";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { SiteNav } from "@/components/home/nav";
import { OneWorkflow } from "@/components/home/one-workflow";
import { Problem } from "@/components/home/problem";
import { ServicesOverview } from "@/components/home/services-overview";
import { Process } from "@/components/home/process";
import { RevealController } from "@/components/home/reveal-controller";
import { SiteFooter } from "@/components/home/site-footer";
import { Team } from "@/components/home/team";
import { Work } from "@/components/home/work";
import {
  HOME_SOCIAL_TITLE,
  HOME_TITLE,
  homeFaqSchema,
  JsonLd,
  serviceLinesSchema,
  SITE_DESCRIPTION,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_SOCIAL_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
  },
};

// AI & automation leads: hero → the three service lines → the problem it
// solves → what we automate → where to start → how it works → proof → action.
export default function HomePage() {
  return (
    <>
      <JsonLd data={[...serviceLinesSchema(), homeFaqSchema()]} />
      <AmbientBackground />
      <SiteNav />
      <main>
        <Hero />
        <ServicesOverview />
        <Problem />
        <AiAutomation />
        <OneWorkflow />
        <Process />
        <BuiltToLast />
        <TappyIOProof />
        <Work />
        <Team />
        <Faq />
        <CTA />
      </main>
      <SiteFooter />
      <RevealController />
    </>
  );
}
