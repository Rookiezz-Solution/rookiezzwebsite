import { CaseStudies, Faq, GoogleReviews, Stats, WhyUs } from "@/components/blocks";
import { CardTunnel } from "@/components/card-tunnel";
import { Hero } from "@/components/hero";
import { ClientStrip, ContactCta, Process, Services, Testimonials } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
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
