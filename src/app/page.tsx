import { Hero } from "@/components/hero";
import {
  ClientStrip,
  ContactCta,
  OdooPartner,
  Process,
  Services,
  SiteFooter,
  Testimonials,
} from "@/components/sections";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ClientStrip />
        <Services />
        <OdooPartner />
        <Process />
        <Testimonials />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
