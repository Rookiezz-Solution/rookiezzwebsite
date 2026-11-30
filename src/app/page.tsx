import { CaseStudies, Faq, GoogleReviews, Stats, WhyUs } from "@/components/blocks";
import { Hero } from "@/components/hero";
import { ClientStrip, ContactCta, Process, Services, Testimonials } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <CaseStudies limit={3} />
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
