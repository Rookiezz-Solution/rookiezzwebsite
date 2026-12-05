import { CaseStudies, Faq, GoogleReviews, Stats, WhyUs } from "@/components/blocks";
import { CardTunnel } from "@/components/card-tunnel";
import { Hero } from "@/components/hero";
import { OneRoof } from "@/components/one-roof";
import { ProblemSolver } from "@/components/problem-solver";
import { ClientStrip, ContactCta, Process, Testimonials } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ProblemSolver />
      <OneRoof />
      <CaseStudies limit={3} />
      <CardTunnel />
      <WhyUs />
      <Process />
      <ClientStrip />
      <Testimonials />
      <GoogleReviews />
      <Faq />
      <ContactCta />
    </>
  );
}
